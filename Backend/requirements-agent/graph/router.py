

def route_workflow(state):
    mode = state.get("mode")

    if mode == "audio_extract":
        return "transcribe"
    
    if mode == "document_extract":
        return "document"

    if mode in ("meeting_extract", "transcript_extract"):
        return "extract_evidence"

    return "extract_evidence"

    

