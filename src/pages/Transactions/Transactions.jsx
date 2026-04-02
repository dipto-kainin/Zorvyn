import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import TransactionFilters from '../../components/transactions/TransactionFilters';
import TransactionTable from '../../components/transactions/TransactionTable';
import TransactionModal from '../../components/transactions/TransactionModal';
import { exportToCSV, exportToJSON } from '../../utils/excelParser';

export default function Transactions() {
  const { state, filteredTransactions } = useApp();
  const isAdmin = state.role === 'admin';
  const [modal, setModal] = useState(null); // null | 'add' | transaction object (edit)

  const handleEdit = (txn) => setModal(txn);
  const handleAdd = () => setModal('add');
  const handleClose = () => setModal(null);

  return (
    <div className="page-content">
      <div className="page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
        <div>
          <h1>Transactions</h1>
          <p>
            {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
          {/* Export Buttons */}
          <div className="export-group">
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => exportToCSV(filteredTransactions)}
              id="export-csv-btn"
              title="Export visible transactions to CSV"
            >
              <DownloadIcon />
              CSV
            </button>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => exportToJSON(filteredTransactions)}
              id="export-json-btn"
              title="Export visible transactions to JSON"
            >
              <DownloadIcon />
              JSON
            </button>
          </div>

          {/* Admin: Add Transaction */}
          {isAdmin && (
            <button
              className="btn btn-primary"
              onClick={handleAdd}
              id="add-transaction-btn"
            >
              <PlusIcon />
              Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Viewer notice */}
      {!isAdmin && (
        <div className="viewer-notice">
          <InfoIcon />
          <span>
            You are in <strong>Viewer</strong> mode. Switch to <strong>Admin</strong> via the sidebar to add or edit transactions.
          </span>
        </div>
      )}

      <TransactionFilters />
      <TransactionTable onEdit={handleEdit} />

      {/* Modal */}
      {modal && (
        <TransactionModal
          existing={modal === 'add' ? null : modal}
          onClose={handleClose}
        />
      )}

      <style>{`
        .export-group {
          display: flex;
          gap: 6px;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-md);
          padding: 4px;
        }
        .viewer-notice {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          padding: 12px var(--space-lg);
          background: rgba(84, 200, 255, 0.08);
          border: 1px solid rgba(84, 200, 255, 0.2);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: var(--space-lg);
          animation: fadeInUp 0.3s ease;
        }
        .viewer-notice svg { flex-shrink: 0; color: var(--info); }
        .viewer-notice strong { color: var(--info); }
      `}</style>
    </div>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}
