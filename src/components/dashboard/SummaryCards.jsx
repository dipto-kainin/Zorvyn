import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { format, parseISO, subMonths, startOfMonth, endOfMonth } from 'date-fns';
import CustomSelect from '../common/CustomSelect';

function StatCard({ label, value, sub, color, icon, delay, selector, onSelectorChange, selectorOptions }) {
  return (
    <div
      className={`card p-5 flex flex-col gap-3 animate-fade-up stagger-${delay}`}
      style={{ borderLeft: `3px solid ${color}` }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-muted">{label}</span>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0"
          style={{ background: `${color}22`, color }}
        >
          {icon}
        </div>
      </div>

      <div className="w-full">
        <CustomSelect
          value={selector}
          onChange={(e) => onSelectorChange(e.target.value)}
          options={selectorOptions}
          fullWidth
          portalToBody
        />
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
  const [balancePeriod, setBalancePeriod] = useState('all');
  const [incomePeriod, setIncomePeriod] = useState('all');
  const [expensePeriod, setExpensePeriod] = useState('all');
  const [savingsPeriod, setSavingsPeriod] = useState('all');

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

  const computeStatsForPeriod = (period) => {
    let selectedTransactions = transactions;
    let comparisonTransactions = [];

    if (period !== 'all') {
      const selectedMonthStart = startOfMonth(parseISO(`${period}-01`));
      const selectedMonthEnd = endOfMonth(selectedMonthStart);
      const previousMonthStart = startOfMonth(subMonths(selectedMonthStart, 1));
      const previousMonthEnd = endOfMonth(previousMonthStart);

      selectedTransactions = transactions.filter((t) => {
        const d = new Date(t.date);
        return d >= selectedMonthStart && d <= selectedMonthEnd;
      });

      comparisonTransactions = transactions.filter((t) => {
        const d = new Date(t.date);
        return d >= previousMonthStart && d <= previousMonthEnd;
      });
    }

    const income = selectedTransactions.reduce((s, t) => (t.type === 'income' ? s + t.amount : s), 0);
    const expenses = selectedTransactions.reduce((s, t) => (t.type === 'expense' ? s + t.amount : s), 0);
    const balance = income - expenses;

    const prevIncome = comparisonTransactions.reduce((s, t) => (t.type === 'income' ? s + t.amount : s), 0);
    const prevExpenses = comparisonTransactions.reduce((s, t) => (t.type === 'expense' ? s + t.amount : s), 0);

    const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;
    const incomeChange = prevIncome > 0 ? Math.round(((income - prevIncome) / prevIncome) * 100) : 0;
    const expenseChange = prevExpenses > 0 ? Math.round(((expenses - prevExpenses) / prevExpenses) * 100) : 0;

    return {
      balance,
      income,
      expenses,
      savingsRate,
      incomeChange,
      expenseChange,
      isAll: period === 'all',
    };
  };

  const balanceStats = useMemo(() => computeStatsForPeriod(balancePeriod), [transactions, balancePeriod]);
  const incomeStats = useMemo(() => computeStatsForPeriod(incomePeriod), [transactions, incomePeriod]);
  const expenseStats = useMemo(() => computeStatsForPeriod(expensePeriod), [transactions, expensePeriod]);
  const savingsStats = useMemo(() => computeStatsForPeriod(savingsPeriod), [transactions, savingsPeriod]);

  const fmt = (n) => `₹${n.toLocaleString('en-IN')}`;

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
      <StatCard
        label="Total Balance"
        value={fmt(balanceStats.balance)}
        sub={balanceStats.isAll ? 'All-time net' : 'Net for selected month'}
        color="var(--color-primary)"
        icon={Icons.balance}
        delay={1}
        selector={balancePeriod}
        onSelectorChange={setBalancePeriod}
        selectorOptions={monthOptions}
      />
      <StatCard
        label="Income"
        value={fmt(incomeStats.income)}
        sub={incomeStats.isAll ? 'Total income' : pct(incomeStats.incomeChange)}
        color="var(--color-success)"
        icon={Icons.income}
        delay={2}
        selector={incomePeriod}
        onSelectorChange={setIncomePeriod}
        selectorOptions={monthOptions}
      />
      <StatCard
        label="Expense"
        value={fmt(expenseStats.expenses)}
        sub={expenseStats.isAll ? 'Total expense' : pct(expenseStats.expenseChange, true)}
        color="var(--color-danger)"
        icon={Icons.expense}
        delay={3}
        selector={expensePeriod}
        onSelectorChange={setExpensePeriod}
        selectorOptions={monthOptions}
      />
      <StatCard
        label="Savings Percent"
        value={`${Math.max(0, savingsStats.savingsRate)}%`}
        sub={<SavingsHealth rate={savingsStats.savingsRate} />}
        color="var(--color-warning)"
        icon={Icons.savings}
        delay={4}
        selector={savingsPeriod}
        onSelectorChange={setSavingsPeriod}
        selectorOptions={monthOptions}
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
