from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Optional
from ..db.session import get_db
from ..models import User, Resume, CandidateProfile
from ..services.resume_parser import resume_parser

router = APIRouter(prefix="/resumes", tags=["Resumes"])

@router.post("/upload")
async def upload_resume(
    file: Optional[UploadFile] = File(None),
    raw_text: Optional[str] = Form(None),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.email == "candidate@interviewiq.com").first()
    if not user:
        raise HTTPException(status_code=404, detail="Candidate not found")

    extracted_text = ""
    filename = "pasted_text.txt"

    if file:
        filename = file.filename
        content = await file.read()
        if filename.lower().endswith(".pdf"):
            try:
                extracted_text = resume_parser.extract_text_from_pdf(content)
            except Exception as e:
                raise HTTPException(status_code=400, detail=f"PDF extraction error: {str(e)}")
        else:
            try:
                extracted_text = content.decode("utf-8")
            except Exception:
                extracted_text = str(content)
    elif raw_text:
        extracted_text = raw_text
    else:
        raise HTTPException(status_code=400, detail="Please upload a PDF file or provide resume text.")

    if not extracted_text.strip():
        raise HTTPException(status_code=400, detail="No readable text extracted from document.")

    parsed = resume_parser.parse_resume_content(extracted_text)

    # Persist in Resumes table
    resume_record = Resume(
        user_id=user.id,
        filename=filename,
        raw_text=extracted_text[:4000],
        extracted_name=parsed["name"],
        extracted_email=parsed["email"],
        extracted_degree=parsed["degree"],
        extracted_skills=parsed["skills"],
        extracted_experience=parsed["projects"]
    )
    db.add(resume_record)
    db.commit()

    return {
        "status": "success",
        "resume_id": resume_record.id,
        "filename": filename,
        "parsed_entities": parsed,
        "note": "Extracted entities are ready for candidate review. Profile was not automatically overwritten."
    }

@router.post("/confirm-skills")
def confirm_extracted_skills(
    skills: list,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.email == "candidate@interviewiq.com").first()
    if not user or not user.profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    current_skills = set(user.profile.skills or [])
    new_skills = set(skills)
    updated = list(current_skills.union(new_skills))
    
    user.profile.skills = updated
    db.commit()

    return {
        "message": "Candidate skills confirmed and updated successfully",
        "updated_skills": updated
    }
