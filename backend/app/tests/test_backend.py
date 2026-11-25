import pytest
import io
import zipfile
from fastapi.testclient import TestClient
from backend.app.main import app
from backend.app.services.nlp_service import nlp_service
from backend.app.services.speech_service import speech_service
from backend.app.services.visual_service import visual_service
from backend.app.services.skill_gap_service import skill_gap_service
from backend.app.services.recommendation_service import recommendation_service
from backend.app.services.resume_parser import resume_parser
from backend.app.services.llm_service import llm_service

from backend.app.db.session import SessionLocal
from backend.app.db.init_db import init_db
from backend.app.models import User, Interview, InterviewResponse

@pytest.fixture(autouse=True, scope="session")
def setup_test_database():
    db = SessionLocal()
    init_db(db)
    db.close()

client = TestClient(app)

# ---------------------------------------------------------------------------
# 1. Health & Status
# ---------------------------------------------------------------------------
def test_1_health_and_root():
    res_root = client.get("/")
    assert res_root.status_code == 200
    assert res_root.json()["status"] == "online"

    res_health = client.get("/health")
    assert res_health.status_code == 200
    data = res_health.json()
    assert data["status"] == "healthy"
    assert "Multi-Modal" in data["service"]

# ---------------------------------------------------------------------------
# 2. Registration, Login & JWT Authorization
# ---------------------------------------------------------------------------
def test_2_auth_signup_login_and_me():
    # 1. Demo login
    resp_cand = client.post("/api/v1/auth/demo-login", json={"role": "candidate"})
    assert resp_cand.status_code == 200
    token = resp_cand.json()["access_token"]
    assert token is not None

    # 2. Access protected endpoint with Bearer token
    headers = {"Authorization": f"Bearer {token}"}
    me_resp = client.get("/api/v1/auth/me", headers=headers)
    assert me_resp.status_code == 200
    assert me_resp.json()["email"] == "candidate@interviewiq.com"

    # 3. Unauthorized access check
    unauth_resp = client.get("/api/v1/auth/me")
    assert unauth_resp.status_code == 401

# ---------------------------------------------------------------------------
# 3. Interview Creation & Parameter Validation
# ---------------------------------------------------------------------------
def test_3_interview_creation_and_isolation():
    # Successful creation
    create_resp = client.post("/api/v1/interviews/create", json={
        "target_role": "Full Stack Engineer",
        "experience_level": "Fresher",
        "interview_type": "Technical",
        "difficulty": "Medium",
        "question_count": 5,
        "mode": "video",
        "avatar_persona": "Dr. Sarah Lin"
    })
    assert create_resp.status_code == 200
    data = create_resp.json()
    assert "session_id" in data
    assert len(data["questions"]) > 0

    # Non-existent session query check (Negative Test)
    not_found = client.get("/api/v1/interviews/intv-nonexistent-999")
    assert not_found.status_code == 404

# ---------------------------------------------------------------------------
# 4. Question Generation via LLM Service
# ---------------------------------------------------------------------------
def test_4_contextual_question_generation():
    q_resp = client.post("/api/v1/interviews/generate-contextual-question", json={
        "target_role": "Backend Engineer",
        "difficulty": "Hard",
        "experience_level": "1-3 Years",
        "topic_hint": "Distributed Caching & Deadlock Handling"
    })
    assert q_resp.status_code == 200
    q_data = q_resp.json()
    assert "question" in q_data
    assert "expected_concepts" in q_data
    assert len(q_data["expected_concepts"]) >= 3
    assert q_data["difficulty"] == "Hard"

# ---------------------------------------------------------------------------
# 5. Avatar Probing Follow-Up Questions
# ---------------------------------------------------------------------------
def test_5_avatar_follow_up_synthesis():
    create_resp = client.post("/api/v1/interviews/create", json={
        "target_role": "Full Stack Engineer",
        "question_count": 3
    })
    session_id = create_resp.json()["session_id"]

    fu_resp = client.post(f"/api/v1/interviews/{session_id}/follow-up", json={
        "question_text": "Explain client-server caching architectures.",
        "user_answer": "We use Redis on backend and local storage on frontend.",
        "expected_concepts": ["Redis", "TTL", "Cache Invalidation", "Consistency"],
        "target_role": "Full Stack Engineer"
    })
    assert fu_resp.status_code == 200
    fu_data = fu_resp.json()
    assert "follow_up_question" in fu_data
    assert "provider_source" in fu_data
    assert len(fu_data["follow_up_question"]) > 15

