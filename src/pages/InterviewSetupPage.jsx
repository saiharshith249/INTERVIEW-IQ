import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { JOB_ROLES } from '../data/mockData';
import { AudioVisualizer } from '../components/common/AudioVisualizer';

export function InterviewSetupPage() {
  const { handleStartInterview, selectedRole, setSelectedRole } = useApp();

  const [roleId, setRoleId] = useState(selectedRole || 'fullstack');
  const [interviewType, setInterviewType] = useState('Technical');
  const [difficulty, setDifficulty] = useState('Medium');
  const [experience, setExperience] = useState('Fresher');
  const [numQuestions, setNumQuestions] = useState(5);
  const [mode, setMode] = useState('Video');
  const [interviewerGender, setInterviewerGender] = useState('female');
  const [micTesting, setMicTesting] = useState(false);

  const selectedRoleObj = JOB_ROLES.find(r => r.id === roleId) || JOB_ROLES[0];

  const onStart = (e) => {
    e.preventDefault();
    const config = {
      roleId,
      roleTitle: selectedRoleObj.title,
      interviewType,
      difficulty,
      experience,
      numQuestions,
      mode,
      interviewerGender
    };
    handleStartInterview(config);
  };

  return (
    <div className="page-content">
      {/* Friendly Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          Set Up Your Practice Session
        </h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Choose your target role and customize the session to match your interview style. You can take your time on each question.
        </p>
      </div>

      <form onSubmit={onStart}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: '1.75rem',
          marginBottom: '2rem'
        }}>
          {/* Left Column: Role & Difficulty */}
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">
                  1. What are you preparing for?
                </div>
                <div className="card-subtitle">Select the engineering role and question difficulty</div>
              </div>
              <span className="badge badge-primary">Step 1</span>
            </div>

            {/* Target Job Role */}
            <div className="form-group">
              <label className="form-label">Target Role</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.5rem' }}>
                {JOB_ROLES.map(role => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      setRoleId(role.id);
                      setSelectedRole(role.id);
                    }}
                    style={{
                      padding: '0.75rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      border: roleId === role.id ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                      backgroundColor: roleId === role.id ? 'var(--primary-light)' : '#FFFFFF',
                      color: roleId === role.id ? 'var(--primary)' : 'var(--text-primary)',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      textAlign: 'center',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {role.title}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.5rem', lineHeight: 1.4 }}>
                {selectedRoleObj.description}
              </div>
            </div>

            {/* Interview Type */}
            <div className="form-group">
              <label className="form-label">Interview Type</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                {[
                  { id: 'Technical', label: 'Technical Core' },
                  { id: 'HR', label: 'HR & Behavioral' },
                  { id: 'Mixed', label: 'Mixed Round' }
                ].map(type => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setInterviewType(type.id)}
                    style={{
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-md)',
                      border: interviewType === type.id ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                      backgroundColor: interviewType === type.id ? 'var(--primary-light)' : '#FFFFFF',
                      color: interviewType === type.id ? 'var(--primary)' : 'var(--text-primary)',
                      fontWeight: 700,
                      fontSize: '0.84rem'
                    }}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Level */}
            <div className="form-group">
              <label className="form-label">Question Challenge Level</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                {[
                  { id: 'Easy', label: 'Foundational' },
                  { id: 'Medium', label: 'Standard' },
                  { id: 'Hard', label: 'Advanced' }
                ].map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDifficulty(item.id)}
                    style={{
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-md)',
                      border: difficulty === item.id ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                      backgroundColor: difficulty === item.id ? 'var(--primary-light)' : '#FFFFFF',
                      color: difficulty === item.id ? 'var(--primary)' : 'var(--text-primary)',
                      fontWeight: 700,
                      fontSize: '0.84rem'
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Experience Level & Question Count */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Experience Stage</label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="form-control"
                >
                  <option value="Fresher">Fresher (Final Year / Recent Grad)</option>
                  <option value="1–2 Years">1–2 Years of Experience</option>
                  <option value="3+ Years">3+ Years of Experience</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Session Length</label>
                <select
                  value={numQuestions}
                  onChange={(e) => setNumQuestions(Number(e.target.value))}
                  className="form-control"
                >
                  <option value={5}>5 Questions (~10 mins)</option>
                  <option value={10}>10 Questions (~20 mins)</option>
                  <option value={15}>15 Questions (~30 mins)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Column: Audio, Video & Interviewer */}
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">
                  2. Answering Mode & Interviewer
                </div>
                <div className="card-subtitle">Choose how you'd like to answer questions</div>
              </div>
              <span className="badge badge-success">Step 2</span>
            </div>

            {/* Input Mode: Video, Audio, Text */}
            <div className="form-group">
              <label className="form-label">How would you like to respond?</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                {[
                  { id: 'Video', label: 'Video + Voice', desc: 'Simulates real video call' },
                  { id: 'Audio', label: 'Voice Audio Only', desc: 'Speech transcription' },
                  { id: 'Text', label: 'Type by Keyboard', desc: 'Text responses' }
                ].map(item => {
                  const isSelected = mode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMode(item.id)}
                      style={{
                        padding: '0.85rem 0.65rem',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                        backgroundColor: isSelected ? 'var(--primary-light)' : '#FFFFFF',
                        color: isSelected ? 'var(--primary)' : 'var(--text-primary)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '2px',
                        fontWeight: 700,
                        fontSize: '0.86rem'
                      }}
                    >
                      <span>{item.label}</span>
                      <span style={{ fontSize: '0.7rem', fontWeight: 500, color: isSelected ? 'var(--primary)' : 'var(--text-muted)' }}>
                        {item.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* AI Interviewer Persona Selector */}
            <div className="form-group">
              <label className="form-label">Choose your interviewer</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => setInterviewerGender('female')}
                  style={{
                    padding: '0.95rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: interviewerGender === 'female' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    backgroundColor: interviewerGender === 'female' ? 'var(--primary-light)' : '#FFFFFF',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)' }}>Dr. Sarah Lin</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>Lead Technical Architect</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Supportive & structured style</div>
                </button>

                <button
                  type="button"
                  onClick={() => setInterviewerGender('male')}
                  style={{
                    padding: '0.95rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: interviewerGender === 'male' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    backgroundColor: interviewerGender === 'male' ? 'var(--primary-light)' : '#FFFFFF',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)' }}>David Chen</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>Engineering Manager</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>System design & behavioral focus</div>
                </button>
              </div>
            </div>

            {/* Hardware Test Area */}
            <div style={{
              backgroundColor: 'var(--bg-card-subtle)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '1.15rem',
              marginTop: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Microphone & Sound Check
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Ready</span>
              </div>

              {/* Live Mic Test */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Voice Waveform Level:
                </div>
                <button
                  type="button"
                  onClick={() => setMicTesting(!micTesting)}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '0.75rem', padding: '3px 10px' }}
                >
                  {micTesting ? "Stop Test" : "Test Your Microphone"}
                </button>
              </div>
              <AudioVisualizer isActive={micTesting} color="#2563eb" />

              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.65rem', textAlign: 'center', lineHeight: 1.4 }}>
                We'll transcribe your voice in real time as you speak. You can also edit your answer before submitting.
              </div>
            </div>
          </div>
        </div>

        {/* Start Interview CTA Footer */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.5rem 2.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.25rem',
          boxShadow: 'var(--shadow-md)'
        }}>
          <div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              Ready to start your {selectedRoleObj.title} practice?
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Round summary: <strong>{difficulty}</strong> difficulty • <strong>{interviewType}</strong> questions • <strong>{numQuestions}</strong> questions total
            </div>
          </div>

          <button
            id="btn-setup-start-session"
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ fontWeight: 800, padding: '0.9rem 2.5rem' }}
          >
            Start Practice Interview
          </button>
        </div>
      </form>
    </div>
  );
}
