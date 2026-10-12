import React from 'react';
import { useApp } from '../../context/AppContext';

export function Sidebar() {
  const { currentPage, setCurrentPage, user, userRole, handleLogout } = useApp();

  const candidateNavItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'setup', label: 'Start Interview', highlight: true },
    { id: 'history', label: 'Interview History' },
    { id: 'report', label: 'Reports & Feedback' },
    { id: 'skillgap', label: 'Skill Gap Analysis' },
    { id: 'career', label: 'Career Recommendations' },
    { id: 'profile', label: 'Profile & Resume' },
    { id: 'settings', label: 'Settings' }
  ];

  const adminNavItems = [
    { id: 'admin', label: 'Admin Dashboard', highlight: true },
    { id: 'dashboard', label: 'Candidate Dashboard' },
    { id: 'setup', label: 'Start Interview' },
    { id: 'history', label: 'Interview History' },
    { id: 'report', label: 'Reports & Feedback' },
    { id: 'skillgap', label: 'Skill Gap Matrix' },
    { id: 'career', label: 'Career Matches' },
    { id: 'profile', label: 'Profile & Resume' },
    { id: 'settings', label: 'Platform Settings' }
  ];

  const activeNavList = userRole === 'admin' ? adminNavItems : candidateNavItems;

  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'RS';
  };

  return (
    <aside className="sidebar">
      {/* Brand Header */}
      <div className="sidebar-brand">
        <div style={{ cursor: 'pointer' }} onClick={() => setCurrentPage('dashboard')}>
          <div className="brand-title">Interview IQ</div>
          <div className="brand-badge" style={{ backgroundColor: userRole === 'admin' ? '#4F46E5' : 'rgba(255,255,255,0.1)' }}>
            {userRole === 'admin' ? 'Faculty Admin' : 'Candidate Portal'}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="sidebar-nav">
        <div className="nav-section-title">Navigation</div>
        {activeNavList.map(item => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`nav-item ${isActive ? 'active' : ''}`}
              style={item.highlight && !isActive ? { color: '#93C5FD', background: 'rgba(37, 99, 235, 0.12)' } : {}}
            >
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* Admin Link if in candidate mode */}
        {userRole !== 'admin' && (
          <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div className="nav-section-title">Faculty & Placement</div>
            <button
              onClick={() => setCurrentPage('admin')}
              className={`nav-item ${currentPage === 'admin' ? 'active' : ''}`}
              style={{ color: '#C7D2FE', background: 'rgba(79, 70, 229, 0.15)' }}
            >
              <span>Admin Console</span>
              <span style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                backgroundColor: '#4F46E5',
                color: '#FFFFFF',
                padding: '1px 6px',
                borderRadius: '4px',
                marginLeft: 'auto'
              }}>
                Demo
              </span>
            </button>
          </div>
        )}

        {/* Link back to Landing Page */}
        <div style={{ marginTop: '0.75rem' }}>
          <button
            onClick={() => setCurrentPage('landing')}
            className={`nav-item ${currentPage === 'landing' ? 'active' : ''}`}
            style={{ color: '#94A3B8', fontSize: '0.82rem' }}
          >
            <span>← Platform Overview</span>
          </button>
        </div>
      </div>

      {/* Footer User Profile Snippet */}
      <div className="sidebar-footer">
        <div className="user-snippet">
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: userRole === 'admin' ? '#4338CA' : '#334155',
            border: '2px solid #475569',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontSize: '0.82rem',
            fontWeight: 800,
            flexShrink: 0
          }}>
            {userRole === 'admin' ? 'AD' : getInitials(user.name)}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {userRole === 'admin' ? 'Placement Admin' : user.name}
            </div>
            <div style={{ fontSize: '0.72rem', color: '#94A3B8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {userRole === 'admin' ? 'Faculty Reviewer' : (user.degree ? (user.degree.split('in')[1] || user.degree) : 'Candidate')}
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Sign Out"
            style={{
              color: '#94A3B8',
              padding: '4px 8px',
              fontSize: '0.75rem',
              fontWeight: 600,
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              cursor: 'pointer'
            }}
          >
            Exit
          </button>
        </div>
      </div>
    </aside>
  );
}
