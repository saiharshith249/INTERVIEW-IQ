import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SAMPLE_RESUMES } from '../data/mockData';
import { ProgressBar } from '../components/common/ProgressBar';

export function ProfileResumePage() {
  const { user, setUser, handleProcessResume, showToast } = useApp();
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');
  const [selectedSample, setSelectedSample] = useState(SAMPLE_RESUMES[0].id);
  const [lastExtracted, setLastExtracted] = useState(null);

  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(80);

  const onSimulateUpload = (resumeId) => {
    const chosenResume = SAMPLE_RESUMES.find(r => r.id === resumeId) || SAMPLE_RESUMES[0];
    setIsProcessing(true);
    setLastExtracted(null);

    setProcessingStep('Reading resume sections & formatting...');
    setTimeout(() => {
      setProcessingStep('Detecting technical skills, projects, and education...');
      setTimeout(() => {
        setProcessingStep('Updating your profile and skills inventory...');
        setTimeout(() => {
          handleProcessResume(resumeId);
          setLastExtracted(chosenResume.extractedData);
          setIsProcessing(false);
          setProcessingStep('');
        }, 1000);
      }, 1000);
    }, 1000);
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    setUser(prev => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          name: newSkillName.trim(),
          level: Number(newSkillLevel),
          category: "Candidate Added",
          verified: true
        }
      ]
    }));

    showToast(`Added "${newSkillName}" to your skills!`);
    setNewSkillName('');
  };

  const handleRemoveSkill = (skillName) => {
    setUser(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.name !== skillName)
    }));
  };

  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'RS';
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary)',
            color: '#FFFFFF',
            fontSize: '1.35rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {getInitials(user.name)}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {user.name}
              </h2>
              <span className="badge badge-primary">Profile {user.profileCompletion}% Complete</span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              {user.email} • {user.location} • {user.phone}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <span className="badge badge-success" style={{ padding: '0.4rem 0.95rem', fontSize: '0.82rem' }}>
            Verified Student Profile
          </span>
        </div>
      </div>

      {/* Two Column Layout: Resume Scanner (Left) + Candidate Credentials (Right) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '1.75rem',
        marginBottom: '2rem'
      }}>
        {/* RESUME SCANNER */}
        <div className="card" style={{ borderLeft: '4px solid var(--indigo)' }}>
          <div className="card-header">
            <div>
              <div className="card-title" style={{ color: 'var(--indigo)' }}>
                Resume Skill & Project Scanner
              </div>
              <div className="card-subtitle">Automatically extract your background without manual entry</div>
            </div>
            <span className="badge badge-primary">Fast Scanner</span>
          </div>

          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
            Select a sample resume below to simulate extracting your degree, key technical projects, and skills directly into your candidate profile.
          </p>

          {/* Sample Resume Dropdown & Action */}
          <div style={{
            backgroundColor: 'var(--bg-card-subtle)',
            border: '1.5px dashed var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.6rem',
            textAlign: 'center',
            marginBottom: '1.25rem'
          }}>
            <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              Select Resume to Scan
            </div>

            <div style={{ maxWidth: '340px', margin: '0 auto 1.15rem' }}>
              <select
                value={selectedSample}
                onChange={(e) => setSelectedSample(e.target.value)}
                className="form-control"
                style={{ textAlign: 'center' }}
              >
                {SAMPLE_RESUMES.map(res => (
                  <option key={res.id} value={res.id}>
                    {res.filename} ({res.role})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => onSimulateUpload(selectedSample)}
              disabled={isProcessing}
              className="btn btn-primary"
              style={{ fontWeight: 700, padding: '0.75rem 1.6rem' }}
            >
              {isProcessing ? "Scanning Resume..." : "Extract Profile Data"}
            </button>
          </div>

          {/* Processing Progress Bar */}
          {isProcessing && (
            <div style={{
              backgroundColor: 'var(--primary-light)',
              border: '1px solid var(--primary-border)',
              borderRadius: 'var(--radius-md)',
              padding: '1.15rem',
              marginBottom: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.5rem' }}>
                {processingStep}
              </div>
              <ProgressBar value={85} color="primary" height={6} />
            </div>
          )}

          {/* Extracted Data Card */}
          {lastExtracted && !isProcessing && (
            <div style={{
              backgroundColor: 'var(--success-light)',
              border: '1px solid var(--success-border)',
              borderRadius: 'var(--radius-md)',
              padding: '1.15rem',
              marginTop: '1rem'
            }}>
              <div style={{ color: 'var(--success)', fontWeight: 800, fontSize: '0.92rem', marginBottom: '0.65rem' }}>
                Resume Extracted Successfully ({lastExtracted.nlpConfidenceScore}% accuracy)
              </div>

              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.45rem', lineHeight: 1.5 }}>
                <div><strong>Education:</strong> {lastExtracted.degree} ({lastExtracted.college})</div>
                <div><strong>Extracted Projects:</strong> {lastExtracted.extractedProjects.join(' • ')}</div>
                <div>
                  <strong>Skills Identified ({lastExtracted.extractedSkills.length}):</strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                    {lastExtracted.extractedSkills.map((sk, i) => (
                      <span key={i} className="badge badge-success" style={{ fontSize: '0.74rem' }}>
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* PROFILE CREDENTIALS & ACADEMIC INFO */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              Academic & Project Background
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Degree & University</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>{user.degree}</div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{user.university} • CGPA: <strong>{user.cgpa}</strong></div>
            </div>

            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>About You</div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.6 }}>
                {user.summary}
              </p>
            </div>

            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Featured Projects ({user.projects.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {user.projects.map(proj => (
                  <div key={proj.id} style={{ padding: '0.85rem 1rem', backgroundColor: 'var(--bg-card-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)' }}>{proj.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '2px 0 6px', lineHeight: 1.4 }}>{proj.description}</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {proj.tech.map((t, idx) => (
                        <span key={idx} className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TECHNICAL & SOFT SKILLS INVENTORY */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">
              Your Skills Inventory
            </div>
            <div className="card-subtitle">Add new skills or adjust proficiency levels to update your match scores</div>
          </div>
          <span className="badge badge-primary">{user.skills.length} Total Skills</span>
        </div>

        {/* Add Skill Form */}
        <form onSubmit={handleAddSkill} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem', alignItems: 'center' }}>
          <input
            type="text"
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            placeholder="Add a new skill (e.g. Next.js, Docker, Tailwind)..."
            className="form-control"
            style={{ flex: 1, minWidth: '220px' }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Proficiency:</span>
            <select
              value={newSkillLevel}
              onChange={(e) => setNewSkillLevel(Number(e.target.value))}
              className="form-control"
              style={{ width: '90px' }}
            >
              <option value={90}>90%</option>
              <option value={80}>80%</option>
              <option value={70}>70%</option>
              <option value={60}>60%</option>
              <option value={40}>40%</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-sm">
            Add Skill
          </button>
        </form>

        {/* Skills Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '0.85rem'
        }}>
          {user.skills.map((skill, sIdx) => (
            <div
              key={sIdx}
              style={{
                padding: '0.85rem 1.1rem',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.6rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{skill.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: skill.level >= 75 ? 'var(--success)' : 'var(--primary)' }}>
                    {skill.level}%
                  </span>
                  <button
                    onClick={() => handleRemoveSkill(skill.name)}
                    style={{ color: 'var(--danger)', fontSize: '0.75rem', fontWeight: 600 }}
                    title="Remove skill"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <ProgressBar value={skill.level} color={skill.level >= 75 ? 'success' : 'primary'} height={5} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
