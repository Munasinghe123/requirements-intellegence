# ReqIntel — Notification Service

Standalone FastAPI real-time notification and Server-Sent Events (SSE) service backed by Neon Postgres.

## Endpoints

- `GET /notifications/user/{user_id}` — Fetch user notifications and unread count
- `GET /notifications/stream/{user_id}` — Real-time SSE notification stream
- `POST /notifications` — Create and push a notification
- `PATCH /notifications/{notification_id}/read` — Mark notification as read
- `POST /notifications/user/{user_id}/read-all` — Mark all user notifications as read
- `POST /notifications/project/{project_id}/meeting-ready` — Notify client that live meeting is ready
- `POST /notifications/project/{project_id}/review-ready` — Notify client that extracted requirements are ready for review
- `POST /notifications/project/{project_id}/client-reviewed` — Notify product owner that client review is complete
- `GET /health` — Service health check

## Run locally

```bash
cd Backend/notification-service
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8004 --reload
```
