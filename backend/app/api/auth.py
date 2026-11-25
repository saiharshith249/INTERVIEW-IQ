from fastapi import APIRouter, Depends, HTTPException, status, Header
from typing import Optional
from sqlalchemy.orm import Session
from ..db.session import get_db
from ..models import User, CandidateProfile, AuditLog
from ..schemas.auth import UserLogin, UserSignup, DemoLogin, TokenResponse, ProfileUpdate
from ..services.auth_service import verify_password, get_password_hash, create_access_token, decode_access_token

router = APIRouter(prefix="/auth", tags=["Authentication"])

def get_current_user(authorization: Optional[str] = Header(None), db: Session = Depends(get_db)) -> User:
    if not authorization:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication credentials were not provided"
        )
    if not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authorization header format"
        )
    token = authorization.split(" ")[1]
    payload = decode_access_token(token)
    if not payload or "sub" not in payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired authentication token"
        )
    user = db.query(User).filter(User.email == payload["sub"].lower()).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User associated with token not found"
        )
    return user

@router.post("/signup", response_model=TokenResponse)
def signup(data: UserSignup, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == data.email.lower()).first()
    if existing:
        raise HTTPException(status_code=400, detail="User with this email already exists")

    new_user = User(
        email=data.email.lower(),
        hashed_password=get_password_hash(data.password),
        role="candidate"
    )
    db.add(new_user)
    db.flush()

    profile = CandidateProfile(
        user_id=new_user.id,
        full_name=data.full_name,
        target_role=data.target_role or "Full Stack Engineer",
        college=data.college or "Institute of Technology",
        skills=["JavaScript", "React", "HTML5", "CSS3", "Git"],
        readiness_score=72.0,
        technical_score=70.0,
        communication_score=75.0
    )
    db.add(profile)
    db.commit()

    token = create_access_token({"sub": new_user.email, "role": new_user.role, "id": new_user.id})
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": new_user.id,
            "email": new_user.email,
            "role": new_user.role,
            "name": profile.full_name,
            "targetRole": profile.target_role,
            "readinessScore": profile.readiness_score
        }
    }

@router.post("/login", response_model=TokenResponse)
def login(data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email.lower()).first()
    if not user or not verify_password(data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    profile = user.profile
    token = create_access_token({"sub": user.email, "role": user.role, "id": user.id})
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "role": user.role,
            "name": profile.full_name if profile else "Administrator",
            "targetRole": profile.target_role if profile else "All",
            "readinessScore": profile.readiness_score if profile else 90.0
        }
    }

@router.post("/demo-login", response_model=TokenResponse)
def demo_login(data: DemoLogin, db: Session = Depends(get_db)):
    if data.role == "admin":
        user = db.query(User).filter(User.role == "admin").first()
        if not user:
            user = User(email="admin@interviewiq.com", hashed_password=get_password_hash("Admin123!"), role="admin")
            db.add(user)
            db.commit()
        token = create_access_token({"sub": user.email, "role": "admin", "id": user.id})
        return {
            "access_token": token,
            "token_type": "bearer",
            "user": {
                "id": user.id,
                "email": user.email,
                "role": "admin",
                "name": "Dr. V. Ramanathan (Faculty Placement Review)",
                "targetRole": "Evaluator / Placement Console",
                "readinessScore": 95.0
            }
        }
    else:
        user = db.query(User).filter(User.email == "candidate@interviewiq.com").first()
        if not user:
            user = User(email="candidate@interviewiq.com", hashed_password=get_password_hash("Demo123!"), role="candidate")
            db.add(user)
            db.flush()
            profile = CandidateProfile(
                user_id=user.id,
                full_name="Rahul Sharma",
                target_role="Full Stack Engineer",
                skills=["React", "Node.js", "JavaScript", "SQL", "REST APIs", "Git"]
            )
            db.add(profile)
            db.commit()

        profile = user.profile
        token = create_access_token({"sub": user.email, "role": "candidate", "id": user.id})
        return {
            "access_token": token,
            "token_type": "bearer",
            "user": {
                "id": user.id,
                "email": user.email,
                "role": "candidate",
                "name": profile.full_name if profile else "Rahul Sharma",
                "targetRole": profile.target_role if profile else "Full Stack Engineer",
                "readinessScore": profile.readiness_score if profile else 78.0,
                "technicalScore": profile.technical_score if profile else 76.0,
                "communicationScore": profile.communication_score if profile else 82.0,
                "skills": profile.skills if profile else []
            }
        }

@router.get("/me")
def get_current_user_profile(user: User = Depends(get_current_user)):
    profile = user.profile
    return {
        "id": user.id,
        "email": user.email,
        "role": user.role,
        "name": profile.full_name if profile else ("Administrator" if user.role == "admin" else "Candidate"),
        "targetRole": profile.target_role if profile else "Full Stack Engineer",
        "degree": profile.degree if profile else "B.Tech Computer Science",
        "college": profile.college if profile else "Institute of Technology",
        "skills": profile.skills if profile else [],
        "readinessScore": profile.readiness_score if profile else 78.0,
        "technicalScore": profile.technical_score if profile else 76.0,
        "communicationScore": profile.communication_score if profile else 82.0
    }

@router.put("/profile")
def update_profile(data: ProfileUpdate, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = user.profile
    if not profile:
        profile = CandidateProfile(
            user_id=user.id,
            full_name=user.email.split("@")[0],
            target_role=data.target_role or "Full Stack Engineer"
        )
        db.add(profile)
        db.flush()
    if data.full_name:
        profile.full_name = data.full_name
    if data.target_role:
        profile.target_role = data.target_role
    if data.skills is not None:
        profile.skills = data.skills
    if data.college:
        profile.college = data.college
    if data.degree:
        profile.degree = data.degree
    db.commit()
    return {"message": "Profile updated successfully", "skills": profile.skills}
