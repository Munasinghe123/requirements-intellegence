from fastapi import APIRouter
from pydantic import BaseModel
from modules.refinement.approve_handler import approve_endpoint

approve_routes = APIRouter()


class ApproveRequest(BaseModel):
    meeting_id: str


@approve_routes.post("/approve-reqs")
async def approve_requirements(req: ApproveRequest):
    return await approve_endpoint(req)
