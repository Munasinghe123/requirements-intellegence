import uuid
import json
from datetime import datetime
from typing import Optional, List, Dict, Any
from fastapi import APIRouter
from pydantic import BaseModel
from starlette.concurrency import run_in_threadpool

from core.llm import llm
from core.meetings_repo import save_meeting_requirements
from graph.instance import graph

try:
    import json_repair
except ImportError:
    json_repair = None

live_meeting_routes = APIRouter()


class DetectRequirementRequest(BaseModel):
    text: str
    speaker: str = "Client"
    role: str = "client"
    project_id: Optional[str] = None
    room_name: Optional[str] = None


class LiveMeetingSaveRequest(BaseModel):
    meeting_id: str
    project_id: Optional[str] = None
    transcript: Optional[str] = None
    transcript_items: Optional[List[Dict[str, Any]]] = None
    requirements: Optional[List[Dict[str, Any]]] = None


@live_meeting_routes.post("/live-meeting/detect-requirement")
async def detect_requirement(payload: DetectRequirementRequest):
    """
    Fast, real-time AI Elicitation filter:
    Analyzes a single live spoken utterance. Filters out casual chit-chat,
    and returns a structured requirement card if a system capability or constraint is stated.
    """
    raw_text = (payload.text or "").strip()
    words = raw_text.split()

    if len(words) < 3:
        return {"is_requirement": False, "reason": "too_short"}

    filler_phrases = [
        "hello",
        "good morning",
        "can you hear me",
        "yes i can",
        "thanks for joining",
        "bye bye",
        "okay yeah",
        "sounds good",
    ]
    if raw_text.lower() in filler_phrases:
        return {"is_requirement": False, "reason": "chitchat"}

    prompt = f"""
You are an expert real-time Requirements Engineering AI assistant listening to a live software elicitation meeting.
Analyze this single spoken sentence from the client/analyst:
"{raw_text}"

Evaluate whether this sentence states a concrete software requirement, business rule, system behavior, role capability, or quality constraint.

Criteria:
1. Casual conversation, greetings, confirmation words, or general small talk -> is_requirement: false
2. Simple questions asking for clarification without specifying features -> is_requirement: false
3. Descriptions of a desired feature, data behavior, user workflow, admin action, or business rule -> is_requirement: true, category: "FR"
4. Constraints regarding security, access roles, performance, latency, compliance, or UI rules -> is_requirement: true, category: "NFR"

Return ONLY a valid JSON object matching this schema:
{{
  "is_requirement": true,
  "category": "FR" or "NFR",
  "type": "Functional" or "Non-Functional",
  "sub_type": "Security" | "Performance" | "Data Sync" | "User Workflow" | "Reporting" | "General",
  "title": "Concise 3-6 word title (e.g. Real-Time Stock Synchronization)",
  "description": "Standard requirement specification starting with 'The system shall...'",
  "confidence": 0.95
}}

If is_requirement is false:
{{
  "is_requirement": false
}}
""".strip()

    try:
        response = llm.invoke(prompt)
        content = (response.content or "").strip()
        content = content.replace("```json", "").replace("```", "").strip()

        if json_repair:
            data = json_repair.loads(content)
        else:
            data = json.loads(content)

        if isinstance(data, dict) and data.get("is_requirement") is True:
            category = data.get("category", "FR")
            prefix = "FR" if category == "FR" else "NFR"
            card_id = f"{prefix}-LIVE-{uuid.uuid4().hex[:4].upper()}"

            return {
                "is_requirement": True,
                "id": card_id,
                "category": category,
                "type": data.get(
                    "type", "Functional" if category == "FR" else "Non-Functional"
                ),
                "sub_type": data.get("sub_type", "General"),
                "title": data.get("title", "Detected Requirement"),
                "description": data.get("description", raw_text),
                "source_text": raw_text,
                "speaker": payload.speaker,
                "role": payload.role,
                "confidence": float(data.get("confidence", 0.9)),
                "timestamp": datetime.utcnow().strftime("%H:%M:%S"),
            }
    except Exception as exc:
        print(f"[Live Meeting Detection Warning] {exc}")

    return {"is_requirement": False}


