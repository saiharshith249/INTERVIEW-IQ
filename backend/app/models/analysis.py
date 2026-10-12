from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from ..db.session import Base

class AnalysisResult(Base):
    __tablename__ = "analysis_results"

    id = Column(Integer, primary_key=True, index=True)
    response_id = Column(Integer, ForeignKey("interview_responses.id"), nullable=False)
    relevance_score = Column(Float, default=0.0)
    technical_accuracy_score = Column(Float, default=0.0)
    communication_score = Column(Float, default=0.0)
    sentiment = Column(String(50), default="Confident")
    feedback_strengths = Column(JSON, default=list)
    feedback_improvements = Column(JSON, default=list)
    detected_concepts = Column(JSON, default=list)
    missing_concepts = Column(JSON, default=list)
    follow_up_prompt = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    response = relationship("InterviewResponse", back_populates="analysis")

class InterviewReport(Base):
    __tablename__ = "interview_reports"

    id = Column(Integer, primary_key=True, index=True)
    interview_id = Column(String(100), ForeignKey("interviews.id"), unique=True, nullable=False)
    overall_readiness = Column(Float, default=0.0)
    technical_score = Column(Float, default=0.0)
    communication_score = Column(Float, default=0.0)
    relevance_score = Column(Float, default=0.0)
    speech_wpm = Column(Float, default=125.0)
    speech_fluency = Column(Float, default=85.0)
    summary_strengths = Column(JSON, default=list)
    summary_improvements = Column(JSON, default=list)
    recommended_next_steps = Column(JSON, default=list)
    created_at = Column(DateTime, default=datetime.utcnow)

    interview = relationship("Interview", back_populates="report")

class SkillGapResult(Base):
    __tablename__ = "skill_gap_results"

    id = Column(Integer, primary_key=True, index=True)
    candidate_id = Column(Integer, ForeignKey("candidate_profiles.id"), nullable=False)
    target_role = Column(String(100), nullable=False)
    matching_skills = Column(JSON, default=list)
    missing_skills = Column(JSON, default=list)
    gap_percentage = Column(Float, default=0.0)
    priority_learning_areas = Column(JSON, default=list)
    created_at = Column(DateTime, default=datetime.utcnow)

class CareerRecommendation(Base):
    __tablename__ = "career_recommendations"

    id = Column(Integer, primary_key=True, index=True)
    candidate_id = Column(Integer, ForeignKey("candidate_profiles.id"), nullable=False)
    job_role_title = Column(String(100), nullable=False)
    suitability_score = Column(Float, default=0.0)
    matching_skills = Column(JSON, default=list)
    missing_skills = Column(JSON, default=list)
    reasoning = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
