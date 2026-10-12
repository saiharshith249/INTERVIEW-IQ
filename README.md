# Interview IQ: AI-Powered Multi-Modal Interview Analysis and Career Recommendation Platform Using AI/ML

> **Academic Project — Phase 1: Functional Frontend Prototype for First Review**  
> A college mini-project platform designed to empower students and job seekers with realistic AI Avatar interview practice, structured multi-dimensional evaluation rubrics, skill-gap analysis, and personalized career pathways.

---

## 📌 Project Overview

**Interview IQ** bridges the gap between academic preparation and industry placement readiness. Students practice targeted technical and behavioral interviews with a conversational AI Avatar, receive immediate scoring across technical depth, answer relevance, and speech fluency, identify their competency deficiencies against industry benchmarks, and discover matched job roles.

---

## 🏛️ System Architecture (Phase 1 → Phase 2)

```
┌────────────────────────────────────────────────────────────────────────┐
│                          PRESENTATION TIER                             │
│  React 19 + Vite 8 SPA • Vanilla Design System • Responsive UI         │
│  ├── 12 Core Functional Pages (Candidate, Interviewer, Admin, Reports) │
│  ├── Dynamic SVG AI Avatar with Mouth Pulse & Listening State          │
│  └── Client-Side LocalStorage Persistence Engine                       │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│                       INTELLIGENCE & SPEECH TIER                       │
│  Browser Web Speech API (TTS & STT) • Fallback Audio Recorders         │
│  ├── Web Speech Synthesis (Spoken Interview Questions)                 │
│  ├── Web Speech Recognition (Real-time Speech-to-Text Transcription)   │
│  └── HTML5 MediaDevices (Webcam Video Stream Preview)                  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│                      EVALUATION & BENCHMARK TIER                       │
│  Structured Rubric Evaluation Matrix                                   │
│  ├── Multi-Metric Scoring (Relevance, Technical, Communication)        │
│  ├── Industry Benchmark Alignment (Frontend, Backend, Full Stack, ML)  │
│  └── Skill Gap Identifier & Career Suitability Index                   │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Key Features (Phase 1 Complete)

1. **Landing Page**: Platform showcase, 4-tier architectural breakdown, and quick access CTAs.
2. **Authentication & Demo Access**: Candidate login, sign-up tab, form validation, forgot-password modal, and 1-click candidate/admin demo logins.
3. **Candidate Dashboard**: Live readiness KPI gauge (78%), technical vs communication scores, profile completeness (85%), and interview history table.
4. **Interview Setup**: Configurable job track (5 roles), difficulty (Easy/Medium/Hard), experience level, question volume (5, 10, 15), and delivery mode (Video + Voice, Audio, Text).
5. **AI Avatar Interview Workspace**:
   - Interactive SVG Avatar (Dr. Sarah Lin / David Chen) with animated mouth movements during speech synthesis.
   - Text-to-speech spoken questions.
   - Speech-to-text mic recording & live camera preview.
   - Sample answer injector buttons (*Strong* vs *Weak* responses) for seamless faculty demonstrations.
   - Structured rubric evaluation cards (Relevance, Technical Accuracy, Communication, Sentiment).
6. **Session Evaluation Report**: Comprehensive scorecard including technical score, communication metrics, speech pacing (WPM), categorized strengths, actionable improvement tips, and question-by-question review accordions.
7. **Skill Gap Analysis**: Direct comparison between student competencies and industry target role requirements (85% benchmark), highlighting missing skills and prioritized learning pathways.
8. **Career Recommendations**: Ranked career pathways with calculated suitability scores (88% Full Stack, 81% Backend, etc.), salary insights, and roadmaps.
9. **Resume & Entity Extraction**: Interactive profile manager with simulated multi-stage NLP resume parsing and 3 pre-loaded student sample resumes.
10. **Placement & Admin Console**: Faculty review console with cohort statistics (142 students, 384 sessions), searchable candidate dossier, question bank manager with persistent "Add Question" modal, and platform activity audit feed.
11. **Settings & Speech Calibration**: Voice speed and pitch calibration test, profile preferences, and demo factory reset.
12. **Academic Documentation View**: Integrated in-app documentation of all 11 planned project modules for panel examination.

---

## 🧭 First Review Demonstration Journey

Reviewers can execute the mandatory end-to-end evaluation journey without touching source code or manual databases:

1. **Launch App**: Open `http://localhost:5173/` in your browser.
2. **Access Portal**: Click **"Sign In / Access Portal"** on the landing page.
3. **Demo Login**: Click **"Candidate Demo Login (Rahul Sharma)"** to enter the candidate dashboard.
4. **Initiate Session**: On the dashboard, click **"Start New Interview"**.
5. **Configure Parameters**: Select role (*Full Stack Engineer*), question count (*5 Questions*), and click **"Start AI Interview Session"**.
6. **Engage with AI Avatar**:
   - Listen to the spoken question or read the question prompt.
   - Click **"Insert Strong Answer"** to load a comprehensive technical answer.
   - Click **"Submit & Analyze Answer"** to observe real-time simulated rubric grading.
   - Click **"Next Question"**, answer question 2, and then click **"Complete Interview & View Report"**.
7. **Review Scorecard**: View overall readiness (82%), rubric breakdown, speech metrics, and click **"View Skill Gap Analysis"**.
8. **Analyze Gaps**: Inspect matched skills vs missing competencies, then click **"Explore Recommended Careers"**.
9. **Explore Pathways**: View ranked career opportunities and click **"Return to Dashboard"** to see session persistence.
10. **Faculty Console**: Use the left sidebar to navigate to **"Admin Console"** to inspect cohort KPIs, candidate directory, and question bank management.

---

## 🛠️ Local Development & Setup

### Prerequisites
- Node.js (version 18 or higher recommended)
- npm or yarn

### Installation & Run

```bash
# 1. Clone or navigate to the project directory
cd "/Users/rajasurendra/projects 2026/interview iq"

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Open in browser
# http://localhost:5173/
```

### Build & Code Quality Validation

```bash
# Production bundle verification
npm run build

# Code linting check (0 errors, 0 warnings)
npx oxlint
```

---

## 📋 Technology Stack

- **Framework**: React 19 + Vite 8
- **Styling**: Vanilla CSS Design System with curated variables (`--bg-page: #F8F9FA`, `--primary: #2563EB`, `--text-main: #0F172A`)
- **Icons**: Lucide React
- **Speech APIs**: Browser native Web Speech API (`SpeechSynthesis`, `SpeechRecognition`)
- **Video Preview**: HTML5 `navigator.mediaDevices.getUserMedia`
- **State & Storage**: React Context API (`AppContext`) + HTML5 `localStorage`

---

## ⚖️ Academic Integrity & Disclosure

- **Phase 1 Status**: This is a functional frontend prototype engineered for first review presentation.
- **Evaluation Notice**: Answer evaluations, speech metrics, and resume extraction in Phase 1 are demonstrative simulations with pre-defined rubric calculations. They are clearly labeled as demo simulations and are not claimed to be powered by live server-side AI models until Phase 2 integration.
