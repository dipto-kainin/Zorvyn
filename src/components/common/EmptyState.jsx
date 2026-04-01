import React from 'react';

export default function EmptyState({ icon, title, message, action }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon || <DefaultIcon />}</div>
      <h3 className="empty-title">{title || 'Nothing here yet'}</h3>
      <p className="empty-message">{message || 'No data to display.'}</p>
      {action && <div className="empty-action">{action}</div>}

      <style>{`
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: var(--space-3xl) var(--space-xl);
          text-align: center;
          animation: fadeInUp 0.4s ease;
        }
        .empty-icon {
          width: 72px; height: 72px;
          border-radius: 50%;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: var(--space-lg);
          color: var(--text-muted);
        }
        .empty-icon svg { width: 32px; height: 32px; }
        .empty-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 8px;
        }
        .empty-message {
          font-size: 0.875rem;
          color: var(--text-muted);
          max-width: 300px;
        }
        .empty-action { margin-top: var(--space-lg); }
      `}</style>
    </div>
  );
}

function DefaultIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}
