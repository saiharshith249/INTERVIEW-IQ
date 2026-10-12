import pytest
from fastapi.testclient import TestClient
from backend.app.main import app
from backend.app.services.nlp_service import nlp_service
from backend.app.services.speech_service import speech_service
from backend.app.services.visual_service import visual_service
from backend.app.services.skill_gap_service import skill_gap_service
from backend.app.services.recommendation_service import recommendation_service
from backend.app.services.resume_parser import resume_parser

from backend.app.db.session import SessionLocal
from backend.app.db.init_db import init_db

@pytest.fixture(autouse=True, scope="session")
def setup_test_database():
    db = SessionLocal()
    init_db(db)
    db.close()

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "Multi-Modal" in data["service"]

def test_nlp_service_analysis():
    question = "Explain how the Virtual DOM in React works."
    expected = ["Virtual DOM", "Reconciliation", "Diffing Algorithm"]
    user_answer = (
        "The Virtual DOM is an in-memory representation of the real DOM elements. "
        "When state changes occur, React runs a heuristic diffing algorithm during reconciliation "
        "to compute minimal patch updates before committing them to the browser DOM."
    )
    result = nlp_service.analyze_answer(user_answer, question, expected)
    assert result["relevance_score"] >= 75.0
    assert result["technical_accuracy_score"] >= 75.0
    assert "Virtual DOM" in result["detected_concepts"]
    assert "Reconciliation" in result["detected_concepts"]
    assert len(result["feedback_strengths"]) > 0

def test_speech_service_metrics():
    transcript = "Um, so basically, we use Redis for distributed caching, uh, to reduce SQL query latency."
    result = speech_service.analyze_speech(transcript, audio_duration_seconds=5.0)
    assert result["word_count"] > 10
    assert result["words_per_minute"] > 100
    assert result["filler_word_count"] >= 3
    assert "um" in result["filler_breakdown"]
    assert "basically" in result["filler_breakdown"]

def test_visual_service_ethical_guardrails():
    # Audio/text mode (video disabled)
    result = visual_service.analyze_frame_data(video_enabled=False)
    assert result["video_enabled"] is False
    assert "omitted" in result["message"]

    # Video enabled
    result_video = visual_service.analyze_frame_data(video_enabled=True)
    assert result_video["video_enabled"] is True
    assert "Ethical AI Disclosure" in result_video["ethical_notice"]

def test_skill_gap_service():
    skills = ["React", "JavaScript", "SQL", "Git"]
    result = skill_gap_service.calculate_gap(skills, "Full Stack Engineer")
    assert result["target_role"] == "Full Stack Engineer"
    assert result["matching_count"] >= 3
    assert len(result["missing_skills"]) > 0
    assert len(result["priority_learning_areas"]) > 0

def test_career_recommendations():
    skills = ["React", "Node.js", "JavaScript", "SQL", "Docker"]
    recs = recommendation_service.get_recommendations(skills, interview_score=85.0)
    assert len(recs) == 5
    assert recs[0]["suitability_score"] >= 68.0
    assert "React" in recs[0]["matching_skills"]

def test_resume_parser_entity_extraction():
    sample_text = """
    Rahul Sharma
    rahul.sharma@example.com | +91 9876543210
    Education: B.Tech Computer Science from Delhi Technological University, 2026.
    Experience: 1 year intern building web apps.
    Technical Skills: React, Node.js, JavaScript, Python, PostgreSQL, Docker, Git, REST APIs.
    Projects: E-Commerce Microservices Platform with Redis cache.
    """
    parsed = resume_parser.parse_resume_content(sample_text)
    assert parsed["email"] == "rahul.sharma@example.com"
    assert "React" in parsed["skills"]
    assert "PostgreSQL" in parsed["skills"]
    assert "Docker" in parsed["skills"]

def test_api_auth_demo_login():
    resp_cand = client.post("/api/v1/auth/demo-login", json={"role": "candidate"})
    assert resp_cand.status_code == 200
    data_cand = resp_cand.json()
    assert "access_token" in data_cand
    assert data_cand["user"]["role"] == "candidate"

    resp_admin = client.post("/api/v1/auth/demo-login", json={"role": "admin"})
    assert resp_admin.status_code == 200
    data_admin = resp_admin.json()
    assert data_admin["user"]["role"] == "admin"

def test_api_interview_lifecycle():
    # 1. Create interview
    create_resp = client.post("/api/v1/interviews/create", json={
        "target_role": "Full Stack Engineer",
        "experience_level": "Fresher",
        "interview_type": "Technical",
        "difficulty": "Medium",
        "question_count": 5,
        "mode": "text",
        "avatar_persona": "Dr. Sarah Lin"
    })
    assert create_resp.status_code == 200
    session_data = create_resp.json()
    session_id = session_data["session_id"]
    questions = session_data["questions"]
    assert len(questions) > 0

    # 2. Submit response to question 1
    q1 = questions[0]
    submit_resp = client.post(f"/api/v1/interviews/{session_id}/response", json={
        "question_id": q1["id"],
        "question_text": q1["question_text"],
        "user_answer": "We separate concerns using Virtual DOM diffing and stateful batching to minimize reflows.",
        "question_order": 1,
        "audio_duration_seconds": 6.5
    })
    assert submit_resp.status_code == 200
    submit_data = submit_resp.json()
    assert "nlp_analysis" in submit_data
    assert "speech_analysis" in submit_data

    # 3. Complete interview
    complete_resp = client.post(f"/api/v1/interviews/{session_id}/complete")
    assert complete_resp.status_code == 200
    complete_data = complete_resp.json()
    assert complete_data["status"] == "completed"
    assert complete_data["overall_score"] > 0

    # 4. Fetch Report
    report_resp = client.get(f"/api/v1/reports/{session_id}")
    assert report_resp.status_code == 200
    report_data = report_resp.json()
    assert report_data["interview_id"] == session_id
    assert len(report_data["question_reviews"]) >= 1

def test_api_admin_stats_and_questions():
    stats_resp = client.get("/api/v1/admin/stats")
    assert stats_resp.status_code == 200
    stats = stats_resp.json()
    assert stats["total_candidates"] >= 142

    cand_resp = client.get("/api/v1/admin/candidates")
    assert cand_resp.status_code == 200
    assert len(cand_resp.json()) >= 4

    add_q_resp = client.post("/api/v1/admin/questions", json={
        "category": "Cloud Architecture",
        "difficulty": "Hard",
        "question_text": "How do you design a multi-region active-active database replication topology?",
        "expected_concepts": ["Conflict Resolution", "Quorum", "CRDT", "Latency", "Eventual Consistency"],
        "role_slug": "backend"
    })
    assert add_q_resp.status_code == 200
    assert "question_id" in add_q_resp.json()
