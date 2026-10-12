import React from 'react';
import { useApp } from '../context/AppContext';

export function LandingPage() {
  const { setCurrentPage, handleLogin, handleAdminLogin } = useApp();

  const handleStartPractice = () => {
    handleLogin('rahul.sharma@university.edu', 'demo123', true);
  };

  const handleExploreAdmin = () => {
    handleAdminLogin();
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8F9FA', color: '#111827' }}>
      {/* Top Navbar */}
      <header style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E5E7EB',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '1rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          {/* Logo & Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setCurrentPage('landing')}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              backgroundColor: '#2563EB',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '1.05rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              letterSpacing: '-0.02em'
            }}>
              IQ
            </div>
            <div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#111827', letterSpacing: '-0.02em' }}>
                Interview IQ
              </div>
              <div style={{ fontSize: '0.68rem', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                AI-Powered Multi-Modal Platform
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <a href="#features" style={{ fontSize: '0.88rem', fontWeight: 600, color: '#4B5563', textDecoration: 'none' }}>
              Core Features
            </a>
            <a href="#workflow" style={{ fontSize: '0.88rem', fontWeight: 600, color: '#4B5563', textDecoration: 'none' }}>
              How It Works
            </a>
            <a href="#architecture" style={{ fontSize: '0.88rem', fontWeight: 600, color: '#4B5563', textDecoration: 'none' }}>
              Architecture
            </a>
          </nav>

          {/* CTA Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              id="btn-landing-sign-in"
              onClick={() => setCurrentPage('login')}
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: '#374151',
                backgroundColor: '#F3F4F6',
                border: '1px solid #E5E7EB',
                borderRadius: '8px'
              }}
            >
              Sign In
            </button>
            <button
              id="btn-landing-nav-demo"
              onClick={handleStartPractice}
              style={{
                padding: '0.5rem 1.25rem',
                fontSize: '0.85rem',
                fontWeight: 700,
                color: '#FFFFFF',
                backgroundColor: '#2563EB',
                border: 'none',
                borderRadius: '8px',
                boxShadow: '0 1px 2px rgba(37, 99, 235, 0.2)'
              }}
            >
              One-Click Demo
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '4.5rem 1.5rem 3.5rem',
        textAlign: 'center'
      }}>
        {/* Academic Project Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '5px 14px',
          backgroundColor: '#EFF6FF',
          border: '1px solid #DBEAFE',
          borderRadius: '9999px',
          fontSize: '0.78rem',
          fontWeight: 700,
          color: '#1D4ED8',
          marginBottom: '1.5rem'
        }}>
          <span>College Mini-Project 2026</span>
          <span style={{ color: '#93C5FD' }}>•</span>
          <span>Phase 1 Functional Frontend Evaluation</span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
          fontWeight: 900,
          color: '#111827',
          lineHeight: 1.18,
          letterSpacing: '-0.03em',
          maxWidth: '960px',
          margin: '0 auto 1.5rem'
        }}>
          AI-Powered Multi-Modal Interview Analysis and Career Recommendation Platform
        </h1>

        <p style={{
          fontSize: '1.12rem',
          color: '#4B5563',
          maxWidth: '780px',
          margin: '0 auto 2.25rem',
          lineHeight: 1.6
        }}>
          Practice real-time technical and HR interviews with an AI Avatar panelist. Receive structured rubric evaluations on technical depth and communication, map your skill gaps against industry benchmarks, and discover best-fit job roles.
        </p>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '3rem'
        }}>
          <button
            id="btn-landing-start-practice"
            onClick={handleStartPractice}
            style={{
              padding: '0.9rem 2.2rem',
              fontSize: '1rem',
              fontWeight: 800,
              color: '#FFFFFF',
              backgroundColor: '#2563EB',
              border: 'none',
              borderRadius: '10px',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.25)',
              cursor: 'pointer'
            }}
          >
            Start Practice Interview
          </button>

          <a
            id="link-explore-features"
            href="#features"
            style={{
              padding: '0.9rem 1.8rem',
              fontSize: '1rem',
              fontWeight: 700,
              color: '#374151',
              backgroundColor: '#FFFFFF',
              border: '1px solid #D1D5DB',
              borderRadius: '10px',
              textDecoration: 'none',
              display: 'inline-block'
            }}
          >
            Explore Platform Features
          </a>

          <button
            id="btn-landing-admin-review"
            onClick={handleExploreAdmin}
            style={{
              padding: '0.9rem 1.6rem',
              fontSize: '0.92rem',
              fontWeight: 700,
              color: '#4338CA',
              backgroundColor: '#EEF2FF',
              border: '1px solid #C7D2FE',
              borderRadius: '10px',
              cursor: 'pointer'
            }}
          >
            Faculty & Admin Review Portal
          </button>
        </div>

        {/* Hero Interactive Highlights Card */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5E7EB',
          borderRadius: '16px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
          padding: '2rem',
          maxWidth: '1080px',
          margin: '0 auto',
          textAlign: 'left'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem'
          }}>
            <div style={{ borderLeft: '3px solid #2563EB', paddingLeft: '1rem' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase' }}>
                AI Interviewer Panel
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#111827', marginTop: '2px' }}>
                Dr. Sarah Lin & David Chen
              </div>
              <div style={{ fontSize: '0.84rem', color: '#4B5563', marginTop: '4px' }}>
                Multi-modal speech synthesis, voice transcription, and video telemetry.
              </div>
            </div>

            <div style={{ borderLeft: '3px solid #059669', paddingLeft: '1rem' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase' }}>
                NLP Rubric Analysis
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#111827', marginTop: '2px' }}>
                Keyword & Depth Scoring
              </div>
              <div style={{ fontSize: '0.84rem', color: '#4B5563', marginTop: '4px' }}>
                Evaluates answer relevance, core concepts covered, and speaking pace.
              </div>
            </div>

            <div style={{ borderLeft: '3px solid #D97706', paddingLeft: '1rem' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase' }}>
                Skill Gap Matrix
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#111827', marginTop: '2px' }}>
                Industry Benchmarks
              </div>
              <div style={{ fontSize: '0.84rem', color: '#4B5563', marginTop: '4px' }}>
                Maps candidate competencies against real engineering job expectations.
              </div>
            </div>

            <div style={{ borderLeft: '3px solid #4F46E5', paddingLeft: '1rem' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase' }}>
                Career Recommendation
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#111827', marginTop: '2px' }}>
                Weighted Role Matching
              </div>
              <div style={{ fontSize: '0.84rem', color: '#4B5563', marginTop: '4px' }}>
                Ranked suitability scores across Full Stack, AI/ML, Frontend, and Data roles.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section id="features" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '4rem 1.5rem',
        borderTop: '1px solid #E5E7EB'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span style={{
            fontSize: '0.8rem',
            fontWeight: 700,
            color: '#2563EB',
            textTransform: 'uppercase',
            letterSpacing: '0.04em'
          }}>
            Platform Capabilities
          </span>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#111827', marginTop: '0.25rem' }}>
            Engineered for Comprehensive Student Interview Preparation
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#6B7280', maxWidth: '640px', margin: '0.5rem auto 0' }}>
            A modular multi-tier platform built with standard software engineering practices for academic demonstration.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.75rem'
        }}>
          {/* Card 1 */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '12px',
            padding: '1.75rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: '#EFF6FF',
              color: '#2563EB',
              fontWeight: 800,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem'
            }}>
              01
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#111827', marginBottom: '0.5rem' }}>
              Interactive AI Avatar Workspace
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#4B5563', lineHeight: 1.6 }}>
              Conduct simulated rounds with virtual panelist personas. Supports browser Web Speech text-to-speech, real-time voice speech recognition, live webcam preview, and keyboard inputs.
            </p>
          </div>

          {/* Card 2 */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '12px',
            padding: '1.75rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: '#ECFDF5',
              color: '#059669',
              fontWeight: 800,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem'
            }}>
              02
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#111827', marginBottom: '0.5rem' }}>
              Instant Multi-Modal NLP Rubric
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#4B5563', lineHeight: 1.6 }}>
              Evaluates response relevance, technical vocabulary matching, speaking pace in words per minute (WPM), and question-by-question strengths and actionable recommendations.
            </p>
          </div>

          {/* Card 3 */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '12px',
            padding: '1.75rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: '#FFFBEB',
              color: '#D97706',
              fontWeight: 800,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem'
            }}>
              03
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#111827', marginBottom: '0.5rem' }}>
              Skill Gap & Competency Matrix
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#4B5563', lineHeight: 1.6 }}>
              Cross-references the candidate's verified skills against industry benchmarks. Highlights matching proficiencies, missing competencies, and prioritized learning roadmaps.
            </p>
          </div>

          {/* Card 4 */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '12px',
            padding: '1.75rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: '#EEF2FF',
              color: '#4F46E5',
              fontWeight: 800,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem'
            }}>
              04
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#111827', marginBottom: '0.5rem' }}>
              Role Recommendation Engine
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#4B5563', lineHeight: 1.6 }}>
              Calculates career suitability scores based on evaluated performance across Full Stack, Frontend, Backend, AI/ML, and Data Analytics tracks with transparent scoring rationale.
            </p>
          </div>

          {/* Card 5 */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '12px',
            padding: '1.75rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: '#FEF2F2',
              color: '#DC2626',
              fontWeight: 800,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem'
            }}>
              05
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#111827', marginBottom: '0.5rem' }}>
              Resume Parser & Skill Inventory
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#4B5563', lineHeight: 1.6 }}>
              Simulates automated document parsing using NLP entity recognition to extract education, CGPA, technical skills, and projects, enabling candidates to confirm and edit skills.
            </p>
          </div>

          {/* Card 6 */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '12px',
            padding: '1.75rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: '#F3F4F6',
              color: '#111827',
              fontWeight: 800,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem'
            }}>
              06
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#111827', marginBottom: '0.5rem' }}>
              Placement & Faculty Admin Suite
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#4B5563', lineHeight: 1.6 }}>
              Dedicated faculty and placement coordinator management console to monitor student readiness, manage question banks, review audit activity, and track cohort statistics.
            </p>
          </div>
        </div>
      </section>

      {/* Step-by-Step Workflow Section */}
      <section id="workflow" style={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #E5E7EB',
        borderBottom: '1px solid #E5E7EB',
        padding: '4rem 1.5rem'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#2563EB', textTransform: 'uppercase' }}>
              End-to-End Walkthrough
            </span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#111827', marginTop: '0.25rem' }}>
              How a Student Completes an Evaluation Round
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem'
          }}>
            <div style={{ padding: '1.25rem', backgroundColor: '#F8F9FA', borderRadius: '12px', border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#2563EB', marginBottom: '6px' }}>STEP 1</div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#111827', marginBottom: '6px' }}>Configure Setup</h4>
              <p style={{ fontSize: '0.84rem', color: '#4B5563', lineHeight: 1.5 }}>
                Select target job role, experience level, question count (5, 10, or 15), and mode (Video, Audio, or Text).
              </p>
            </div>

            <div style={{ padding: '1.25rem', backgroundColor: '#F8F9FA', borderRadius: '12px', border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#2563EB', marginBottom: '6px' }}>STEP 2</div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#111827', marginBottom: '6px' }}>Practice with AI Avatar</h4>
              <p style={{ fontSize: '0.84rem', color: '#4B5563', lineHeight: 1.5 }}>
                Listen to spoken prompts, speak or type your answers, test sample strong answers, and advance question-by-question.
              </p>
            </div>

            <div style={{ padding: '1.25rem', backgroundColor: '#F8F9FA', borderRadius: '12px', border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#2563EB', marginBottom: '6px' }}>STEP 3</div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#111827', marginBottom: '6px' }}>Instant Rubric Scorecard</h4>
              <p style={{ fontSize: '0.84rem', color: '#4B5563', lineHeight: 1.5 }}>
                Inspect overall readiness, technical concept depth, answer alignment, speech pace, and question accordions.
              </p>
            </div>

            <div style={{ padding: '1.25rem', backgroundColor: '#F8F9FA', borderRadius: '12px', border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#2563EB', marginBottom: '6px' }}>STEP 4</div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#111827', marginBottom: '6px' }}>Skill Gap & Career Roadmap</h4>
              <p style={{ fontSize: '0.84rem', color: '#4B5563', lineHeight: 1.5 }}>
                Compare competencies against industry role benchmarks and discover prioritized learning roadmaps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* College Project Architecture Section */}
      <section id="architecture" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '4rem 1.5rem'
      }}>
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: '16px',
          padding: '2.5rem 2rem',
          color: '#FFFFFF'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.75rem' }}>
            <div>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#93C5FD', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Technical Specification
              </span>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FFFFFF', marginTop: '2px' }}>
                4-Tier Architecture & Engineering Stack
              </h3>
            </div>

            <button
              onClick={() => setCurrentPage('modules')}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#FFFFFF',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              View Detailed System Modules
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem'
          }}>
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#93C5FD' }}>Tier 1: Presentation Layer</div>
              <div style={{ fontSize: '0.98rem', fontWeight: 700, marginTop: '4px' }}>React 19 & Vite</div>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '4px' }}>
                Modern component hierarchy, Vanilla CSS design tokens, Web Speech API & local state persistence.
              </div>
            </div>

            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#93C5FD' }}>Tier 2: Multi-Modal AI Engine</div>
              <div style={{ fontSize: '0.98rem', fontWeight: 700, marginTop: '4px' }}>NLP & Speech Telemetry</div>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '4px' }}>
                Lexical keyword density, speech rate estimation (WPM), relevance classification, and entity extraction.
              </div>
            </div>

            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#93C5FD' }}>Tier 3: Recommendation Engine</div>
              <div style={{ fontSize: '0.98rem', fontWeight: 700, marginTop: '4px' }}>Weighted Vector Matching</div>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '4px' }}>
                Skill gap delta calculations, weighted role match percentages, and prioritized learning roadmap heuristics.
              </div>
            </div>

            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#93C5FD' }}>Tier 4: Storage & Admin</div>
              <div style={{ fontSize: '0.98rem', fontWeight: 700, marginTop: '4px' }}>Candidate & Question Store</div>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '4px' }}>
                Session state management, historical session trends, question bank CRUD, and evaluator audit logging.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #E5E7EB',
        padding: '2.5rem 1.5rem',
        marginTop: '3rem'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.25rem'
        }}>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#111827' }}>
              Interview IQ — Academic Mini-Project 2026
            </div>
            <div style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: '2px' }}>
              Developed for college evaluation • Phase 1 Functional Frontend
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={handleStartPractice}
              style={{
                padding: '0.5rem 1.25rem',
                fontSize: '0.84rem',
                fontWeight: 700,
                color: '#FFFFFF',
                backgroundColor: '#2563EB',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Demo Candidate Login
            </button>
            <button
              onClick={handleExploreAdmin}
              style={{
                padding: '0.5rem 1.25rem',
                fontSize: '0.84rem',
                fontWeight: 700,
                color: '#374151',
                backgroundColor: '#F3F4F6',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Admin Evaluator View
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
