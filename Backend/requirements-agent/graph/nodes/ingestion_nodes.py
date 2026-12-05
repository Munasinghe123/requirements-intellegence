from graph.state import GraphState
from modules.ingestion.speech_enhancement import enhance_speech
from modules.ingestion.transcribe import transcribe_audio
from modules.ingestion.diarize import diarize_audio
from modules.ingestion.speaker_alignment import align_speakers
from modules.ingestion.identify_speakers import identify_speakers
from modules.ingestion.clean_transcript import clean_transcript
from modules.ingestion.read_document import read_document


def speech_enhancement_node(state: GraphState):
    enhanced_audio_path = enhance_speech(state["audio_path"])
    print("enhanced")
    return {"audio_path": enhanced_audio_path}


def transcribe_node(state: GraphState):
    transcript_segments = transcribe_audio(state["audio_path"])
    print("transcribed")
    return {"transcript_segments": transcript_segments}


def diarization_node(state: GraphState):
    speaker_segments = diarize_audio(
        state["audio_path"],
        transcript_segments=state.get("transcript_segments"),
    )
    print("diarized")
    return {"speaker_segments": speaker_segments}


def speaker_alignment_node(state: GraphState):
    transcript = align_speakers(
        state["transcript_segments"],
        state["speaker_segments"],
    )
    print("aligned")
    return {"transcript": transcript}


def role_identification_node(state: GraphState):
    speaker_roles = identify_speakers(state["transcript"])
    print("roles identified", speaker_roles)
    return {"speaker_roles": speaker_roles}


def transcript_cleaning_node(state: GraphState):
    print("========== RAW TRANSCRIPT ==========")
    print(state["transcript"])
    cleaned_transcript = clean_transcript(state["transcript"], state["speaker_roles"])
    print("========== CLEAN TRANSCRIPT ==========")
    print(cleaned_transcript)
    return {"transcript": cleaned_transcript}


def document_node(state: GraphState):
    text = read_document(state["document_path"])
    return {"transcript": text}
