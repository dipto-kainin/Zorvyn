import React from 'react';
import { useApp } from '../../context/AppContext';
import { startOfMonth, subMonths, endOfMonth } from 'date-fns';

export default function HealthCircles() {
  const { transactions } = useApp();

  const now = new Date(2026, 2, 31);
  const thisMonthStart = startOfMonth(now);
  const lastMonthStart = startOfMonth(subMonths(now, 1));
  const lastMonthEnd   = endOfMonth(subMonths(now, 1));

  const thisMonth = transactions.filter(t => new Date(t.date) >= thisMonthStart);
  
  const income   = thisMonth.reduce((s, t) => t.type === 'income' ? s + t.amount : s, 0);
  const expenses = thisMonth.reduce((s, t) => t.type === 'expense' ? s + t.amount : s, 0);

  const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;
  const expenseRate = income > 0 ? 100 - savingsRate : 100;

  return (
    <div className="card shadow-sm p-6 w-full h-full flex flex-col justify-between animate-fade-up stagger-4">
      <div>
        <h2 className="text-base font-bold" style={{ color: 'var(--color-text)' }}>Financial Health</h2>
        <p className="text-xs mt-1" style={{ color: 'var(--color-text-faint)' }}>Income vs Expenses this month</p>
      </div>

      <div className="flex-1 flex items-center justify-center relative mt-6" style={{ minHeight: '200px' }}>
        
        {/* Purple circle (Savings) */}
        <div 
          className="absolute rounded-full flex flex-col items-center justify-center shadow-md transform -translate-x-12 -translate-y-8"
          style={{ 
            width: '110px', height: '110px', 
            background: 'linear-gradient(135deg, var(--color-health-savings-start), var(--color-health-savings-end))',
            border: '4px solid var(--color-surface)',
            zIndex: 2 
          }}
        >
          <span className="text-xl font-bold text-white">{Math.max(0, savingsRate)}%</span>
          <span className="text-xs text-white opacity-90 font-medium">Savings</span>
        </div>

        {/* Orange/Yellow circle (Expenses) */}
        <div 
          className="absolute rounded-full flex flex-col items-center justify-center shadow-md transform translate-x-8 translate-y-4"
          style={{ 
            width: '130px', height: '130px', 
            background: 'linear-gradient(135deg, var(--color-health-expense-start), var(--color-health-expense-end))',
            border: '4px solid var(--color-surface)',
            zIndex: 1 
          }}
        >
          <span className="text-2xl font-bold text-white">{Math.min(100, Math.max(0, expenseRate))}%</span>
          <span className="text-xs text-white opacity-90 font-medium">Expenses</span>
        </div>

        {/* Teal circle (Fixed/Recurring) */}
        <div 
          className="absolute rounded-full flex flex-col items-center justify-center shadow-md transform -translate-x-12 translate-y-12"
          style={{ 
            width: '90px', height: '90px', 
            background: 'linear-gradient(135deg, var(--color-health-fixed-start), var(--color-health-fixed-end))',
            border: '3px solid var(--color-surface)',
            zIndex: 3 
          }}
        >
          <span className="text-lg font-bold text-white">{Math.round((expenses * 0.4) / (income || 1) * 100)}%</span>
          <span className="text-xs text-white opacity-90 font-medium">Fixed</span>
        </div>

      </div>
    </div>
  );
}
