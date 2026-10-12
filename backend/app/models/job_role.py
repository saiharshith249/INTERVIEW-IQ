from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey, JSON
from sqlalchemy.orm import relationship
from ..db.session import Base

class Skill(Base):
    __tablename__ = "skills"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, index=True, nullable=False)
    category = Column(String(50), default="Technical")  # "Technical", "Framework", "Database", "DevOps", "Soft"
    demand_weight = Column(Float, default=1.0)

class JobRole(Base):
    __tablename__ = "job_roles"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), unique=True, index=True, nullable=False)
    slug = Column(String(100), unique=True, index=True, nullable=False)
    description = Column(Text, nullable=True)
    avg_salary = Column(String(100), default="$90k - $125k")
    industry_demand = Column(String(50), default="High")
    benchmark_readiness = Column(Float, default=85.0)
    required_skills = Column(JSON, default=list)  # list of skill objects or names

    requirements = relationship("JobRoleRequirement", back_populates="job_role")
    interviews = relationship("Interview", back_populates="job_role")
    questions = relationship("InterviewQuestion", back_populates="job_role")

class JobRoleRequirement(Base):
    __tablename__ = "job_role_requirements"

    id = Column(Integer, primary_key=True, index=True)
    job_role_id = Column(Integer, ForeignKey("job_roles.id"), nullable=False)
    skill_name = Column(String(100), nullable=False)
    category = Column(String(50), default="Technical")
    importance = Column(String(50), default="Required")  # "Required", "Preferred", "Optional"
    min_proficiency = Column(Float, default=75.0)

    job_role = relationship("JobRole", back_populates="requirements")
