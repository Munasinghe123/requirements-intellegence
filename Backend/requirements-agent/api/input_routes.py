from typing import Optional
from fastapi import APIRouter, UploadFile, File, Form
from modules.ingestion.source_processor import process_source

router = APIRouter()


@router.post("/extract-requirements")
async def extract_requirements(
    file: UploadFile = File(...),
    projectId: Optional[str] = Form(None),
):
    return await process_source(file, project_id=projectId)
