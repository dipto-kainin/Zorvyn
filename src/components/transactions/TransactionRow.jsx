import React from 'react';
import { formatDate, formatCurrency } from '../../utils/formatters';
import { CATEGORY_COLORS } from '../../data/mockData';

const CategoryIcons = {
  'Food & Dining': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>,
  'Transport': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H5a2 2 0 0 0-2 2v7h2m14 0a2 2 0 1 1-4 0m-8 0a2 2 0 1 1-4 0"/></svg>,
  'Shopping': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>,
  'Bills & Utilities': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  'Healthcare': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  'Entertainment': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="2.18" ry="2.18"/><line x1="7" x2="7" y1="2" y2="22"/><line x1="17" x2="17" y1="2" y2="22"/><line x1="2" x2="22" y1="12" y2="12"/><line x1="2" x2="7" y1="7" y2="7"/><line x1="2" x2="7" y1="17" y2="17"/><line x1="17" x2="22" y1="17" y2="17"/><line x1="17" x2="22" y1="7" y2="7"/></svg>,
  'Salary': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
  'Freelance': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>,
};

export default function TransactionRow({ txn, isAdmin, onEdit, onDelete }) {
  const color = CATEGORY_COLORS[txn.category] || 'var(--color-category-fallback)';
  const icon = CategoryIcons[txn.category] || <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>;

  return (
    <tr className="txn-row border-b" style={{ borderColor: 'var(--color-border)' }}>
      {/* Category + Description */}
      <td className="py-4 px-6 align-middle">
        <div className="flex items-center gap-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
            style={{
              background: `color-mix(in srgb, ${color} 14%, transparent)`,
              border: `1px solid color-mix(in srgb, ${color} 35%, transparent)`,
              color,
            }}
          >
            {icon}
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm truncate max-w-[200px]" style={{ color: 'var(--color-text)' }}>
              {txn.description || txn.category}
            </span>
            <span className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{txn.category}</span>
          </div>
        </div>
      </td>

      {/* Date */}
      <td className="py-4 px-6 align-middle text-sm" style={{ color: 'var(--color-text-muted)' }}>
        {formatDate(txn.date, 'medium')}
      </td>

      {/* Type */}
      <td className="py-4 px-6 align-middle">
        <span className={`badge ${txn.type === 'income' ? 'badge-income' : 'badge-expense'} flex items-center gap-1 w-max`}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: txn.type === 'income' ? 'rotate(0deg)' : 'rotate(180deg)' }}>
            <line x1="12" y1="19" x2="12" y2="5"></line>
            <polyline points="5 12 12 5 19 12"></polyline>
          </svg>
          {txn.type}
        </span>
      </td>

      {/* Amount */}
      <td className="py-4 px-6 align-middle text-right">
        <span className="font-bold text-sm" style={{ color: txn.type === 'income' ? 'var(--color-success)' : 'var(--color-danger)' }}>
          {txn.type === 'income' ? '+' : '-'} {formatCurrency(txn.amount)}
        </span>
      </td>

      {/* Actions (Admin only) */}
      {isAdmin && (
        <td className="py-4 px-6 align-middle text-right">
          <div className="flex items-center justify-end gap-2">
            <button
              className="txn-action-btn txn-action-edit"
              onClick={() => onEdit(txn)}
              title="Edit transaction"
              aria-label="Edit transaction"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
              <span>Edit</span>
            </button>
            <button
              className="txn-action-btn txn-action-delete"
              onClick={() => onDelete(txn.id)}
              title="Delete transaction"
              aria-label="Delete transaction"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>
            </button>
          </div>
        </td>
      )}
    </tr>
  );
}
