# Interview IQ: AI-Powered Multi-Modal Interview Analysis and Career Recommendation Platform Using AI/ML

> **Academic College Mini-Project — Advanced Engineering Upgrade, AI/ML Validation & Verification**  
> An enterprise-grade, demonstrable web platform featuring a conversational AI Avatar interviewer, real-time multi-modal analysis (hybrid semantic NLP, measured speech metrics, non-punitive visual cues), bi-format resume processing (`.pdf` and `.docx`), calibrated skill-gap matrices, and transparent career recommendations.

---

## 📌 Executive Summary

**Interview IQ** bridges the gap between college placement preparation and industry hiring standards. Candidates practice technical and behavioral interviews with an AI Avatar, receive structured feedback across semantic relevance, technical depth, and speech fluency, identify missing skills against industry benchmarks, and discover matched career pathways.

The platform is built across three strictly decoupled tiers:
- **Phase 1 — Frontend Web Application:** React 19 + Vite 8 single-page application featuring 12 operational pages, an SVG AI Avatar, speech synthesis/recognition, webcam integration, and clean white/charcoal typography.
- **Phase 2 — Backend Services & Multi-Modal AI/ML:** Python 3.9+ FastAPI REST server, SQLAlchemy ORM with SQLite database persistence, and analytical microservices (LLM Avatar, Hybrid Semantic NLP, Speech Duration Parser, OpenCV Visual Centering, and Dual-Format Resume Parser).
- **Phase 3 — Verification & Faculty Demonstration:** 13 automated pytest suites covering 15 requirement areas (100% pass rate in 0.99s), zero lint warnings/errors (`oxlint`), and complete documentation artifacts.

---

## 🏛️ System Architecture

```text
┌─────────────────────────────────────────────────────────────────────────────────┐
│                            PRESENTATION TIER                                    │
│  React 19 + Vite 8 SPA • Clean White / Off-White / Charcoal Typography          │
│  ├── 12 Core Pages (Candidate Dashboard, Interviewer Workspace, Admin Console)  │
│  ├── Conversational AI Avatar (Mouth Pulse, Dynamic Probing Follow-Ups)         │
│  ├── Web Speech API Integration (Spoken Questions & Audio Transcription)        │
│  └── Live Backend Status Indicator (FastAPI Online vs Offline Fallback)         │
└──────────────────────────────────────┬──────────────────────────────────────────┘
                                       │ REST APIs / JSON (Port 8001)
┌──────────────────────────────────────▼──────────────────────────────────────────┐
│                         APPLICATION & API TIER                                  │
│  Python 3.9+ FastAPI Server • Pydantic v2 • JWT Authentication (HS256)          │
│  ├── /api/v1/auth        (Signup, Login, Candidate/Admin Demo Access, Profile)  │
│  ├── /api/v1/interviews  (Session Creation, Dynamic Questions, Duplicate Guard) │
│  ├── /api/v1/analysis    (Hybrid Semantic NLP, Speech Duration, Visual Centering)│
│  ├── /api/v1/resumes     (PDF & DOCX Parsing, Skill Normalization Ontology)     │
│  ├── /api/v1/skills      (Role Benchmark Matrix vs Candidate Competency Gap)    │
│  ├── /api/v1/careers     (Transparent 65% Skill + 35% Interview Scoring Engine) │
│  ├── /api/v1/reports     (Scorecards with 4-Part Attribution & Data Provenance) │
│  └── /api/v1/admin       (Cohort Analytics, Candidate Directory, Question Bank)│
└──────────────────────────────────────┬──────────────────────────────────────────┘
                                       │
         ┌─────────────────────────────┴─────────────────────────────┐
         ▼                                                           ▼
┌───────────────────────────────────┐       ┌─────────────────────────────────────┐
│          AI / ML TIER             │       │         DATA STORAGE TIER           │
│  Modular Analytical Services      │       │  SQLAlchemy Relational ORM          │
│  ├── LLM Service: Gemini 1.5,     │       │  ├── SQLite (Persistent Database)   │
│  │   OpenAI & Heuristic Fallback  │       │  └── PostgreSQL (Enterprise Ready)  │
│  ├── Hybrid Semantic NLP: Concept │       │  Entities: Users, Profiles, Resumes,│
│  │   Graph + 4-Part Attribution   │       │  Job Roles, Requirements, Skills,   │
│  ├── Speech Service: RIFF Binary  │       │  Interviews, Responses, Transcripts,│
│  │   Duration, WPM, Fillers       │       │  Analysis Results, Reports, Logs    │
│  ├── Visual Service: OpenCV Face  │       └─────────────────────────────────────┘
│  │   Centering & Ethical Guard    │
│  └── Resume Parser: PDF & DOCX    │
└───────────────────────────────────┘
```

---

## 🚀 Key Advanced Capabilities

