from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from ..db.session import Base

class InterviewQuestion(Base):
    __tablename__ = "interview_questions"

    id = Column(Integer, primary_key=True, index=True)
    job_role_id = Column(Integer, ForeignKey("job_roles.id"), nullable=True)
    category = Column(String(50), default="Technical")
    difficulty = Column(String(50), default="Medium")
    question_text = Column(Text, nullable=False)
    expected_concepts = Column(JSON, default=list)
    reference_answer = Column(Text, nullable=True)
    rubric_criteria = Column(JSON, default=dict)

    job_role = relationship("JobRole", back_populates="questions")
    responses = relationship("InterviewResponse", back_populates="question")

class Interview(Base):
    __tablename__ = "interviews"

    id = Column(String(100), primary_key=True, index=True)  # unique string id like "intv-17290..."
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    job_role_id = Column(Integer, ForeignKey("job_roles.id"), nullable=True)
    target_role = Column(String(100), default="Full Stack Engineer")
    experience_level = Column(String(50), default="Fresher")
    interview_type = Column(String(50), default="Technical")
    difficulty = Column(String(50), default="Medium")
    question_count = Column(Integer, default=5)
    mode = Column(String(50), default="video")
    avatar_persona = Column(String(100), default="Dr. Sarah Lin")
    status = Column(String(50), default="in_progress")  # "in_progress", "completed", "aborted"
    overall_score = Column(Float, default=0.0)
    technical_score = Column(Float, default=0.0)
    communication_score = Column(Float, default=0.0)
    relevance_score = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)
    completed_at = Column(DateTime, nullable=True)

    user = relationship("User", back_populates="interviews")
    job_role = relationship("JobRole", back_populates="interviews")
    responses = relationship("InterviewResponse", back_populates="interview", cascade="all, delete-orphan")
    report = relationship("InterviewReport", back_populates="interview", uselist=False, cascade="all, delete-orphan")

class InterviewResponse(Base):
    __tablename__ = "interview_responses"

    id = Column(Integer, primary_key=True, index=True)
    interview_id = Column(String(100), ForeignKey("interviews.id"), nullable=False)
    question_id = Column(Integer, ForeignKey("interview_questions.id"), nullable=True)
    question_text = Column(Text, nullable=False)
    user_answer = Column(Text, nullable=False)
    question_order = Column(Integer, default=1)
    audio_duration_seconds = Column(Float, default=0.0)
    words_per_minute = Column(Float, default=0.0)
    filler_word_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

    interview = relationship("Interview", back_populates="responses")
    question = relationship("InterviewQuestion", back_populates="responses")
    transcript = relationship("Transcript", back_populates="response", uselist=False, cascade="all, delete-orphan")
    analysis = relationship("AnalysisResult", back_populates="response", uselist=False, cascade="all, delete-orphan")

class Transcript(Base):
    __tablename__ = "transcripts"

    id = Column(Integer, primary_key=True, index=True)
    response_id = Column(Integer, ForeignKey("interview_responses.id"), nullable=False)
    raw_transcript = Column(Text, nullable=False)
    speech_features = Column(JSON, default=dict)
    created_at = Column(DateTime, default=datetime.utcnow)

    response = relationship("InterviewResponse", back_populates="transcript")
