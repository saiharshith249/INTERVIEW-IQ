import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { WebcamStream } from '../components/common/WebcamStream';
import { AudioVisualizer } from '../components/common/AudioVisualizer';
import { ProgressBar } from '../components/common/ProgressBar';
import { AIAvatarGraphic } from '../components/common/AIAvatarGraphic';

export function AIAvatarInterviewPage() {
  const { 
    activeInterview, 
    handleAnswerSubmit, 
    handleFinishInterview, 
    setCurrentPage, 
    user 
  } = useApp();

  const hasValidSession = Boolean(activeInterview && activeInterview.questions && activeInterview.questions.length > 0);
  const questions = activeInterview?.questions || [];
  const config = activeInterview?.config || { roleTitle: 'Interview', interviewType: 'Technical', difficulty: 'Medium', mode: 'Text' };

  const [currentQIndex, setCurrentQIndex] = useState(activeInterview?.currentQuestionIndex || 0);
  const currentQuestion = questions[currentQIndex] || questions[0] || {};

  const [candidateText, setCandidateText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeakingQuestion, setIsSpeakingQuestion] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showIdealHint, setShowIdealHint] = useState(false);

  const recognitionRef = useRef(null);
  const videoRef = useRef(null);
  const speechStartTimeRef = useRef(null);
  const audioDurationRef = useRef(0);

  useEffect(() => {
    if (!hasValidSession) {
      setCurrentPage('setup');
    }
  }, [hasValidSession, setCurrentPage]);

  useEffect(() => {
    const existing = activeInterview?.answers && activeInterview.answers[currentQIndex];
    if (existing) {
      // oxlint-disable-next-line react/set-state-in-effect
      setCandidateText(existing.userAnswer || '');
      setAnalysisResult(existing.analysis || null);
    } else {
      // oxlint-disable-next-line react/set-state-in-effect
      setCandidateText('');
      setAnalysisResult(null);
    }
    setShowIdealHint(false);
  }, [currentQIndex, activeInterview?.answers]);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!hasValidSession) {
    return null;
  }

  const formatTimer = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayQuestionAudio = () => {
    if (!('speechSynthesis' in window)) {
      alert("Web Speech synthesis is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    if (isSpeakingQuestion) {
      setIsSpeakingQuestion(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(currentQuestion.question);
    utterance.rate = 0.95;
    utterance.pitch = config.interviewerGender === 'male' ? 0.9 : 1.05;

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const preferred = voices.find(v => 
        config.interviewerGender === 'male' 
          ? (v.name.includes('Male') || v.name.includes('David') || v.name.includes('Google UK English Male'))
          : (v.name.includes('Female') || v.name.includes('Samantha') || v.name.includes('Google US English'))
      );
      if (preferred) utterance.voice = preferred;
    }

    utterance.onstart = () => setIsSpeakingQuestion(true);
    utterance.onend = () => setIsSpeakingQuestion(false);
    utterance.onerror = () => setIsSpeakingQuestion(false);

    window.speechSynthesis.speak(utterance);
  };

  const toggleSpeechRecognition = () => {
    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (speechStartTimeRef.current) {
        audioDurationRef.current += (Date.now() - speechStartTimeRef.current) / 1000;
        speechStartTimeRef.current = null;
      }
      setIsRecording(false);
    } else {
      speechStartTimeRef.current = Date.now();
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => setIsRecording(true);
        recognition.onresult = (event) => {
          let transcript = '';
          for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          setCandidateText(transcript);
        };
        recognition.onerror = () => setIsRecording(false);
        recognition.onend = () => setIsRecording(false);

        recognitionRef.current = recognition;
        recognition.start();
      } else {
        setIsRecording(true);
        setTimeout(() => {
          setCandidateText(prev => prev ? prev + " " + currentQuestion.sampleStrongAnswer : currentQuestion.sampleStrongAnswer);
          audioDurationRef.current += 6.5;
          setIsRecording(false);
        }, 3000);
      }
    }
  };

  const insertSampleAnswer = (type = 'strong') => {
    if (type === 'strong') {
      setCandidateText(currentQuestion.sampleStrongAnswer);
      audioDurationRef.current = 14.5;
    } else {
      setCandidateText(currentQuestion.sampleWeakAnswer);
      audioDurationRef.current = 4.0;
    }
  };

  const onSubmitAnswer = () => {
    if (!candidateText.trim()) return;

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeakingQuestion(false);
    }
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      if (speechStartTimeRef.current) {
        audioDurationRef.current += (Date.now() - speechStartTimeRef.current) / 1000;
        speechStartTimeRef.current = null;
      }
      setIsRecording(false);
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    // Frame capture from webcam video element
    let frameBase64 = null;
    if (config.mode === 'Video' && videoRef.current && videoRef.current.readyState >= 2) {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 320;
        canvas.height = 240;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        frameBase64 = canvas.toDataURL('image/jpeg', 0.65);
      } catch (err) {
        console.warn("Video snapshot frame capture fallback:", err);
      }
    }

    const measuredDuration = audioDurationRef.current;

    setTimeout(async () => {
      const result = await handleAnswerSubmit(currentQIndex, candidateText, {
        audioDurationSeconds: measuredDuration,
        videoFrameBase64: frameBase64
      });
      setAnalysisResult(result);
      setIsAnalyzing(false);
    }, 1100);
  };

  const handleNext = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      handleFinishInterview();
    }
  };

  const handlePrev = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex(currentQIndex - 1);
    }
  };

  const interviewerName = config.interviewerGender === 'male' ? 'David Chen' : 'Dr. Sarah Lin';
  const interviewerRole = config.interviewerGender === 'male' ? 'Engineering Director' : 'Lead Technical Architect';

  return (
    <div className="page-content" style={{ maxWidth: '1400px' }}>
      {/* Top Session Progress Bar */}
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '1rem 1.75rem',
        marginBottom: '1.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span className="badge badge-primary" style={{ fontSize: '0.84rem', padding: '0.35rem 0.85rem' }}>
            {config.roleTitle} Practice
          </span>
          <span className="badge badge-neutral">
            {config.interviewType} • {config.difficulty}
          </span>
          <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            Session Time: <strong style={{ color: 'var(--text-primary)' }}>{formatTimer(elapsedSeconds)}</strong>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ minWidth: '180px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '4px' }}>
              <span>Question Progress</span>
              <span style={{ color: 'var(--primary)' }}>{currentQIndex + 1} of {questions.length}</span>
            </div>
            <ProgressBar value={currentQIndex + 1} max={questions.length} color="primary" height={6} />
          </div>

          <button
            onClick={handleFinishInterview}
            className="btn btn-secondary btn-sm"
            style={{ color: 'var(--danger)', borderColor: 'var(--danger-border)' }}
          >
            Finish Early
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(340px, 410px) 1fr',
        gap: '1.5rem',
        alignItems: 'start'
      }}>
        {/* LEFT COLUMN: Interviewer Persona + Candidate Webcam Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Interviewer Card */}
          <div className="card" style={{ padding: '1.6rem', textAlign: 'center', backgroundColor: '#18191C', color: '#FFFFFF' }}>
            <div style={{
              width: '100%',
              aspectRatio: '16/11',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: '#26272B',
              marginBottom: '1rem',
              border: isSpeakingQuestion ? '2px solid #3B82F6' : '1px solid #3F3F46',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
              position: 'relative'
            }}>
              {/* Interviewer Avatar Graphic */}
              <AIAvatarGraphic
                isSpeaking={isSpeakingQuestion}
                isListening={isRecording}
                interviewerGender={config.interviewerGender}
                name={interviewerName}
              />

              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#F8FAFC' }}>
                {interviewerName}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#A1A1AA', marginTop: '2px' }}>
                {interviewerRole}
              </div>

              {/* Status Pill */}
              <div style={{
                marginTop: '0.75rem',
                backgroundColor: isSpeakingQuestion ? 'rgba(37, 99, 235, 0.9)' : 'rgba(38, 39, 43, 0.9)',
                color: '#FFFFFF',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.74rem',
                fontWeight: 600,
                border: '1px solid rgba(255, 255, 255, 0.12)'
              }}>
                {isSpeakingQuestion ? 'Speaking question aloud...' : 'Listening attentively to your response'}
              </div>
            </div>

            {/* Listen Button */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
              <button
                onClick={handlePlayQuestionAudio}
                style={{
                  backgroundColor: isSpeakingQuestion ? '#DC2626' : '#2563EB',
                  color: '#FFFFFF',
                  padding: '9px 18px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
                }}
              >
                {isSpeakingQuestion ? "Stop Question Audio" : "Listen to Question Aloud"}
              </button>
            </div>

            <div style={{ marginTop: '0.85rem' }}>
              <AudioVisualizer isSpeaking={isSpeakingQuestion} isActive={isRecording} color="#60a5fa" />
            </div>
          </div>

          {/* Candidate Webcam Feed */}
          <WebcamStream isVideoMode={config.mode === 'Video'} candidateName={user.name} videoRef={videoRef} />
        </div>

        {/* RIGHT COLUMN: Question Prompt & Answer Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Question Card */}
          <div className="card" style={{ borderLeft: '4px solid var(--primary)', padding: '1.6rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: 'var(--primary)',
                  letterSpacing: '0.04em'
                }}>
                  Question {currentQIndex + 1} of {questions.length}
                </span>
                <span className="badge badge-neutral" style={{ fontSize: '0.74rem' }}>
                  {currentQuestion.type}
                </span>
              </div>

              <button
                onClick={() => setShowIdealHint(!showIdealHint)}
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--primary)',
                  fontWeight: 600
                }}
              >
                {showIdealHint ? "Hide Key Concepts" : "View Key Concepts"}
              </button>
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.5 }}>
              "{currentQuestion.question}"
            </h3>

            {showIdealHint && (
              <div style={{
                marginTop: '1rem',
                padding: '0.95rem 1.15rem',
                backgroundColor: 'var(--primary-light)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.84rem',
                color: 'var(--text-secondary)',
                border: '1px solid var(--primary-border)'
              }}>
                <div style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: '4px' }}>Topics to consider mentioning:</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {currentQuestion.expectedKeywords.map((kw, i) => (
                    <span key={i} className="badge badge-primary" style={{ fontSize: '0.74rem' }}>
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Candidate Answer Workspace */}
          <div className="card">
            <div className="card-header" style={{ marginBottom: '0.75rem' }}>
              <div>
                <div className="card-title" style={{ fontSize: '1rem' }}>
                  Your Response
                </div>
                <div className="card-subtitle">
                  Take a moment to gather your thoughts. Speak naturally or type below.
                </div>
              </div>

              {/* Sample Answers for presentation demo */}
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button
                  id="btn-sample-strong-answer"
                  type="button"
                  onClick={() => insertSampleAnswer('strong')}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '0.76rem', padding: '4px 10px' }}
                >
                  Sample Strong Answer
                </button>
                <button
                  type="button"
                  onClick={() => insertSampleAnswer('weak')}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '0.76rem', padding: '4px 10px' }}
                >
                  Sample Brief Answer
                </button>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '0.85rem' }}>
              <textarea
                value={candidateText}
                onChange={(e) => setCandidateText(e.target.value)}
                placeholder="Type or speak your answer here. Mention specific architectures, choices you made, and how you solved challenges..."
                className="form-control"
                style={{
                  minHeight: '140px',
                  fontSize: '0.94rem',
                  lineHeight: '1.65'
                }}
              />
            </div>

            {/* Answer Controls */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <button
                  type="button"
                  onClick={toggleSpeechRecognition}
                  className={`btn btn-sm ${isRecording ? 'btn-danger' : 'btn-secondary'}`}
                >
                  {isRecording ? "Stop Transcriber" : "Voice Input (Speak Answer)"}
                </button>

                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Word Count: <strong>{candidateText.trim() ? candidateText.trim().split(/\s+/).length : 0} words</strong>
                </span>
              </div>

              <button
                id="btn-submit-answer"
                type="button"
                onClick={onSubmitAnswer}
                disabled={!candidateText.trim() || isAnalyzing}
                className="btn btn-primary btn-sm"
                style={{ padding: '0.6rem 1.4rem', fontWeight: 700 }}
              >
                {isAnalyzing ? "Reviewing Answer..." : "Submit & Get Feedback"}
              </button>
            </div>
          </div>

          {/* Feedback Review Progress State */}
          {isAnalyzing && (
            <div className="card" style={{ backgroundColor: 'var(--bg-card-subtle)', textAlign: 'center', padding: '2rem 1.5rem' }}>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                Reviewing your answer...
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto 1.15rem' }}>
                Checking technical depth, key concept coverage, and speaking pace.
              </p>
              <div style={{ maxWidth: '280px', margin: '0 auto' }}>
                <ProgressBar value={75} color="primary" height={6} />
              </div>
            </div>
          )}

          {/* Constructive Human Feedback Panel */}
          {analysisResult && !isAnalyzing && (
            <div className="card" style={{
              borderLeft: `4px solid ${analysisResult.relevance >= 75 ? 'var(--success)' : 'var(--warning)'}`,
              backgroundColor: '#FFFFFF',
              boxShadow: 'var(--shadow-md)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    Interviewer Feedback: {analysisResult.verdict}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Constructive evaluation from this round
                  </div>
                </div>
                <span className={`badge ${analysisResult.relevance >= 75 ? 'badge-success' : 'badge-warning'}`}>
                  {analysisResult.confidenceLabel}
                </span>
              </div>

              {/* 4 Score Metrics */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '0.75rem',
                marginBottom: '1rem'
              }}>
                <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-card-muted)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700 }}>Answer Alignment</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)', marginTop: '2px' }}>{analysisResult.relevance}%</div>
                </div>
                <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-card-muted)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700 }}>Technical Depth</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--indigo)', marginTop: '2px' }}>{analysisResult.technical}%</div>
                </div>
                <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-card-muted)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700 }}>Communication</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--success)', marginTop: '2px' }}>{analysisResult.communication}%</div>
                </div>
                <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-card-muted)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700 }}>Speaking Pace</div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>{analysisResult.speakingPace}</div>
                </div>
              </div>

              {/* Concepts detected */}
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                  Key concepts touched on in your answer:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {analysisResult.detectedKeywords.length > 0 ? (
                    analysisResult.detectedKeywords.map((kw, i) => (
                      <span key={i} className="badge badge-success">
                        {kw}
                      </span>
                    ))
                  ) : (
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No technical keywords detected. Try expanding with specific tools and principles.</span>
                  )}
                </div>
              </div>

              {/* Strengths & Improvements */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem', fontSize: '0.84rem' }}>
                {analysisResult.strengths && analysisResult.strengths.length > 0 && (
                  <div style={{ backgroundColor: 'var(--success-light)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--success-border)' }}>
                    <strong style={{ color: 'var(--success)', display: 'block', marginBottom: '4px' }}>What worked well:</strong>
                    <ul style={{ paddingLeft: '1.1rem', margin: 0, lineHeight: 1.5 }}>
                      {analysisResult.strengths.map((s, idx) => (
                        <li key={idx} style={{ color: '#065F46' }}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {analysisResult.improvements && analysisResult.improvements.length > 0 && (
                  <div style={{ backgroundColor: 'var(--warning-light)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--warning-border)' }}>
                    <strong style={{ color: 'var(--warning)', display: 'block', marginBottom: '4px' }}>How to make it stronger:</strong>
                    <ul style={{ paddingLeft: '1.1rem', margin: 0, lineHeight: 1.5 }}>
                      {analysisResult.improvements.map((imp, idx) => (
                        <li key={idx} style={{ color: '#92400E' }}>{imp}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Explainable Attribution Points */}
              {analysisResult.scoreBreakdown && (
                <div style={{ marginTop: '1rem', padding: '0.85rem 1rem', backgroundColor: 'var(--bg-card-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Transparent Score Attribution (Explainable AI):
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px', fontSize: '0.78rem' }}>
                    <div>Concepts: <strong>+{analysisResult.scoreBreakdown.concept_points}</strong> / 45 pts</div>
                    <div>Semantic Fit: <strong>+{analysisResult.scoreBreakdown.semantic_points}</strong> / 25 pts</div>
                    <div>Depth: <strong>+{analysisResult.scoreBreakdown.depth_points}</strong> / 20 pts</div>
                    <div>Coherence: <strong>+{analysisResult.scoreBreakdown.coherence_points}</strong> / 10 pts</div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Conversational Follow-Up Challenge Card */}
          {analysisResult && !isAnalyzing && analysisResult.followUpPrompt && (
            <div className="card" style={{
              borderLeft: '4px solid #2563EB',
              backgroundColor: '#FFFFFF',
              boxShadow: 'var(--shadow-md)',
              padding: '1.4rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="badge badge-primary">Follow-Up Probing Question</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {interviewerName} ({interviewerRole})
                  </span>
                </div>
                <span className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>
                  Conversational AI Context
                </span>
              </div>

              <div style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.85rem', lineHeight: 1.5 }}>
                "{analysisResult.followUpPrompt}"
              </div>

              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.4 }}>
                The interviewer is testing your architectural trade-offs based directly on what you answered above.
              </p>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => {
                    setCandidateText(prev => prev ? prev + "\n\nFollow-Up Clarification: " : "Follow-Up Clarification: ");
                    window.scrollTo({ top: 320, behavior: 'smooth' });
                  }}
                  className="btn btn-outline-primary btn-sm"
                >
                  Answer Follow-Up Question
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn btn-primary btn-sm"
                >
                  Continue to Next Question →
                </button>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '0.5rem'
          }}>
            <button
              onClick={handlePrev}
              disabled={currentQIndex === 0}
              className="btn btn-secondary btn-sm"
            >
              Previous Question
            </button>

            {currentQIndex < questions.length - 1 ? (
              <button
                id="btn-next-question"
                onClick={handleNext}
                className="btn btn-primary btn-sm"
                style={{ padding: '0.65rem 1.5rem', fontWeight: 700 }}
              >
                Next Question
              </button>
            ) : (
              <button
                id="btn-complete-round"
                onClick={handleFinishInterview}
                className="btn btn-success btn-sm"
                style={{ padding: '0.65rem 1.8rem', fontWeight: 800 }}
              >
                Complete Round & View Scorecard
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
