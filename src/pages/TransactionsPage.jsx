import FilterBar from '../components/transactions/FilterBar';
import TransactionTable from '../components/transactions/TransactionTable';
import TransactionModal from '../components/transactions/TransactionModal';
import { useApp } from '../context/AppContext';

export default function TransactionsPage() {
  const { role, openAddModal, openEditModal, filteredTransactions, transactions, resetTransactions, isModalOpen } = useApp();

  return (
    <div className="flex flex-col gap-4">
      {/* Page actions */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <div
            className="px-3 py-1.5 rounded-lg text-xs font-medium"
            style={{
              background: 'var(--color-primary-muted)',
              color: 'var(--color-primary)',
              border: '1px solid color-mix(in srgb, var(--color-primary) 20%, transparent)'
            }}
          >
            {filteredTransactions.length} / {transactions.length} transactions
          </div>
          {role === 'viewer' && (
            <div
              className="px-3 py-1.5 rounded-lg text-xs inline-flex items-center gap-1.5"
              style={{ background: 'var(--color-surface-2)', color: 'var(--color-text-muted)', border: '1px solid var(--color-border)' }}
            >
              <EyeIcon />
              View-only mode — switch to Admin to edit
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {role === 'admin' && (
            <>
              <button
                className="btn-ghost text-xs"
                onClick={() => { if (window.confirm('Reset all transactions to default mock data?')) resetTransactions(); }}
              >
                <RefreshIcon />
                Reset Data
              </button>
              <button className="btn-primary" onClick={openAddModal}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                Add Transaction
              </button>
            </>
          )}
        </div>
      </div>

      {/* Filters */}
      <FilterBar />

      {/* Table */}
      <TransactionTable onEdit={openEditModal} />

      {/* Modal */}
      {isModalOpen && <TransactionModal />}
    </div>
  );
}

function EyeIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.06 12a10.94 10.94 0 0 1 19.88 0 10.94 10.94 0 0 1-19.88 0z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 2v6h-6" />
      <path d="M3 12a9 9 0 0 1 15.55-6.36L21 8" />
      <path d="M3 22v-6h6" />
      <path d="M21 12a9 9 0 0 1-15.55 6.36L3 16" />
    </svg>
  );
}
