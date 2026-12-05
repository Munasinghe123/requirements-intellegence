import json
import uuid
from typing import Any, Optional

import core.db as db
from core.meetings_repo import get_meeting_requirements
from graph.instance import graph
from modules.hitl.client_view import build_client_view


async def get_or_hydrate_snapshot(thread_id: str):
    """Fetch LangGraph snapshot for a thread, hydrating from DB/cache if the server restarted."""
    config = {"configurable": {"thread_id": thread_id}}
    snapshot = graph.get_state(config)

    if not snapshot or not snapshot.values:
        persisted = await get_meeting_requirements(thread_id)
        if persisted and persisted.get("requirements"):
            reqs = persisted.get("requirements")
            cview = persisted.get("client_view") or build_client_view(reqs)
            graph.update_state(
                config,
                {
                    "mode": "audio_extract",
                    "thread_id": thread_id,
                    "meeting_id": thread_id,
                    "project_id": persisted.get("project_id"),
                    "requirements": reqs,
                    "client_view": cview,
                },
                as_node="client_view",
            )
            snapshot = graph.get_state(config)

    return snapshot, config


async def mark_meeting_completed(
    thread_id: str, final_reqs: Optional[Any] = None
) -> None:
    """Persist completed status (and final requirements if present) for a meeting in Neon DB."""
    if not getattr(db, "pool", None) or not thread_id:
        return

    try:
        m_uuid = uuid.UUID(thread_id)
    except Exception:
        return

    try:
        async with db.pool.acquire() as connection:
            if final_reqs:
                await connection.execute(
                    """
                    UPDATE meetings
                    SET status = 'completed', requirements = $2::jsonb, updated_at = now()
                    WHERE id = $1 OR project_id = $1
                    """,
                    m_uuid,
                    json.dumps(final_reqs, default=str),
                )
            else:
                await connection.execute(
                    """
                    UPDATE meetings
                    SET status = 'completed', updated_at = now()
                    WHERE id = $1 OR project_id = $1
                    """,
                    m_uuid,
                )
    except Exception as e:
        print(f"Warning: could not mark meeting completed in DB: {e}")
