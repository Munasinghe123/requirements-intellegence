import asyncio
from collections import defaultdict
from typing import Optional, Dict, Any, List, Set
import uuid
from uuid import UUID
import db.config as db

# In-memory pub/sub for SSE connections: user_id -> Set[asyncio.Queue]
_active_user_connections: Dict[str, Set[asyncio.Queue]] = defaultdict(set)
_manager_lock = asyncio.Lock()


def serialize_notification(data: Any) -> Dict[str, Any]:
    if not data:
        return {}
    d = dict(data)
    out = {}
    for k, v in d.items():
        if isinstance(v, (UUID, uuid.UUID)):
            out[k] = str(v)
        elif hasattr(v, "isoformat"):
            out[k] = v.isoformat()
        else:
            out[k] = v
    return out


async def register_connection(user_id: str) -> asyncio.Queue:
    queue = asyncio.Queue()
    uid = str(user_id)
    async with _manager_lock:
        _active_user_connections[uid].add(queue)
    return queue


async def unregister_connection(user_id: str, queue: asyncio.Queue):
    uid = str(user_id)
    async with _manager_lock:
        if uid in _active_user_connections:
            _active_user_connections[uid].discard(queue)
            if not _active_user_connections[uid]:
                del _active_user_connections[uid]


async def push_notification_to_user(user_id: str, notification: Any):
    uid = str(user_id)
    notif_data = serialize_notification(notification)

    # Compute current unread count
    unread_count = 1
    try:
        if db.pool:
            async with db.pool.acquire() as conn:
                urow = await conn.fetchrow(
                    "SELECT COUNT(*) AS count FROM notifications WHERE user_id = $1::uuid AND is_read = FALSE;",
                    uuid.UUID(uid)
                )
                if urow:
                    unread_count = urow["count"]
    except Exception:
        pass

    payload = {
        "event_type": "NEW_NOTIFICATION",
        "notification": notif_data,
        "unread_count": unread_count,
    }

    async with _manager_lock:
        queues = list(_active_user_connections.get(uid, []))

    for q in queues:
        try:
            q.put_nowait(payload)
        except Exception:
            pass


async def push_read_update_to_user(user_id: str, notification_id: Optional[str] = None):
    uid = str(user_id)
    unread_count = 0
    try:
        if db.pool:
            async with db.pool.acquire() as conn:
                urow = await conn.fetchrow(
                    "SELECT COUNT(*) AS count FROM notifications WHERE user_id = $1::uuid AND is_read = FALSE;",
                    uuid.UUID(uid)
                )
                if urow:
                    unread_count = urow["count"]
    except Exception:
        pass

    payload = {
        "event_type": "READ_UPDATE",
        "notification_id": str(notification_id) if notification_id else None,
        "unread_count": unread_count,
    }

    async with _manager_lock:
        queues = list(_active_user_connections.get(uid, []))

    for q in queues:
        try:
            q.put_nowait(payload)
        except Exception:
            pass


async def create_notification_service(
    user_id: UUID,
    title: str,
    message: str,
    project_id: Optional[UUID] = None,
    notification_type: str = "PROJECT_ASSIGNED"
) -> Dict[str, Any]:
    async with db.pool.acquire() as connection:
        row = await connection.fetchrow(
            """
            INSERT INTO notifications (
                id,
                user_id,
                title,
                message,
                type,
                project_id,
                is_read,
                created_at
            )
            VALUES (
                gen_random_uuid(),
                $1,
                $2,
                $3,
                $4,
                $5,
                FALSE,
                now()
            )
            RETURNING id, user_id, title, message, type, project_id, is_read, created_at;
            """,
            user_id,
            title,
            message,
            notification_type,
            project_id
        )

        notif_dict = {
            "id": str(row["id"]),
            "user_id": str(row["user_id"]),
            "title": row["title"],
            "message": row["message"],
            "type": row["type"],
            "project_id": str(row["project_id"]) if row["project_id"] else None,
            "is_read": row["is_read"],
            "created_at": row["created_at"].isoformat() if hasattr(row["created_at"], "isoformat") else str(row["created_at"]),
        }
        await push_notification_to_user(str(user_id), notif_dict)
        return notif_dict


async def get_user_notifications_service(user_id: str) -> Dict[str, Any]:
    async with db.pool.acquire() as connection:
        rows = await connection.fetch(
            """
            SELECT
                n.id,
                n.user_id,
                n.title,
                n.message,
                n.type,
                n.project_id,
                n.is_read,
                n.created_at,
                p.name AS project_name
            FROM notifications n
            LEFT JOIN projects p ON n.project_id = p.id
            WHERE n.user_id = $1::uuid
            ORDER BY n.created_at DESC
            LIMIT 50;
            """,
            user_id
        )

        unread_row = await connection.fetchrow(
            """
            SELECT COUNT(*) AS count
            FROM notifications
            WHERE user_id = $1::uuid AND is_read = FALSE;
            """,
            user_id
        )

        unread_count = unread_row["count"] if unread_row else 0

        notifications = [
            {
                "id": str(r["id"]),
                "user_id": str(r["user_id"]),
                "title": r["title"],
                "message": r["message"],
                "type": r["type"],
                "project_id": str(r["project_id"]) if r["project_id"] else None,
                "project_name": r["project_name"] or "",
                "room_name": f"proj-{str(r['project_id'])[:8]}" if r["project_id"] else None,
                "is_read": r["is_read"],
                "created_at": r["created_at"].isoformat() if hasattr(r["created_at"], "isoformat") else str(r["created_at"]),
            }
            for r in rows
        ]

        return {
            "notifications": notifications,
            "unread_count": unread_count
        }


