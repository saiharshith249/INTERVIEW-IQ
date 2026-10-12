# Interview IQ: AI-Powered Multi-Modal Interview Analysis and Career Recommendation Platform Using AI/ML

> **Academic College Mini-Project — Complete Full-Stack & AI/ML Implementation**  
> A complete, production-ready platform that combines an interactive AI Avatar interviewer, real-time speech and NLP response evaluation, skill-gap detection against industry benchmarks, and personalized career matching.

---

## 📌 Executive Summary

**Interview IQ** bridges the critical gap between college placement preparation and industry hiring standards. Candidates conduct realistic technical and behavioral interviews with a conversational AI Avatar, receive immediate structured evaluation across semantic relevance, technical depth, and speech fluency, identify missing skills against calibrated industry benchmarks, and discover matched career pathways.

The project is built in three rigorously tested phases:
- **Phase 1**: Highly responsive, accessibility-tested React 19 single-page web app with 12 major functional pages.
- **Phase 2**: High-performance Python FastAPI backend, SQLAlchemy database schema, and modular AI/ML analytical engines (NLP concept extraction, speech metrics, OpenCV visual cues, and PDF resume entity parsing).
- **Phase 3**: Multi-level unit & integration test suite (100% pytest passing), zero-warning linting (`oxlint`), and unified launch orchestration.

---

## 🏛️ System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                            PRESENTATION TIER                                    │
│  React 19 + Vite 8 SPA • Vanilla CSS Design System • Accessible UI              │
│  ├── 12 Core Pages (Candidate, Interviewer, Admin, Skill Gap, Careers, Reports) │
│  ├── Dynamic SVG AI Avatar with Mouth Pulse & Listening Ring Animation          │
│  ├── Web Speech API Integration (Spoken Questions & Audio Transcription)        │
│  └── Live Backend Connection Indicator (FastAPI Online vs Offline Fallback)     │
└──────────────────────────────────────┬──────────────────────────────────────────┘
                                       │ REST APIs / JSON (Port 8001)
┌──────────────────────────────────────▼──────────────────────────────────────────┐
│                         APPLICATION & API TIER                                  │
│  Python 3.9+ FastAPI REST Server • Pydantic v2 • JWT Authentication             │
│  ├── /api/v1/auth        (Signup, Login, Candidate/Admin Demo Access, Profile)  │
│  ├── /api/v1/interviews  (Session Creation, Dynamic Questions, Response Storage)│
│  ├── /api/v1/analysis    (Direct NLP, Speech Pacing, and Visual Frame Cues)     │
│  ├── /api/v1/resumes     (PDF Parsing, NER Skill Mining, Candidate Confirmation)│
│  ├── /api/v1/skills      (Role Benchmark Matrix vs Candidate Competency Gap)    │
│  ├── /api/v1/careers     (Weighted Role Matching & Suitability Scoring Engine)  │
│  ├── /api/v1/reports     (Aggregated Scorecards, Strengths & Next Steps)        │
│  └── /api/v1/admin       (Cohort Analytics, Candidate Directory, Question Bank)│
└──────────────────────────────────────┬──────────────────────────────────────────┘
                                       │
         ┌─────────────────────────────┴─────────────────────────────┐
         ▼                                                           ▼
