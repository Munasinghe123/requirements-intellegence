import os
from pathlib import Path
import asyncpg
from dotenv import load_dotenv

_here = Path(__file__).resolve()
for _parent in [_here.parent, _here.parents[1], _here.parents[2], _here.parents[3]]:
    _env_file = _parent / ".env"
    if _env_file.exists():
        load_dotenv(_env_file)
load_dotenv()

CONNECTION_STRING = os.getenv("CONNECTION_STRING") or os.getenv("NEON_DATABASE_URL")

pool = None


async def connect_db():
    global pool
    pool = await asyncpg.create_pool(CONNECTION_STRING)


async def close_db():
    global pool
    if pool:
        await pool.close()
        pool = None