async def mark_notification_read_service(notification_id: str) -> Dict[str, Any]:
    async with db.pool.acquire() as connection:
        row = await connection.fetchrow(
            """
            UPDATE notifications
            SET is_read = TRUE
            WHERE id = $1::uuid
            RETURNING user_id;
            """,
            notification_id
        )

        if row and row.get("user_id"):
            await push_read_update_to_user(str(row["user_id"]), notification_id)

        return {"message": "Notification marked as read", "id": notification_id}


async def mark_all_read_service(user_id: str) -> Dict[str, Any]:
    async with db.pool.acquire() as connection:
        await connection.execute(
            """
            UPDATE notifications
            SET is_read = TRUE
            WHERE user_id = $1::uuid;
            """,
            user_id
        )

        await push_read_update_to_user(str(user_id))
        return {"message": "All notifications marked as read"}


async def notify_product_owner_review_complete_service(project_id: str) -> Dict[str, Any]:
    if not project_id:
        return {"ok": False, "message": "Project ID is required"}

    import uuid
    try:
        p_uuid = uuid.UUID(str(project_id))
    except Exception:
        return {"ok": False, "message": "Invalid project UUID"}

    async with db.pool.acquire() as connection:
        project = await connection.fetchrow(
            """
            SELECT p.id, p.name, p.product_owner_id, p.client_id, u.name AS client_name
            FROM projects p
            LEFT JOIN users u ON p.client_id = u.id
            WHERE p.id = $1;
            """,
            p_uuid
        )

        if not project:
            return {"ok": False, "message": "Project not found"}

        product_owner_id = project["product_owner_id"]
        if not product_owner_id:
            return {"ok": False, "message": "No product owner assigned to project"}

        proj_name = project["name"] or "Project"

        # Check if an unread notification already exists for this PO & project
        existing = await connection.fetchrow(
            """
            SELECT id FROM notifications
            WHERE user_id = $1 AND project_id = $2 AND type = 'CLIENT_REVIEW_COMPLETED' AND is_read = FALSE;
            """,
            product_owner_id,
            p_uuid
        )

        # Mark any pending client review notifications as read now that client review is complete
        await connection.execute(
            """
            UPDATE notifications
            SET is_read = TRUE
            WHERE project_id = $1 AND type = 'REVIEW_REQUIREMENTS';
            """,
            p_uuid
        )

        # Ensure meeting status is updated to completed
        await connection.execute(
            """
            UPDATE meetings
            SET status = 'completed', updated_at = now()
            WHERE project_id = $1 OR id = $1;
            """,
            p_uuid
        )

        if existing:
            return {
                "ok": True,
                "message": "Notification already exists",
                "id": str(existing["id"]),
                "product_owner_id": str(product_owner_id)
            }

        row = await connection.fetchrow(
            """
            INSERT INTO notifications (
                id,
                user_id,
                title,
                message,
                type,
                project_id,
                is_read,
                created_at
            )
            VALUES (
                gen_random_uuid(),
                $1,
                'Client Review Completed',
                $2,
                'CLIENT_REVIEW_COMPLETED',
                $3,
                FALSE,
                now()
            )
            RETURNING id, user_id, title, message, type, project_id, is_read, created_at;
            """,
            product_owner_id,
            f"Client review done for '{proj_name}'. You may proceed.",
            p_uuid
        )

        notif_dict = {
            "id": str(row["id"]),
            "user_id": str(row["user_id"]),
            "title": row["title"],
            "message": row["message"],
            "type": row["type"],
            "project_id": str(row["project_id"]),
            "is_read": row["is_read"],
            "created_at": row["created_at"].isoformat() if hasattr(row["created_at"], "isoformat") else str(row["created_at"]),
        }
        await push_notification_to_user(str(product_owner_id), notif_dict)

        return {
            "ok": True,
            **notif_dict
        }


