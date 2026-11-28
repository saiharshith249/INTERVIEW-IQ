import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProgressBar } from '../components/common/ProgressBar';

export function InterviewHistoryPage() {
  const { pastInterviews, setCurrentPage, setSelectedRole, setLatestReport } = useApp();
  const [filterRole, setFilterRole] = useState('ALL');

  const filteredInterviews = pastInterviews.filter(item => {
    if (filterRole === 'ALL') return true;
    return item.roleId === filterRole;
  });

  const handleViewReport = (interview) => {
    setLatestReport(interview);
    setCurrentPage('report');
  };

  const handlePracticeAgain = (roleId = 'fullstack') => {
    setSelectedRole(roleId);
    setCurrentPage('setup');
  };

  return (
    <div className="page-content">
      {/* Top Banner */}
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-xl)',
        padding: '1.75rem 2rem',
        marginBottom: '2rem',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.5rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.25rem' }}>
            <span className="badge badge-primary">Evaluation Archive</span>
            <span className="badge badge-neutral">{pastInterviews.length} Sessions Logged</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Mock Interview History & Score Trends
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Review past evaluated sessions, score progressions, and historical feedback reports.
          </p>
        </div>

        <button
          onClick={() => setCurrentPage('setup')}
          className="btn btn-primary btn-sm"
        >
          Start New Interview
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            Filter by Role Track:
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {[
              { id: 'ALL', label: 'All Tracks' },
              { id: 'fullstack', label: 'Full Stack' },
              { id: 'frontend', label: 'Frontend' },
              { id: 'backend', label: 'Backend' },
              { id: 'aiml', label: 'AI/ML' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterRole(tab.id)}
                style={{
                  padding: '0.4rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  border: filterRole === tab.id ? '1.5px solid var(--primary)' : '1px solid var(--border-color)',
                  backgroundColor: filterRole === tab.id ? 'var(--primary-light)' : '#FFFFFF',
                  color: filterRole === tab.id ? 'var(--primary)' : 'var(--text-secondary)'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="card">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Job Role Track</th>
                <th>Evaluation Type</th>
                <th>Date</th>
                <th>Duration</th>
                <th>Score Breakdown</th>
                <th>Overall Score</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInterviews.length > 0 ? (
                filteredInterviews.map((interview) => (
                  <tr key={interview.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                        {interview.role}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Session: {interview.id}
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-neutral">{interview.type}</span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.84rem' }}>
                      {interview.date}
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                      {interview.duration}
                    </td>
                    <td>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span>Tech: <strong>{interview.technicalScore || 80}%</strong></span>
                        <span>Comm: <strong>{interview.communicationScore || 75}%</strong></span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{
                          fontWeight: 800,
                          fontSize: '1.05rem',
                          color: interview.score >= 75 ? 'var(--success)' : interview.score >= 60 ? 'var(--primary)' : 'var(--warning)'
                        }}>
                          {interview.score}%
                        </span>
                        <div style={{ width: '60px' }}>
                          <ProgressBar
                            value={interview.score}
                            color={interview.score >= 75 ? 'success' : interview.score >= 60 ? 'primary' : 'warning'}
                            height={6}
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
                          onClick={() => handleViewReport(interview)}
                          className="btn btn-secondary btn-sm"
                        >
                          View Report
                        </button>
                        <button
                          onClick={() => handlePracticeAgain(interview.roleId || 'fullstack')}
                          className="btn btn-outline-primary btn-sm"
                        >
                          Retake
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                    No interview sessions found for the selected filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