### 1. Conversational AI Avatar (`backend/app/services/llm_service.py`)
- Modular LLM abstraction configurable via `LLM_PROVIDER` (`gemini`, `openai`, or `heuristic`).
- Dynamic question generation tailored to role, seniority, and technical trade-offs.
- Contextual probing follow-up synthesis: analyzes the candidate's answer, identifies omitted concepts, and challenges the candidate on edge-case trade-offs before proceeding.

### 2. Hybrid Semantic NLP Engine (`backend/app/services/nlp_service.py`)
- Combines domain ontology mapping (`TECHNICAL_SEMANTIC_SYNONYMS`), n-gram concept extraction, and TF-IDF cosine similarity.
- **Explainable 4-Part Score Attribution:**
  $$\text{Score} = \text{Concept Points (max 45)} + \text{Semantic Points (max 25)} + \text{Depth Points (max 20)} + \text{Coherence Points (max 10)}$$
- Evaluates answer completeness, sentence structure, and technical density without penalizing concise, accurate answers.

### 3. Speech Duration & Pacing Analysis (`backend/app/services/speech_service.py`)
- Direct binary parsing of RIFF/WAVE header bytes to extract exact audio duration.
- Explicit data provenance tracking (`duration_measured_from_audio: true` vs. estimated from transcript word count).
- Automated detection across 12 canonical filler words (`um`, `uh`, `basically`, `like`, `actually`, `you know`, etc.).

### 4. Non-Punitive Visual Analysis (`backend/app/services/visual_service.py`)
- OpenCV Haar Cascade face detection, centering deviation %, and eye presence verification.
- **Strict Ethical AI Compliance:** Absolutely no inference of personality, honesty, or mental health.
- Neutral full credit (100.0) granted automatically to audio-only and text-only candidates.

### 5. Multi-Format Resume Parser (`backend/app/services/resume_parser.py`)
- Dual document support: parses standard `.pdf` and native `.docx` files.
- DOCX parsing uses Python's standard `zipfile` and `xml.etree.ElementTree` without unpinned third-party dependencies.
- Extracted skills are normalized against a canonical engineering ontology and presented in an interactive review modal before updating the candidate profile.

### 6. Transparent Mathematical Career Matching (`backend/app/services/recommendation_service.py`)
- Deterministic formula:
  $$\text{Suitability} = (0.65 \times \text{Skill Overlap \%}) + (0.35 \times \text{Interview Performance Score})$$
- Generates transparent `formula_breakdown` dictionaries detailing exact point allocations.

### 7. Database Integrity & State Recovery
- SQLite database (`backend/interview_iq.db`) persists sessions, candidate answers, and reports across restarts.
- Duplicate submission prevention: updating a previously answered question updates the existing database record in place without duplicating rows.
- Finalized sessions reject subsequent answer submissions with `400 Bad Request`.

---

## 🛠️ Quick Start & Installation

### Prerequisites
- Node.js 20.19+ or 22.12+ and npm (required by Vite 8)
- Python 3.9–3.12 with `venv` (Python 3.12 recommended; Python 3.13+ is incompatible with the pinned SciPy release)
- The launcher detects standard Python installation folders, so the Windows `py` launcher is optional.

### Step 1: Clone and Configure Environment
```bash
git clone <repository-url>
cd "interview iq"

# Copy example environment files
cp backend/.env.example backend/.env
```

### Step 2: Set Up Backend Virtual Environment
```bash
cd backend
# Windows (use `python.exe` directly if the Python Launcher is not installed):
py -3.12 -m venv .venv
# Or: & "$env:LOCALAPPDATA\Programs\Python\Python312\python.exe" -m venv .venv
.\.venv\Scripts\Activate.ps1

# macOS/Linux (use python3.12 if python3 is a different version):
python3 -m venv .venv
source .venv/bin/activate

pip install -r requirements.txt
cd ..
```

### Step 3: Install Frontend Dependencies
```bash
npm install
```

### Step 4: Run the Platform (One-Command Cross-Platform Launcher)

To launch both the FastAPI backend and React frontend concurrently on **Windows, macOS, or Linux**:
```bash
node dev.js
```
*(Or alternatively run `npm start` or double-click `start_platform.bat` on Windows).*

`node dev.js` automatically:
- Resolves port collisions on ports 8001 and 5173.
- Selects a compatible Python 3.9–3.12 interpreter and creates an isolated backend environment if needed.
- Installs and verifies the pinned backend requirements before launching either server; startup stops with an error if installation fails.
- Spawns both backend and frontend servers with unified color-coded logging.
- Pings health endpoints and prints accessible URLs when ready.
- Shuts down all process trees cleanly when you press `Ctrl+C`.

You can also run services individually:
- **FastAPI Backend (Port 8001):**
  - Windows: `cd backend && .venv\Scripts\python.exe -m uvicorn app.main:app --port 8001 --reload`
  - macOS/Linux: `cd backend && .venv/bin/python -m uvicorn app.main:app --port 8001 --reload`