async def notify_client_meeting_ready_service(
    project_id: str,
    ba_name: Optional[str] = None,
    room_name: Optional[str] = None
) -> Dict[str, Any]:
    if not project_id:
        return {"ok": False, "message": "Project ID is required"}

    import uuid
    try:
        p_uuid = uuid.UUID(str(project_id))
    except Exception:
        return {"ok": False, "message": "Invalid project UUID"}

    async with db.pool.acquire() as connection:
        project = await connection.fetchrow(
            """
            SELECT p.id, p.name, p.product_owner_id, p.client_id,
                   po.name AS po_name, c.name AS client_name
            FROM projects p
            LEFT JOIN users po ON p.product_owner_id = po.id
            LEFT JOIN users c ON p.client_id = c.id
            WHERE p.id = $1;
            """,
            p_uuid
        )

        if not project:
            return {"ok": False, "message": "Project not found"}

        client_id = project["client_id"]
        if not client_id:
            return {"ok": False, "message": "No client assigned to project"}

        proj_name = project["name"] or "Project"
        sender_name = (ba_name.strip() if ba_name and ba_name.strip() else None) or project["po_name"] or "Product Owner"
        target_room = room_name or f"proj-{str(project['id'])[:8]}"

        # 1. Update or initialize meeting record with 'meeting_in_progress' status
        await connection.execute(
            """
            INSERT INTO meetings (
                id,
                project_id,
                status,
                version,
                created_at,
                updated_at
            )
            VALUES ($1, $1, 'meeting_in_progress', 1, now(), now())
            ON CONFLICT (id) DO UPDATE SET
                status = 'meeting_in_progress',
                updated_at = now();
            """,
            p_uuid
        )

        # 2. Mark any prior unread MEETING_READY notifications for this client & project as read
        await connection.execute(
            """
            UPDATE notifications
            SET is_read = TRUE
            WHERE user_id = $1 AND project_id = $2 AND type = 'MEETING_READY' AND is_read = FALSE;
            """,
            client_id,
            p_uuid
        )

        # 3. Create fresh notification for the client
        row = await connection.fetchrow(
            """
            INSERT INTO notifications (
                id,
                user_id,
                title,
                message,
                type,
                project_id,
                is_read,
                created_at
            )
            VALUES (
                gen_random_uuid(),
                $1,
                'The Meeting is Ready',
                $2,
                'MEETING_READY',
                $3,
                FALSE,
                now()
            )
            RETURNING id, user_id, title, message, type, project_id, is_read, created_at;
            """,
            client_id,
            f"{sender_name} has started the live AI requirements meeting for '{proj_name}'. Click here to enter the room.",
            p_uuid
        )

        notif_dict = {
            "id": str(row["id"]),
            "user_id": str(row["user_id"]),
            "title": row["title"],
            "message": row["message"],
            "type": row["type"],
            "project_id": str(row["project_id"]),
            "room_name": target_room,
            "host_name": sender_name,
            "is_read": row["is_read"],
            "created_at": row["created_at"].isoformat() if hasattr(row["created_at"], "isoformat") else str(row["created_at"]),
        }

        # 4. Push real-time SSE notification
        await push_notification_to_user(str(client_id), notif_dict)

        return {
            "ok": True,
            **notif_dict
        }


async def notify_client_review_ready_service(project_id: str) -> Dict[str, Any]:
    if not project_id:
        return {"ok": False, "message": "Project ID is required"}

    try:
        target_uuid = uuid.UUID(str(project_id))
    except Exception:
        return {"ok": False, "message": "Invalid project UUID"}

    async with db.pool.acquire() as conn:
        project = await conn.fetchrow(
            "SELECT id, name, client_id FROM projects WHERE id = $1;",
            target_uuid,
        )
        if not project:
            m_row = await conn.fetchrow(
                "SELECT project_id FROM meetings WHERE id = $1;",
                target_uuid,
            )
            if m_row and m_row["project_id"]:
                project = await conn.fetchrow(
                    "SELECT id, name, client_id FROM projects WHERE id = $1;",
                    m_row["project_id"],
                )

        if not project or not project["client_id"]:
            return {"ok": False, "message": "Project or assigned client not found"}

        client_id = project["client_id"]
        proj_name = project["name"] or "Project"

        existing_notif = await conn.fetchrow(
            """
            SELECT id FROM notifications
            WHERE user_id = $1 AND project_id = $2 AND type = 'REVIEW_REQUIREMENTS' AND is_read = FALSE;
            """,
            client_id,
            project["id"],
        )
        if existing_notif:
            return {
                "ok": True,
                "message": "Review notification already exists",
                "id": str(existing_notif["id"]),
            }

        notif_row = await conn.fetchrow(
            """
            INSERT INTO notifications (
                id, user_id, title, message, type, project_id, is_read, created_at
            )
            VALUES (
                gen_random_uuid(), $1, 'Review Requirements', $2, 'REVIEW_REQUIREMENTS', $3, FALSE, now()
            )
            RETURNING id, user_id, title, message, type, project_id, is_read, created_at;
            """,
            client_id,
            f"Requirements for '{proj_name}' are ready for your review.",
            project["id"],
        )

        notif_dict = serialize_notification(notif_row)
        await push_notification_to_user(str(client_id), notif_dict)
        return {"ok": True, **notif_dict}


