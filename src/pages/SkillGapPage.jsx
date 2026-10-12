import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { JOB_ROLES } from '../data/mockData';
import { ProgressBar } from '../components/common/ProgressBar';

export function SkillGapPage() {
  const { user, selectedRole, setSelectedRole, setCurrentPage, setInterviewConfig } = useApp();
  const [activeRoleKey, setActiveRoleKey] = useState(selectedRole || 'fullstack');

  const currentRoleObj = JOB_ROLES.find(r => r.id === activeRoleKey) || JOB_ROLES[0];

  const userSkillMap = new Map();
  (user.skills || []).forEach(s => {
    userSkillMap.set(s.name.toLowerCase(), s.level);
  });

  const skillsAnalysis = currentRoleObj.requiredSkills.map(req => {
    let userLevel = 0;
    const reqLower = req.name.toLowerCase();
    
    for (const [uName, uLevel] of userSkillMap.entries()) {
      if (reqLower.includes(uName) || uName.includes(reqLower)) {
        userLevel = uLevel;
        break;
      }
    }

    const isStrong = userLevel >= req.benchmark;
    const isMatching = userLevel >= 60 && userLevel < req.benchmark;

    return {
      name: req.name,
      benchmark: req.benchmark,
      userLevel: userLevel,
      status: isStrong ? 'strong' : isMatching ? 'matching' : 'missing',
      delta: userLevel - req.benchmark
    };
  });

  const strongSkills = skillsAnalysis.filter(s => s.status === 'strong');
  const matchingSkills = skillsAnalysis.filter(s => s.status === 'matching');
  const missingSkills = skillsAnalysis.filter(s => s.status === 'missing');

  const handleStartInterviewForRole = () => {
    setSelectedRole(activeRoleKey);
    setInterviewConfig(prev => ({
      ...prev,
      roleId: activeRoleKey,
      roleTitle: currentRoleObj.title
    }));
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
            <span className="badge badge-primary">Skill Gap Insights</span>
            <span className="badge badge-success">Target Role Analysis</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            What to Learn Next for {currentRoleObj.title}
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Compare your verified skills against industry benchmarks and explore a step-by-step learning roadmap.
          </p>
        </div>

        {/* Role Switcher Pill Buttons */}
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {JOB_ROLES.map(role => (
            <button
              key={role.id}
              onClick={() => {
                setActiveRoleKey(role.id);
                setSelectedRole(role.id);
              }}
              style={{
                padding: '0.5rem 0.95rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.84rem',
                fontWeight: 700,
                border: activeRoleKey === role.id ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                backgroundColor: activeRoleKey === role.id ? 'var(--primary-light)' : '#FFFFFF',
                color: activeRoleKey === role.id ? 'var(--primary)' : 'var(--text-secondary)',
                transition: 'all 0.15s ease'
              }}
            >
              {role.title}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Overview Metric Pills */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '1.25rem',
        marginBottom: '2rem'
      }}>
        <div className="card" style={{ borderLeft: '4px solid var(--success)', padding: '1.35rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--success)' }}>Skills You've Mastered</span>
            <span className="badge badge-success">{strongSkills.length} Strong</span>
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0.35rem 0' }}>
            {strongSkills.length} of {skillsAnalysis.length}
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Exceeds the target requirement for {currentRoleObj.title}
          </div>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--primary)', padding: '1.35rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--primary)' }}>Skills You're Developing</span>
            <span className="badge badge-primary">{matchingSkills.length} In Progress</span>
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0.35rem 0' }}>
            {matchingSkills.length} of {skillsAnalysis.length}
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Solid foundation; ready for a bit more hands-on practice
          </div>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--warning)', padding: '1.35rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--warning)' }}>High-Impact Skills to Learn</span>
            <span className="badge badge-warning">{missingSkills.length} Recommended</span>
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0.35rem 0' }}>
            {missingSkills.length} Skills
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Mastering these will make your profile stand out to recruiters
          </div>
        </div>
      </div>

      {/* Main Skills Matrix Breakdown */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <div>
            <div className="card-title">
              Skills Breakdown for {currentRoleObj.title}
            </div>
            <div className="card-subtitle">
              The vertical black marker shows the <strong>Target Level</strong> companies expect for entry & junior roles
            </div>
          </div>
          <span className="badge badge-neutral">Role Benchmark</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '0.5rem' }}>
          {skillsAnalysis.map((skill, idx) => (
            <div key={idx} style={{ padding: '0.95rem 1.15rem', backgroundColor: 'var(--bg-card-subtle)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.94rem', color: 'var(--text-primary)' }}>{skill.name}</span>
                  {skill.status === 'strong' ? (
                    <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>Mastered</span>
                  ) : skill.status === 'matching' ? (
                    <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>In Progress</span>
                  ) : (
                    <span className="badge badge-danger" style={{ fontSize: '0.7rem' }}>Need to Learn</span>
                  )}
                </div>

                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Your Level: <strong style={{ color: skill.status === 'strong' ? 'var(--success)' : skill.status === 'matching' ? 'var(--primary)' : 'var(--danger)' }}>{skill.userLevel}%</strong>
                  {' • '} Target: <strong>{skill.benchmark}%</strong>
                </div>
              </div>

              <ProgressBar
                value={skill.userLevel}
                benchmarkValue={skill.benchmark}
                color={skill.status === 'strong' ? 'success' : skill.status === 'matching' ? 'primary' : 'danger'}
                height={8}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Learning Roadmap */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <div>
            <div className="card-title">
              Recommended Fast-Track Learning Paths
            </div>
            <div className="card-subtitle">Curated practical modules to help you bridge your gaps quickly</div>
          </div>
          <span className="badge badge-primary">Recommended for You</span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1rem'
        }}>
          {(currentRoleObj.recommendedCourses || []).map((course, cIdx) => (
            <div
              key={cIdx}
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.35rem',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.85rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <span className="badge badge-warning">{course.level}</span>
                  <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>{course.hours}</span>
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.4 }}>
                  {course.title}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Available on: <strong>{course.platform}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--success)', fontWeight: 700 }}>Closes identified gap</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 700 }}>Course Details</span>
              </div>
            </div>
          ))}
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
        <div>
          <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Want to test yourself on {currentRoleObj.title} questions?
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            Start a targeted mock session to see how your answers score.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            onClick={() => setCurrentPage('career')}
            className="btn btn-secondary"
          >
            See Career Matches
          </button>
          <button
            onClick={handleStartInterviewForRole}
            className="btn btn-primary"
          >
            Practice {currentRoleObj.title}
          </button>
        </div>
      </div>
    </div>
  );
}
