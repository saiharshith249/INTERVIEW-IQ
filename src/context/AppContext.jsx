/* oxlint-disable react/only-export-components */
import React, { useState, useEffect } from 'react';
import { AppContext } from './AppContextInstance';
export { AppContext } from './AppContextInstance';
export { useApp } from './useApp';
import { 
  INITIAL_USER, 
  QUESTION_BANKS, 
  PAST_INTERVIEWS_MOCK, 
  MOCK_ADMIN_CANDIDATES,
  MOCK_ADMIN_ACTIVITY_LOGS,
  analyzeCandidateAnswer, 
  SAMPLE_RESUMES 
} from '../data/mockData';
import { checkBackendHealth, analysisApi, interviewApi } from '../services/api';
import { supabase, isSupabaseConfigured } from '../services/supabase';
import {
  friendlyAuthError,
  fetchOrCreateProfile,
  saveInterviewToSupabase,
} from '../services/supabaseData';

export function AppProvider({ children }) {
  // Navigation State
  // 'landing', 'login', 'dashboard', 'setup', 'interview', 'report', 'skillgap', 'career', 'profile', 'history', 'modules', 'settings', 'admin'
  const [currentPage, setCurrentPage] = useState('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [userRole, setUserRole] = useState('candidate'); // 'candidate' or 'admin'
  const [backendStatus, setBackendStatus] = useState({ connected: false, version: null });

  // Supabase Auth state. authMode: 'supabase' (real account) | 'demo' (local
  // demo login, no Supabase account) | null (not decided yet / local mode).
  // Persistence and Supabase history only run in 'supabase' mode.
  const [authMode, setAuthMode] = useState(null);
  const [supabaseUser, setSupabaseUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured());

  useEffect(() => {
    checkBackendHealth().then(res => {
      if (res && res.status === 'healthy') {
        setBackendStatus({ connected: true, version: res.version });
      }
    }).catch(() => {});
  }, []);

  // Apply a signed-in Supabase user to the local profile state. Keeps the
  // demo profile fields (skills, projects, ...) so Dashboard/Profile pages
  // keep working, and swaps in the real name, email and auth id.
  const applySupabaseUser = (authUser, profile) => {
    const fullName =
      profile?.full_name ||
      authUser.user_metadata?.full_name ||
      authUser.email?.split('@')[0] ||
      'Candidate';
    setSupabaseUser(authUser);
    setAuthMode('supabase');
    setIsAuthenticated(true);
    setUserRole('candidate');
    setUser(prev => ({
      ...prev,
      name: fullName,
      email: authUser.email || prev.email,
      authId: authUser.id,
    }));
  };

  const restoreSupabaseSession = async (authUser) => {
    if (!authUser) return;
    const profile = await fetchOrCreateProfile(authUser);
    applySupabaseUser(authUser, profile);
  };

  // Restore a Supabase session after reload, and keep it in sync when the
  // user signs in/out elsewhere (e.g. after email confirmation).
  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setAuthLoading(false);
      return;
    }
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (data?.session?.user) {
        restoreSupabaseSession(data.session.user).finally(() => {
          if (mounted) setAuthLoading(false);
        });
      } else {
        setAuthLoading(false);
      }
    }).catch(() => {
      if (mounted) setAuthLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if (event === 'SIGNED_IN' && session?.user) {
        restoreSupabaseSession(session.user);
      } else if (event === 'SIGNED_OUT') {
        setSupabaseUser(null);
        setAuthMode(prev => (prev === 'supabase' ? null : prev));
      }
    });
    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // User Profile State
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('interviewiq_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  // Admin Candidates State
  const [adminCandidates, setAdminCandidates] = useState(() => {
    const saved = localStorage.getItem('interviewiq_candidates');
    return saved ? JSON.parse(saved) : MOCK_ADMIN_CANDIDATES;
  });

  // Admin Questions Bank State
  const [adminQuestions, setAdminQuestions] = useState(() => {
    const saved = localStorage.getItem('interviewiq_questions');
    return saved ? JSON.parse(saved) : QUESTION_BANKS;
  });

  // Admin Activity Logs State
  const [adminLogs, setAdminLogs] = useState(() => {
    const saved = localStorage.getItem('interviewiq_logs');
    return saved ? JSON.parse(saved) : MOCK_ADMIN_ACTIVITY_LOGS;
  });

  // Selected Target Role for Skill Gap & Setup
  const [selectedRole, setSelectedRole] = useState('fullstack');

  // Interview Setup Configuration
  const [interviewConfig, setInterviewConfig] = useState({
    roleId: 'fullstack',
    roleTitle: 'Full Stack Developer',
    interviewType: 'Technical',
    difficulty: 'Medium',
    experience: 'Fresher',
    numQuestions: 5,
    mode: 'Video',
    interviewerGender: 'female' // 'female' or 'male'
  });

  // Active Live Interview Session
  const [activeInterview, setActiveInterview] = useState(null);

  // Past Interviews History
  const [pastInterviews, setPastInterviews] = useState(() => {
    const saved = localStorage.getItem('interviewiq_history');
    return saved ? JSON.parse(saved) : PAST_INTERVIEWS_MOCK;
  });

  // Latest Generated Report (starts with mock full stack report)
  const [latestReport, setLatestReport] = useState(() => {
    return PAST_INTERVIEWS_MOCK[0];
  });

  // Quick Notification Banner state
  const [toastMessage, setToastMessage] = useState(null);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('interviewiq_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('interviewiq_history', JSON.stringify(pastInterviews));
  }, [pastInterviews]);

  useEffect(() => {
    localStorage.setItem('interviewiq_candidates', JSON.stringify(adminCandidates));
  }, [adminCandidates]);

  useEffect(() => {
    localStorage.setItem('interviewiq_questions', JSON.stringify(adminQuestions));
  }, [adminQuestions]);

  useEffect(() => {
    localStorage.setItem('interviewiq_logs', JSON.stringify(adminLogs));
  }, [adminLogs]);

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Auth Handlers
  // handleLogin returns { ok: true } on success, or { ok: false, error }
  // when Supabase sign-in fails, so the Login page can show the real error.
  // Demo logins and the unconfigured (Local Prototype Mode) path keep the
  // old behaviour: local state only, no Supabase account needed.
  const handleLogin = async (email, password, isDemo = false) => {
    if (isDemo) {
      setIsAuthenticated(true);
      setUserRole('candidate');
      setAuthMode('demo');
      setUser(INITIAL_USER);
      showToast("Signed in as Demo Candidate (Rahul Sharma)!");
      setCurrentPage('dashboard');
      return { ok: true };
    }

    if (!isSupabaseConfigured()) {
      setIsAuthenticated(true);
      setUserRole('candidate');
      setAuthMode('demo');
      showToast(`Welcome back, ${email.split('@')[0]}!`);
      setCurrentPage('dashboard');
      return { ok: true };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { ok: false, error: friendlyAuthError(error) };
      if (data?.user) {
        const profile = await fetchOrCreateProfile(data.user);
        applySupabaseUser(data.user, profile);
        showToast(`Welcome back, ${data.user.email.split('@')[0]}!`);
        setCurrentPage('dashboard');
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, error: friendlyAuthError(err) };
    }
  };

  // Creates a Supabase account, then upserts the profiles row (id = auth
  // user id, role 'candidate'). When email confirmation is on, sign-up
  // returns no session: the caller shows a "check your email" notice and
  // the profile row is created on first sign-in instead.
  // Returns { ok: true } or { ok: true, needsConfirmation: true } or
  // { ok: false, error }.
  const handleSignup = async (name, degree, email, password) => {
    if (!isSupabaseConfigured()) {
      setIsAuthenticated(true);
      setUserRole('candidate');
      setAuthMode('demo');
      setUser(prev => ({ ...prev, name, email, degree }));
      showToast(`Welcome, ${name}!`);
      setCurrentPage('dashboard');
      return { ok: true };
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name, degree } },
      });
      if (error) return { ok: false, error: friendlyAuthError(error) };
      if (data?.session && data?.user) {
        const profile = await fetchOrCreateProfile(data.user);
        applySupabaseUser(data.user, profile);
        showToast(`Welcome, ${name}!`);
        setCurrentPage('dashboard');
        return { ok: true };
      }
      return { ok: true, needsConfirmation: true };
    } catch (err) {
      return { ok: false, error: friendlyAuthError(err) };
    }
  };

  const handleAdminLogin = () => {
    setIsAuthenticated(true);
    setUserRole('admin');
    showToast("Signed in as Demo Placement Coordinator / Evaluator!");
    setCurrentPage('admin');
  };

  const handleLogout = async () => {
    if (authMode === 'supabase' && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('[Supabase] sign out failed:', err?.message || err);
      }
    }
    setSupabaseUser(null);
    setAuthMode(null);
    setIsAuthenticated(false);
    setUserRole('candidate');
    setCurrentPage('login');
    showToast("Signed out successfully.", "info");
  };

  // Start New Interview Setup
  const handleStartInterview = async (config) => {
    const roleKey = config.roleId || 'fullstack';
    const allRoleQuestions = adminQuestions[roleKey] || QUESTION_BANKS[roleKey] || QUESTION_BANKS.fullstack;
    const count = parseInt(config.numQuestions, 10) || 5;

    // Filter questions based on interview type if possible
    let filteredQuestions = [...allRoleQuestions];
    if (config.interviewType === 'Technical') {
      const techQ = allRoleQuestions.filter(q => q.type.toLowerCase().includes('technical') || q.type.toLowerCase().includes('core') || q.type.toLowerCase().includes('system') || q.type.toLowerCase().includes('sql') || q.type.toLowerCase().includes('data'));
      if (techQ.length >= count) filteredQuestions = techQ;
    } else if (config.interviewType === 'HR') {
      const hrQ = allRoleQuestions.filter(q => q.type.toLowerCase().includes('hr') || q.type.toLowerCase().includes('behavioral') || q.type.toLowerCase().includes('fit') || q.type.toLowerCase().includes('intro'));
      if (hrQ.length >= count) filteredQuestions = hrQ;
    }

    const selectedQuestions = filteredQuestions.slice(0, count);

    let backendSessionId = null;
    if (backendStatus.connected) {
      try {
        const sessionRes = await interviewApi.create({
          target_role: config.roleTitle,
          experience_level: config.experience || 'Fresher',
          interview_type: config.interviewType,
          difficulty: config.difficulty,
          question_count: count,
          mode: (config.mode || 'video').toLowerCase(),
          avatar_persona: config.interviewerGender === 'male' ? 'David Chen' : 'Dr. Sarah Lin'
        });
        if (sessionRes && sessionRes.session_id) {
          backendSessionId = sessionRes.session_id;
        }
      } catch (err) {
        console.warn("FastAPI session creation fallback:", err);
      }
    }

    const newSession = {
      id: backendSessionId || `int-${Date.now()}`,
      backendSessionId: backendSessionId,
      config: { ...config },
      questions: selectedQuestions,
      currentQuestionIndex: 0,
      answers: [],
      startTime: Date.now(),
      status: 'in-progress'
    };

    setInterviewConfig(config);
    setSelectedRole(config.roleId);
    setActiveInterview(newSession);
    setCurrentPage('interview');
  };

  // Save an answer for current question and perform AI analysis (FastAPI live or client fallback)
  const handleAnswerSubmit = async (questionIndex, answerText, telemetry = {}) => {
    if (!activeInterview) return null;

    const currentQ = activeInterview.questions[questionIndex];
    let analysis = null;

    if (backendStatus.connected) {
      try {
        let liveAnalysis = null;
        if (activeInterview.backendSessionId) {
          const resp = await interviewApi.submitResponse(activeInterview.backendSessionId, {
            question_id: typeof currentQ.id === 'number' ? currentQ.id : (questionIndex + 1),
            question_text: currentQ.question,
            user_answer: answerText,
            question_order: questionIndex + 1,
            audio_duration_seconds: telemetry.audioDurationSeconds || 0.0,
            video_frame_base64: telemetry.videoFrameBase64 || null
          });
          liveAnalysis = resp.nlp_analysis;
          if (resp.speech_analysis) {
            telemetry.speechMetrics = resp.speech_analysis;
          }
        } else {
          liveAnalysis = await analysisApi.analyzeNLP({
            user_answer: answerText,
            question_text: currentQ.question,
            expected_concepts: currentQ.expectedConcepts || []
          });
        }

        if (liveAnalysis) {
          const words = answerText.trim().split(/\s+/).length;
          const durSec = telemetry.audioDurationSeconds || 0;
          const measuredPace = durSec > 1 ? `${Math.round(words / (durSec / 60))} WPM (Audio Measured)` : "135 WPM (Estimated)";

          analysis = {
            relevance: Math.round(liveAnalysis.relevance_score),
            technical: Math.round(liveAnalysis.technical_accuracy_score),
            communication: Math.round(liveAnalysis.communication_score),
            completeness: Math.round(liveAnalysis.completeness_score || 80),
            sentiment: liveAnalysis.sentiment,
            feedback: liveAnalysis.feedback_strengths?.[0] || "Structured technical articulation.",
            strengths: liveAnalysis.feedback_strengths || [],
            areasForImprovement: liveAnalysis.feedback_improvements || [],
            detectedConcepts: liveAnalysis.detected_concepts || [],
            missingConcepts: liveAnalysis.missing_concepts || [],
            followUpPrompt: liveAnalysis.follow_up_prompt,
            followUpProvider: liveAnalysis.follow_up_provider || "heuristic",
            scoreBreakdown: liveAnalysis.score_breakdown || null,
            speakingPace: measuredPace,
            verdict: liveAnalysis.technical_accuracy_score >= 80 ? "Comprehensive Technical Clarity" : "Solid Technical Concept Articulation",
            confidenceLabel: "Evaluated (FastAPI NLP)"
          };
        }
      } catch (err) {
        console.warn("Live backend NLP fallback:", err);
      }
    }

    if (!analysis) {
      analysis = analyzeCandidateAnswer(currentQ, answerText);
    }

    const updatedAnswers = [...activeInterview.answers];
    updatedAnswers[questionIndex] = {
      questionId: currentQ.id,
      questionText: currentQ.question,
      userAnswer: answerText,
      analysis: analysis,
      telemetry: telemetry,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setActiveInterview(prev => ({
      ...prev,
      answers: updatedAnswers
    }));

    return analysis;
  };

  // Finish Interview & Generate Comprehensive Report
  const handleFinishInterview = async () => {
    if (!activeInterview) return;

    if (activeInterview.backendSessionId && backendStatus.connected) {
      try {
        await interviewApi.complete(activeInterview.backendSessionId);
      } catch (err) {
        console.warn("Backend interview completion fallback:", err);
      }
    }

    const answers = activeInterview.answers || [];
    const totalAnswered = answers.filter(a => a && a.userAnswer).length;

    // Calculate aggregated scores
    let avgTechnical = 82;
    let avgComm = 74;
    let avgRelevance = 80;
    let avgFluency = 76;

    if (totalAnswered > 0) {
      let sumTech = 0, sumComm = 0, sumRel = 0, sumFlu = 0;
      let count = 0;
      answers.forEach(ans => {
        if (ans && ans.analysis) {
          sumTech += ans.analysis.technical;
          sumComm += ans.analysis.communication;
          sumRel += ans.analysis.relevance;
          sumFlu += ans.analysis.fluency;
          count++;
        }
      });
      if (count > 0) {
        avgTechnical = Math.round(sumTech / count);
        avgComm = Math.round(sumComm / count);
        avgRelevance = Math.round(sumRel / count);
        avgFluency = Math.round(sumFlu / count);
      }
    }

    const overallScore = Math.round((avgTechnical * 0.35) + (avgComm * 0.25) + (avgRelevance * 0.25) + (avgFluency * 0.15));
    const durationMinutes = Math.max(1, Math.round((Date.now() - activeInterview.startTime) / 60000));

    const reportObj = {
      id: activeInterview.id,
      role: activeInterview.config.roleTitle,
      roleId: activeInterview.config.roleId,
      type: `${activeInterview.config.interviewType} Interview (${activeInterview.config.difficulty})`,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      duration: `${durationMinutes} mins`,
      score: overallScore,
      technicalScore: avgTechnical,
      communicationScore: avgComm,
      relevanceScore: avgRelevance,
      fluencyScore: avgFluency,
      status: 'Completed',
      questions: activeInterview.questions.map((q, idx) => {
        const recordedAns = answers[idx];
        return {
          id: q.id,
          question: q.question,
          idealAnswer: q.idealAnswer,
          expectedKeywords: q.expectedKeywords,
          userAnswer: recordedAns ? recordedAns.userAnswer : "No response was recorded for this question.",
          analysis: recordedAns ? recordedAns.analysis : analyzeCandidateAnswer(q, "")
        };
      }),
      strengths: [
        "Good technical concept articulation and keyword usage",
        "Clear explanation of project architecture and design patterns",
        "Natural speaking tone and consistent pacing"
      ],
      improvements: [
        "Structure behavioral responses using the STAR method (Situation, Task, Action, Result)",
        "Elaborate more deeply on edge case handling and error states",
        "Practice typing or vocalizing complex distributed architectures without hesitation"
      ]
    };

    setLatestReport(reportObj);
    setPastInterviews(prev => [reportObj, ...prev.filter(p => p.id !== reportObj.id)]);
    
    // Add to Admin Activity Logs
    const newLog = {
      id: `act-${Date.now()}`,
      time: "Just now",
      candidate: user.name,
      action: `Completed ${activeInterview.config.roleTitle} Mock Round`,
      score: `${overallScore}%`,
      type: "success"
    };
    setAdminLogs(prev => [newLog, ...prev.slice(0, 9)]);

    // Save to Supabase when signed in with a real account. Skipped silently
    // in demo / local mode, and never allowed to break the report flow.
    if (authMode === 'supabase' && supabaseUser) {
      saveInterviewToSupabase({ userId: supabaseUser.id, interview: activeInterview, report: reportObj })
        .catch(() => { /* save helper already logs; never interrupt the flow */ });
    }

    setActiveInterview(null);
    setCurrentPage('report');
    showToast("Interview completed! Report generated successfully.");
  };

  // Resume Upload / Parsing simulation
  const handleProcessResume = (resumeIdOrCustom) => {
    let sample = SAMPLE_RESUMES[0];
    if (typeof resumeIdOrCustom === 'string') {
      const found = SAMPLE_RESUMES.find(r => r.id === resumeIdOrCustom);
      if (found) sample = found;
    }

    const extracted = sample.extractedData;

    // Update user profile with extracted info
    setUser(prev => {
      const existingNames = new Set(prev.skills.map(s => s.name.toLowerCase()));
      const newSkills = [...prev.skills];

      extracted.extractedSkills.forEach(sName => {
        if (!existingNames.has(sName.toLowerCase())) {
          newSkills.push({
            name: sName,
            level: 80,
            category: "Extracted",
            verified: true
          });
        }
      });

      return {
        ...prev,
        degree: extracted.degree,
        university: extracted.college,
        cgpa: `${extracted.cgpa} / 10.0`,
        skills: newSkills,
        profileCompletion: 95
      };
    });

    // Add to Admin Activity Logs
    const newLog = {
      id: `act-${Date.now()}`,
      time: "Just now",
      candidate: user.name,
      action: `Parsed Resume: ${sample.filename} (Confidence: ${extracted.nlpConfidenceScore}%)`,
      score: `${extracted.nlpConfidenceScore}% Confidence`,
      type: "info"
    };
    setAdminLogs(prev => [newLog, ...prev.slice(0, 9)]);

    showToast(`Resume "${sample.filename}" successfully parsed using NLP NER simulation!`);
  };

  // Admin Question Management: Add a new question to the bank
  const handleAddAdminQuestion = (roleId, newQuestion) => {
    setAdminQuestions(prev => {
      const currentList = prev[roleId] || [];
      const updatedList = [
        ...currentList,
        {
          id: Date.now(),
          ...newQuestion
        }
      ];
      return {
        ...prev,
        [roleId]: updatedList
      };
    });

    const newLog = {
      id: `act-${Date.now()}`,
      time: "Just now",
      candidate: "Placement Admin",
      action: `Added new question to ${roleId} question bank`,
      score: "Question Created",
      type: "neutral"
    };
    setAdminLogs(prev => [newLog, ...prev.slice(0, 9)]);

    showToast(`Added new question to ${roleId} question bank successfully!`);
  };

  // Reset demo data to factory defaults
  const handleResetData = () => {
    if (authMode === 'supabase' && supabase) {
      // Keep auth state consistent: a reset also signs the real account out.
      supabase.auth.signOut().catch(() => {});
    }
    setSupabaseUser(null);
    setAuthMode(null);
    localStorage.removeItem('interviewiq_user');
    localStorage.removeItem('interviewiq_history');
    localStorage.removeItem('interviewiq_candidates');
    localStorage.removeItem('interviewiq_questions');
    localStorage.removeItem('interviewiq_logs');
    setUser(INITIAL_USER);
    setPastInterviews(PAST_INTERVIEWS_MOCK);
    setLatestReport(PAST_INTERVIEWS_MOCK[0]);
    setAdminCandidates(MOCK_ADMIN_CANDIDATES);
    setAdminQuestions(QUESTION_BANKS);
    setAdminLogs(MOCK_ADMIN_ACTIVITY_LOGS);
    setUserRole('candidate');
    showToast("Demo data reset to factory initial state.", "info");
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        isAuthenticated,
        setIsAuthenticated,
        userRole,
        setUserRole,
        backendStatus,
        authMode,
        supabaseUser,
        authLoading,
        supabaseEnabled: isSupabaseConfigured(),
        user,
        setUser,
        adminCandidates,
        setAdminCandidates,
        adminQuestions,
        setAdminQuestions,
        adminLogs,
        selectedRole,
        setSelectedRole,
        interviewConfig,
        setInterviewConfig,
        activeInterview,
        setActiveInterview,
        latestReport,
        setLatestReport,
        pastInterviews,
        setPastInterviews,
        toastMessage,
        showToast,
        handleLogin,
        handleSignup,
        handleAdminLogin,
        handleLogout,
        handleStartInterview,
        handleAnswerSubmit,
        handleFinishInterview,
        handleProcessResume,
        handleAddAdminQuestion,
        handleResetData
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

