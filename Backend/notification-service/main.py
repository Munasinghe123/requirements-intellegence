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
from routes.notification_routes import notification_routes


@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        await connect_db()
        import db.config as db_conf
        if db_conf.pool:
            async with db_conf.pool.acquire() as conn:
                await conn.execute("""
                    CREATE TABLE IF NOT EXISTS notifications (
                        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                        title TEXT NOT NULL,
                        message TEXT NOT NULL,
                        type TEXT NOT NULL DEFAULT 'PROJECT_ASSIGNED',
                        project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
                        is_read BOOLEAN NOT NULL DEFAULT FALSE,
                        created_at TIMESTAMPTZ DEFAULT now()
                    );
                    CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
                    CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at DESC);
                """)
    except Exception as e:
        print(f"[WARNING] Notification Service DB connection/migration error: {e}")
    yield
    try:
        await close_db()
    except Exception:
        pass


app = FastAPI(title="ReqIntel - Notification Service", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(notification_routes)


@app.get("/health")
async def health():
    import db.config as db_conf

    return {
        "ok": True,
        "service": "notification-service",
        "version": "1.0.0",
        "db_connected": db_conf.pool is not None,
    }


if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT_NOTIFICATION_SERVICE", "8004"))
    uvicorn.run(app, host="0.0.0.0", port=port, reload=False)
