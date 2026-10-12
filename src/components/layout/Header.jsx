import React from 'react';
import { useApp } from '../../context/AppContext';

export function Header() {
  const { currentPage, setCurrentPage, user, userRole, backendStatus } = useApp();

  const getPageMeta = (page) => {
    switch (page) {
      case 'dashboard':
        return { title: 'Candidate Dashboard', subtitle: 'Performance analytics, readiness score, and interview milestones' };
      case 'setup':
        return { title: 'Interview Setup', subtitle: 'Configure job role, difficulty level, and multi-modal session parameters' };
      case 'interview':
        return { title: 'AI Avatar Mock Interview', subtitle: 'Multi-modal live interview simulation with virtual AI panelist' };
      case 'report':
        return { title: 'Interview Evaluation Report', subtitle: 'Comprehensive feedback, rubric scoring, and question breakdown' };
      case 'skillgap':
        return { title: 'Skill Gap Analysis', subtitle: 'Candidate proficiencies vs industry benchmark requirements' };
      case 'career':
        return { title: 'Career Recommendations', subtitle: 'Job role matching engine based on evaluated skill vectors' };
      case 'profile':
        return { title: 'Profile & Resume Parser', subtitle: 'Candidate credentials and automated resume information extraction' };
      case 'history':
        return { title: 'Interview History', subtitle: 'Chronological record of past mock evaluations and score trends' };
      case 'admin':
        return { title: 'Faculty & Placement Admin Console', subtitle: 'Candidate cohort tracking, question bank administration, and audit logs' };
      case 'modules':
        return { title: 'System Architecture & Modules', subtitle: 'Academic 4-tier pipeline documentation and technical specifications' };
      case 'settings':
        return { title: 'Platform Settings', subtitle: 'Configure AI avatar preferences, audio devices, and test state' };
      default:
        return { title: 'Interview IQ Platform', subtitle: 'Multi-Modal Interview Analysis' };
    }
  };

  const meta = getPageMeta(currentPage);

  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'RS';
  };

  return (
    <header className="header">
      <div className="header-left">
        <div>
          <h1 className="header-title">{meta.title}</h1>
        </div>
      </div>

      <div className="header-right">
        {/* Live Backend Indicator Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '4px 10px',
          background: backendStatus?.connected ? 'rgba(5, 150, 105, 0.08)' : 'rgba(217, 119, 6, 0.08)',
          border: `1px solid ${backendStatus?.connected ? 'rgba(5, 150, 105, 0.25)' : 'rgba(217, 119, 6, 0.25)'}`,
          borderRadius: 'var(--radius-full)',
          fontSize: '0.74rem',
          fontWeight: 600,
          color: backendStatus?.connected ? '#059669' : '#D97706'
        }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: backendStatus?.connected ? '#059669' : '#D97706',
            boxShadow: backendStatus?.connected ? '0 0 6px rgba(5, 150, 105, 0.6)' : 'none'
          }}></span>
          <span>{backendStatus?.connected ? 'FastAPI Backend Online' : 'Local Prototype Mode'}</span>
        </div>

        {/* Quick Launch Interview Button if not on interview page */}
        {currentPage !== 'interview' && currentPage !== 'setup' && (
          <button
            onClick={() => setCurrentPage('setup')}
            className="btn btn-primary btn-sm"
          >
            Start Interview
          </button>
        )}

        {/* Profile Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '4px 10px 4px 6px',
          background: 'var(--bg-card-muted)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-full)'
        }}>
          <div style={{
            width: '26px',
            height: '26px',
            borderRadius: '50%',
            backgroundColor: userRole === 'admin' ? '#4F46E5' : 'var(--primary)',
            color: '#FFFFFF',
            fontSize: '0.72rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {userRole === 'admin' ? 'AD' : getInitials(user.name)}
          </div>
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {userRole === 'admin' ? 'Faculty Admin' : user.name.split(' ')[0]}
          </span>
          <span className={`badge ${userRole === 'admin' ? 'badge-primary' : 'badge-success'}`} style={{ padding: '1px 6px', fontSize: '0.65rem' }}>
            {userRole === 'admin' ? 'Evaluator' : 'Ready'}
          </span>
        </div>
      </div>
    </header>
  );
}
