// 11 Core Project Modules Specification for Project Review & System Architecture

export const PROJECT_MODULES = [
  {
    id: 1,
    number: "01",
    name: "User Management Module",
    category: "Core Platform",
    tagline: "Candidate authentication, profile management, and academic credential tracking",
    purpose: "Provides secure onboarding, role-based access control, profile customization, and academic portfolio management for students and job seekers.",
    keyFeatures: [
      "Candidate profile creation with degree, CGPA, graduation year, and technical skills",
      "One-click Demo Login capability for rapid review and evaluation",
      "Skill verification badges and portfolio management",
      "Security policies and mock session persistence"
    ],
    techStack: "React Context, LocalStorage / State Persistence, JWT Auth Simulation, Web Crypto API"
  },
  {
    id: 2,
    number: "02",
    name: "AI Avatar Interviewer Module",
    category: "Generative & Conversational UI",
    tagline: "Realistic interactive virtual interviewer with animated speaking states and TTS audio",
    purpose: "Creates a humanized, stress-free virtual interview experience with lifelike visual avatars, speaking state animations, and Web Speech synthesis.",
    keyFeatures: [
      "Photorealistic virtual interviewers (Female & Male engineering managers)",
      "Real-time Speech Synthesis (TTS) question playback with pitch/rate tuning",
      "Visual mouth/speech wave state reactivity during question prompts",
      "Interactive candidate prompt triggers & pacing indicators"
    ],
    techStack: "Web Speech API (SpeechSynthesis), CSS Soundwave Animations, Canvas State Indicators"
  },
  {
    id: 3,
    number: "03",
    name: "Interview Management Module",
    category: "Workflow Engine",
    tagline: "Customizable interview setup by role, difficulty, experience, and question banks",
    purpose: "Allows candidates to tailor mock interview sessions according to specific job roles, target experience levels, difficulty tiers, and multimodal formats.",
    keyFeatures: [
      "Domain-specific interview tracks (Full Stack, Frontend, Backend, AI/ML, Data Analyst)",
      "Dynamic difficulty grading (Easy, Medium, Hard)",
      "Multi-modal input modes (Audio, Video, Text)",
      "Hardware pre-flight testing (webcam preview, mic volume meter)"
    ],
    techStack: "React Form State, WebRTC MediaStream API, Dynamic Question Bank Router"
  },
  {
    id: 4,
    number: "04",
    name: "Speech Analysis Module",
    category: "Acoustic AI",
    tagline: "Acoustic signal processing for speaking pace, fluency, jitter, and filler word detection",
    purpose: "Analyzes candidate vocal characteristics in real-time or from recorded audio, measuring speaking rate (WPM), hesitation pauses, and tone clarity.",
    keyFeatures: [
      "Speech-to-Text conversion via Web Speech Recognition / Simulated Transcriber",
      "Words-per-minute (WPM) calculation against optimal interview benchmarks (120-150 WPM)",
      "Hesitation & filler word detection ('um', 'uh', 'like', repetitive phrases)",
      "Voice pitch and acoustic clarity estimation"
    ],
    techStack: "Web Speech Recognition API, Web Audio API (AnalyserNode), Acoustic Signal Algorithms"
  },
  {
    id: 5,
    number: "05",
    name: "NLP-Based Answer Analysis Module",
    category: "Natural Language Processing",
    tagline: "Semantic similarity, keyphrase extraction, and technical correctness evaluation",
    purpose: "Evaluates the candidate's spoken or typed responses against reference answers and industry competency rubrics using NLP algorithms.",
    keyFeatures: [
      "Semantic similarity scoring against expected technical concepts",
      "Domain keyword extraction (e.g. React, Event Loop, ACID, Overfitting)",
      "STAR framework compliance check (Situation, Task, Action, Result)",
      "Constructive feedback generation with strengths and concrete improvement areas"
    ],
    techStack: "Sentence-Transformer / BERT Similarity Simulation, TF-IDF Keyphrase Matching, Rule-based Grammatical Evaluators"
  },
  {
    id: 6,
    number: "06",
    name: "Visual & Behavioral Analysis Module",
    category: "Computer Vision",
    tagline: "Facial posture, eye-gaze tracking, and non-verbal confidence evaluation",
    purpose: "Provides objective non-verbal feedback on candidate body language, eye-contact stability, head posture, and visual engagement during the interview.",
    keyFeatures: [
      "Real-time webcam feed integration with face detection bounding box",
      "Eye-contact ratio tracking (focusing on screen/camera vs looking away)",
      "Head pose stability and posture estimation",
      "Affective confidence and calmness scoring"
    ],
    techStack: "HTML5 MediaStream API, Canvas Landmark Overlay, MediaPipe/OpenCV Simulation Pipeline"
  },
  {
    id: 7,
    number: "07",
    name: "Resume & Skill Extraction Module",
    category: "Information Extraction",
    tagline: "Automated resume parsing with Named Entity Recognition (NER) for skills & projects",
    purpose: "Allows students to upload PDF/DOC resumes to instantly parse education, past projects, technical proficiencies, and career history without manual entry.",
    keyFeatures: [
      "Drag-and-drop resume upload simulation with progress indicators",
      "NLP-based extraction of technical skills, frameworks, and tools",
      "Project description parsing and metric extraction",
      "Automatic candidate profile synchronization"
    ],
    techStack: "Client-side File Reader, Regex & NER Extraction Heuristics, Skill Taxonomy Mapper"
  },
  {
    id: 8,
    number: "08",
    name: "Skill Gap Detection Module",
    category: "Competency Analytics",
    tagline: "Matrix comparison between candidate proficiencies and target industry requirements",
    purpose: "Performs mathematical delta analysis between the candidate's verified skills and the target job role's benchmark standards, identifying high-priority gaps.",
    keyFeatures: [
      "Strong skills vs matching skills vs critical missing skills breakdown",
      "Benchmarking against top 10% industry performer standards",
      "Visual proficiency comparison bars with percentage indicators",
      "Targeted learning curriculum suggestions to bridge identified gaps"
    ],
    techStack: "Vector Distance / Gap Delta Calculation, Responsive Progress Visualizers"
  },
  {
    id: 9,
    number: "09",
    name: "Career Recommendation Engine",
    category: "Recommendation System",
    tagline: "AI-driven job role matching based on multi-dimensional skill vectors and interview scores",
    purpose: "Computes similarity scores across multiple tech career trajectories, matching candidates with their highest-probability job roles.",
    keyFeatures: [
      "Multi-role match percentages (Full Stack, Frontend, Backend, AI/ML, Data Analyst)",
      "Role-specific hiring demand, average compensation benchmarks, and growth outlook",
      "Personalized transition roadmaps with estimated upskilling hours",
      "Direct one-click interview launch for recommended roles"
    ],
    techStack: "Cosine Similarity Algorithm, Skill Weighting Matrix, Career Trajectory Heuristics"
  },
  {
    id: 10,
    number: "10",
    name: "Interview Report & Multi-Modal Feedback Module",
    category: "Analytics & Reporting",
    tagline: "Comprehensive scorecard with overall grade, multimodal metrics, and question audit",
    purpose: "Synthesizes data from speech, NLP, and visual modules into an actionable, comprehensive performance scorecard for the candidate.",
    keyFeatures: [
      "Executive summary scorecard (Overall Score, Technical, Communication, Relevance, Fluency)",
      "Multi-modal telemetry radar/bars (Acoustic pace, NLP keywords, Eye-gaze)",
      "Detailed Question-by-Question audit with candidate response vs benchmark response",
      "Curated strengths and actionable steps for immediate interview readiness improvement"
    ],
    techStack: "Dynamic Score Synthesis, PDF Report Generation View, Chart Visualizers"
  },
  {
    id: 11,
    number: "11",
    name: "Admin & Benchmark Management Module",
    category: "Governance & Content",
    tagline: "Rubric management, question bank administration, and college placement oversight",
    purpose: "Enables placement officers, professors, and platform administrators to curate question banks, adjust benchmark weights, and monitor student cohort readiness.",
    keyFeatures: [
      "Question bank curation and custom rubric weights",
      "Student cohort readiness analytics overview",
      "Role competency threshold configuration",
      "Data export and evaluation audit logs"
    ],
    techStack: "Admin Dashboard Views, Configuration Store, Benchmark Weight Editors"
  }
];

export const SYSTEM_ARCHITECTURE = {
  layers: [
    {
      name: "Presentation Layer (Frontend)",
      components: ["AI Avatar UI", "WebRTC Video/Audio Feed", "Interactive Question Workspace", "Analytics & Reports Dashboard", "Skill Matrix"]
    },
    {
      name: "Client-Side Processing & Speech Engine",
      components: ["Web Speech API (TTS + STT)", "AudioContext Waveform Analyser", "MediaStream Video Controller", "Client State & Cache"]
    },
    {
      name: "Multi-Modal AI / ML Engine (Simulated for Review 1)",
      components: ["NLP Semantic Analyzer (BERT/Transformer)", "Speech & Fluency Evaluator", "Computer Vision Eye-Gaze & Head-Pose Estimator", "NER Resume Parser"]
    },
    {
      name: "Recommendation & Analytics Layer",
      components: ["Skill Gap Delta Matrix", "Cosine Similarity Career Matcher", "Multi-Modal Score Aggregator", "Curriculum Roadmap Generator"]
    }
  ]
};