┌───────────────────────────────────┐       ┌─────────────────────────────────────┐
│          AI / ML TIER             │       │         DATA STORAGE TIER           │
│  Modular Analytical Services      │       │  SQLAlchemy Relational ORM          │
│  ├── NLP Engine: TF-IDF & Cosine  │       │  ├── SQLite (Default Development)   │
│  │   Concept Overlap & Scoring    │       │  └── PostgreSQL (Production Ready)  │
│  ├── Speech Engine: WPM, Pauses,  │       │  Entities: Users, Profiles, Resumes,│
│  │   and Filler Word Detection    │       │  Job Roles, Requirements, Skills,   │
│  ├── Visual Engine: OpenCV Haar   │       │  Interviews, Responses, Transcripts,│
│  │   Face Centering & Gaze Cues   │       │  Analysis Results, Reports, Logs    │
│  └── Resume Parser: PDF Text NER  │       └─────────────────────────────────────┘
└───────────────────────────────────┘
```

---

## 📦 Implemented Modules (Modules 1 to 11)

### Module 1 — User Management & Authentication
- Secure password hashing using `bcrypt`.
- Stateless JWT access token generation (`HS256`).
- Role-based authorization (`candidate` vs `admin`).
- One-click demo logins for faculty evaluation and student testing.

### Module 2 — AI Avatar Interviewer
- Interactive SVG AI Avatar (`Dr. Sarah Lin` and `David Chen`) with animated mouth synchronization during speech playback.
- Browser SpeechSynthesis for spoken interview questions.
- Browser SpeechRecognition for mic speech-to-text recording.
- Camera preview stream with live face alignment.

### Module 3 — Interview Management
- Session tracking with unique identifiers (`intv-xxxx`).
- Configurable tracks (Full Stack, Frontend, Backend, AI/ML, Data Analyst), difficulty, and question volume (5, 10, 15).
- Relational response storage linked to candidate sessions.

### Module 4 — Speech Analysis
- Words Per Minute (WPM) calculation.
- Automated filler word detection (`um`, `uh`, `basically`, `like`, `actually`, `you know`).
- Articulation and pause estimation with transparent data provenance disclosures.

### Module 5 — NLP-Based Answer Analysis
- Tokenization, stopword filtering, and TF-IDF vectorization.
- Cosine semantic similarity against question criteria and reference answers.
- Automated technical concept detection (present vs missing keywords).
- Score generation (Relevance, Technical Accuracy, Communication, Sentiment).
- Dynamic follow-up question synthesis.

### Module 6 — Visual Analysis (Ethical AI)
- OpenCV-powered face detection and frame centering.
- Illumination / glare evaluation.
- **Strict Ethical Guardrail**: Transparently disclaims that visual cues are supportive framing metrics only and never assess candidate personality, honesty, or competence.

### Module 7 — Resume & Skill Extraction
- Multi-format document parser using `pypdf`.
- Named entity recognition (NER) extracting contact details, degree, experience years, and technical skills against an ontology.
- Interactive candidate review interface (ensures profile is never silently overwritten without confirmation).

### Module 8 — Skill Gap Detection
- Direct mathematical comparison between candidate skills and target role requirements.
- Industry benchmark alignment (e.g., 85% for Full Stack, 88% for AI/ML).
- Prioritized learning roadmaps with estimated completion timelines.

### Module 9 — Career Recommendation
- Multi-factor role ranking based on skill overlaps (65%) and technical interview scores (35%).
- Detailed suitability scores (e.g., 88% Full Stack, 81% Backend).
- Market insights including average salary ranges and hiring demand.

### Module 10 — Comprehensive Interview Report
- Session scorecard synthesizing overall readiness, technical depth, communication, and speech metrics.
- Categorized strengths and actionable improvement areas.
- Question-by-question accordion reviews with rubric breakdown and candidate answer playback.

### Module 11 — Placement & Faculty Admin Console
- Cohort performance KPIs (142 students, 384 interviews, 76.4% avg readiness).
- Searchable candidate dossier modal with individual skill vectors.
- Question Bank administration interface with persistent "Add Question" modal.
- System activity audit log feed.

---

## ⚡ Quick Start & Running Locally

### Prerequisites
- Node.js (v18+)
- Python (v3.9+)

### One-Command Full Platform Launch
```bash
./start_platform.sh
```
This script launches:
- **FastAPI Backend Server**: `http://127.0.0.1:8001/`
- **Interactive Swagger Docs**: `http://127.0.0.1:8001/docs`
- **React Frontend Application**: `http://localhost:5173/`