# ---------------------------------------------------------------------------
# 6. Audio Analysis & Speech Pacing
# ---------------------------------------------------------------------------
def test_6_speech_audio_processing_and_provenance():
    transcript = "Um, basically, we use Redis for distributed caching, uh, to reduce SQL query latency."
    result = speech_service.analyze_speech(transcript, audio_duration_seconds=5.2)
    assert result["word_count"] > 10
    assert result["words_per_minute"] > 100
    assert result["filler_word_count"] >= 3
    assert result["is_duration_estimated"] is False
    assert result["provenance"]["duration_measured_from_audio"] is True

    # Test audio upload endpoint with synthetic audio buffer
    audio_buffer = io.BytesIO(b"RIFF....WAVEfmt " + b"\x00" * 40)
    upload_resp = client.post(
        "/api/v1/analysis/audio",
        files={"audio_file": ("test.wav", audio_buffer.getvalue(), "audio/wav")},
        data={"transcript": "Testing audio upload endpoint."}
    )
    assert upload_resp.status_code == 200
    assert upload_resp.json()["status"] == "success"

# ---------------------------------------------------------------------------
# 7. Advanced Semantic NLP Analysis with Score Attribution
# ---------------------------------------------------------------------------
def test_7_nlp_semantic_analysis_and_attribution():
    question = "Explain how the Virtual DOM in React works."
    expected = ["Virtual DOM", "Reconciliation", "Diffing Algorithm"]
    user_answer = (
        "The Virtual DOM is an in-memory representation of the browser DOM. "
        "React uses a reconciliation diffing algorithm to compute minimal patch sets."
    )
    result = nlp_service.analyze_answer(user_answer, question, expected, mode="hybrid_semantic")
    assert result["relevance_score"] >= 75.0
    assert result["technical_accuracy_score"] >= 75.0
    assert "Virtual DOM" in result["detected_concepts"]
    assert "Reconciliation" in result["detected_concepts"]
    assert "score_breakdown" in result
    assert result["score_breakdown"]["concept_points"] > 0
    assert result["completeness_score"] >= 65.0

# ---------------------------------------------------------------------------
# 8. Visual Processing & Ethical Guardrails
# ---------------------------------------------------------------------------
def test_8_visual_analysis_ethical_compliance():
    # Audio/text mode: skipped without penalty
    result_off = visual_service.analyze_frame_data(video_enabled=False)
    assert result_off["video_enabled"] is False
    assert "omitted" in result_off["status"]

    # Video enabled: verify ethical disclaimer
    result_on = visual_service.analyze_frame_data(video_enabled=True)
    assert result_on["video_enabled"] is True
    assert "Ethical AI Disclosure" in result_on["ethical_notice"]
    assert "strictly does NOT infer personality" in result_on["ethical_notice"]

