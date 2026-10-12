import React from 'react';

export function MetricCard({ label, value, subtext, color = 'primary', badgeText }) {
  return (
    <div className="metric-card">
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
          <div className="metric-label">{label}</div>
          {badgeText && (
            <span className={`badge badge-${color}`}>
              {badgeText}
            </span>
          )}
        </div>
        <div className="metric-value">{value}</div>
        {subtext && <div className="metric-sub">{subtext}</div>}
      </div>
    </div>
  );
}
