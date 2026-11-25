from fastapi import APIRouter, UploadFile, File, Form
from pydantic import BaseModel
from typing import Optional, List
from ..services.nlp_service import nlp_service
from ..services.speech_service import speech_service
from ..services.visual_service import visual_service

router = APIRouter(prefix="/analysis", tags=["AI & ML Analysis"])

class NLPRequest(BaseModel):
    user_answer: str
    question_text: str
    expected_concepts: Optional[List[str]] = None
    reference_answer: Optional[str] = None

class SpeechRequest(BaseModel):
    transcript: str
    audio_duration_seconds: Optional[float] = 0.0

class VisualRequest(BaseModel):
    frame_base64: Optional[str] = None
    video_enabled: Optional[bool] = True

@router.post("/nlp")
def analyze_nlp(data: NLPRequest):
    result = nlp_service.analyze_answer(
        user_answer=data.user_answer,
        question_text=data.question_text,
        expected_concepts=data.expected_concepts or [],
        reference_answer=data.reference_answer
    )
    return result

@router.post("/speech")
def analyze_speech(data: SpeechRequest):
    result = speech_service.analyze_speech(
        transcript=data.transcript,
        audio_duration_seconds=data.audio_duration_seconds or 0.0,
        is_audio_source=bool(data.audio_duration_seconds and data.audio_duration_seconds > 0)
    )
    return result

@router.post("/visual")
def analyze_visual(data: VisualRequest):
    result = visual_service.analyze_frame_data(
        frame_base64=data.frame_base64,
        video_enabled=data.video_enabled
    )
    return result

@router.post("/audio")
async def analyze_audio_upload(
    audio_file: UploadFile = File(...),
    transcript: Optional[str] = Form("")
):
    audio_bytes = await audio_file.read()
    filename = audio_file.filename or "recording.wav"

    result = speech_service.analyze_speech(
        transcript=transcript or "",
        audio_bytes=audio_bytes,
        filename=filename,
        is_audio_source=True
    )
    return {
        "status": "success",
        "filename": filename,
        "audio_bytes_size": len(audio_bytes),
        "speech_analysis": result
    }
