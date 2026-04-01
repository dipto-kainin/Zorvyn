import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useApp } from '../../context/AppContext';
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';
import { exportRowsToCSV } from '../../utils/excelParser';
import { getCssVar } from '../../utils/themeColors';

export default function RevenueBarChart() {
  const { transactions } = useApp();

  const INCOME_COLOR = getCssVar('--color-chart-income');
  const EXPENSE_COLOR = getCssVar('--color-chart-expense');
  const AXIS_COLOR = getCssVar('--color-chart-axis');
  const GRID_COLOR = getCssVar('--color-chart-grid');
  const TOOLTIP_BG = getCssVar('--color-tooltip-bg');
  const TOOLTIP_BORDER = getCssVar('--color-tooltip-border');
  const TOOLTIP_TEXT = getCssVar('--color-tooltip-text');

  const data = useMemo(() => {
    const now = new Date(2026, 2, 31);
    const months = Array.from({ length: 6 }, (_, i) => {
      const d = subMonths(now, 5 - i);
      const start = startOfMonth(d);
      const end = endOfMonth(d);

      const txs = transactions.filter(t => {
        const d = new Date(t.date);
        return d >= start && d <= end;
      });

      const income = txs.reduce((s, t) => t.type === 'income' ? s + t.amount : s, 0);
      const expenses = txs.reduce((s, t) => t.type === 'expense' ? s + t.amount : s, 0);

      return { month: format(d, 'MMM'), income, expenses };
    });
    return months;
  }, [transactions]);

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: TOOLTIP_BG,
      borderColor: TOOLTIP_BORDER,
      textStyle: { color: TOOLTIP_TEXT },
    },
    legend: {
      bottom: 0,
      left: 0,
      icon: 'circle',
      itemWidth: 10,
      textStyle: { color: AXIS_COLOR, fontSize: 13, fontFamily: 'Inter' }
    },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: data.map(d => d.month),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: AXIS_COLOR, margin: 16 }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { type: 'dashed', color: GRID_COLOR } },
      axisLabel: { color: AXIS_COLOR, formatter: (val) => '₹' + (val / 1000) + 'k' }
    },
    series: [
      {
        name: 'Income',
        type: 'bar',
        barGap: '30%',
        barWidth: 12,
        itemStyle: { color: INCOME_COLOR, borderRadius: [4, 4, 0, 0] },
        data: data.map(d => d.income)
      },
      {
        name: 'Expenses',
        type: 'bar',
        barWidth: 12,
        itemStyle: { color: EXPENSE_COLOR, borderRadius: [4, 4, 0, 0] },
        data: data.map(d => d.expenses)
      }
    ]
  };

  const handleViewReport = () => {
    const headers = ['Month', 'Income', 'Expenses', 'Net'];
    const rows = data.map(row => [
      row.month,
      row.income,
      row.expenses,
      row.income - row.expenses,
    ]);
    exportRowsToCSV(headers, rows, 'balance-trend-report.csv');
  };

  return (
    <div className="card shadow-sm p-6 w-full h-full animate-fade-up stagger-2">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h2 className="text-base font-bold" style={{ color: 'var(--color-text)' }}>Balance Trend</h2>
          <div className="flex items-center gap-2 mt-3">
            <span className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
              ₹{data[5].income.toLocaleString('en-IN')}
            </span>
            <span className="text-sm font-semibold" style={{ color: 'var(--color-success)' }}>
              ↑ Income this month
            </span>
          </div>
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-faint)' }}>Last 6 months breakdown</p>
        </div>
        <button
          className="btn-ghost"
          style={{ fontSize: '0.75rem', padding: '0.4rem 0.8rem' }}
          onClick={handleViewReport}
        >
          View Report
        </button>
      </div>

      <div className="overflow-x-auto overflow-y-hidden" style={{ width: '100%' }}>
        <div style={{ height: '320px', minWidth: '600px', width: '100%' }}>
          <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
        </div>
      </div>
    </div>
  );
}
