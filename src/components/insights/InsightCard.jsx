import React from 'react';
import { CATEGORY_COLORS } from '../../data/mockData';

/**
 * InsightCard — a highlighted metric card for the Insights page
 * Props: icon, label, value, sub, color, delay
 */
export default function InsightCard({ icon, label, value, sub, color = 'var(--primary)', delay = 0, highlight = false }) {
  return (
    <div
      className={`insight-card card animate-fadeInUp ${highlight ? 'highlight' : ''}`}
      style={{ animationDelay: `${delay}s`, '--ic-color': color }}
    >
      <div className="insight-icon" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
        {icon}
      </div>
      <div className="insight-body">
        <p className="insight-label">{label}</p>
        <p className="insight-value" style={{ color }}>{value}</p>
        {sub && <p className="insight-sub">{sub}</p>}
      </div>

      {highlight && <div className="highlight-glow" style={{ background: color }} />}

      <style>{`
        .insight-card {
          display: flex;
          align-items: flex-start;
          gap: var(--space-lg);
          padding: var(--space-lg);
          position: relative;
          overflow: hidden;
          transition: transform var(--transition-base), box-shadow var(--transition-base);
        }
        .insight-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }
        .insight-card.highlight {
          border-color: var(--ic-color, var(--primary));
          border-opacity: 0.4;
        }
        .highlight-glow {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          opacity: 0.7;
        }
        .insight-icon {
          width: 48px; height: 48px;
          border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.4rem;
          flex-shrink: 0;
        }
        .insight-body { flex: 1; min-width: 0; }
        .insight-label {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          margin-bottom: 6px;
        }
        .insight-value {
          font-size: 1.4rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 4px;
          letter-spacing: -0.02em;
        }
        .insight-sub {
          font-size: 0.78rem;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}
