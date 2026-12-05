
from fastapi import HTTPException
from modules.ingestion.audio_handler import handle_audio_upload
from modules.ingestion.document_handler import handle_document_upload

audio_extensions = (".mp3", ".wav", ".m4a")

document_extensions = (".pdf", ".txt", ".docx", ".md")


async def process_source(file, project_id=None):

    filename = (file.filename or "").lower()

    if filename.endswith(audio_extensions):
        return await handle_audio_upload(file, project_id=project_id)

    elif filename.endswith(document_extensions):
        return await handle_document_upload(file, project_id=project_id)

    else:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Please upload audio (.mp3, .wav, .m4a) or document (.pdf, .txt, .docx, .md) files.",
        )