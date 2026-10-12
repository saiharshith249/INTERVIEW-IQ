from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models import User, CareerRecommendation
from ..services.recommendation_service import recommendation_service

router = APIRouter(prefix="/careers", tags=["Career Recommendations"])

@router.get("/recommendations")
def get_career_recommendations(db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == "candidate@interviewiq.com").first()
    candidate_skills = user.profile.skills if (user and user.profile) else [
        "React", "Node.js", "JavaScript", "SQL", "REST APIs", "Git"
    ]
    interview_score = user.profile.readiness_score if (user and user.profile) else 78.0

    recommendations = recommendation_service.get_recommendations(
        candidate_skills=candidate_skills,
        interview_score=interview_score,
        experience_level="Fresher"
    )

    # Persist top recommendation
    if user and user.profile and recommendations:
        top_rec = recommendations[0]
        rec_record = CareerRecommendation(
            candidate_id=user.profile.id,
            job_role_title=top_rec["title"],
            suitability_score=top_rec["suitability_score"],
            matching_skills=top_rec["matching_skills"],
            missing_skills=top_rec["missing_skills"],
            reasoning=top_rec["reasoning"]
        )
        db.add(rec_record)
        db.commit()

    return recommendations
