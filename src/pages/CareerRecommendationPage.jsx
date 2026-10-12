import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { JOB_ROLES } from '../data/mockData';
import { ProgressBar } from '../components/common/ProgressBar';

export function CareerRecommendationPage() {
  const { user, setSelectedRole, setCurrentPage, setInterviewConfig } = useApp();
  const [selectedRoleModal, setSelectedRoleModal] = useState(null);

  const userSkillMap = new Map();
  (user.skills || []).forEach(s => {
    userSkillMap.set(s.name.toLowerCase(), s.level);
  });

  const recommendations = JOB_ROLES.map(role => {
    let totalScore = 0;
    let totalWeight = 0;
    const matchingSkills = [];
    const missingSkills = [];

    role.requiredSkills.forEach(req => {
      const reqLower = req.name.toLowerCase();
      let userLevel = 0;
      for (const [uName, uLevel] of userSkillMap.entries()) {
        if (reqLower.includes(uName) || uName.includes(reqLower)) {
          userLevel = uLevel;
          break;
        }
      }

      totalScore += (userLevel / 100) * req.weight;
      totalWeight += req.weight;

      if (userLevel >= 65) {
        matchingSkills.push(req.name);
      } else {
        missingSkills.push(req.name);
      }
    });

    const matchPercent = Math.round((totalScore / totalWeight) * 100);

    return {
      ...role,
      matchPercent,
      matchingSkills,
      missingSkills
    };
  }).sort((a, b) => b.matchPercent - a.matchPercent);

  const handleLaunchRoleInterview = (roleObj) => {
    setSelectedRole(roleObj.id);
    setInterviewConfig(prev => ({
      ...prev,
      roleId: roleObj.id,
      roleTitle: roleObj.title
    }));
    setSelectedRoleModal(null);
    setCurrentPage('setup');
  };

  return (
    <div className="page-content">
      {/* Header Banner */}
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
            <span className="badge badge-primary">Career Matches</span>
            <span className="badge badge-success">5 Roles Analyzed</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Roles That Match Your Background & Skills
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            We analyzed your verified skills and interview answers to show you where you'll be most competitive right now.
          </p>
        </div>

        <button
          onClick={() => setCurrentPage('skillgap')}
          className="btn btn-secondary btn-sm"
        >
          View Skills Breakdown
        </button>
      </div>

      {/* Role Recommendation Cards List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
        {recommendations.map((rec, index) => {
          const isTopMatch = index === 0;
          return (
            <div
              key={rec.id}
              className="card"
              style={{
                borderLeft: `5px solid ${rec.matchPercent >= 80 ? 'var(--success)' : rec.matchPercent >= 70 ? 'var(--primary)' : 'var(--warning)'}`,
                position: 'relative'
              }}
            >
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '1.5rem',
                marginBottom: '1rem'
              }}>
                <div style={{ flex: 1, minWidth: '280px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      backgroundColor: isTopMatch ? 'var(--primary)' : '#E2E8F0',
                      color: isTopMatch ? '#FFFFFF' : 'var(--text-primary)',
                      fontSize: '0.8rem',
                      fontWeight: 800
                    }}>
                      #{index + 1}
                    </span>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                      {rec.title}
                    </h3>
                    {isTopMatch && (
                      <span className="badge badge-success">
                        Highest Match
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.5 }}>
                    {rec.description}
                  </p>
                </div>

                {/* Match Score Box */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  backgroundColor: 'var(--bg-card-subtle)',
                  padding: '0.75rem 1.35rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-color)'
                }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Skill Fit</div>
                    <div style={{ fontSize: '1.65rem', fontWeight: 800, color: rec.matchPercent >= 80 ? 'var(--success)' : rec.matchPercent >= 70 ? 'var(--primary)' : 'var(--warning)' }}>
                      {rec.matchPercent}%
                    </div>
                  </div>
                  <div style={{ width: '80px' }}>
                    <ProgressBar
                      value={rec.matchPercent}
                      color={rec.matchPercent >= 80 ? 'success' : rec.matchPercent >= 70 ? 'primary' : 'warning'}
                      height={8}
                    />
                  </div>
                </div>
              </div>

              {/* Skills Comparison Box */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1rem',
                backgroundColor: 'var(--bg-card-subtle)',
                padding: '1.15rem',
                borderRadius: 'var(--radius-md)',
                marginBottom: '1.15rem'
              }}>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--success)', marginBottom: '0.45rem' }}>
                    Skills you already have ({rec.matchingSkills.length}):
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {rec.matchingSkills.map((sk, i) => (
                      <span key={i} className="badge badge-success" style={{ fontSize: '0.74rem' }}>
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--warning)', marginBottom: '0.45rem' }}>
                    Skills to add to your resume ({rec.missingSkills.length}):
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {rec.missingSkills.length > 0 ? (
                      rec.missingSkills.map((sk, i) => (
                        <span key={i} className="badge badge-warning" style={{ fontSize: '0.74rem' }}>
                          + {sk}
                        </span>
                      ))
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: 'var(--success)' }}>You match all key requirements!</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Market Info & Actions */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '0.95rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  <span>Typical Package: <strong style={{ color: 'var(--text-primary)' }}>{rec.avgSalary}</strong></span>
                  <span>Demand: <strong style={{ color: 'var(--success)' }}>High</strong></span>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button
                    onClick={() => setSelectedRoleModal(rec)}
                    className="btn btn-secondary btn-sm"
                  >
                    View Role Roadmap
                  </button>
                  <button
                    onClick={() => handleLaunchRoleInterview(rec)}
                    className="btn btn-primary btn-sm"
                  >
                    Practice {rec.title}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Action Footer for Demonstration Flow */}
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
        boxShadow: 'var(--shadow-sm)',
        marginBottom: '2rem'
      }}>
        <div>
          <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Finished exploring recommended roles?
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            Return to your dashboard to review your readiness score and milestones.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setCurrentPage('dashboard')}
            className="btn btn-secondary"
          >
            ← Return to Dashboard
          </button>
          <button
            onClick={() => setCurrentPage('setup')}
            className="btn btn-primary"
          >
            Start Practice Interview
          </button>
        </div>
      </div>

      {/* Role Details Modal */}
      {selectedRoleModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {selectedRoleModal.title} Pathway
                  </h3>
                  <span className="badge badge-primary">{selectedRoleModal.matchPercent}% Match</span>
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {selectedRoleModal.description}
                </div>
              </div>
              <button
                onClick={() => setSelectedRoleModal(null)}
                style={{ color: 'var(--text-muted)', padding: '4px', fontSize: '1.1rem', fontWeight: 700 }}
              >
                ✕
              </button>
            </div>

            {/* Courses list */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
                Recommended Learning Roadmap:
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {(selectedRoleModal.recommendedCourses || []).map((course, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '0.95rem 1.15rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-card-subtle)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>{course.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{course.platform} • {course.hours}</div>
                    </div>
                    <span className="badge badge-warning">{course.level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button
                onClick={() => setSelectedRoleModal(null)}
                className="btn btn-secondary btn-sm"
              >
                Close
              </button>
              <button
                onClick={() => handleLaunchRoleInterview(selectedRoleModal)}
                className="btn btn-primary btn-sm"
              >
                Start Practice Session
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
