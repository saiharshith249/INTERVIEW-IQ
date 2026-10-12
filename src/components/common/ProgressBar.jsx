import React from 'react';

export function ProgressBar({ 
  value = 0, 
  max = 100, 
  color = 'primary', 
  height = 8, 
  showLabel = false, 
  label = '', 
  benchmarkValue = null 
}) {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  return (
    <div style={{ width: '100%' }}>
      {showLabel && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', fontSize: '0.85rem' }}>
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{label}</span>
          <span style={{ fontWeight: 700, color: percentage >= 75 ? 'var(--success)' : percentage >= 50 ? 'var(--primary)' : 'var(--warning)' }}>
            {percentage}%
          </span>
        </div>
      )}
      <div className="progress-container" style={{ height: `${height}px` }}>
        <div 
          className={`progress-bar progress-${color}`}
          style={{ width: `${percentage}%` }}
        />
        {benchmarkValue !== null && (
          <div
            title={`Industry Benchmark: ${benchmarkValue}%`}
            style={{
              position: 'absolute',
              left: `${benchmarkValue}%`,
              top: 0,
              bottom: 0,
              width: '2px',
              backgroundColor: '#0F172A',
              zIndex: 2,
              boxShadow: '0 0 2px rgba(0,0,0,0.5)'
            }}
          />
        )}
      </div>
    </div>
  );
}
