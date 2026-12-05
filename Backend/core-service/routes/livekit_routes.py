import os
import uuid
from typing import Optional
import httpx
from fastapi import APIRouter, Query, HTTPException

from services.live_kit import create_participant_token

livekit_routes = APIRouter()


@livekit_routes.get("/test/livekit-token")
async def test_livekit_token(
    room: str = Query("test-room", description="Meeting room identifier"),
    username: str = Query("Test User", description="Display name of participant"),
    role: str = Query("ba", description="Participant role: 'ba' or 'client'"),
    project_id: Optional[str] = Query(None, description="Optional project ID"),
):
    """
    Issues a secure LiveKit WebRTC access token for a meeting participant.
    Supports dual-persona role separation (Product Owner vs. Client).
    """
    server_url = os.getenv("LIVEKIT_URL")
    if not server_url:
        raise HTTPException(
            status_code=500,
            detail="LIVEKIT_URL environment variable is not configured.",
        )

    role_norm = role.strip().upper()
    sanitized_role = (
        "PRODUCT_OWNER"
        if role_norm in ["PRODUCT_OWNER", "PO", "BA"]
        or role.lower()
        in ["ba", "business analyst", "analyst", "product owner", "product_owner"]
        else "client"
    )
    unique_suffix = uuid.uuid4().hex[:6]
    identity = f"{sanitized_role}_{unique_suffix}"

    token = create_participant_token(
        identity=identity,
        name=username,
        room_name=room,
        metadata={
            "role": sanitized_role,
            "project_id": project_id,
            "username": username,
        },
    )

    if sanitized_role in ["PRODUCT_OWNER", "ba"] and project_id:
        try:
            notif_url = os.getenv("NOTIFICATION_SERVICE_URL", "http://127.0.0.1:8004").rstrip("/")
            async with httpx.AsyncClient(timeout=5.0) as client:
                await client.post(
                    f"{notif_url}/notifications/project/{project_id}/meeting-ready",
                    json={"ba_name": username, "room_name": room},
                )
        except Exception as e:
            print(f"[LIVEKIT] Could not notify client via notification-service: {e}")

    return {
        "token": token,
        "room_name": room,
        "server_url": server_url,
        "identity": identity,
        "role": sanitized_role,
        "username": username,
    }
