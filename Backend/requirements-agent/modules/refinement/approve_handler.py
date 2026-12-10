"""
approve_controller.py

Finalizes and approves extracted requirements for a meeting/project,
resuming any active LangGraph checkpoint and updating persistence in DB.
"""

from __future__ import annotations

import json
import logging
import os
import uuid
from pathlib import Path

from dotenv import load_dotenv

_here = Path(__file__).resolve()
for _parent in [_here.parent, _here.parents[1], _here.parents[2], _here.parents[3]]:
    _env_file = _parent / ".env"
    if _env_file.exists():
        load_dotenv(_env_file)
load_dotenv()

logger = logging.getLogger("agent1.approve")

try:
    from langgraph.types import Command
    from graph.instance import graph
    LANGGRAPH_AVAILABLE = True
except Exception:
    LANGGRAPH_AVAILABLE = False


async def approve_endpoint(req):
    """
    1. Resume the LangGraph checkpoint to finalize requirements if suspended.
    2. Fetch the final approved requirements from LangGraph or DB.
    3. Mark the meeting requirements as completed/approved in DB.
    4. Return the finalized status and requirements package.
    """
    meeting_id: str = req.meeting_id

    # Step 1 - Resume LangGraph checkpoint with approved status if applicable
    if LANGGRAPH_AVAILABLE:
        try:
            from starlette.concurrency import run_in_threadpool

            await run_in_threadpool(
                graph.invoke,
                Command(resume={"status": "approved", "feedback": None}),
                {"configurable": {"thread_id": meeting_id}},
            )
        except Exception as exc:
            logger.warning(f"LangGraph resume skipped/failed: {exc}")

    # Step 2 - Fetch approved requirements from checkpointer or DB
    approved_requirements = await _fetch_requirements(meeting_id)

    # Step 3 - Ensure DB record is marked completed
    try:
        import core.db as db_mod
        if getattr(db_mod, "pool", None) and meeting_id:
            m_uuid = None
            try:
                m_uuid = uuid.UUID(meeting_id)
            except Exception:
                pass
            if m_uuid:
                async with db_mod.pool.acquire() as conn:
                    await conn.execute(
                        """
                        UPDATE meetings
                        SET status = 'completed', updated_at = now()
                        WHERE id = $1 OR project_id = $1;
                        """,
                        m_uuid,
                    )
    except Exception as exc:
        logger.warning(f"Could not mark meeting completed in DB: {exc}")

    return {
        "status": "approved",
        "meeting_id": meeting_id,
        "requirements": approved_requirements,
        "message": "Requirements approved and finalized.",
    }


async def _fetch_requirements(meeting_id: str) -> dict:
    """Fetch approved requirements from LangGraph checkpointer or Agent 1's DB."""
    try:
        from graph.instance import graph
        state = graph.get_state({"configurable": {"thread_id": meeting_id}})
        if state and state.values and "requirements" in state.values:
            reqs = dict(state.values["requirements"])
            specified = reqs.get("specified_requirements", {})
            if isinstance(specified, dict):
                if "functional_requirements" not in reqs:
                    reqs["functional_requirements"] = specified.get("functional", [])
                if "non_functional_requirements" not in reqs:
                    reqs["non_functional_requirements"] = specified.get("non_functional", [])
            if "project_name" not in reqs:
                reqs["project_name"] = "Requirements Project"
            return reqs
    except Exception as exc:
        logger.warning(f"Could not fetch requirements from LangGraph checkpointer: {exc}")

    try:
        from core.meetings_repo import get_meeting_requirements
        meeting_data = await get_meeting_requirements(meeting_id)
        if meeting_data and meeting_data.get("requirements"):
            parsed = meeting_data["requirements"]
            if isinstance(parsed, dict):
                if not parsed.get("functional_requirements"):
                    parsed["functional_requirements"] = (
                        parsed.get("functional")
                        or parsed.get("specified_requirements", {}).get("functional", [])
                    )
                if not parsed.get("non_functional_requirements"):
                    parsed["non_functional_requirements"] = (
                        parsed.get("non_functional")
                        or parsed.get("specified_requirements", {}).get("non_functional", [])
                    )

                proj_id = meeting_data.get("project_id") or parsed.get("project_id")
                if proj_id:
                    try:
                        import core.db as db_mod
                        if db_mod.pool:
                            async with db_mod.pool.acquire() as conn:
                                p_row = await conn.fetchrow(
                                    "SELECT name FROM projects WHERE id = $1::uuid;",
                                    uuid.UUID(str(proj_id)),
                                )
                                if p_row and p_row["name"]:
                                    parsed["project_name"] = p_row["name"]
                                    parsed["project"] = p_row["name"]
                    except Exception as p_err:
                        logger.warning(f"Could not fetch project name from DB: {p_err}")

                if "project_name" not in parsed:
                    parsed["project_name"] = "Requirements Project"
                return parsed
    except Exception as exc:
        logger.warning(f"Could not fetch requirements via get_meeting_requirements: {exc}")

    try:
        import core.db as db_mod
        if db_mod.pool:
            async with db_mod.pool.acquire() as conn:
                m_uuid = None
                try:
                    m_uuid = uuid.UUID(meeting_id)
                except Exception:
                    pass

                row = None
                if m_uuid:
                    row = await conn.fetchrow(
                        """
                        SELECT m.requirements, p.name AS project_name
                        FROM meetings m
                        LEFT JOIN projects p ON (m.project_id = p.id OR m.id = p.id)
                        WHERE m.id = $1 OR m.project_id = $1
                        ORDER BY m.updated_at DESC
                        LIMIT 1;
                        """,
                        m_uuid,
                    )
                if row and row["requirements"]:
                    data = row["requirements"]
                    parsed = json.loads(data) if isinstance(data, str) else data
                    if isinstance(parsed, dict):
                        if not parsed.get("functional_requirements"):
                            parsed["functional_requirements"] = (
                                parsed.get("functional")
                                or parsed.get("specified_requirements", {}).get("functional", [])
                            )
                        if not parsed.get("non_functional_requirements"):
                            parsed["non_functional_requirements"] = (
                                parsed.get("non_functional")
                                or parsed.get("specified_requirements", {}).get("non_functional", [])
                            )
                        if row["project_name"] and not parsed.get("project_name"):
                            parsed["project_name"] = row["project_name"]
                            parsed["project"] = row["project_name"]
                        return parsed
    except Exception as exc:
        logger.warning(f"Could not fetch requirements from DB: {exc}")

    return {
        "functional_requirements": [],
        "non_functional_requirements": [],
        "project_name": "Requirements Project",
    }