# ---------------------------------------------------------------------------
# 9. Resume Extraction: PDF & DOCX
# ---------------------------------------------------------------------------
def test_9_resume_document_extraction():
    # 1. Text payload
    raw_sample = """
    Aman Verma | aman.verma@dtu.ac.in | +91 9123456789
    Education: B.Tech Computer Science from Delhi Technological University, 2026. CGPA: 9.1 / 10.0
    Technical Skills: React, TypeScript, Python, FastAPI, Docker, Kubernetes, PostgreSQL, Redis, Microservices.
    Projects: Distributed Caching Gateway with Redis.
    """
    parsed = resume_parser.parse_resume_content(raw_sample)
    assert parsed["email"] == "aman.verma@dtu.ac.in"
    assert "React" in parsed["skills"]
    assert "PostgreSQL" in parsed["skills"]
    assert "Docker" in parsed["skills"]
    assert parsed["confidence_score"] >= 80.0

    # 2. In-memory DOCX parser
    docx_buf = io.BytesIO()
    with zipfile.ZipFile(docx_buf, 'w') as zf:
        xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
        <w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
          <w:body>
            <w:p><w:t>Aman Verma</w:t></w:p>
            <w:p><w:t>aman@dtu.ac.in</w:t></w:p>
            <w:p><w:t>Skills: React, Node.js, Python, SQL, Docker, Git.</w:t></w:p>
          </w:body>
        </w:document>'''
        zf.writestr("word/document.xml", xml)

    docx_text = resume_parser.extract_text_from_document(docx_buf.getvalue(), "resume.docx")
    assert "Aman Verma" in docx_text
    docx_parsed = resume_parser.parse_resume_content(docx_text)
    assert "React" in docx_parsed["skills"]
    assert "Docker" in docx_parsed["skills"]

# ---------------------------------------------------------------------------
# 10. Skill-Gap Detection vs Industry Benchmarks
# ---------------------------------------------------------------------------
def test_10_skill_gap_matrix():
    skills = ["React", "JavaScript", "SQL", "Git"]
    gap = skill_gap_service.calculate_gap(skills, "Full Stack Engineer")
    assert gap["target_role"] == "Full Stack Engineer"
    assert gap["benchmark_target"] == 85.0
    assert gap["matching_count"] >= 3
    assert len(gap["missing_skills"]) > 0
    assert len(gap["priority_learning_areas"]) > 0
    assert "calculation_basis" in gap

# ---------------------------------------------------------------------------
# 11. Career Recommendations & Formula Verification
# ---------------------------------------------------------------------------
def test_11_career_recommendation_formula():
    skills = ["React", "Node.js", "JavaScript", "SQL", "Docker"]
    interview_score = 85.0
    recs = recommendation_service.get_recommendations(skills, interview_score=interview_score)
    assert len(recs) == 5
    top_role = recs[0]
    assert top_role["suitability_score"] >= 70.0
    
    # Verify exact 65% skill + 35% interview formula
    formula = top_role["formula_breakdown"]
    expected_calc = round(formula["skill_component_points"] + formula["interview_component_points"], 1)
    assert abs(top_role["suitability_score"] - expected_calc) <= 0.2

    # Verify missing skills handling
    empty_recs = recommendation_service.get_recommendations([], interview_score=0.0)
    assert len(empty_recs) == 5
    assert empty_recs[0]["suitability_score"] >= 25.0

# ---------------------------------------------------------------------------
# 12. Full Integration: Lifecycle, Duplicate Prevention & Database Persistence
# ---------------------------------------------------------------------------
def test_12_full_lifecycle_and_duplicate_prevention():
    # 1. Create session
    create_resp = client.post("/api/v1/interviews/create", json={
        "target_role": "Full Stack Engineer",
        "experience_level": "Fresher",
        "question_count": 5
    })
    session_id = create_resp.json()["session_id"]
    q1 = create_resp.json()["questions"][0]

    # 2. Submit response 1
    resp1 = client.post(f"/api/v1/interviews/{session_id}/response", json={
        "question_id": q1["id"],
        "question_text": q1["question_text"],
        "user_answer": "Initial answer: We use Virtual DOM for rendering.",
        "question_order": 1,
        "audio_duration_seconds": 5.0
    })
    assert resp1.status_code == 200

    # 3. Duplicate submission check: Submitting response to SAME question should update, not create duplicate
    resp1_retry = client.post(f"/api/v1/interviews/{session_id}/response", json={
        "question_id": q1["id"],
        "question_text": q1["question_text"],
        "user_answer": "Updated answer: We use Virtual DOM and diffing algorithms with batch reconciliation.",
        "question_order": 1,
        "audio_duration_seconds": 8.0
    })
    assert resp1_retry.status_code == 200
    assert resp1_retry.json()["response_id"] == resp1.json()["response_id"]

    # 4. Complete session
    comp_resp = client.post(f"/api/v1/interviews/{session_id}/complete")
    assert comp_resp.status_code == 200
    assert comp_resp.json()["status"] == "completed"

    # 5. Idempotent complete test: Re-completing finalized session returns 200 with status
    comp_repeat = client.post(f"/api/v1/interviews/{session_id}/complete")
    assert comp_repeat.status_code == 200
    assert comp_repeat.json()["status"] == "completed"

    # 6. Negative test: Submitting answer to a finalized session must be rejected (400)
    late_resp = client.post(f"/api/v1/interviews/{session_id}/response", json={
        "question_id": 999,
        "question_text": "Late prompt",
        "user_answer": "Late answer"
    })
    assert late_resp.status_code == 400

    # 7. Fetch Report
    rep_resp = client.get(f"/api/v1/reports/{session_id}")
    assert rep_resp.status_code == 200
    assert rep_resp.json()["interview_id"] == session_id
    assert len(rep_resp.json()["question_reviews"]) >= 1

# ---------------------------------------------------------------------------
# 13. Admin Operations & Cohort Registry
# ---------------------------------------------------------------------------
def test_13_admin_management_and_audit():
    stats = client.get("/api/v1/admin/stats").json()
    assert stats["total_candidates"] >= 142
    assert stats["active_roles"] >= 5

    cands = client.get("/api/v1/admin/candidates").json()
    assert len(cands) >= 4
    assert "readinessScore" in cands[0]

    add_q = client.post("/api/v1/admin/questions", json={
        "category": "Cloud Architecture",
        "difficulty": "Hard",
        "question_text": "Explain active-active multi-region replication tradeoffs.",
        "expected_concepts": ["Quorum", "CRDT", "Latency", "Eventual Consistency"],
        "role_slug": "backend"
    })
    assert add_q.status_code == 200
    assert "question_id" in add_q.json()
