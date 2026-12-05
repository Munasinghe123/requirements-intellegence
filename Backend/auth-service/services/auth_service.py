import os
import secrets
import uuid
from datetime import datetime, timedelta, timezone

import db.config as db
from fastapi import HTTPException
from jose import jwt
from pwdlib import PasswordHash

password_hash = PasswordHash.recommended()

SECRET_KEY = os.getenv("JWT_SECRET")
ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
EXPIRE_MINUTES = int(os.getenv("JWT_EXPIRE_MINUTES", "10080"))


def create_access_token(user_id: str, role: str) -> str | None:
    if not SECRET_KEY:
        return None
    expire = datetime.now(timezone.utc) + timedelta(minutes=EXPIRE_MINUTES)
    payload = {
        "sub": str(user_id),
        "role": role,
        "exp": expire,
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


async def register_ba(email: str, name: str, password: str):
    email = email.strip().lower()
    name = name.strip()

    if not email:
        raise HTTPException(status_code=400, detail="Email is required")

    if not name:
        raise HTTPException(status_code=400, detail="Name is required")

    if len(password) < 8:
        raise HTTPException(
            status_code=400, detail="Password must be at least 8 characters"
        )

    if db.pool is None:
        raise HTTPException(status_code=503, detail="Database connection unavailable")

    hashed_password = password_hash.hash(password)
    user_id = uuid.uuid4()

    query = """
        INSERT INTO users (
            id,
            name,
            email,
            password_hash,
            role
        )
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (email) DO NOTHING
        RETURNING id, name, email, role;
    """

    async with db.pool.acquire() as connection:
        user = await connection.fetchrow(
            query,
            user_id,
            name,
            email,
            hashed_password,
            "USER",
        )

    if user is None:
        raise HTTPException(
            status_code=409, detail="A user with this email already exists"
        )

    return {
        "id": str(user["id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
    }


async def login_user(email: str, password: str):
    email = email.strip().lower()

    if db.pool is None:
        raise HTTPException(status_code=503, detail="Database connection unavailable")

    query = """
        SELECT id, name, email, password_hash, role
        FROM users
        WHERE email = $1
    """

    async with db.pool.acquire() as connection:
        user = await connection.fetchrow(query, email)

    if user is None:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    if not password_hash.verify(password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token(str(user["id"]), user["role"])

    response = {
        "user": {
            "id": str(user["id"]),
            "name": user["name"],
            "email": user["email"],
            "role": user["role"],
        }
    }
    if token:
        response["access_token"] = token
        response["token_type"] = "bearer"

    return response


GUEST_EMAIL = os.getenv("GUEST_USER_EMAIL", "guest@reqintel.app").strip().lower()
GUEST_NAME = os.getenv("GUEST_USER_NAME", "Guest User").strip()


async def login_guest_user():
    if db.pool is None:
        raise HTTPException(status_code=503, detail="Database connection unavailable")

    select_query = """
        SELECT id, name, email, role
        FROM users
        WHERE email = $1
    """

    insert_query = """
        INSERT INTO users (
            id,
            name,
            email,
            password_hash,
            role
        )
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (email) DO NOTHING
        RETURNING id, name, email, role;
    """

    async with db.pool.acquire() as connection:
        user = await connection.fetchrow(select_query, GUEST_EMAIL)

        if user is None:
            random_password_hash = password_hash.hash(secrets.token_urlsafe(32))
            user = await connection.fetchrow(
                insert_query,
                uuid.uuid4(),
                GUEST_NAME,
                GUEST_EMAIL,
                random_password_hash,
                "USER",
            )
            if user is None:
                user = await connection.fetchrow(select_query, GUEST_EMAIL)

    if user is None:
        raise HTTPException(status_code=500, detail="Failed to initialize guest session")

    token = create_access_token(str(user["id"]), user["role"])

    response = {
        "user": {
            "id": str(user["id"]),
            "name": user["name"],
            "email": user["email"],
            "role": user["role"],
            "is_guest": True,
        }
    }
    if token:
        response["access_token"] = token
        response["token_type"] = "bearer"

    return response
