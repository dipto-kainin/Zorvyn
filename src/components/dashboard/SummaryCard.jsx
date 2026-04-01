import React from 'react';
import { formatCurrency, formatPercent } from '../../utils/formatters';

/**
 * SummaryCard — animated stat card with icon, value, trend indicator
 * Props: title, value, icon (emoji/node), color, trend (number %), prefix, compact
 */
export default function SummaryCard({ title, value, icon, color, trend, prefix = '₹', compact = true, delay = 0 }) {
  const isPositive = trend > 0;
  const isNegative = trend < 0;

  return (
    <div className="summary-card animate-fadeInUp" style={{ animationDelay: `${delay}s` }}>
      {/* Gradient accent border top */}
      <div className="card-accent" style={{ background: color }} />

      <div className="summary-card-inner">
        <div className="summary-top">
          <div>
            <span className="summary-label">{title}</span>
            <div className="summary-value" style={{ color }}>
              {formatCurrency(value, compact)}
            </div>
          </div>
          <div className="summary-icon" style={{ background: `${color}18`, border: `1px solid ${color}33` }}>
            <span>{icon}</span>
          </div>
        </div>

        {trend !== undefined && trend !== null && (
          <div className={`trend ${isPositive ? 'trend-up' : isNegative ? 'trend-down' : ''}`}>
            {isPositive ? '↑' : isNegative ? '↓' : '→'} {Math.abs(trend).toFixed(1)}% vs last month
          </div>
        )}
      </div>

      <style>{`
        .summary-card {
          position: relative;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: transform var(--transition-base), box-shadow var(--transition-base), border-color var(--transition-base);
          cursor: default;
        }
        .summary-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.3);
          border-color: var(--border-strong);
        }
        .card-accent {
          height: 3px;
          width: 100%;
          opacity: 0.85;
        }
        .summary-card-inner {
          padding: var(--space-lg);
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }
        .summary-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }
        .summary-label {
          display: block;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-secondary);
          margin-bottom: 6px;
        }
        .summary-value {
          font-size: clamp(1.3rem, 2.5vw, 1.7rem);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.02em;
          animation: countUp 0.5s ease both;
        }
        .summary-icon {
          width: 44px; height: 44px;
          border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.3rem;
          flex-shrink: 0;
        }
      `}</style>
    </div>
  );
}
