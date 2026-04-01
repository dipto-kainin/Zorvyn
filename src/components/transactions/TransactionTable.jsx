import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import TransactionRow from './TransactionRow';
import EmptyState from '../common/EmptyState';

const PAGE_SIZE = 10;

export default function TransactionTable({ onEdit }) {
  const { role, filteredTransactions, filters, setFilters, deleteTransaction } = useApp();
  const isAdmin = role === 'admin';
  const [page, setPage] = useState(1);

  const total = filteredTransactions.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paged = filteredTransactions.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const setSort = (field) => {
    const { sortBy, sortDir } = filters;
    const newDir = sortBy === field && sortDir === 'asc' ? 'desc' : 'asc';
    setFilters(f => ({ ...f, sortBy: field, sortDir: newDir }));
    setPage(1);
  };

  const SortIndicator = ({ field }) => {
    if (filters.sortBy !== field) return <span style={{ opacity: 0.3, marginLeft: 4 }}>↕</span>;
    return <span style={{ color: 'var(--color-primary-light)', marginLeft: 4 }}>{filters.sortDir === 'asc' ? '↑' : '↓'}</span>;
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  if (total === 0) {
    return (
      <div className="card">
        <EmptyState
          title="No transactions found"
          message="Try adjusting your filters or add a new transaction."
          icon={<NoDataIcon />}
        />
      </div>
    );
  }

  return (
    <div className="card shadow-sm animate-fade-in flex flex-col overflow-hidden">
      <div className="overflow-x-auto w-full">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface-2)' }}>
              <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-muted cursor-pointer hover:text-primary transition-colors" onClick={() => setSort('category')} id="sort-category">
                Transaction <SortIndicator field="category" />
              </th>
              <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-muted cursor-pointer hover:text-primary transition-colors" onClick={() => setSort('date')} id="sort-date">
                Date <SortIndicator field="date" />
              </th>
              <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-muted">Type</th>
              <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-muted cursor-pointer hover:text-primary transition-colors text-right" onClick={() => setSort('amount')} id="sort-amount">
                Amount <SortIndicator field="amount" />
              </th>
              {isAdmin && <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-muted text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paged.map((txn, i) => (
              <TransactionRow
                key={txn.id}
                txn={txn}
                isAdmin={isAdmin}
                onEdit={onEdit}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <span className="text-sm font-medium" style={{ color: 'var(--color-text-muted)' }}>
            Showing <span style={{ color: 'var(--color-text)' }}>{(safePage - 1) * PAGE_SIZE + 1}</span> to <span style={{ color: 'var(--color-text)' }}>{Math.min(safePage * PAGE_SIZE, total)}</span> of <span style={{ color: 'var(--color-text)' }}>{total}</span> entries
          </span>
          <div className="flex items-center gap-1">
            <button
              className="txn-page-btn w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={safePage <= 1}
              onClick={() => setPage(p => Math.max(1, p - 1))}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const startPage = Math.max(1, Math.min(safePage - 2, totalPages - 4));
              const p = startPage + i;
              if (p > totalPages) return null;
              return (
                <button
                  key={p}
                  className={`txn-page-btn w-8 h-8 flex items-center justify-center rounded-lg text-sm font-semibold ${p === safePage ? 'is-active' : ''}`}
                  onClick={() => setPage(p)}
                >
                  {p}
                </button>
              );
            })}

            <button
              className="txn-page-btn w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={safePage >= totalPages}
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function NoDataIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3h18v4H3z" /><path d="M3 7v14h18V7" />
      <line x1="9" y1="14" x2="15" y2="14" />
    </svg>
  );
}
