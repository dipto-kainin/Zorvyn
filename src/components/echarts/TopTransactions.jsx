import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORY_ICONS } from '../../data/mockData';
import ChartInfoHint from '../common/ChartInfoHint';
import CustomSelect from '../common/CustomSelect';
import { format, parseISO } from 'date-fns';

export default function TopTransactions({ type = 'expense', limit = 4 }) {
  const { transactions } = useApp();
  const isIncome = type === 'income';
  const [selectedPeriod, setSelectedPeriod] = useState('all');

  const monthOptions = useMemo(() => {
    const uniqueMonths = [
      ...new Set(
        transactions
          .map((t) => t.date)
          .filter(Boolean)
          .map((d) => d.slice(0, 7)),
      ),
    ].sort((a, b) => b.localeCompare(a));

    return [
      { value: 'all', label: 'All' },
      ...uniqueMonths.map((key) => ({
        value: key,
        label: format(parseISO(`${key}-01`), 'MMM yyyy'),
      })),
    ];
  }, [transactions]);

  const scopedTransactions = useMemo(() => {
    return transactions.filter((t) => {
      if (t.type !== type) return false;
      if (selectedPeriod === 'all') return true;
      return t.date?.startsWith(selectedPeriod);
    });
  }, [transactions, type, selectedPeriod]);

  const topTransactions = useMemo(() => {
    return [...scopedTransactions].sort((a, b) => b.amount - a.amount).slice(0, limit);
  }, [scopedTransactions, limit]);

  return (
    <div
      className="card shadow-sm p-6 w-full h-full flex flex-col justify-between animate-fade-up stagger-5"
      style={{ minHeight: '340px' }}
    >
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold" style={{ color: 'var(--color-text)' }}>
              {isIncome ? 'Top Income' : 'Top Expenses'}
            </h2>
            <ChartInfoHint
              title={`About ${isIncome ? 'Top Income' : 'Top Expenses'}`}
              lines={[
                `Lists highest ${isIncome ? 'income' : 'expense'} transactions by amount.`,
                'Helps identify major contributors to inflow/outflow at a glance.',
              ]}
            />
          </div>
          <CustomSelect
            minWidth={150}
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            options={monthOptions}
            portalToBody
          />
        </div>
        <p className="text-xs mt-1 mb-6" style={{ color: 'var(--color-text-faint)' }}>
          {selectedPeriod === 'all'
            ? isIncome
              ? 'Highest earning transactions across all data'
              : 'Highest spending transactions across all data'
            : isIncome
              ? 'Highest earning transactions for selected month'
              : 'Highest spending transactions for selected month'}
        </p>
      </div>

      <div className="flex-1 flex flex-col gap-4">
        {topTransactions.length === 0 && (
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            No {isIncome ? 'income' : 'expense'} transactions found.
          </p>
        )}
        {topTransactions.map((tx, i) => (
          <div
            key={tx.id}
            className="flex items-center justify-between pb-3 border-b"
            style={{ borderColor: 'var(--color-surface-2)' }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm"
                style={{ background: 'var(--color-surface-2)' }}
              >
                <CategoryIcon iconKey={CATEGORY_ICONS[tx.category]} />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-sm font-semibold truncate max-w-[140px]"
                  style={{ color: 'var(--color-text)' }}
                >
                  {tx.description}
                </span>
                <span className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                  {tx.category}
                </span>
              </div>
            </div>
            <div
              className="font-bold text-sm"
              style={{ color: isIncome ? 'var(--color-success)' : 'var(--color-danger)' }}
            >
              {isIncome ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CategoryIcon({ iconKey }) {
  const props = {
    width: 18,
    height: 18,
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
          <rect width="20" height="14" x="2" y="5" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      );
  }
}