@live_meeting_routes.post("/live-meeting/save-requirements")
async def save_live_requirements(payload: LiveMeetingSaveRequest):
    """
    Extracts and persists requirements from the meeting dialogue transcript
    using the LangGraph 4-stage extraction pipeline, and prepares
    the requirements for client review in the HITL review portal.
    """
    meeting_id = payload.meeting_id or str(uuid.uuid4())

    full_transcript = (payload.transcript or "").strip()
    if not full_transcript and payload.transcript_items:
        lines = []
        for item in payload.transcript_items:
            spk = item.get("speaker") or item.get("role") or "Participant"
            txt = (item.get("text") or "").strip()
            if txt:
                lines.append(f"{spk}: {txt}")
        full_transcript = "\n".join(lines).strip()

    if full_transcript:
        print(
            f"\n[Live Meeting] Invoking LangGraph 4-stage extraction pipeline for meeting {meeting_id}..."
        )
        graph_payload = {
            "mode": "meeting_extract",
            "transcript": full_transcript,
            "meeting_id": meeting_id,
            "thread_id": meeting_id,
            "project_id": payload.project_id,
            "iteration_count": 0,
            "feedback_history": [],
        }
        config = {"configurable": {"thread_id": meeting_id}}

        result = await run_in_threadpool(graph.invoke, graph_payload, config)

        reqs = result.get("requirements") if isinstance(result, dict) else None
        if not reqs:
            state = graph.get_state(config)
            if state and state.values:
                reqs = state.values.get("requirements")

        cview = result.get("client_view") if isinstance(result, dict) else None
        if not cview:
            state = graph.get_state(config)
            if state and state.values:
                cview = state.values.get("client_view")

        if not cview and reqs:
            try:
                from modules.hitl.client_view import build_client_view

                cview = build_client_view(reqs)
            except Exception as cv_err:
                print(f"[Live Meeting] Notice: could not build client_view: {cv_err}")

        if not reqs:
            reqs = {
                "functional": [],
                "non_functional": [],
                "all": [],
                "specified_requirements": {"functional": [], "non_functional": []},
            }

        reqs["input_method"] = "meeting"
        reqs["meeting_id"] = meeting_id
        reqs["project_id"] = payload.project_id
        reqs["transcript"] = full_transcript

        specified = reqs.get("specified_requirements") or {}
        if "functional" not in reqs:
            reqs["functional"] = specified.get("functional") or []
        if "non_functional" not in reqs:
            reqs["non_functional"] = specified.get("non_functional") or []
        if "all" not in reqs:
            reqs["all"] = (reqs.get("functional") or []) + (
                reqs.get("non_functional") or []
            )
        reqs["total_count"] = len(reqs.get("all") or [])

        if isinstance(cview, dict):
            cview["input_method"] = "meeting"
            cview["meeting_id"] = meeting_id
            cview["project_id"] = payload.project_id

        try:
            await save_meeting_requirements(
                meeting_id=meeting_id,
                requirements=reqs,
                client_view=cview,
                version=1,
                project_id=payload.project_id,
                status="ready_for_review",
            )
        except Exception as e:
            print(f"[Live Meeting Warning] Failed to persist meeting requirements: {e}")

        saved_count = len(reqs.get("all") or [])
        return {
            "ok": True,
            "meeting_id": meeting_id,
            "project_id": payload.project_id,
            "saved_count": saved_count,
            "review_url": f"/requirements-review/{meeting_id}",
        }

    # Fallback: manual requirement cards list
    reqs_list = payload.requirements or []
    functional = []
    non_functional = []
    client_view_items = []

    project_name = "Requirements Project"
    if payload.project_id:
        try:
            import core.db as db

            if db.pool:
                async with db.pool.acquire() as conn:
                    p_row = await conn.fetchrow(
                        "SELECT name FROM projects WHERE id = $1::uuid;",
                        uuid.UUID(payload.project_id),
                    )
                    if p_row and p_row["name"]:
                        project_name = p_row["name"]
        except Exception as p_err:
            print(f"[Live Meeting] Could not fetch project name: {p_err}")

    for idx, r in enumerate(reqs_list):
        category = r.get("category", "FR")
        req_id = r.get("id") or f"REQ-{idx+1:03d}"
        title = r.get("title") or f"Requirement {idx+1}"
        desc = r.get("description") or r.get("source_text") or ""
        sub_type = r.get("sub_type") or "General"
        speaker = r.get("speaker") or "Client"
        source_text = r.get("source_text") or desc

        item = {
            "id": req_id,
            "title": title,
            "description": desc,
            "requirement": desc,
            "type": sub_type,
            "category": category,
            "source": source_text,
            "speaker": speaker,
            "status": "approved",
            "source_evidence": [
                {
                    "speaker": speaker,
                    "statement": source_text,
                }
            ],
        }

        if category == "NFR":
            iso_char = (
                sub_type.lower().replace(" ", "_")
                if sub_type
                else "performance_efficiency"
            )
            item["iso_characteristic"] = iso_char
            item["target"] = desc
            non_functional.append(item)
        else:
            functional.append(item)

        stmt = desc.replace("The system shall ", "The system will ") if desc else title
        client_view_items.append(
            {
                "id": req_id,
                "text": stmt,
                "description": stmt,
                "client_statement": stmt,
                "original_title": title,
                "category": category,
            }
        )

    canonical_requirements = {
        "project_name": project_name,
        "project": project_name,
        "functional": functional,
        "non_functional": non_functional,
        "all": functional + non_functional,
        "functional_requirements": functional,
        "non_functional_requirements": non_functional,
        "specified_requirements": {
            "functional": functional,
            "non_functional": non_functional,
        },
        "meeting_id": meeting_id,
        "project_id": payload.project_id,
        "total_count": len(reqs_list),
        "input_method": "meeting",
    }

    client_view = {
        "items": client_view_items,
        "meeting_id": meeting_id,
        "total_items": len(client_view_items),
        "input_method": "meeting",
    }

    try:
        await save_meeting_requirements(
            meeting_id=meeting_id,
            requirements=canonical_requirements,
            client_view=client_view,
            version=1,
            project_id=payload.project_id,
            status="ready_for_review",
        )
    except Exception as e:
        print(f"[Warning] Failed to persist meeting requirements: {e}")

    return {
        "ok": True,
        "meeting_id": meeting_id,
        "project_id": payload.project_id,
        "saved_count": len(reqs_list),
        "review_url": f"/requirements-review/{meeting_id}",
    }
