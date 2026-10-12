from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from ..db.session import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role = Column(String(50), default="candidate")  # "candidate" or "admin"
    is_active = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    profile = relationship("CandidateProfile", back_populates="user", uselist=False)
    interviews = relationship("Interview", back_populates="user")
    resumes = relationship("Resume", back_populates="user")

class CandidateProfile(Base):
    __tablename__ = "candidate_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    full_name = Column(String(255), nullable=False)
    target_role = Column(String(100), default="Full Stack Engineer")
    experience_level = Column(String(50), default="Fresher / Entry-Level")
    degree = Column(String(100), default="B.Tech Computer Science")
    college = Column(String(200), default="Institute of Technology")
    grad_year = Column(Integer, default=2026)
    readiness_score = Column(Float, default=78.0)
    technical_score = Column(Float, default=76.0)
    communication_score = Column(Float, default=82.0)
    skills = Column(JSON, default=list)  # list of skill strings
    bio = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="profile")
