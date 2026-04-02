import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { format, parseISO, startOfMonth, endOfMonth } from 'date-fns';
import ChartInfoHint from '../common/ChartInfoHint';
import CustomSelect from '../common/CustomSelect';

export default function HealthCircles() {
  const { transactions } = useApp();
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
    if (selectedPeriod === 'all') return transactions;
    const monthStart = startOfMonth(parseISO(`${selectedPeriod}-01`));
    const monthEnd = endOfMonth(monthStart);
    return transactions.filter((t) => {
      const d = new Date(t.date);
      return d >= monthStart && d <= monthEnd;
    });
  }, [transactions, selectedPeriod]);

  const income = scopedTransactions.reduce((s, t) => (t.type === 'income' ? s + t.amount : s), 0);
  const expenses = scopedTransactions.reduce(
    (s, t) => (t.type === 'expense' ? s + t.amount : s),
    0,
  );
  const estimatedFixed = expenses * 0.4;

  const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;
  const expenseRate = income > 0 ? 100 - savingsRate : 100;
  const fixedRate = income > 0 ? Math.round((estimatedFixed / income) * 100) : 0;

  const safeSavingsRate = Math.max(0, savingsRate);
  const safeExpenseRate = Math.min(100, Math.max(0, expenseRate));
  const safeFixedRate = Math.min(100, Math.max(0, fixedRate));

  return (
    <div className="card shadow-sm p-6 w-full h-full flex flex-col justify-between animate-fade-up stagger-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold" style={{ color: 'var(--color-text)' }}>
              Financial Health
            </h2>
            <ChartInfoHint
              title="How these percentages are calculated"
              lines={[
                `Savings% = ((Income - Expense) / Income) x 100 = ((${income.toLocaleString('en-IN')} - ${expenses.toLocaleString('en-IN')}) / ${income.toLocaleString('en-IN') || '0'}) x 100 = ${safeSavingsRate}%`,
                `Expense% = (Expense / Income) x 100 = ${safeExpenseRate}%`,
                `Fixed% = (Estimated Fixed / Income) x 100`,
                `Estimated Fixed = 40% of expenses (${Math.round(estimatedFixed).toLocaleString('en-IN')}) => ${safeFixedRate}%`,
              ]}
            />
          </div>
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-faint)' }}>
            {selectedPeriod === 'all'
              ? 'Income vs Expenses across all data'
              : 'Income vs Expenses for selected month'}
          </p>
        </div>
        <CustomSelect
          minWidth={150}
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          options={monthOptions}
          portalToBody
        />
      </div>

      <div
        className="flex-1 flex items-center justify-center relative mt-6"
        style={{ minHeight: '200px' }}
      >
        {/* Purple circle (Savings) */}
        <div
          className="absolute rounded-full flex flex-col items-center justify-center shadow-md transform -translate-x-12 -translate-y-8"
          style={{
            width: '110px',
            height: '110px',
            background:
              'linear-gradient(135deg, var(--color-health-savings-start), var(--color-health-savings-end))',
            border: '4px solid var(--color-surface)',
            zIndex: 2,
          }}
        >
          <span className="text-xl font-bold text-white">{safeSavingsRate}%</span>
          <span className="text-xs text-white opacity-90 font-medium">Savings</span>
        </div>

        {/* Orange/Yellow circle (Expenses) */}
        <div
          className="absolute rounded-full flex flex-col items-center justify-center shadow-md transform translate-x-8 translate-y-4"
          style={{
            width: '130px',
            height: '130px',
            background:
              'linear-gradient(135deg, var(--color-health-expense-start), var(--color-health-expense-end))',
            border: '4px solid var(--color-surface)',
            zIndex: 1,
          }}
        >
          <span className="text-2xl font-bold text-white">{safeExpenseRate}%</span>
          <span className="text-xs text-white opacity-90 font-medium">Expenses</span>
        </div>

        {/* Teal circle (Fixed/Recurring) */}
        <div
          className="absolute rounded-full flex flex-col items-center justify-center shadow-md transform -translate-x-12 translate-y-12"
          style={{
            width: '90px',
            height: '90px',
            background:
              'linear-gradient(135deg, var(--color-health-fixed-start), var(--color-health-fixed-end))',
            border: '3px solid var(--color-surface)',
            zIndex: 3,
          }}
        >
          <span className="text-lg font-bold text-white">{safeFixedRate}%</span>
          <span className="text-xs text-white opacity-90 font-medium">Fixed</span>
        </div>
      </div>
    </div>
  );
}
