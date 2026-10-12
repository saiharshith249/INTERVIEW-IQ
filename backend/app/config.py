import os
from pydantic import BaseModel

class Settings(BaseModel):
    APP_NAME: str = "Interview IQ API"
    APP_VERSION: str = "2.0.0"
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./backend/interview_iq.db")
    JWT_SECRET_KEY: str = os.getenv("JWT_SECRET_KEY", "interview-iq-secret-key-super-secure-2026")
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours
    CORS_ORIGINS: list = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "*"
    ]

settings = Settings()
