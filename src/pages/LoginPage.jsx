import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export function LoginPage() {
  const { handleLogin, handleSignup, handleAdminLogin, setCurrentPage, supabaseEnabled } = useApp();
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'signup'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [signupNotice, setSignupNotice] = useState(null);
  
  // Login Form State
  const [email, setEmail] = useState('rahul.sharma@university.edu');
  const [password, setPassword] = useState('password123');
  const [loginErrors, setLoginErrors] = useState({});

  // Signup Form State
  const [signupName, setSignupName] = useState('Rahul Sharma');
  const [signupDegree, setSignupDegree] = useState('B.Tech in Computer Science and Engineering');
  const [signupEmail, setSignupEmail] = useState('rahul.sharma@university.edu');
  const [signupPassword, setSignupPassword] = useState('password123');
  const [signupErrors, setSignupErrors] = useState({});

  // Forgot Password Modal State
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotError, setForgotError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // Validate Email Helper
  const isValidEmail = (str) => {
    return /\S+@\S+\.\S+/.test(str);
  };

  const onSubmitLogin = async (e) => {
    e.preventDefault();
    const errors = {};

    if (!email.trim() || !isValidEmail(email)) {
      errors.email = "Please enter a valid academic email address (e.g., student@university.edu).";
    }
    if (!password || password.length < 6) {
      errors.password = "Password must be at least 6 characters long.";
    }

    if (Object.keys(errors).length > 0) {
      setLoginErrors(errors);
      return;
    }

    setLoginErrors({});
    setAuthError(null);
    setSignupNotice(null);
    setIsSubmitting(true);
    try {
      const result = await handleLogin(email, password, false);
      if (result && !result.ok) {
        setAuthError(result.error || 'Sign-in failed. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSubmitSignup = async (e) => {
    e.preventDefault();
    const errors = {};

    if (!signupName.trim()) {
      errors.name = "Full name is required.";
    }
    if (!signupDegree.trim()) {
      errors.degree = "Degree/Branch is required.";
    }
    if (!signupEmail.trim() || !isValidEmail(signupEmail)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!signupPassword || signupPassword.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    if (Object.keys(errors).length > 0) {
      setSignupErrors(errors);
      return;
    }

    setSignupErrors({});
    setAuthError(null);
    setSignupNotice(null);
    setIsSubmitting(true);
    try {
      const result = await handleSignup(signupName, signupDegree, signupEmail, signupPassword);
      if (result && !result.ok) {
        setAuthError(result.error || 'Could not create the account. Please try again.');
      } else if (result && result.needsConfirmation) {
        setSignupNotice(
          `Account created for ${signupEmail}. Check your email for the confirmation link, then sign in here.`
        );
        setActiveTab('login');
        setEmail(signupEmail);
        setPassword('');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const onCandidateDemoLogin = () => {
    handleLogin('rahul.sharma@university.edu', 'demo123', true);
  };

  const onAdminDemoLogin = () => {
    handleAdminLogin();
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail.trim() || !isValidEmail(forgotEmail)) {
      setForgotError("Please enter a valid registered email address.");
      return;
    }

    setForgotError('');
    setResetSent(true);
    setTimeout(() => {
      setResetSent(false);
      setShowForgotModal(false);
      setForgotEmail('');
    }, 2500);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#F8F9FA',
      padding: '2rem 1rem'
    }}>
      <div style={{
        maxWidth: '520px',
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-xl)',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
        overflow: 'hidden',
        border: '1px solid #E5E7EB'
      }}>
        {/* Top Brand Banner */}
        <div style={{
          backgroundColor: '#1E293B',
          padding: '2.25rem 2rem 1.75rem',
          color: '#FFFFFF',
          textAlign: 'center'
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '8px',
              backgroundColor: '#2563EB',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '1.2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              IQ
            </div>
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#FFFFFF' }}>
            Interview IQ
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginTop: '0.35rem' }}>
            AI-Powered Multi-Modal Interview Analysis and Career Recommendation Platform
          </p>
          <div style={{
            marginTop: '0.85rem',
            display: 'inline-block',
            backgroundColor: 'rgba(37, 99, 235, 0.2)',
            border: '1px solid rgba(147, 197, 253, 0.3)',
            borderRadius: '9999px',
            padding: '3px 12px',
            fontSize: '0.72rem',
            color: '#93C5FD',
            fontWeight: 700
          }}>
            College Mini-Project 2026 Evaluation Portal
          </div>
        </div>

        {/* Tab Selector */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-color)',
          backgroundColor: 'var(--bg-card-subtle)'
        }}>
          <button
            onClick={() => setActiveTab('login')}
            style={{
              flex: 1,
              padding: '0.9rem',
              fontSize: '0.9rem',
              fontWeight: 700,
              color: activeTab === 'login' ? 'var(--primary)' : 'var(--text-secondary)',
              borderBottom: activeTab === 'login' ? '2.5px solid var(--primary)' : 'none',
              backgroundColor: activeTab === 'login' ? '#FFFFFF' : 'transparent'
            }}
          >
            Candidate Sign In
          </button>
          <button
            onClick={() => setActiveTab('signup')}
            style={{
              flex: 1,
              padding: '0.9rem',
              fontSize: '0.9rem',
              fontWeight: 700,
              color: activeTab === 'signup' ? 'var(--primary)' : 'var(--text-secondary)',
              borderBottom: activeTab === 'signup' ? '2.5px solid var(--primary)' : 'none',
              backgroundColor: activeTab === 'signup' ? '#FFFFFF' : 'transparent'
            }}
          >
            Create Student Account
          </button>
        </div>

        {/* Form Body */}
        <div style={{ padding: '2rem' }}>
          {/* 1-Click Demo Login Quick Access Buttons */}
          <div style={{
            backgroundColor: '#EFF6FF',
            border: '1.5px solid #BFDBFE',
            borderRadius: '12px',
            padding: '1.1rem 1.25rem',
            marginBottom: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#1D4ED8' }}>
                  Candidate Demo Login
                </div>
                <div style={{ fontSize: '0.76rem', color: '#4B5563', marginTop: '1px' }}>
                  Rahul Sharma (B.Tech Computer Science)
                </div>
              </div>
              <button
                type="button"
                onClick={onCandidateDemoLogin}
                className="btn btn-primary btn-sm"
                style={{ fontWeight: 700, padding: '0.45rem 1rem' }}
              >
                Instant Access
              </button>
            </div>

            <div style={{
              borderTop: '1px dashed #BFDBFE',
              paddingTop: '0.65rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem'
            }}>
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#4338CA' }}>
                  Faculty / Admin Demo Portal
                </div>
                <div style={{ fontSize: '0.74rem', color: '#6B7280' }}>
                  Placement Coordinator & Evaluator View
                </div>
              </div>
              <button
                type="button"
                onClick={onAdminDemoLogin}
                style={{
                  padding: '0.45rem 0.95rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  backgroundColor: '#EEF2FF',
                  color: '#4338CA',
                  border: '1px solid #C7D2FE',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Admin View
              </button>
            </div>
          </div>

          {/* Real auth errors / signup confirmation notice */}
          {authError && (
            <div style={{
              backgroundColor: '#FEF2F2',
              border: '1px solid #FECACA',
              borderRadius: '10px',
              padding: '0.85rem 1rem',
              marginBottom: '1.25rem',
              color: '#B91C1C',
              fontSize: '0.85rem',
              fontWeight: 600,
              lineHeight: 1.5
            }}>
              {authError}
            </div>
          )}
          {signupNotice && (
            <div style={{
              backgroundColor: '#ECFDF5',
              border: '1px solid #A7F3D0',
              borderRadius: '10px',
              padding: '0.85rem 1rem',
              marginBottom: '1.25rem',
              color: '#065F46',
              fontSize: '0.85rem',
              fontWeight: 600,
              lineHeight: 1.5
            }}>
              {signupNotice}
            </div>
          )}
          {!supabaseEnabled && (
            <div style={{
              backgroundColor: '#FFFBEB',
              border: '1px solid #FDE68A',
              borderRadius: '10px',
              padding: '0.75rem 1rem',
              marginBottom: '1.25rem',
              color: '#92400E',
              fontSize: '0.8rem',
              fontWeight: 600,
              lineHeight: 1.5
            }}>
              Running in Local Prototype Mode — sign-in works locally only. Connect Supabase to use real accounts.
            </div>
          )}

          {activeTab === 'login' ? (
            <form onSubmit={onSubmitLogin}>
              <div className="form-group">
                <label className="form-label">College / Candidate Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (loginErrors.email) setLoginErrors(prev => ({ ...prev, email: null }));
                  }}
                  placeholder="student@university.edu"
                  className="form-control"
                  style={loginErrors.email ? { borderColor: 'var(--danger)' } : {}}
                />
                {loginErrors.email && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '4px' }}>
                    {loginErrors.email}
                  </div>
                )}
              </div>

              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                  <label className="form-label" style={{ margin: 0 }}>Password</label>
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(true)}
                    style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600 }}
                  >
                    Forgot Password?
                  </button>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (loginErrors.password) setLoginErrors(prev => ({ ...prev, password: null }));
                  }}
                  placeholder="Enter your password (min 6 characters)"
                  className="form-control"
                  style={loginErrors.password ? { borderColor: 'var(--danger)' } : {}}
                />
                {loginErrors.password && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '4px' }}>
                    {loginErrors.password}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '1rem 0 1.5rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked style={{ accentColor: 'var(--primary)' }} />
                  <span>Remember my session (localStorage)</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', fontWeight: 700, opacity: isSubmitting ? 0.7 : 1 }}
              >
                {isSubmitting ? 'Signing in…' : 'Sign In to Dashboard'}
              </button>
            </form>
          ) : (
            <form onSubmit={onSubmitSignup}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  className="form-control"
                  placeholder="e.g. Rahul Sharma"
                />
                {signupErrors.name && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '4px' }}>
                    {signupErrors.name}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Degree / Branch</label>
                <input
                  type="text"
                  value={signupDegree}
                  onChange={(e) => setSignupDegree(e.target.value)}
                  className="form-control"
                  placeholder="e.g. B.Tech Computer Science & Engineering"
                />
                {signupErrors.degree && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '4px' }}>
                    {signupErrors.degree}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">College Email Address</label>
                <input
                  type="email"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  className="form-control"
                  placeholder="student@university.edu"
                />
                {signupErrors.email && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '4px' }}>
                    {signupErrors.email}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Create Password</label>
                <input
                  type="password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  className="form-control"
                  placeholder="At least 6 characters"
                />
                {signupErrors.password && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '4px' }}>
                    {signupErrors.password}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', fontWeight: 700, marginTop: '0.5rem', opacity: isSubmitting ? 0.7 : 1 }}
              >
                {isSubmitting ? 'Creating account…' : 'Create Account & Enter Dashboard'}
              </button>
            </form>
          )}

          {/* Return to Platform Landing Page */}
          <div style={{ textAlign: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #E5E7EB' }}>
            <button
              onClick={() => setCurrentPage('landing')}
              style={{ fontSize: '0.84rem', color: '#6B7280', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
            >
              ← Return to Platform Overview & Features
            </button>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '440px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Reset Account Password
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Enter your registered student email address. We will send you a simulated password reset verification link.
            </p>

            {resetSent ? (
              <div style={{
                backgroundColor: 'var(--success-light)',
                border: '1px solid var(--success-border)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem',
                color: 'var(--success)',
                fontSize: '0.85rem',
                fontWeight: 600
              }}>
                Simulated reset verification link sent to {forgotEmail || 'your email'}!
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit}>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="student@university.edu"
                    className="form-control"
                  />
                  {forgotError && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '4px' }}>
                      {forgotError}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="btn btn-secondary btn-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary btn-sm"
                  >
                    Send Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
