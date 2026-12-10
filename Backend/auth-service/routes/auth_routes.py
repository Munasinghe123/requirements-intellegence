from fastapi import APIRouter, Depends
from pydantic import BaseModel

from routes.auth_dependency import get_current_user
from services.auth_service import register_ba, login_user, login_guest_user

auth_routes = APIRouter()


class BARegisterRequest(BaseModel):
    email: str
    name: str
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


@auth_routes.post("/register")
async def register_ba_route(data: BARegisterRequest):
    return await register_ba(
        data.email,
        data.name,
        data.password,
    )


@auth_routes.post("/login")
async def login_route(data: LoginRequest):
    return await login_user(
        data.email,
        data.password,
    )


@auth_routes.post("/auth/guest")
async def guest_login_route():
    return await login_guest_user()


@auth_routes.get("/auth/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    return {"user": current_user}
