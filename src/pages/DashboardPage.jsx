import React from 'react';
import { useApp } from '../context/AppContext';
import { MetricCard } from '../components/common/MetricCard';
import { ProgressBar } from '../components/common/ProgressBar';

export function DashboardPage() {
  const { user, setCurrentPage, latestReport, pastInterviews, setSelectedRole } = useApp();

  const handlePracticeAgain = (roleId = 'fullstack') => {
    setSelectedRole(roleId);
    setCurrentPage('setup');
  };

  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'RS';
  };

  return (
    <div className="page-content">
      {/* Friendly Humanized Welcome Banner */}
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-xl)',
        padding: '2rem 2.25rem',
        marginBottom: '2rem',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'var(--primary)',
            color: '#FFFFFF',
            fontSize: '1.35rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-sm)'
          }}>
            {getInitials(user.name)}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Hi {user.name.split(' ')[0]}, ready to practice today?
              </h2>
              <span className="badge badge-success">
                Interview Ready
              </span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              {user.degree} • {user.university} • Class of {user.graduationYear}
            </p>
          </div>
        </div>

        {/* Primary CTA */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            id="btn-dashboard-start-interview"
            onClick={() => setCurrentPage('setup')}
            className="btn btn-primary btn-lg"
          >
            Start a Practice Interview
          </button>
        </div>
      </div>

      {/* Thoughtful Key Metrics */}
      <div className="metrics-grid">
        <MetricCard
          label="Interview Readiness"
          value={`${latestReport ? latestReport.score : 78}%`}
          subtext="Solid performance across recent rounds"
          color="primary"
          badgeText="Good Progress"
        />
        <MetricCard
          label="Technical Depth"
          value={`${latestReport ? latestReport.technicalScore : 82}%`}
          subtext="Strong understanding of core web concepts"
          color="indigo"
          badgeText="Strength"
        />
        <MetricCard
          label="Communication & Clarity"
          value={`${latestReport ? latestReport.communicationScore : 74}%`}
          subtext="Clear explanations; keep answers structured"
          color="warning"
          badgeText="Developing"
        />
        <MetricCard
          label="Profile & Skills"
          value={`${user.profileCompletion}%`}
          subtext="13 skills verified from your projects"
          color="success"
          badgeText="Verified"
        />
      </div>

      {/* Two-Column Middle Section: Skill Gap + Best Career Fit */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {/* Skill Gap Summary Card */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">
                Your Skills vs. Full Stack Developer Requirements
              </div>
              <div className="card-subtitle">Where you stand today and high-impact areas to focus on next</div>
            </div>
            <button
              onClick={() => setCurrentPage('skillgap')}
              className="btn btn-outline-primary btn-sm"
            >
              View Full Breakdown
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', marginTop: '0.5rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: '0.35rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>React & Component Architecture</span>
                <span style={{ fontWeight: 700, color: 'var(--success)' }}>90% (Industry Target 85%)</span>
              </div>
              <ProgressBar value={90} color="success" benchmarkValue={85} />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: '0.35rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>JavaScript & Asynchronous Logic</span>
                <span style={{ fontWeight: 700, color: 'var(--success)' }}>88% (Industry Target 85%)</span>
              </div>
              <ProgressBar value={88} color="success" benchmarkValue={85} />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: '0.35rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>TypeScript (Recommended Next)</span>
                <span style={{ fontWeight: 700, color: 'var(--warning)' }}>45% (Industry Target 75%)</span>
              </div>
              <ProgressBar value={45} color="warning" benchmarkValue={75} />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: '0.35rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>AWS & Cloud Basics (Recommended Next)</span>
                <span style={{ fontWeight: 700, color: 'var(--danger)' }}>20% (Industry Target 60%)</span>
              </div>
              <ProgressBar value={20} color="danger" benchmarkValue={60} />
            </div>
          </div>

          <div style={{
            marginTop: '1.35rem',
            padding: '0.95rem 1.15rem',
            backgroundColor: 'var(--bg-card-muted)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Tip: Learning <strong>TypeScript</strong> will close 40% of your gap for full-stack jobs.
            </span>
            <button
              onClick={() => setCurrentPage('skillgap')}
              style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--primary)' }}
            >
              See Learning Path
            </button>
          </div>
        </div>

        {/* Recommended Career Card */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">
                Your Best Career Match
              </div>
              <div className="card-subtitle">Based on your project portfolio and interview answers</div>
            </div>
            <button
              onClick={() => setCurrentPage('career')}
              className="btn btn-outline-primary btn-sm"
            >
              Explore All Roles
            </button>
          </div>

          <div style={{
            backgroundColor: 'var(--primary-light)',
            border: '1.5px solid var(--primary-border)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.35rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '1rem'
          }}>
            <div>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--primary)', letterSpacing: '0.04em' }}>
                Highest Alignment
              </div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>
                Full Stack Developer
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Typical Graduate Package: <strong>₹9.5 - 16 LPA</strong>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                border: '3px solid var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>88%</span>
              </div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', marginTop: '4px' }}>
                MATCH
              </div>
            </div>
          </div>

          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
            Your strongest skills match what engineering teams look for: <strong>React, JavaScript, Node.js, REST APIs, and MongoDB</strong>.
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={() => setCurrentPage('career')}
              className="btn btn-primary btn-sm"
              style={{ flex: 1 }}
            >
              View Learning Roadmap
            </button>
            <button
              onClick={() => setCurrentPage('report')}
              className="btn btn-secondary btn-sm"
              style={{ flex: 1 }}
            >
              View Latest Feedback
            </button>
          </div>
        </div>
      </div>

      {/* Humanized Speaking Coach & Delivery Summary */}
      <div style={{
        backgroundColor: '#1E2024',
        borderRadius: 'var(--radius-xl)',
        padding: '1.75rem 2rem',
        color: '#FFFFFF',
        marginBottom: '2rem',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.35rem' }}>
            <span style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF' }}>
              Speaking & Delivery Coach
            </span>
            <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
              Active
            </span>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#A1A1AA', maxWidth: '620px', lineHeight: 1.5 }}>
            During practice sessions, we monitor your speaking pace, eye engagement, and clarity so you feel relaxed and confident in real interviews.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ borderLeft: '2px solid #3F3F46', paddingLeft: '1rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#A1A1AA', textTransform: 'uppercase', fontWeight: 700 }}>Speaking Pace</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#34D399' }}>135 WPM</div>
            <div style={{ fontSize: '0.72rem', color: '#71717A' }}>Natural & conversational</div>
          </div>
          <div style={{ borderLeft: '2px solid #3F3F46', paddingLeft: '1rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#A1A1AA', textTransform: 'uppercase', fontWeight: 700 }}>Eye Engagement</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#60A5FA' }}>88%</div>
            <div style={{ fontSize: '0.72rem', color: '#71717A' }}>Comfortable eye contact</div>
          </div>
          <div style={{ borderLeft: '2px solid #3F3F46', paddingLeft: '1rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#A1A1AA', textTransform: 'uppercase', fontWeight: 700 }}>Filler Words</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FBBF24' }}>2%</div>
            <div style={{ fontSize: '0.72rem', color: '#71717A' }}>Very few pauses</div>
          </div>
        </div>
      </div>

      {/* Recent Practice Interviews Table */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">
              Recent Practice Rounds
            </div>
            <div className="card-subtitle">Track how your answers and scores are improving over time</div>
          </div>
          <button
            onClick={() => setCurrentPage('history')}
            className="btn btn-secondary btn-sm"
          >
            All Past Rounds
          </button>
        </div>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Target Track</th>
                <th>Focus Area</th>
                <th>Date</th>
                <th>Time Spent</th>
                <th>Score</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pastInterviews.slice(0, 3).map((interview) => (
                <tr key={interview.id}>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{interview.role}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Round #{interview.id}</div>
                  </td>
                  <td>
                    <span className="badge badge-neutral">{interview.type}</span>
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{interview.date}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{interview.duration}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        fontWeight: 800,
                        fontSize: '1rem',
                        color: interview.score >= 75 ? 'var(--success)' : interview.score >= 60 ? 'var(--primary)' : 'var(--warning)'
                      }}>
                        {interview.score}%
                      </span>
                      <div style={{ width: '60px' }}>
                        <ProgressBar
                          value={interview.score}
                          color={interview.score >= 75 ? 'success' : interview.score >= 60 ? 'primary' : 'warning'}
                          height={5}
                        />
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-success">
                      {interview.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                      <button
                        onClick={() => setCurrentPage('report')}
                        className="btn btn-secondary btn-sm"
                      >
                        View Feedback
                      </button>
                      <button
                        onClick={() => handlePracticeAgain(interview.roleId || 'fullstack')}
                        className="btn btn-outline-primary btn-sm"
                      >
                        Practice Again
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
