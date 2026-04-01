import React from 'react';
import { useApp } from '../context/AppContext';
import SummaryCard from '../components/dashboard/SummaryCard';
import BalanceTrendChart from '../components/dashboard/BalanceTrendChart';
import SpendingPieChart from '../components/dashboard/SpendingPieChart';
import MonthlyBarChart from '../components/dashboard/MonthlyBarChart';
import { aggregateByMonth, percentChange } from '../utils/formatters';

export default function Dashboard() {
  const { state, summary } = useApp();
  const { transactions } = state;

  // Compute month-over-month trends
  const monthly = aggregateByMonth(transactions);
  const lastMonth  = monthly[monthly.length - 2] || null;
  const thisMonth  = monthly[monthly.length - 1] || null;

  const incomeTrend  = lastMonth ? percentChange(thisMonth?.income || 0, lastMonth.income)  : null;
  const expenseTrend = lastMonth ? percentChange(thisMonth?.expense || 0, lastMonth.expense) : null;
  const balanceTrend = lastMonth ? percentChange(summary.balance, lastMonth.income - lastMonth.expense) : null;

  const cards = [
    {
      title: 'Total Balance',
      value: summary.balance,
      icon: <WalletIcon />,
      color: 'var(--color-primary)',
      trend: balanceTrend,
    },
    {
      title: 'Total Income',
      value: summary.income,
      icon: <TrendUpIcon />,
      color: 'var(--color-success)',
      trend: incomeTrend,
    },
    {
      title: 'Total Expenses',
      value: summary.expense,
      icon: <TrendDownIcon />,
      color: 'var(--color-danger)',
      trend: expenseTrend,
    },
    {
      title: 'Savings Rate',
      value: 0,
      icon: <TargetIcon />,
      color: 'var(--color-info)',
      trend: null,
      custom: `${summary.savings.toFixed(1)}%`,
    },
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Financial Overview</h1>
        <p>Track your income, expenses, and savings at a glance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-4 stagger-children" style={{ marginBottom: 'var(--space-xl)' }}>
        {cards.map((card, i) => (
          card.custom ? (
            <div key={i} className="summary-card animate-fadeInUp" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="card-accent" style={{ background: card.color }} />
              <div className="summary-card-inner">
                <div className="summary-top">
                  <div>
                    <span className="summary-label">{card.title}</span>
                    <div className="summary-value" style={{ color: card.color }}>{card.custom}</div>
                  </div>
                  <div className="summary-icon" style={{ background: `${card.color}18`, border: `1px solid ${card.color}33` }}>
                    <span>{card.icon}</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  of income saved over all time
                </div>
              </div>
            </div>
          ) : (
            <SummaryCard key={i} {...card} delay={i * 0.05} />
          )
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-2" style={{ marginBottom: 'var(--space-xl)' }}>
        <BalanceTrendChart transactions={transactions} />
        <MonthlyBarChart transactions={transactions} />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-2">
        <SpendingPieChart transactions={transactions} />
        <RecentActivity transactions={transactions} />
      </div>
    </div>
  );
}

function WalletIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  );
}

function TrendUpIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

function TrendDownIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
      <polyline points="16 17 22 17 22 11" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function RecentActivity({ transactions }) {
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  return (
    <div className="card animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
      <div className="card-header">
        <span className="card-title">Recent Activity</span>
      </div>
      <div style={{ padding: '0 var(--space-lg) var(--space-lg)', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {recent.map((txn, i) => (
          <div key={txn.id} className="recent-item" style={{ animationDelay: `${0.5 + i * 0.05}s` }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: txn.type === 'income' ? 'var(--success)' : 'var(--danger)',
              flexShrink: 0, marginTop: 6,
            }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {txn.description || txn.category}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {txn.category} · {txn.date}
              </div>
            </div>
            <div style={{
              fontWeight: 700, fontSize: '0.85rem',
              color: txn.type === 'income' ? 'var(--success)' : 'var(--danger)',
              fontFamily: 'var(--font-mono)',
              whiteSpace: 'nowrap',
            }}>
              {txn.type === 'income' ? '+' : '-'}₹{txn.amount.toLocaleString('en-IN')}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .recent-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 8px 10px;
          border-radius: var(--radius-md);
          transition: background var(--transition-fast);
          animation: fadeInUp 0.3s ease both;
        }
        .recent-item:hover { background: var(--glass-hover); }
      `}</style>
    </div>
  );
}
