import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MetricCard } from '../components/common/MetricCard';

export function InterviewReportPage() {
  const { latestReport, setCurrentPage, setSelectedRole } = useApp();
  const [expandedIndex, setExpandedIndex] = useState(0);

  const report = latestReport || {
    id: "int-101",
    role: "Full Stack Developer",
    roleId: "fullstack",
    type: "Technical & Architecture Round",
    date: "06 Oct 2026",
    duration: "18 mins",
    score: 78,
    technicalScore: 82,
    communicationScore: 74,
    relevanceScore: 80,
    fluencyScore: 76,
    strengths: [
      "Solid understanding of asynchronous JavaScript and React state lifecycles",
      "Clear explanation of project architecture and modular RESTful API design",
      "Natural and accurate use of technical concepts (REST APIs, Redux Toolkit, MongoDB indexing)"
    ],
    improvements: [
      "Try using the STAR format (Situation, Task, Action, Result) when explaining past project decisions",
      "Take a breath and reduce hesitation pauses when discussing distributed database caching",
      "Mention production error handling and monitoring tools (like Sentry or logging)"
    ],
    questions: [
      {
        id: 1,
        question: "Tell me about yourself and your journey with web development.",
        userAnswer: "I am a final-year Computer Science undergraduate with a focus on full-stack development using React and Node.js. I have built several projects including an E-Commerce platform with Stripe payment and a Campus Placement portal.",
        analysis: {
          relevance: 88,
          verdict: "Strong & Well-Structured",
          detectedKeywords: ["Computer Science", "full-stack", "React", "Node.js", "projects", "payment"],
          strengths: ["Clear educational context and project highlights"],
          improvements: ["Can emphasize future learning goals"]
        }
      },
      {
        id: 2,
        question: "What is the key architectural difference between frontend and backend development, and how do they communicate?",
        userAnswer: "Frontend runs in the client browser handling UI and state rendering with React. Backend runs on servers managing business logic and database persistence. They communicate via HTTP/HTTPS REST APIs exchanging JSON payloads.",
        analysis: {
          relevance: 90,
          verdict: "Comprehensive Technical Clarity",
          detectedKeywords: ["client", "browser", "React", "server", "business logic", "database", "HTTP", "REST APIs", "JSON"],
          strengths: ["Clear boundary definition and correct protocol identification"],
          improvements: ["Could briefly mention WebSocket or GraphQL as alternatives"]
        }
      },
      {
        id: 3,
        question: "Explain a technical project you have worked on. What architectural decisions did you make, and how did you handle state or data flow?",
        userAnswer: "In my Full-Stack E-Commerce project, I designed a decoupled client-server architecture. For state management, I utilized Redux Toolkit for global shopping cart and user authentication states, while using React query patterns for server data caching.",
        analysis: {
          relevance: 85,
          verdict: "Strong Architecture & State Explanation",
          detectedKeywords: ["architecture", "Redux Toolkit", "shopping cart", "authentication", "React query", "caching"],
          strengths: ["Good justification for using Redux Toolkit to prevent prop drilling"],
          improvements: ["Add metrics on performance benchmarks achieved"]
        }
      },
      {
        id: 4,
        question: "How do you approach debugging a difficult technical problem when an API request fails in production or development?",
        userAnswer: "When an API request fails, I check the Network tab in DevTools for status codes, then inspect server logs for uncaught exceptions. I reproduce the issue in Postman, use breakpoints, and write tests.",
        analysis: {
          relevance: 82,
          verdict: "Methodical Root-Cause Strategy",
          detectedKeywords: ["Network tab", "DevTools", "status codes", "server logs", "Postman", "breakpoints", "tests"],
          strengths: ["Structured step-by-step diagnostic workflow"],
          improvements: ["Mention monitoring tools like Sentry for production tracking"]
        }
      },
      {
        id: 5,
        question: "Why should we hire you for this role, and how do your technical skills align with our engineering goals?",
        userAnswer: "I bring a strong blend of foundational computer science knowledge and hands-on full-stack engineering experience. I write clean code, learn quickly, and take ownership of user-facing features.",
        analysis: {
          relevance: 78,
          verdict: "Positive & Clear Value Proposition",
          detectedKeywords: ["computer science", "full-stack", "clean code", "ownership", "engineering"],
          strengths: ["Demonstrates genuine enthusiasm and teamwork orientation"],
          improvements: ["Connect specific past project deliverables with prospective team value"]
        }
      }
    ]
  };

  const handleRetake = () => {
    setSelectedRole(report.roleId || 'fullstack');
    setCurrentPage('setup');
  };

  return (
    <div className="page-content">
      {/* Friendly Scorecard Banner */}
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-xl)',
        padding: '2rem 2.25rem',
        marginBottom: '2rem',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.5rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.35rem' }}>
            <span className="badge badge-success">Completed</span>
            <span className="badge badge-neutral">{report.date}</span>
            <span className="badge badge-neutral">{report.duration}</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Your {report.role} Practice Feedback
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Here is how you performed and concrete ways to sharpen your answers for real interview rounds.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => window.print()}
            className="btn btn-secondary btn-sm"
          >
            Save or Print Summary
          </button>
          <button
            onClick={handleRetake}
            className="btn btn-outline-primary btn-sm"
          >
            Practice Again
          </button>
        </div>
      </div>

      {/* Main Scorecard Metrics */}
      <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <MetricCard
          label="Overall Readiness"
          value={`${report.score}%`}
          subtext="Strong graduate level performance"
          color="primary"
          badgeText="Good Round"
        />
        <MetricCard
          label="Technical Depth"
          value={`${report.technicalScore}%`}
          subtext="Solid architecture & data flow"
          color="indigo"
          badgeText="Strong"
        />
        <MetricCard
          label="Answer Relevance"
          value={`${report.relevanceScore}%`}
          subtext="Directly answered core prompts"
          color="success"
          badgeText="On Point"
        />
        <MetricCard
          label="Communication"
          value={`${report.communicationScore}%`}
          subtext="Clear explanations and tone"
          color="warning"
          badgeText="Clear"
        />
        <MetricCard
          label="Fluency & Pace"
          value={report.fluencyScore != null ? `${report.fluencyScore}%` : '—'}
          subtext={report.fluencyScore != null ? 'Natural speaking pace (135 WPM)' : 'Fluency is not stored for saved interviews'}
          color="primary"
          badgeText="Natural"
        />
      </div>

      {/* Strengths & Improvement Advice */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {/* STRENGTHS */}
        <div className="card" style={{ borderLeft: '4px solid var(--success)' }}>
          <div className="card-header" style={{ marginBottom: '0.85rem' }}>
            <div>
              <div className="card-title" style={{ color: 'var(--success)' }}>
                What You Did Really Well
              </div>
              <div className="card-subtitle">Keep doing these in your real interviews</div>
            </div>
            <span className="badge badge-success">3 Highlights</span>
          </div>

          <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {(report.strengths || []).map((str, idx) => (
              <li key={idx} style={{ lineHeight: 1.55 }}>
                <strong style={{ color: 'var(--text-primary)' }}>{str.split(' ')[0]} {str.split(' ')[1]}:</strong> {str.split(' ').slice(2).join(' ')}
              </li>
            ))}
          </ul>
        </div>

        {/* AREAS TO IMPROVE */}
        <div className="card" style={{ borderLeft: '4px solid var(--warning)' }}>
          <div className="card-header" style={{ marginBottom: '0.85rem' }}>
            <div>
              <div className="card-title" style={{ color: 'var(--warning)' }}>
                Actionable Advice for Next Round
              </div>
              <div className="card-subtitle">Small refinements that make a big impression</div>
            </div>
            <span className="badge badge-warning">Next Steps</span>
          </div>

          <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {(report.improvements || []).map((imp, idx) => (
              <li key={idx} style={{ lineHeight: 1.55 }}>
                <strong style={{ color: 'var(--text-primary)' }}>{imp.split(' ')[0]} {imp.split(' ')[1]}:</strong> {imp.split(' ').slice(2).join(' ')}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* QUESTION-BY-QUESTION IN-DEPTH ANALYSIS */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <div>
            <div className="card-title">
              Your Answers & Question Breakdown
            </div>
            <div className="card-subtitle">Review what you said, key concepts detected, and suggestions for each prompt</div>
          </div>
          <span className="badge badge-primary">{report.questions ? report.questions.length : 5} Questions</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {(report.questions || []).map((qItem, idx) => {
            const isExpanded = expandedIndex === idx;
            const qAnalysis = qItem.analysis || {};
            return (
              <div key={idx} className="accordion-item">
                <div
                  className="accordion-header"
                  onClick={() => setExpandedIndex(isExpanded ? -1 : idx)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary)',
                      fontSize: '0.82rem',
                      fontWeight: 800
                    }}>
                      {idx + 1}
                    </span>
                    <span style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {qItem.question}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className={`badge ${qAnalysis.relevance >= 75 ? 'badge-success' : 'badge-warning'}`}>
                      {qAnalysis.relevance || 80}% Alignment
                    </span>
                    <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      {isExpanded ? 'Hide' : 'Review'}
                    </span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="accordion-body">
                    {/* Candidate Answer Box */}
                    <div style={{ marginBottom: '1.15rem' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        What you said:
                      </div>
                      <div style={{
                        padding: '0.95rem 1.15rem',
                        backgroundColor: '#FFFFFF',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.92rem',
                        color: 'var(--text-primary)',
                        lineHeight: 1.6
                      }}>
                        "{qItem.userAnswer}"
                      </div>
                    </div>

                    {/* Detected Keywords */}
                    {qAnalysis.detectedKeywords && qAnalysis.detectedKeywords.length > 0 && (
                      <div style={{ marginBottom: '1.15rem' }}>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                          Key concepts detected in your explanation:
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {qAnalysis.detectedKeywords.map((kw, kIdx) => (
                            <span key={kIdx} className="badge badge-success" style={{ fontSize: '0.74rem' }}>
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Strengths & Improvements */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem', fontSize: '0.84rem' }}>
                      {qAnalysis.strengths && (
                        <div style={{ backgroundColor: 'var(--success-light)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--success-border)' }}>
                          <strong style={{ color: 'var(--success)', display: 'block', marginBottom: '2px' }}>Highlight:</strong>
                          <div style={{ color: '#065F46', lineHeight: 1.5 }}>{qAnalysis.strengths.join('. ')}</div>
                        </div>
                      )}
                      {qAnalysis.improvements && (
                        <div style={{ backgroundColor: 'var(--warning-light)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--warning-border)' }}>
                          <strong style={{ color: 'var(--warning)', display: 'block', marginBottom: '2px' }}>Refinement tip:</strong>
                          <div style={{ color: '#92400E', lineHeight: 1.5 }}>{qAnalysis.improvements.join('. ')}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-xl)',
        padding: '1.5rem 2.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        boxShadow: 'var(--shadow-md)'
      }}>
        <button
          id="btn-report-back-dashboard"
          onClick={() => setCurrentPage('dashboard')}
          className="btn btn-secondary"
        >
          Back to Dashboard
        </button>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            id="btn-report-see-skillgap"
            onClick={() => {
              setSelectedRole(report.roleId || 'fullstack');
              setCurrentPage('skillgap');
            }}
            className="btn btn-outline-primary"
          >
            See Skills You Need to Learn
          </button>

          <button
            id="btn-report-see-career"
            onClick={() => setCurrentPage('career')}
            className="btn btn-primary"
          >
            Explore Career Recommendations
          </button>
        </div>
      </div>
    </div>
  );
}
