from fastapi import APIRouter, HTTPException
from langgraph.types import Command
from pydantic import BaseModel
from starlette.concurrency import run_in_threadpool

from api._hitl_helpers import get_or_hydrate_snapshot, mark_meeting_completed
from graph.instance import graph

qa_routes = APIRouter(
    prefix="/meetings",
    tags=["Meeting Questions"],
)


class ClientQuestionAnswer(BaseModel):
    question_id: str
    requirement_id: str
    answer: str


class ClientAnswersRequest(BaseModel):
    answers: list[ClientQuestionAnswer]


@qa_routes.get("/{thread_id}/questions")
async def get_questions(thread_id: str):
    snapshot, _ = await get_or_hydrate_snapshot(thread_id)

    if not snapshot or not snapshot.values:
        raise HTTPException(status_code=404, detail="Meeting workflow not found")

    clarification_questions = snapshot.values.get("clarification_questions")
    if not clarification_questions:
        return {"thread_id": thread_id, "questions": []}

    return {
        "thread_id": thread_id,
        "questions": clarification_questions.get("questions", []),
    }


@qa_routes.post("/{thread_id}/questions/answers")
async def submit_question_answers(thread_id: str, request: ClientAnswersRequest):
    snapshot, config = await get_or_hydrate_snapshot(thread_id)

    if not snapshot or not snapshot.values:
        raise HTTPException(status_code=404, detail="Meeting workflow not found")

    project_id = (
        snapshot.values.get("project_id")
        or snapshot.values.get("meeting_id")
        or thread_id
    )

    cmd = Command(
        resume={"answers": [answer.model_dump() for answer in request.answers]}
    )
    await run_in_threadpool(graph.invoke, cmd, config)

    new_snapshot = graph.get_state(config)
    final_reqs = None
    if new_snapshot and new_snapshot.values:
        final_reqs = new_snapshot.values.get(
            "final_requirements"
        ) or new_snapshot.values.get("requirements")

    await mark_meeting_completed(thread_id, final_reqs)

    return {
        "thread_id": thread_id,
        "project_id": str(project_id),
        "status": "completed",
    }
