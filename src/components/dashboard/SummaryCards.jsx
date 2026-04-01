import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';

function StatCard({ label, value, sub, color, icon, delay }) {
  return (
    <div
      className={`card p-5 flex flex-col gap-3 animate-fade-up stagger-${delay}`}
      style={{ borderLeft: `3px solid ${color}` }}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wide text-muted">{label}</span>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
          style={{ background: `${color}22`, color }}
        >
          {icon}
        </div>
      </div>
      <div>
        <div className="text-2xl font-bold" style={{ color: 'var(--color-text)', letterSpacing: '-0.5px' }}>
          {value}
        </div>
        {sub && <div className="text-xs mt-1 text-muted">{sub}</div>}
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const { transactions } = useApp();

  const stats = useMemo(() => {
    const now = new Date(2026, 2, 31);
    const thisMonthStart = startOfMonth(now);
    const lastMonthStart = startOfMonth(subMonths(now, 1));
    const lastMonthEnd   = endOfMonth(subMonths(now, 1));

    const thisMonth = transactions.filter(t => new Date(t.date) >= thisMonthStart);
    const lastMonth = transactions.filter(t => {
      const d = new Date(t.date);
      return d >= lastMonthStart && d <= lastMonthEnd;
    });

    const income     = thisMonth.reduce((s, t) => t.type === 'income'  ? s + t.amount : s, 0);
    const expenses   = thisMonth.reduce((s, t) => t.type === 'expense' ? s + t.amount : s, 0);
    const lastIncome = lastMonth.reduce((s, t) => t.type === 'income'  ? s + t.amount : s, 0);
    const lastExp    = lastMonth.reduce((s, t) => t.type === 'expense' ? s + t.amount : s, 0);

    const totalIn  = transactions.reduce((s, t) => t.type === 'income'  ? s + t.amount : s, 0);
    const totalOut = transactions.reduce((s, t) => t.type === 'expense' ? s + t.amount : s, 0);
    const balance  = totalIn - totalOut;

    const savingsRate   = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;
    const incomeChange  = lastIncome > 0 ? Math.round(((income - lastIncome) / lastIncome) * 100) : 0;
    const expenseChange = lastExp    > 0 ? Math.round(((expenses - lastExp)  / lastExp)   * 100) : 0;

    return {
      balance, income, expenses, savingsRate,
      incomeChange, expenseChange,
      monthLabel: format(now, 'MMMM'),
    };
  }, [transactions]);

  const fmt = n => `₹${n.toLocaleString('en-IN')}`;

  const pct = (n, lowerIsBetter = false) => {
    const positive = lowerIsBetter ? n < 0 : n > 0;
    const color = n === 0
      ? 'var(--color-text-muted)'
      : positive ? 'var(--color-success)' : 'var(--color-danger)';
    
    let Icon;
    if (n > 0) Icon = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="inline mb-0.5"><polyline points="18 15 12 9 6 15"></polyline></svg>;
    else if (n < 0) Icon = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="inline mb-0.5"><polyline points="6 9 12 15 18 9"></polyline></svg>;
    else Icon = <span className="inline-block mr-0.5">–</span>;

    return (
      <span style={{ color }} className="flex items-center gap-1">
        {Icon} {Math.abs(n)}% vs last month
      </span>
    );
  };

  const Icons = {
    balance: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>,
    income: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
    expense: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>,
    savings: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Total Balance"          value={fmt(stats.balance)}          sub="All-time net"              color="var(--color-primary)" icon={Icons.balance} delay={1} />
      <StatCard label={`${stats.monthLabel} Income`}   value={fmt(stats.income)}    sub={pct(stats.incomeChange)}           color="var(--color-success)" icon={Icons.income} delay={2} />
      <StatCard label={`${stats.monthLabel} Expenses`} value={fmt(stats.expenses)}  sub={pct(stats.expenseChange, true)}    color="var(--color-danger)"  icon={Icons.expense} delay={3} />
      <StatCard
        label="Savings Rate"
        value={`${Math.max(0, stats.savingsRate)}%`}
        sub={<SavingsHealth rate={stats.savingsRate} />}
        color="var(--color-warning)"
        icon={Icons.savings}
        delay={4}
      />
    </div>
  );
}

function SavingsHealth({ rate }) {
  if (rate >= 20) {
    return (
      <span className="flex items-center gap-1" style={{ color: 'var(--color-success)' }}>
        <CheckIcon />
        Healthy
      </span>
    );
  }
  if (rate >= 0) {
    return (
      <span className="flex items-center gap-1" style={{ color: 'var(--color-warning)' }}>
        <AlertIcon />
        Below target
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1" style={{ color: 'var(--color-danger)' }}>
      <DotIcon />
      Negative
    </span>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.72 3h16.92a2 2 0 0 0 1.72-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function DotIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <circle cx="6" cy="6" r="5" />
    </svg>
  );
}
