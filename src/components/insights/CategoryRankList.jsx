import React from 'react';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';

/**
 * CategoryRankList — shows top N categories ranked by amount
 */
export default function CategoryRankList({ data, title = 'Top Categories', limit = 5, delay = 0 }) {
  const total = data.reduce((s, d) => s + d.amount, 0);
  const top = data.slice(0, limit);

  return (
    <div className="rank-list card animate-fadeInUp" style={{ animationDelay: `${delay}s` }}>
      <div className="card-header">
        <span className="card-title">{title}</span>
      </div>
      <div className="rank-items">
        {top.map((item, i) => {
          const pct = total > 0 ? (item.amount / total) * 100 : 0;
          const color = CATEGORY_COLORS[item.category] || `hsl(${(i * 37) % 360}, 65%, 60%)`;
          const iconKey  = CATEGORY_ICONS[item.category];

          return (
            <div key={item.category} className="rank-item">
              <div className="rank-num" style={{ color }}>#{i + 1}</div>
              <div
                className="rank-icon"
                style={{
                  background: `color-mix(in srgb, ${color} 14%, transparent)`,
                  border: `1px solid color-mix(in srgb, ${color} 30%, transparent)`,
                }}
              >
                <CategoryIcon iconKey={iconKey} />
              </div>
              <div className="rank-meta">
                <div className="rank-name-row">
                  <span className="rank-name">{item.category}</span>
                  <span className="rank-amount">{formatCurrency(item.amount, true)}</span>
                </div>
                <div className="rank-bar-outer">
                  <div
                    className="rank-bar-inner"
                    style={{ width: `${pct}%`, background: color }}
                  />
                </div>
                <span className="rank-pct">{pct.toFixed(1)}% of total</span>
              </div>
            </div>
          );
        })}

        {data.length === 0 && (
          <div style={{ padding: 'var(--space-xl)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            No data available
          </div>
        )}
      </div>

      <style>{`
        .rank-list { overflow: hidden; }
        .rank-items { padding: 0 var(--space-lg) var(--space-lg); display: flex; flex-direction: column; gap: var(--space-md); }
        .rank-item {
          display: flex;
          align-items: flex-start;
          gap: var(--space-md);
          animation: fadeInUp 0.4s ease both;
        }
        .rank-num {
          font-size: 0.75rem;
          font-weight: 800;
          min-width: 22px;
          padding-top: 10px;
          font-family: var(--font-mono);
        }
        .rank-icon {
          width: 36px; height: 36px;
          border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .rank-meta { flex: 1; min-width: 0; }
        .rank-name-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 5px;
        }
        .rank-name { font-weight: 600; font-size: 0.875rem; color: var(--text-primary); }
        .rank-amount {
          font-weight: 700;
          font-size: 0.875rem;
          color: var(--text-primary);
          font-family: var(--font-mono);
        }
        .rank-bar-outer {
          height: 4px;
          background: var(--bg-overlay);
          border-radius: var(--radius-full);
          overflow: hidden;
          margin-bottom: 4px;
        }
        .rank-bar-inner {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 1s ease;
        }
        .rank-pct {
          font-size: 0.72rem;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}

function CategoryIcon({ iconKey }) {
  const props = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (iconKey) {
    case 'food':
      return (
        <svg {...props}>
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      );
    case 'transport':
      return (
        <svg {...props}>
          <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H5a2 2 0 0 0-2 2v7h2m14 0a2 2 0 1 1-4 0m-8 0a2 2 0 1 1-4 0" />
        </svg>
      );
    case 'shopping':
      return (
        <svg {...props}>
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      );
    case 'utilities':
      return (
        <svg {...props}>
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );
    case 'healthcare':
      return (
        <svg {...props}>
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case 'entertainment':
      return (
        <svg {...props}>
          <rect width="20" height="20" x="2" y="2" rx="2.18" ry="2.18" />
          <line x1="7" y1="2" x2="7" y2="22" />
          <line x1="17" y1="2" x2="17" y2="22" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <line x1="2" y1="7" x2="7" y2="7" />
          <line x1="2" y1="17" x2="7" y2="17" />
          <line x1="17" y1="17" x2="22" y2="17" />
          <line x1="17" y1="7" x2="22" y2="7" />
        </svg>
      );
    case 'salary':
      return (
        <svg {...props}>
          <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
    case 'freelance':
      return (
        <svg {...props}>
          <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9" />
          <path d="M12 6v12" />
        </svg>
      );
  }
}
