# ReqIntel - Core Platform Service

Lightweight FastAPI service handling non-AI workspace functionality:

- **Projects** (`/projects`, `/projects/{project_id}/client`, `/projects/user/{user_id}`)
- **User Search** (`/users/search`)
- **LiveKit WebRTC Tokens** (`/test/livekit-token`)

Notifications & SSE live in [`notification-service`](../notification-service) (port `8004`).

## Run locally

```bash
cd Backend/core-service
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8003 --reload
```
