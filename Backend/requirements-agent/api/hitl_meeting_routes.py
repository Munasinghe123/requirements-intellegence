import os
import uuid
from typing import Literal, Optional

import httpx
from fastapi import APIRouter, HTTPException
from langgraph.types import Command
from pydantic import BaseModel
from starlette.concurrency import run_in_threadpool

from api._hitl_helpers import get_or_hydrate_snapshot, mark_meeting_completed
from core.meetings_repo import get_meeting_requirements, save_meeting_requirements
from graph.instance import graph
from modules.hitl.client_view import build_client_view

meeting_routes = APIRouter(
    prefix="/meetings",
    tags=["Meetings"],
)


class ClientRequirementReview(BaseModel):
    id: str
    action: Literal["keep", "edit", "delete", "add"]
    text: Optional[str] = None


class ClientReviewRequest(BaseModel):
    items: list[ClientRequirementReview]


@meeting_routes.get("/{thread_id}/review")
async def get_meeting_review(thread_id: str):
    snapshot, _ = await get_or_hydrate_snapshot(thread_id)

    if not snapshot or not snapshot.values:
        persisted = await get_meeting_requirements(thread_id)
        if persisted and (persisted.get("requirements") or persisted.get("client_view")):
            reqs = persisted.get("requirements")
            cview = persisted.get("client_view")
            if not cview and reqs:
                try:
                    cview = build_client_view(reqs)
                except Exception as e:
                    print(f"Warning: could not build client_view fallback: {e}")
                    cview = reqs
            return {
                "thread_id": thread_id,
                "project_id": persisted.get("project_id"),
                "client_view": cview,
                "requirements": reqs,
            }

        raise HTTPException(status_code=404, detail="Meeting workflow not found")

    cview = snapshot.values.get("client_view")
    reqs = snapshot.values.get("requirements")
    if not cview and reqs:
        try:
            cview = build_client_view(reqs)
        except Exception as e:
            print(f"Warning: could not build client_view from snapshot: {e}")
            cview = reqs

    return {
        "thread_id": thread_id,
        "project_id": snapshot.values.get("project_id"),
        "client_view": cview,
        "requirements": reqs,
    }


@meeting_routes.post("/{thread_id}/review")
async def submit_meeting_review(thread_id: str, review: ClientReviewRequest):
    snapshot, config = await get_or_hydrate_snapshot(thread_id)

    if not snapshot or not snapshot.values:
        persisted = await get_meeting_requirements(thread_id)
        if persisted and (persisted.get("requirements") or persisted.get("client_view")):
            reqs = persisted.get("requirements") or {}
            cview = persisted.get("client_view") or {}

            functional = list(
                reqs.get("functional") or reqs.get("functional_requirements") or []
            )
            non_functional = list(
                reqs.get("non_functional")
                or reqs.get("non_functional_requirements")
                or []
            )

            item_map = {item.id: item for item in review.items}
            new_functional = []
            for fr in functional:
                rev = item_map.get(fr.get("id"))
                if rev:
                    if rev.action == "delete":
                        continue
                    if rev.action == "edit" and rev.text:
                        fr["description"] = rev.text
                        fr["requirement"] = rev.text
                new_functional.append(fr)

            new_non_functional = []
            for nfr in non_functional:
                rev = item_map.get(nfr.get("id"))
                if rev:
                    if rev.action == "delete":
                        continue
                    if rev.action == "edit" and rev.text:
                        nfr["description"] = rev.text
                        nfr["requirement"] = rev.text
                        nfr["target"] = rev.text
                new_non_functional.append(nfr)

            for rev in review.items:
                if rev.action == "add" and rev.text:
                    new_functional.append(
                        {
                            "id": f"FR-ADD-{uuid.uuid4().hex[:4]}",
                            "title": rev.text[:40],
                            "description": rev.text,
                            "requirement": rev.text,
                            "category": "FR",
                            "type": "General",
                            "status": "approved",
                            "source_evidence": [
                                {"speaker": "Client", "statement": rev.text}
                            ],
                        }
                    )

            reqs["functional"] = new_functional
            reqs["functional_requirements"] = new_functional
            reqs["non_functional"] = new_non_functional
            reqs["non_functional_requirements"] = new_non_functional
            reqs["all"] = new_functional + new_non_functional
            reqs["total_count"] = len(new_functional) + len(new_non_functional)

            await save_meeting_requirements(
                meeting_id=thread_id,
                requirements=reqs,
                client_view=cview,
                version=persisted.get("version", 1) + 1,
                project_id=persisted.get("project_id"),
                status="completed",
            )

            try:
                notif_url = os.getenv(
                    "NOTIFICATION_SERVICE_URL", "http://127.0.0.1:8004"
                ).rstrip("/")
                target_id = persisted.get("project_id") or thread_id
                async with httpx.AsyncClient(timeout=5.0) as client:
                    await client.post(
                        f"{notif_url}/notifications/project/{target_id}/client-reviewed"
                    )
            except Exception as notif_err:
                print(
                    f"[Notice] Could not notify PO via notification-service: {notif_err}"
                )

            return {
                "thread_id": thread_id,
                "status": "completed",
                "questions": [],
            }

        raise HTTPException(status_code=404, detail="Meeting workflow not found")

    cmd = Command(
        resume={
            "status": "submitted",
            "items": [item.model_dump() for item in review.items],
        }
    )
    await run_in_threadpool(graph.invoke, cmd, config)

    new_snapshot = graph.get_state(config)
    questions = []
    final_reqs = None
    if new_snapshot and new_snapshot.values:
        clarification_q = new_snapshot.values.get("clarification_questions")
        if isinstance(clarification_q, dict):
            questions = clarification_q.get("questions", [])
        elif isinstance(clarification_q, list):
            questions = clarification_q
        final_reqs = new_snapshot.values.get(
            "final_requirements"
        ) or new_snapshot.values.get("requirements")

    if not questions:
        await mark_meeting_completed(thread_id, final_reqs)

    return {
        "thread_id": thread_id,
        "status": "questions_ready" if questions else "completed",
        "questions": questions,
    }


@meeting_routes.get("/{thread_id}/final-requirements")
async def get_final_requirements(thread_id: str):
    config = {"configurable": {"thread_id": thread_id}}
    snapshot = graph.get_state(config)

    if not snapshot.values:
        raise HTTPException(status_code=404, detail="Meeting workflow not found")

    final_requirements = snapshot.values.get("final_requirements")
    if not final_requirements:
        return {
            "thread_id": thread_id,
            "ready": False,
            "final_requirements": None,
        }

    return {
        "thread_id": thread_id,
        "ready": True,
        "final_requirements": final_requirements,
    }
