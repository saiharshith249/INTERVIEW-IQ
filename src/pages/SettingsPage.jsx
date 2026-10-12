import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export function SettingsPage() {
  const { handleResetData, showToast } = useApp();
  const [voiceRate, setVoiceRate] = useState(1.0);
  const [voicePitch, setVoicePitch] = useState(1.0);

  const handleTestVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance("Hello! This is a test of the Interview IQ speech synthesizer. Your audio parameters are calibrated successfully.");
      utterance.rate = voiceRate;
      utterance.pitch = voicePitch;
      window.speechSynthesis.speak(utterance);
      showToast("Playing voice audio test...");
    } else {
      showToast("Speech synthesis not supported in this browser.", "warning");
    }
  };

  return (
    <div className="page-content" style={{ maxWidth: '900px' }}>
      {/* Header Banner */}
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-xl)',
        padding: '1.75rem 2rem',
        marginBottom: '2rem',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.25rem' }}>
          <span className="badge badge-primary">Platform Settings</span>
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          Preferences & Audio Configuration
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
          Tune speech synthesis speed, sensory inputs, and prototype demo state.
        </p>
      </div>

      {/* Audio & Voice Settings */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="card-header">
          <div className="card-title">
            AI Avatar Voice & Speech Settings
          </div>
          <button
            onClick={handleTestVoice}
            className="btn btn-secondary btn-sm"
          >
            Test Voice Synthesis
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <div className="form-group">
            <label className="form-label">Speech Rate (Speed): {voiceRate}x</label>
            <input
              type="range"
              min="0.7"
              max="1.3"
              step="0.05"
              value={voiceRate}
              onChange={(e) => setVoiceRate(parseFloat(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--primary)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              <span>0.7x (Slower)</span>
              <span>1.0x (Normal)</span>
              <span>1.3x (Faster)</span>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Voice Pitch: {voicePitch}x</label>
            <input
              type="range"
              min="0.8"
              max="1.2"
              step="0.05"
              value={voicePitch}
              onChange={(e) => setVoicePitch(parseFloat(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--primary)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              <span>0.8x (Deeper)</span>
              <span>1.0x (Standard)</span>
              <span>1.2x (Higher)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reset State & Demo Diagnostics */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="card-header">
          <div className="card-title" style={{ color: 'var(--danger)' }}>
            Demo Data & State Reset
          </div>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
          Reset candidate skills, past interview records, and reports back to the initial factory review state:
        </p>

        <button
          onClick={handleResetData}
          className="btn btn-secondary btn-sm"
          style={{ color: 'var(--danger)', borderColor: 'var(--danger-border)' }}
        >
          Reset Demo Data to Default
        </button>
      </div>

      {/* Metadata Banner */}
      <div style={{
        backgroundColor: 'var(--bg-card-subtle)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        padding: '1.25rem'
      }}>
        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          <strong>Interview IQ Platform:</strong> Candidate frontend prototype for multi-modal interview evaluation and career matching.
        </div>
      </div>
    </div>
  );
}
