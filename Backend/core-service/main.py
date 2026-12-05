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

from db.config import connect_db, close_db
from routes.project_routes import project_routes
from routes.search_routes import user_routes

try:
    from routes.livekit_routes import livekit_routes
    LIVEKIT_AVAILABLE = True
except Exception as e:
    print(f"[WARNING] livekit_routes failed to load: {e}")
    LIVEKIT_AVAILABLE = False


@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        await connect_db()
    except Exception as e:
        print(f"[WARNING] Core Service DB connection error: {e}")
    yield
    try:
        await close_db()
    except Exception:
        pass


app = FastAPI(title="ReqIntel — Core Service", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(project_routes)
app.include_router(user_routes)

if LIVEKIT_AVAILABLE:
    app.include_router(livekit_routes)


@app.get("/health")
async def health():
    import db.config as db_conf

    return {
        "ok": True,
        "service": "core-service",
        "version": "1.0.0",
        "db_connected": db_conf.pool is not None,
        "livekit": LIVEKIT_AVAILABLE,
    }


if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT_CORE_SERVICE", "8003"))
    uvicorn.run(app, host="0.0.0.0", port=port, reload=False)