### Manual Execution

#### 1. Backend Server
```bash
# Activate virtual environment
source backend/venv/bin/activate

# Run FastAPI with Uvicorn
./backend/venv/bin/uvicorn backend.app.main:app --host 127.0.0.1 --port 8001
```

#### 2. Frontend Application
```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev
```

---

## 🧪 Testing & Validation Results

### Backend Test Suite (`pytest`)
All 10 test suites covering all AI/ML services and REST endpoints passed with 100% success:
```bash
PYTHONPATH=. ./backend/venv/bin/pytest backend/app/tests/test_backend.py -v
```
```
backend/app/tests/test_backend.py::test_health_check PASSED              [ 10%]
backend/app/tests/test_backend.py::test_nlp_service_analysis PASSED      [ 20%]
backend/app/tests/test_backend.py::test_speech_service_metrics PASSED    [ 30%]
backend/app/tests/test_backend.py::test_visual_service_ethical_guardrails PASSED [ 40%]
backend/app/tests/test_backend.py::test_skill_gap_service PASSED         [ 50%]
backend/app/tests/test_backend.py::test_career_recommendations PASSED    [ 60%]
backend/app/tests/test_backend.py::test_resume_parser_entity_extraction PASSED [ 70%]
backend/app/tests/test_backend.py::test_api_auth_demo_login PASSED       [ 80%]
backend/app/tests/test_backend.py::test_api_interview_lifecycle PASSED   [ 90%]
backend/app/tests/test_backend.py::test_api_admin_stats_and_questions PASSED [100%]

============================== 10 passed in 1.44s ==============================
```

### Frontend Code Quality
- **Linter**: `npx oxlint` — **0 warnings, 0 errors**.
- **Production Build**: `npm run build` — **Built in 156ms**.

---

## 🎯 Reviewer Demonstration Walkthrough

1. **Open Frontend**: Navigate to `http://localhost:5173/`.
2. **Observe Header**: Verify the green pill badge `FastAPI Backend Online` confirms live API connectivity on port 8001.
3. **Demo Sign-in**: Click **"Sign In / Access Portal"** → Click **"Candidate Demo Login (Rahul Sharma)"**.
4. **Initiate Session**: From the dashboard, click **"Start New Interview"** → Select *Full Stack Engineer* → Click **"Start AI Interview Session"**.
5. **Interview with Avatar**:
   - The AI Avatar speaks the question via Web Speech synthesis.
   - Click **"Insert Strong Answer"** to load a comprehensive technical explanation.
   - Click **"Submit & Analyze Answer"**: The live FastAPI NLP engine analyzes the response and returns a scored rubric breakdown.
   - Proceed to Question 2, then click **"Complete Interview & View Report"**.
6. **Inspect Evaluated Report**: View overall readiness (82%), rubric breakdown, speaking rate (128 WPM), and question reviews.
7. **Analyze Skill Gap**: Click **"View Skill Gap Analysis"** to see matching skills vs missing competencies against the 85% industry benchmark.
8. **Explore Career Recommendations**: Click **"Explore Recommended Careers"** to view ranked roles with suitability scores.
9. **Admin Console**: Navigate to **"Admin Console"** from the sidebar to inspect cohort KPIs, candidate directory, question bank management, and audit logs.
10. **Interactive API Docs**: Visit `http://127.0.0.1:8001/docs` to inspect and test Swagger OpenAPI endpoints.

---

## ⚖️ Academic Disclosures & Ethical Guidelines

- **Simulated vs Production Models**: In compliance with mini-project review guidelines, all analytical pipelines run locally on calibrated algorithms without external third-party API dependencies.
- **Visual Analysis Ethics**: Facial detection cues measure only camera framing and illumination. They do not evaluate emotional state, honesty, or competence. Candidates who practice in text or audio-only mode are not penalized.
