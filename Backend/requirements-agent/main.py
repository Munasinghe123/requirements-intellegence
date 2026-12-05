import os
from pathlib import Path
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Load root .env before importing modules that read os.getenv() at import time
_here = Path(__file__).resolve()
for _parent in [_here.parent, _here.parents[1], _here.parents[2]]:
    _env_file = _parent / ".env"
    if _env_file.exists():
        load_dotenv(_env_file)
load_dotenv()


# Core DB config
try:
    from core.db import connect_db, close_db
    DB_AVAILABLE = True
except Exception as e:
    print(f"[WARNING] DB config failed to load: {e}")
    DB_AVAILABLE = False

# Approve routes
try:
    from api.approve_routes import approve_routes
    APPROVE_AVAILABLE = True
except Exception as e:
    print(f"[WARNING] approve_routes failed to load: {e}")
    APPROVE_AVAILABLE = False

# Requirements Intelligence AI routes (ingestion, extraction, refinement, HITL, live meeting AI)
try:
    from api.input_routes import router as input_routes
    from api.requirements_routes import refine_routes as requirements_routes
    from api.hitl_meeting_routes import meeting_routes
    from api.hitl_qa_routes import qa_routes
    from api.live_meeting_routes import live_meeting_routes
    AI_AVAILABLE = True
except Exception as e:
    print(f"[WARNING] AI routes failed to load: {e}")
    AI_AVAILABLE = False


@asynccontextmanager
async def lifespan(app: FastAPI):
    if DB_AVAILABLE:
        try:
            await connect_db()
        except Exception as e:
            print(f"[WARNING] DB connection error: {e}")
    yield
    if DB_AVAILABLE:
        try:
            await close_db()
        except Exception:
            pass


app = FastAPI(title="Requirements Intelligence Agent", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

if APPROVE_AVAILABLE:
    app.include_router(approve_routes)

if AI_AVAILABLE:
    app.include_router(input_routes)
    app.include_router(requirements_routes)
    app.include_router(meeting_routes)
    app.include_router(qa_routes)
    app.include_router(live_meeting_routes)


@app.get("/health")
async def health():
    return {
        "ok": True,
        "service": "requirements-agent",
        "version": "1.0.0",
        "modules": {
            "db": DB_AVAILABLE,
            "approve": APPROVE_AVAILABLE,
            "ai": AI_AVAILABLE,
        },
    }


if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT_REQUIREMENTS_AGENT", os.getenv("PORT_AGENT1", "8001")))
    uvicorn.run(app, host="0.0.0.0", port=port, reload=False)
