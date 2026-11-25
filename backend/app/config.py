import os
from pathlib import Path
from pydantic import BaseModel

BACKEND_DIR = Path(__file__).resolve().parent.parent
DB_PATH = BACKEND_DIR / "interview_iq.db"
DEFAULT_DB_URL = f"sqlite:///{DB_PATH.as_posix()}"

class Settings(BaseModel):
    APP_NAME: str = "Interview IQ API"
    APP_VERSION: str = "2.0.0"
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")
    DATABASE_URL: str = os.getenv("DATABASE_URL", DEFAULT_DB_URL)
    JWT_SECRET_KEY: str = os.getenv("JWT_SECRET_KEY", "interview-iq-secret-key-super-secure-2026")
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours
    LLM_PROVIDER: str = os.getenv("LLM_PROVIDER", "auto")  # "auto", "gemini", "openai", "heuristic"
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    NLP_MODEL_TYPE: str = os.getenv("NLP_MODEL_TYPE", "hybrid_semantic")  # "tfidf", "hybrid_semantic", "transformer"
    CORS_ORIGINS: list = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "*"
    ]

settings = Settings()
