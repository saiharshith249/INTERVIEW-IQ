import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { JOB_ROLES } from '../data/mockData';
import { MetricCard } from '../components/common/MetricCard';

export function AdminDashboardPage() {
  const { 
    adminCandidates, 
    adminQuestions, 
    adminLogs, 
    handleAddAdminQuestion, 
    setCurrentPage, 
    setUserRole,
    handleLogin
  } = useApp();

  const [activeTab, setActiveTab] = useState('candidates'); // 'candidates', 'questions', 'roles', 'activity'
  const [candidateSearch, setCandidateSearch] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  // Question Management Filters & Modal State
  const [selectedRoleFilter, setSelectedRoleFilter] = useState('fullstack');
  const [showAddQuestionModal, setShowAddQuestionModal] = useState(false);
  const [newQText, setNewQText] = useState('');
  const [newQType, setNewQType] = useState('Technical Core');
  const [newQKeywords, setNewQKeywords] = useState('');
  const [newQIdealAnswer, setNewQIdealAnswer] = useState('');
  const [newQSampleStrong, setNewQSampleStrong] = useState('');

  // Candidates filtered by search
  const filteredCandidates = adminCandidates.filter(c => 
    c.name.toLowerCase().includes(candidateSearch.toLowerCase()) ||
    c.branch.toLowerCase().includes(candidateSearch.toLowerCase()) ||
    c.targetRole.toLowerCase().includes(candidateSearch.toLowerCase())
  );

  const currentRoleQuestions = adminQuestions[selectedRoleFilter] || [];

  const handleCreateQuestionSubmit = (e) => {
    e.preventDefault();
    if (!newQText.trim()) return;

    const keywordsArray = newQKeywords
      .split(',')
      .map(k => k.trim())
      .filter(Boolean);

    const questionObj = {
      question: newQText.trim(),
      type: newQType,
      expectedKeywords: keywordsArray.length > 0 ? keywordsArray : ["core concept", "implementation"],
      idealAnswer: newQIdealAnswer.trim() || "Clear explanation of core principles with practical implementation trade-offs.",
      sampleStrongAnswer: newQSampleStrong.trim() || newQIdealAnswer.trim() || "Demonstrated comprehensive technical clarity.",
      sampleWeakAnswer: "Brief conceptual answer without depth."
    };

    handleAddAdminQuestion(selectedRoleFilter, questionObj);
    setShowAddQuestionModal(false);
    setNewQText('');
    setNewQKeywords('');
    setNewQIdealAnswer('');
    setNewQSampleStrong('');
  };

  const switchToCandidateView = () => {
    setUserRole('candidate');
    setCurrentPage('dashboard');
  };

  return (
    <div className="page-content">
      {/* Demonstrative Banner Notice as per Prompt Instructions */}
      <div style={{
        backgroundColor: '#FFFBEB',
        border: '1px solid #FEF3C7',
        borderRadius: '12px',
        padding: '0.85rem 1.25rem',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            backgroundColor: '#D97706',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: '0.72rem',
            padding: '2px 8px',
            borderRadius: '4px'
          }}>
            DEMO MODE
          </span>
          <span style={{ fontSize: '0.85rem', color: '#92400E', fontWeight: 600 }}>
            Phase 1 Demonstrative Simulation — Placement Cell & Faculty Administration Console
          </span>
        </div>

        <button
          onClick={switchToCandidateView}
          className="btn btn-secondary btn-sm"
          style={{ fontSize: '0.78rem', padding: '4px 12px' }}
        >
          Switch to Candidate View
        </button>
      </div>

      {/* Header Banner */}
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
            <span className="badge badge-primary">Admin Control Center</span>
            <span className="badge badge-neutral">Class of 2026 Cohort</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Placement Cell & Faculty Evaluation Console
          </h2>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Monitor student mock interview performance, manage question banks, review audit trails, and oversee skill benchmarks.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            onClick={() => setShowAddQuestionModal(true)}
            className="btn btn-primary btn-sm"
            style={{ fontWeight: 700 }}
          >
            + Add Interview Question
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="metrics-grid">
        <MetricCard
          label="Registered Candidates"
          value="142"
          subtext="Active college students"
          color="primary"
          badgeText="B.Tech Cohort"
        />
        <MetricCard
          label="Interviews Evaluated"
          value="384"
          subtext="Across 5 engineering tracks"
          color="indigo"
          badgeText="Total Sessions"
        />
        <MetricCard
          label="Average Readiness Score"
          value="76.8%"
          subtext="+4.2% increase this month"
          color="success"
          badgeText="Healthy Progress"
        />
        <MetricCard
          label="Question Bank Size"
          value={`${Object.values(adminQuestions).reduce((acc, list) => acc + list.length, 0)}`}
          subtext="Vetted technical & HR prompts"
          color="warning"
          badgeText="Curated"
        />
      </div>

      {/* Tab Navigation */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--border-color)',
        marginBottom: '1.75rem',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        padding: '0.35rem',
        boxShadow: 'var(--shadow-xs)'
      }}>
        {[
          { id: 'candidates', label: 'Candidate Directory' },
          { id: 'questions', label: 'Question Bank Management' },
          { id: 'roles', label: 'Job Role Benchmarks' },
          { id: 'activity', label: 'Platform Activity Audit' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              padding: '0.75rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
              backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'transparent',
              transition: 'all 0.15s ease'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: CANDIDATE DIRECTORY */}
      {activeTab === 'candidates' && (
        <div className="card">
          <div className="card-header" style={{ marginBottom: '1rem' }}>
            <div>
              <div className="card-title">Candidate Directory & Placement Readiness</div>
              <div className="card-subtitle">Student profiles evaluated across AI mock interview rounds</div>
            </div>

            <div style={{ minWidth: '260px' }}>
              <input
                type="text"
                placeholder="Search by student name, branch, or role..."
                value={candidateSearch}
                onChange={(e) => setCandidateSearch(e.target.value)}
                className="form-control"
                style={{ fontSize: '0.84rem', padding: '0.45rem 0.85rem' }}
              />
            </div>
          </div>

          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Branch / Degree</th>
                  <th>CGPA</th>
                  <th>Target Role</th>
                  <th>Readiness Score</th>
                  <th>Rounds</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredCandidates.map(cand => (
                  <tr key={cand.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{cand.name}</div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{cand.email}</div>
                    </td>
                    <td style={{ fontSize: '0.84rem' }}>{cand.branch}</td>
                    <td>
                      <span className="badge badge-neutral" style={{ fontWeight: 700 }}>
                        {cand.cgpa}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-primary">{cand.targetRole}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontWeight: 800, color: cand.readinessScore >= 80 ? 'var(--success)' : 'var(--primary)' }}>
                          {cand.readinessScore}%
                        </span>
                      </div>
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>{cand.interviewsCompleted} sessions</td>
                    <td>
                      <span className={`badge ${cand.status === 'Top Talent' || cand.status === 'Highly Recommended' ? 'badge-success' : cand.status === 'Interview Ready' ? 'badge-primary' : 'badge-warning'}`}>
                        {cand.status}
                      </span>
                    </td>
                    <td>
                      <button
                        onClick={() => setSelectedCandidate(cand)}
                        className="btn btn-outline-primary btn-sm"
                        style={{ fontSize: '0.76rem', padding: '3px 9px' }}
                      >
                        View Dossier
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: QUESTION BANK MANAGEMENT */}
      {activeTab === 'questions' && (
        <div className="card">
          <div className="card-header" style={{ marginBottom: '1.25rem' }}>
            <div>
              <div className="card-title">Question Bank & Rubric Evaluator Repository</div>
              <div className="card-subtitle">Configure vetted questions and expected conceptual keywords for each role</div>
            </div>

            <button
              onClick={() => setShowAddQuestionModal(true)}
              className="btn btn-primary btn-sm"
            >
              + Add New Question
            </button>
          </div>

          {/* Role Filter Selector */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {JOB_ROLES.map(role => (
              <button
                key={role.id}
                onClick={() => setSelectedRoleFilter(role.id)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  border: selectedRoleFilter === role.id ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                  backgroundColor: selectedRoleFilter === role.id ? 'var(--primary-light)' : '#FFFFFF',
                  color: selectedRoleFilter === role.id ? 'var(--primary)' : 'var(--text-secondary)'
                }}
              >
                {role.title} ({adminQuestions[role.id] ? adminQuestions[role.id].length : 0})
              </button>
            ))}
          </div>

          {/* Questions List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {currentRoleQuestions.map((q, idx) => (
              <div
                key={q.id || idx}
                style={{
                  padding: '1.25rem',
                  backgroundColor: 'var(--bg-card-subtle)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                      fontWeight: 800,
                      fontSize: '0.78rem',
                      color: 'var(--primary)',
                      textTransform: 'uppercase'
                    }}>
                      Question #{idx + 1}
                    </span>
                    <span className="badge badge-neutral" style={{ fontSize: '0.72rem' }}>
                      {q.type}
                    </span>
                  </div>

                  <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>
                    Active
                  </span>
                </div>

                <div style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  "{q.question}"
                </div>

                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  <strong>Expected Keywords:</strong>{' '}
                  {(q.expectedKeywords || []).map((kw, kIdx) => (
                    <span key={kIdx} className="badge badge-primary" style={{ fontSize: '0.7rem', margin: '2px' }}>
                      {kw}
                    </span>
                  ))}
                </div>

                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  <strong>Ideal Answer Blueprint:</strong> {q.idealAnswer}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: JOB ROLE BENCHMARKS */}
      {activeTab === 'roles' && (
        <div className="card">
          <div className="card-header" style={{ marginBottom: '1.25rem' }}>
            <div>
              <div className="card-title">Job Role Competency Benchmarks</div>
              <div className="card-subtitle">Industry proficiency targets used for Skill Gap delta calculations</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {JOB_ROLES.map(role => (
              <div
                key={role.id}
                style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  backgroundColor: '#FFFFFF'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {role.title}
                  </h4>
                  <span className="badge badge-neutral">{role.avgSalary}</span>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.4 }}>
                  {role.description}
                </p>

                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  Required Skills & Benchmark Level:
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {role.requiredSkills.map((req, rIdx) => (
                    <div key={rIdx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>{req.name} (Weight {req.weight}%)</span>
                      <strong style={{ color: 'var(--primary)' }}>Target: {req.benchmark}%</strong>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: PLATFORM ACTIVITY AUDIT LOG */}
      {activeTab === 'activity' && (
        <div className="card">
          <div className="card-header" style={{ marginBottom: '1rem' }}>
            <div>
              <div className="card-title">Live Platform Activity Feed</div>
              <div className="card-subtitle">Chronological audit log of candidate evaluations and platform actions</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {adminLogs.map(log => (
              <div
                key={log.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.95rem 1.15rem',
                  backgroundColor: 'var(--bg-card-subtle)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {log.candidate}: {log.action}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    Logged {log.time} • Recorded in Session Store
                  </div>
                </div>

                <span className={`badge ${log.type === 'success' ? 'badge-success' : log.type === 'info' ? 'badge-primary' : 'badge-neutral'}`}>
                  {log.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Candidate Dossier Modal */}
      {selectedCandidate && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '520px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Candidate Dossier
              </h3>
              <button
                onClick={() => setSelectedCandidate(null)}
                style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}
              >
                ✕
              </button>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-card-subtle)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              marginBottom: '1.25rem'
            }}>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {selectedCandidate.name}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                {selectedCandidate.branch} • CGPA {selectedCandidate.cgpa}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                {selectedCandidate.email}
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.75rem',
                marginTop: '1rem',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--border-color)'
              }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700 }}>Target Role</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary)' }}>{selectedCandidate.targetRole}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700 }}>Readiness Score</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--success)' }}>{selectedCandidate.readinessScore}%</div>
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
              Candidate has completed <strong>{selectedCandidate.interviewsCompleted}</strong> verified practice rounds. Performance indicates high technical aptitude in core subjects with strong problem solving foundations.
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button
                onClick={() => setSelectedCandidate(null)}
                className="btn btn-secondary btn-sm"
              >
                Close Dossier
              </button>
              <button
                onClick={() => {
                  setSelectedCandidate(null);
                  handleLogin(selectedCandidate.email, 'demo123', true);
                }}
                className="btn btn-primary btn-sm"
              >
                Simulate Candidate Session
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add New Question Modal */}
      {showAddQuestionModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '580px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Add New Interview Question
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Add a vetted question to the evaluation bank for <strong>{selectedRoleFilter.toUpperCase()}</strong>.
            </p>

            <form onSubmit={handleCreateQuestionSubmit}>
              <div className="form-group">
                <label className="form-label">Question Text</label>
                <textarea
                  required
                  rows={3}
                  value={newQText}
                  onChange={(e) => setNewQText(e.target.value)}
                  placeholder="e.g., What are the trade-offs between Client-Side and Server-Side Rendering in modern web applications?"
                  className="form-control"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Category / Type</label>
                  <select
                    value={newQType}
                    onChange={(e) => setNewQType(e.target.value)}
                    className="form-control"
                  >
                    <option value="Technical Core">Technical Core</option>
                    <option value="System & Projects">System & Architecture</option>
                    <option value="HR & Behavioral">HR & Behavioral</option>
                    <option value="Problem Solving">Problem Solving</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Expected Keywords (comma-separated)</label>
                  <input
                    type="text"
                    value={newQKeywords}
                    onChange={(e) => setNewQKeywords(e.target.value)}
                    placeholder="e.g., SSR, CSR, hydration, SEO, latency"
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Ideal Answer Blueprint</label>
                <textarea
                  rows={3}
                  value={newQIdealAnswer}
                  onChange={(e) => setNewQIdealAnswer(e.target.value)}
                  placeholder="Provide reference points for scoring..."
                  className="form-control"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowAddQuestionModal(false)}
                  className="btn btn-secondary btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                >
                  Save Question to Bank
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
