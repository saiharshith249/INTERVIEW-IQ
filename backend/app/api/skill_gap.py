from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models import User, SkillGapResult
from ..services.skill_gap_service import skill_gap_service

router = APIRouter(prefix="/skills", tags=["Skill Gap Analysis"])

@router.get("/gap-analysis")
def get_skill_gap(
    target_role: str = Query("Full Stack Engineer"),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.email == "candidate@interviewiq.com").first()
    candidate_skills = user.profile.skills if (user and user.profile) else [
        "React", "Node.js", "JavaScript", "SQL", "REST APIs", "Git"
    ]

    gap_data = skill_gap_service.calculate_gap(
        candidate_skills=candidate_skills,
        target_role=target_role
    )

    # Persist or log skill gap result if profile available
    if user and user.profile:
        result_record = SkillGapResult(
            candidate_id=user.profile.id,
            target_role=target_role,
            matching_skills=gap_data["matching_skills"],
            missing_skills=gap_data["missing_skills"],
            gap_percentage=gap_data["gap_percentage"],
            priority_learning_areas=gap_data["priority_learning_areas"]
        )
        db.add(result_record)
        db.commit()

    return gap_data
