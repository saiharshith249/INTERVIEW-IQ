from typing import Optional, List, Dict, Any
from pydantic import BaseModel

class InterviewCreate(BaseModel):
    target_role: str = "Full Stack Engineer"
    experience_level: str = "Fresher"
    interview_type: str = "Technical"
    difficulty: str = "Medium"
    question_count: int = 5
    mode: str = "video"
    avatar_persona: str = "Dr. Sarah Lin"

class QuestionOut(BaseModel):
    id: int
    category: str
    difficulty: str
    question_text: str
    expected_concepts: List[str]
    reference_answer: Optional[str] = None

class ResponseSubmit(BaseModel):
    question_id: int
    question_text: str
    user_answer: str
    question_order: int = 1
    audio_duration_seconds: Optional[float] = 0.0
    video_frame_base64: Optional[str] = None

class InterviewOut(BaseModel):
    id: str
    target_role: str
    experience_level: str
    interview_type: str
    difficulty: str
    question_count: int
    mode: str
    avatar_persona: str
    status: str
    created_at: Any
    overall_score: float
    technical_score: float
    communication_score: float
    relevance_score: float

class InterviewReportOut(BaseModel):
    interview_id: str
    target_role: str
    overall_readiness: float
    technical_score: float
    communication_score: float
    relevance_score: float
    speech_wpm: float
    speech_fluency: float
    summary_strengths: List[str]
    summary_improvements: List[str]
    recommended_next_steps: List[str]
    question_reviews: List[Dict[str, Any]]