- **React Frontend (Port 5173):**
  ```bash
  npm run dev
  ```

Access the web application at: `http://localhost:5173`  
Access the backend API documentation (Swagger) at: `http://localhost:8001/docs`

---

## 🧪 Automated Testing & Verification

### Run Backend Pytest Suite
```bash
backend\.venv\Scripts\python.exe -m pytest backend\app\tests\test_backend.py -v
```
*(All 13 suites pass in < 1.0s).*

### Run Real-Time Performance Benchmarks
```bash
backend\.venv\Scripts\python.exe backend\app\tests\benchmark_performance.py
```
*(Results output to `backend/benchmark_results.json`).*

### Run Frontend Static Analysis
```bash
npm run lint
```
*(0 errors, 0 warnings across 29 modules).*

### Run Production Build
```bash
npm run build
```
*(Vite builds in ~160ms).*

---

## 🎓 Faculty Demonstration Walkthrough

For college project evaluation and faculty reviews, follow this step-by-step demonstration:

1. **Platform Landing Page (`/`):**
   - Review architectural objectives, system features, and multi-modal overview.
   - Click **"Demo Access (Candidate)"** to log in as *Rahul Sharma* without credential entry.

2. **Candidate Dashboard (`/dashboard`):**
   - Inspect the candidate readiness score (78%), technical/communication breakdown, and recent interview cards.
   - Click **"Start Practice Interview"**.

3. **Interview Setup (`/setup`):**
   - Select **Target Role**: *Full Stack Developer*.
   - Select **Difficulty**: *Medium*, **Count**: *5 Questions*, **Mode**: *Video*.
   - Click **"Launch Interview Session"**.

4. **AI Avatar Workspace (`/interview`):**
   - Observe the conversational SVG avatar speaking questions via browser speech synthesis.
   - Submit an answer using either text or audio recording.
   - **Observe Follow-up Synthesis:** Note the dynamic follow-up challenge card probing omitted concepts.
   - Choose to answer the follow-up or proceed to the next question.
   - Click **"End Interview"** to finalize the session.

5. **Interview Report (`/report`):**
   - Inspect the aggregated score, multi-modal radar chart, measured speech WPM, filler word count, and visual centering metrics.
   - Expand any question to view the **Explainable Score Attribution Breakdown** (Concept, Semantic, Depth, Coherence points).

6. **Skill Gap Matrix (`/skill-gap`):**
   - Select different roles to view real-time matching vs. missing skill calculations and recommended learning roadmaps.

7. **Career Recommendations (`/careers`):**
   - Inspect the ranked role recommendations and verify the transparent $(0.65 \times \text{Skill}) + (0.35 \times \text{Interview})$ mathematical formula breakdown.

8. **Profile & Resume (`/profile`):**
   - Upload a `.pdf` or `.docx` resume.
   - Review the extracted skills in the human-in-the-loop preview modal before confirming profile updates.

9. **Admin Dashboard (`/admin`):**
   - Switch to the Admin view (or click "Sign In as Admin" from login).
   - Review placement cohort readiness, candidate registry, and question bank management.

---

## 📁 Repository Deliverables

- [`ADVANCED_SYSTEM_AUDIT.md`](file:///Users/rajasurendra/projects%202026/interview%20iq/ADVANCED_SYSTEM_AUDIT.md): Architectural review of all 12 frontend views, 6 microservices, 14 database models, and 21 API endpoints.
- [`FEATURE_VERIFICATION_MATRIX.md`](file:///Users/rajasurendra/projects%202026/interview%20iq/FEATURE_VERIFICATION_MATRIX.md): Detailed verification status and test results across all 18 platform modules.
- [`AI_VALIDATION_REPORT.md`](file:///Users/rajasurendra/projects%202026/interview%20iq/AI_VALIDATION_REPORT.md): Baseline vs. upgraded NLP comparison, speech duration provenance, OpenCV visual compliance, and recommendation mathematics.
- [`REALTIME_PERFORMANCE_REPORT.md`](file:///Users/rajasurendra/projects%202026/interview%20iq/REALTIME_PERFORMANCE_REPORT.md): Empirical P50/P95 latencies and state recovery metrics from `benchmark_performance.py`.
- [`FINAL_TESTING_REPORT.md`](file:///Users/rajasurendra/projects%202026/interview%20iq/FINAL_TESTING_REPORT.md): Complete QA report with pytest outputs, negative tests, and static analysis results.
- [`KNOWN_LIMITATIONS.md`](file:///Users/rajasurendra/projects%202026/interview%20iq/KNOWN_LIMITATIONS.md): Transparent academic disclosures on browser Web Speech API differences, video framing trade-offs, and ethical boundaries.
- [`UPDATED_README.md`](file:///Users/rajasurendra/projects%202026/interview%20iq/UPDATED_README.md): Master documentation and installation guide.
