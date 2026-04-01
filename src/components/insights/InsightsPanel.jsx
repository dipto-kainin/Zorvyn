import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';
import ReactECharts from 'echarts-for-react';

function InsightCard({ icon, title, value, sub, color, delay }) {
  return (
    <div
      className={`card p-5 flex items-start gap-4 animate-fade-up stagger-${delay}`}
      style={{ borderTop: `3px solid ${color}` }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
        style={{ background: `${color}18` }}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-faint uppercase tracking-wide font-medium mb-1">{title}</div>
        <div className="font-bold text-lg truncate" style={{ color: 'var(--color-text)', letterSpacing: '-0.3px' }}>{value}</div>
        {sub && <div className="text-xs text-muted mt-0.5">{sub}</div>}
      </div>
    </div>
  );
}

export default function InsightsPanel() {
  const { transactions } = useApp();

  const insights = useMemo(() => {
    const now = new Date(2026, 2, 31);

    // Monthly data (6 months)
    const monthlyData = Array.from({ length: 6 }, (_, i) => {
      const month = subMonths(now, 5 - i);
      const start = startOfMonth(month);
      const end = endOfMonth(month);
      const txs = transactions.filter(t => {
        const d = new Date(t.date);
        return d >= start && d <= end;
      });
      const income = txs.reduce((s, t) => t.type === 'income' ? s + t.amount : s, 0);
      const expenses = txs.reduce((s, t) => t.type === 'expense' ? s + t.amount : s, 0);
      return { month: format(month, 'MMM'), income, expenses, net: income - expenses };
    });

    // Current month stats
    const thisMonthStart = startOfMonth(now);
    const thisMonth = transactions.filter(t => new Date(t.date) >= thisMonthStart);
    const lastMonthStart = startOfMonth(subMonths(now, 1));
    const lastMonthEnd = endOfMonth(subMonths(now, 1));
    const lastMonth = transactions.filter(t => {
      const d = new Date(t.date);
      return d >= lastMonthStart && d <= lastMonthEnd;
    });

    const thisExpenses = thisMonth.reduce((s, t) => t.type === 'expense' ? s + t.amount : s, 0);
    const lastExpenses = lastMonth.reduce((s, t) => t.type === 'expense' ? s + t.amount : s, 0);
    const thisIncome = thisMonth.reduce((s, t) => t.type === 'income' ? s + t.amount : s, 0);

    // Category breakdown (expenses only)
    const byCat = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      byCat[t.category] = (byCat[t.category] || 0) + t.amount;
    });
    const topCategory = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0] || ['—', 0];
    const totalExp = Object.values(byCat).reduce((s, v) => s + v, 0);
    const topPct = totalExp > 0 ? Math.round((topCategory[1] / totalExp) * 100) : 0;

    // Expense trend
    const expChange = lastExpenses > 0
      ? Math.round(((thisExpenses - lastExpenses) / lastExpenses) * 100)
      : 0;

    // Top 3 biggest transactions
    const top3 = [...transactions]
      .filter(t => t.type === 'expense')
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 3);

    // Budget health
    const budgetScore = thisIncome > 0 ? Math.round(((thisIncome - thisExpenses) / thisIncome) * 100) : 0;

    return { monthlyData, topCategory, topPct, expChange, top3, thisExpenses, lastExpenses, budgetScore };
  }, [transactions]);

  const monthOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
    xAxis: { type: 'category', data: insights.monthlyData.map(d => d.month), axisLine: { show: false }, axisTick: { show: false } },
    yAxis: { type: 'value', axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { type: 'dashed' } } },
    series: [
      {
        name: 'Income',
        type: 'bar',
        barGap: '20%',
        itemStyle: { color: 'var(--color-success)', borderRadius: [4, 4, 0, 0] },
        data: insights.monthlyData.map(d => d.income)
      },
      {
        name: 'Expenses',
        type: 'bar',
        itemStyle: { color: 'var(--color-danger)', borderRadius: [4, 4, 0, 0] },
        data: insights.monthlyData.map(d => d.expenses)
      }
    ]
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1400px] mx-auto">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <InsightCard
          icon={<TrophyIcon />}
          title="Top Spending Category"
          value={insights.topCategory[0]}
          sub={`${insights.topPct}% of total expenses — ₹${insights.topCategory[1]?.toLocaleString('en-IN')}`}
          color="var(--color-warning)"
          delay={1}
        />
        <InsightCard
          icon={insights.expChange <= 0 ? <TrendDownIcon /> : <TrendUpIcon />}
          title="Expense Trend"
          value={`${insights.expChange > 0 ? '+' : ''}${insights.expChange}%`}
          sub={`vs last month (₹${insights.lastExpenses.toLocaleString('en-IN')} → ₹${insights.thisExpenses.toLocaleString('en-IN')})`}
          color={insights.expChange <= 0 ? 'var(--color-success)' : 'var(--color-danger)'}
          delay={2}
        />
        <InsightCard
          icon={<IdeaIcon />}
          title="Budget Health Score"
          value={`${Math.max(0, insights.budgetScore)}%`}
          sub={<BudgetStatus score={insights.budgetScore} />}
          color={insights.budgetScore >= 30 ? 'var(--color-success)' : insights.budgetScore > 0 ? 'var(--color-warning)' : 'var(--color-danger)'}
          delay={3}
        />
        <InsightCard
          icon={<ReceiptIcon />}
          title="Total Transactions"
          value={String(insights.top3.length > 0 ? transactions.length : 0)}
          sub={`${transactions.filter(t => t.type === 'income').length} income • ${transactions.filter(t => t.type === 'expense').length} expense`}
          color="var(--color-info)"
          delay={4}
        />
      </div>

      {/* Monthly Comparison chart */}
      <div className="card p-6 shadow-sm animate-fade-up stagger-5">
        <div className="mb-5">
          <h2 className="font-semibold text-base" style={{ color: 'var(--color-text)' }}>Monthly Comparison</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-faint)' }}>Income vs expenses over the last 6 months</p>
        </div>
        <div style={{ height: '280px', width: '100%' }}>
          <ReactECharts option={monthOption} style={{ height: '100%', width: '100%' }} />
        </div>
      </div>

      {/* Top 3 biggest expenses */}
      <div className="card p-6 shadow-sm animate-fade-up stagger-6">
        <div className="mb-6">
          <h2 className="font-semibold text-base" style={{ color: 'var(--color-text)' }}>Biggest Expenses</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-faint)' }}>Your top 3 highest expense transactions</p>
        </div>
        {insights.top3.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>No expenses recorded</p>
        ) : (
          <div className="space-y-4">
            {insights.top3.map((tx, i) => (
              <div
                key={tx.id}
                className="flex items-center gap-4 p-4 rounded-xl shadow-sm bg-white border"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                  style={{
                    background: `color-mix(in srgb, ${['var(--color-primary)', 'var(--color-cat-shopping)', 'var(--color-info)'][i]} 15%, transparent)`,
                    color: ['var(--color-primary)', 'var(--color-cat-shopping)', 'var(--color-info)'][i],
                  }}
                >
                  #{i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate" style={{ color: 'var(--color-text)' }}>{tx.description}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{tx.category} • {format(new Date(tx.date), 'dd MMM yyyy')}</div>
                </div>
                <div className="font-bold text-sm shrink-0" style={{ color: 'var(--color-danger)' }}>
                  ₹{tx.amount.toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BudgetStatus({ score }) {
  if (score >= 30) {
    return (
      <span className="inline-flex items-center gap-1" style={{ color: 'var(--color-success)' }}>
        <CheckIcon />
        Great, keep it up
      </span>
    );
  }
  if (score > 0) {
    return (
      <span className="inline-flex items-center gap-1" style={{ color: 'var(--color-warning)' }}>
        <WarningIcon />
        Monitor spending
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1" style={{ color: 'var(--color-danger)' }}>
      <DotIcon />
      Overspent this month
    </span>
  );
}

function TrophyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="M7 4h10v3a5 5 0 0 1-10 0V4z" />
      <path d="M17 5h3a2 2 0 0 1-2 2h-1" />
      <path d="M7 5H4a2 2 0 0 0 2 2h1" />
    </svg>
  );
}

function TrendUpIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

function TrendDownIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
      <polyline points="16 17 22 17 22 11" />
    </svg>
  );
}

function IdeaIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7c.6.4 1 1 1 1.7V18h6v-1.6c0-.7.4-1.3 1-1.7A7 7 0 0 0 12 2z" />
    </svg>
  );
}

function ReceiptIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 3v18l2-1.5L8 21l2-1.5L12 21l2-1.5L16 21l2-1.5L20 21V3z" />
      <path d="M8 7h8" />
      <path d="M8 11h8" />
      <path d="M8 15h5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function WarningIcon() {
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
