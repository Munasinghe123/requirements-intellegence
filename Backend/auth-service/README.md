# ReqIntel — Auth Service

Standalone FastAPI authentication service handling user registration, login, and JWT verification against the shared Neon Postgres database.

## Endpoints

- `POST /register` — Register a new user
- `POST /login` — Authenticate and issue JWT access token
- `POST /auth/guest` — Start a guest session with a real guest user and JWT token
- `GET /auth/me` — Verify Bearer JWT and return current user claims
- `GET /health` — Service health check

## Run locally

```bash
cd Backend/auth-service
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8002 --reload
```
