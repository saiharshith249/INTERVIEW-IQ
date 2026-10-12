import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PROJECT_MODULES, SYSTEM_ARCHITECTURE } from '../data/modulesInfo';

export function ProjectModulesPage() {
  const { setCurrentPage } = useApp();
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);

  const activeModule = PROJECT_MODULES[activeModuleIndex];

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
            <span className="badge badge-success">Academic Project Review</span>
            <span className="badge badge-primary">11 Functional Modules</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            System Architecture & Core Project Modules
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Technical specifications, AI/ML pipeline definitions, and module interaction workflows.
          </p>
        </div>

        <button
          onClick={() => setCurrentPage('dashboard')}
          className="btn btn-primary btn-sm"
        >
          Return to Dashboard
        </button>
      </div>

      {/* System Architecture High-Level Flow */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <div className="card-title">
            High-Level Multi-Modal AI System Architecture
          </div>
          <span className="badge badge-neutral">4-Tier Design</span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1rem',
          marginTop: '0.5rem'
        }}>
          {SYSTEM_ARCHITECTURE.layers.map((layer, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--bg-card-subtle)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.5rem' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary)',
                  color: '#FFFFFF',
                  fontSize: '0.72rem',
                  fontWeight: 800
                }}>
                  {idx + 1}
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {layer.name}
                </span>
              </div>
              <ul style={{ paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                {layer.components.map((comp, cIdx) => (
                  <li key={cIdx} style={{ marginBottom: '3px' }}>{comp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 11 Modules Explorer */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(280px, 340px) 1fr',
        gap: '1.5rem',
        alignItems: 'start'
      }}>
        {/* Left: Module List Selector */}
        <div className="card" style={{ padding: '1rem' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.75rem', padding: '0 0.5rem' }}>
            Select Project Module
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {PROJECT_MODULES.map((mod, idx) => {
              const isSelected = activeModuleIndex === idx;
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveModuleIndex(idx)}
                  style={{
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: isSelected ? '1.5px solid var(--primary)' : '1px solid transparent',
                    backgroundColor: isSelected ? 'var(--primary-light)' : 'transparent',
                    color: isSelected ? 'var(--primary)' : 'var(--text-primary)',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: isSelected ? 'var(--primary)' : 'var(--text-muted)',
                    minWidth: '22px'
                  }}>
                    {mod.number}
                  </span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {mod.name.replace(' Module', '')}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: isSelected ? 'var(--primary)' : 'var(--text-muted)' }}>
                      {mod.category}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Module Deep Dive */}
        <div className="card" style={{ borderLeft: '4px solid var(--primary)', padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span className="badge badge-primary">{activeModule.category}</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Module {activeModule.number} of 11</span>
          </div>

          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
            {activeModule.name}
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '1.25rem' }}>
            "{activeModule.tagline}"
          </p>

          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
              Functional Purpose:
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {activeModule.purpose}
            </p>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Key Technical Deliverables:
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {activeModule.keyFeatures.map((feat, fIdx) => (
                <div key={fIdx} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  • {feat}
                </div>
              ))}
            </div>
          </div>

          <div style={{
            backgroundColor: 'var(--bg-card-subtle)',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            marginTop: '1.5rem'
          }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
              Technical Stack & AI/ML Pipeline:
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 600 }}>
              {activeModule.techStack}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
