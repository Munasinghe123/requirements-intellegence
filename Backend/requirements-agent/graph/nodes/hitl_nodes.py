import json
import os
from langgraph.types import interrupt

from core.meetings_repo import CACHE_DIR
from graph.state import GraphState
from modules.extraction.analyze_requirements import analyze_extracted_requirements
from modules.hitl.client_view import build_client_view
from modules.hitl.process_client_review import process_client_review
from modules.hitl.analyze_client_changes import analyze_client_changes
from modules.hitl.partition_client_changes import partition_client_changes
from modules.hitl.generate_targeted_questions import generate_targeted_questions
from modules.hitl.generate_requirements_from_answers import generate_requirements_from_answers
from modules.hitl.collect_new_requirements import collect_new_requirements
from modules.hitl.classify_new_requirements import classify_new_requirements
from modules.hitl.validate_requirement_format import find_requirements_to_rewrite
from modules.hitl.normalize_requirements import normalize_requirements as hitl_normalize_requirements
from modules.hitl.reconcile_requirements import reconcile_requirements


def client_view_node(state: GraphState):
    reqs = state.get("requirements") or {}
    specified = reqs.get("specified_requirements") or {}
    frs = specified.get("functional") or reqs.get("functional") or []
    nfrs = specified.get("non_functional") or reqs.get("non_functional") or []
    uncertain = specified.get("uncertain") or reqs.get("uncertain") or []

    print("\n" + "=" * 60)
    print("REQUIREMENTS SET (BEFORE CALLING CLIENT VIEW)")
    print("=" * 60)
    print(f"--- FUNCTIONAL REQUIREMENTS (FRs) [{len(frs)}] ---")
    for item in frs:
        req_id = item.get("id", "FR")
        desc = item.get("description") or item.get("text", "")
        print(f"  [{req_id}] {desc}")

    print(f"\n--- NON-FUNCTIONAL REQUIREMENTS (NFRs) [{len(nfrs)}] ---")
    for item in nfrs:
        req_id = item.get("id", "NFR")
        desc = item.get("description") or item.get("text", "")
        q_attr = f" [{item.get('quality_attribute')}]" if item.get("quality_attribute") else ""
        print(f"  [{req_id}]{q_attr} {desc}")

    if uncertain:
        print(f"\n--- UNCERTAIN REQUIREMENTS [{len(uncertain)}] ---")
        for item in uncertain:
            req_id = item.get("id", "UNC")
            desc = item.get("description") or item.get("text", "")
            print(f"  [{req_id}] {desc}")

    print("=" * 60 + "\n")

    analysis = state.get("requirement_analysis")
    client_view = build_client_view(reqs, requirement_analysis=analysis)
    return {"client_view": client_view}


def await_client_node(state: GraphState):
    print("interrupt reached - waiting for client review")

    decision = interrupt(
        {
            "client_view": state.get("client_view"),
            "project_id": state.get("project_id"),
            "thread_id": state.get("thread_id") or state.get("meeting_id"),
        }
    )

    print("Client review received:", decision)

    return {
        "review_status": decision.get("status"),
        "client_review": decision.get("items"),
    }


def process_client_review_node(state: GraphState):
    changes = process_client_review(
        state["client_view"],
        state["client_review"],
    )
    print("\n========== CLIENT CHANGE SET ==========")
    print(json.dumps(changes, indent=4, ensure_ascii=False))
    print("=======================================")
    return {"change_set": changes}


def analyze_client_changes_node(state: GraphState):
    analysis = analyze_client_changes(
        state["requirements"],
        state["change_set"],
    )
    print("\n========== CHANGE ANALYSIS ==========")
    print(json.dumps(analysis, indent=4, ensure_ascii=False))
    print("=====================================")
    return {"change_analysis": analysis}


def partition_client_changes_node(state: GraphState):
    result = partition_client_changes(
        state["change_set"],
        state["change_analysis"],
        requirement_analysis=state.get("requirement_analysis"),
        requirements=state.get("requirements"),
    )
    print("\n========== ACCEPTED CHANGES ==========")
    print(json.dumps(result["accepted_changes"], indent=4, ensure_ascii=False))
    print("\n========== CLARIFICATION CHANGES ==========")
    print(json.dumps(result["clarification_changes"], indent=4, ensure_ascii=False))
    return {
        "accepted_changes": result["accepted_changes"],
        "clarification_changes": result["clarification_changes"],
    }


def generate_targeted_questions_node(state: GraphState):
    questions = generate_targeted_questions(state["clarification_changes"])
    print("\n========== TARGETED QUESTIONS ==========")
    print(json.dumps(questions, indent=4, ensure_ascii=False))
    print("========================================")
    return {"clarification_questions": questions}


def await_client_questions_node(state: GraphState):
    questions_data = state.get("clarification_questions") or {}
    questions = (
        questions_data.get("questions", [])
        if isinstance(questions_data, dict)
        else (questions_data or [])
    )

    if not questions:
        print("\n[HITL] No clarification questions generated - skipping interrupt.")
        return {"client_answers": []}

    print("\n========== WAITING FOR CLIENT ANSWERS ==========")
    response = interrupt(
        {
            "thread_id": state.get("thread_id") or state.get("meeting_id"),
            "questions": state["clarification_questions"],
        }
    )
    print("\n========== CLIENT ANSWERS RECEIVED ==========")
    print(json.dumps(response, indent=4, ensure_ascii=False))
    return {"client_answers": response.get("answers", [])}


