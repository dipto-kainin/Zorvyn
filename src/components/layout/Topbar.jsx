import React, { useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import ExcelUpload from '../common/ExcelUpload';

const PAGE_TITLES = {
  '/dashboard':    { title: 'Dashboard',     sub: 'Your financial overview' },
  '/transactions': { title: 'Transactions',  sub: 'All income & expenses' },
  '/insights':     { title: 'Insights',      sub: 'Patterns & observations' },
};

export default function Topbar() {
  const { state } = useApp();
  const location = useLocation();
  const [showUpload, setShowUpload] = useState(false);

  const page = PAGE_TITLES[location.pathname] || { title: 'FinFlow', sub: '' };

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <div>
            <h2 className="topbar-title">{page.title}</h2>
            <p className="topbar-sub">{page.sub}</p>
          </div>
        </div>

        <div className="topbar-right">
          {/* Role Badge */}
          <div className={`role-badge ${state.role}`} title="Current role">
            {state.role === 'admin' ? <ShieldIcon /> : <EyeIcon />}
            <span>{state.role === 'admin' ? 'Admin' : 'Viewer'}</span>
          </div>

          {/* Excel Upload Button */}
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setShowUpload(true)}
            id="upload-excel-btn"
            title="Upload Excel file to load transactions"
          >
            <UploadIcon />
            Import Excel
          </button>
        </div>
      </header>

      {/* Excel Upload Modal */}
      {showUpload && <ExcelUpload onClose={() => setShowUpload(false)} />}

      <style>{`
        .topbar {
          position: fixed;
          top: 0;
          left: var(--sidebar-width);
          right: 0;
          height: var(--topbar-height);
          background: var(--bg-surface);
          border-bottom: 1px solid var(--glass-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 var(--space-xl);
          z-index: 100;
          backdrop-filter: blur(20px);
          transition: left var(--transition-base);
        }
        .topbar-left { display: flex; align-items: center; gap: var(--space-md); }
        .topbar-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.2;
        }
        .topbar-sub {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .topbar-right {
          display: flex;
          align-items: center;
          gap: var(--space-md);
        }
        .role-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: var(--radius-full);
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: capitalize;
          letter-spacing: 0.04em;
        }
        .role-badge.admin {
          background: rgba(124, 106, 247, 0.15);
          color: var(--primary-light);
          border: 1px solid rgba(124, 106, 247, 0.3);
        }
        .role-badge.viewer {
          background: var(--info-bg);
          color: var(--info);
          border: 1px solid rgba(84, 200, 255, 0.3);
        }
        .role-badge svg { width: 13px; height: 13px; }

        @media (max-width: 900px) {
          .topbar { left: var(--sidebar-collapsed); }
        }
        @media (max-width: 640px) {
          .topbar { left: 0; padding: 0 var(--space-md); }
          .topbar-sub { display: none; }
        }
      `}</style>
    </>
  );
}

function UploadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
