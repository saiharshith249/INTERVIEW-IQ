from typing import Optional, List
from pydantic import BaseModel

class UserSignup(BaseModel):
    email: str
    password: str
    full_name: str
    target_role: Optional[str] = "Full Stack Engineer"
    college: Optional[str] = "Institute of Technology"

class UserLogin(BaseModel):
    email: str
    password: str

class DemoLogin(BaseModel):
    role: str = "candidate"  # "candidate" or "admin"

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict

class ProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    target_role: Optional[str] = None
    experience_level: Optional[str] = None
    degree: Optional[str] = None
    college: Optional[str] = None
    skills: Optional[List[str]] = None
    bio: Optional[str] = None