def apply_client_answers_node(state: GraphState):
    print("\n========== CONVERTING CLIENT ANSWERS INTO REQUIREMENTS ==========")
    answer_requirements = generate_requirements_from_answers(
        state["clarification_questions"],
        state["client_answers"],
        state["clarification_changes"],
    )
    print("\n========== ANSWER-GENERATED REQUIREMENTS ==========")
    print(json.dumps(answer_requirements, indent=4, ensure_ascii=False))
    return {"answer_requirements": answer_requirements}


def collect_new_requirements_node(state: GraphState):
    print("\n========== COLLECTING NEW REQUIREMENTS ==========")
    new_requirements = collect_new_requirements(
        state.get("accepted_changes") or {},
        state.get("answer_requirements") or [],
    )
    print(json.dumps(new_requirements, indent=4, ensure_ascii=False))
    return {"new_requirements": new_requirements}


def classify_new_requirements_node(state: GraphState):
    print("\n========== CLASSIFYING NEW REQUIREMENTS ==========")
    new_reqs = state.get("new_requirements") or []
    if not new_reqs:
        print("[classify_new_requirements_node] No new requirements to classify.")
        return {"classified_new_requirements": []}
    classified = classify_new_requirements(new_reqs)
    print(json.dumps(classified, indent=4, ensure_ascii=False))
    return {"classified_new_requirements": classified}


def validate_new_requirement_format_node(state: GraphState):
    print("\n========== CHECKING REQUIREMENT FORMAT ==========")
    classified = state.get("classified_new_requirements") or []
    if not classified:
        print("[validate_new_requirement_format_node] No classified requirements to validate.")
        return {"requirements_to_rewrite": []}
    requirements_to_rewrite = find_requirements_to_rewrite(classified)
    print(json.dumps(requirements_to_rewrite, indent=4, ensure_ascii=False))
    return {"requirements_to_rewrite": requirements_to_rewrite}


def normalize_new_requirements_node(state: GraphState):
    print("\n========== NORMALIZING REQUIREMENTS ==========")
    to_rewrite = state.get("requirements_to_rewrite") or []
    classified = state.get("classified_new_requirements") or []

    if not to_rewrite:
        print("[normalize_new_requirements_node] Nothing to rewrite.")
        return {"normalized_new_requirements": classified}

    rewritten = hitl_normalize_requirements(to_rewrite)

    rewritten_ids = {r["id"] for r in rewritten}
    final_requirements = []
    for req in classified:
        if req["id"] in rewritten_ids:
            final_requirements.append(next(r for r in rewritten if r["id"] == req["id"]))
        else:
            final_requirements.append(req)

    print(json.dumps(final_requirements, indent=4, ensure_ascii=False))
    return {"normalized_new_requirements": final_requirements}


def reconcile_requirements_node(state: GraphState):
    print("\n========== RECONCILIATION NODE ==========")
    final_requirements = reconcile_requirements(
        original_requirements=state.get("requirements") or {},
        accepted_changes=state.get("accepted_changes") or {},
        answer_requirements=state.get("answer_requirements") or [],
        normalized_new_requirements=state.get("normalized_new_requirements") or [],
        requirement_analysis=state.get("requirement_analysis"),
    )

    orig = dict(state.get("requirements") or {})

    if "specified_requirements" in final_requirements:
        orig["specified_requirements"] = final_requirements["specified_requirements"]
        orig["functional"] = final_requirements["specified_requirements"].get("functional", [])
        orig["non_functional"] = final_requirements["specified_requirements"].get("non_functional", [])
    else:
        func_items = []
        nfunc_items = []
        for section in final_requirements.get("sections", []):
            stitle = section.get("title", "").lower()
            for item in section.get("items", []):
                mapped = {
                    "id": item.get("id"),
                    "description": item.get("text") or item.get("description", ""),
                    "source_evidence": item.get("source_evidence")
                    or [{"speaker": "Client", "statement": item.get("text") or item.get("description", "")}],
                }
                if "non" in stitle or item.get("type") == "non_functional":
                    nfunc_items.append(mapped)
                else:
                    func_items.append(mapped)

        orig["specified_requirements"] = {
            "functional": func_items,
            "non_functional": nfunc_items,
        }
        orig["functional"] = func_items
        orig["non_functional"] = nfunc_items

    post_audit = analyze_extracted_requirements(orig)
    print("\n========== POST-RECONCILIATION QUALITY AUDIT ==========")
    print(f"Defects identified in reconciled set: {post_audit.get('total_flagged', 0)}")
    print("=======================================================\n")

    meeting_id = state.get("meeting_id") or state.get("thread_id")
    project_id = state.get("project_id")
    if meeting_id:
        try:
            cache_file = os.path.join(CACHE_DIR, f"{meeting_id}.json")
            with open(cache_file, "w", encoding="utf-8") as f:
                json.dump(
                    {
                        "id": meeting_id,
                        "requirements": orig,
                        "final_requirements": final_requirements,
                        "client_view": state.get("client_view"),
                        "reconciliation_analysis": post_audit,
                        "version": 2,
                        "project_id": project_id,
                    },
                    f,
                    indent=2,
                    default=str,
                )
        except Exception as e:
            print(f"Warning: could not write local cache: {e}")

    return {
        "final_requirements": final_requirements,
        "requirements": orig,
        "reconciliation_analysis": post_audit,
    }
