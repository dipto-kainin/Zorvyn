import React, { useMemo, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useApp } from '../../context/AppContext';
import { format, parseISO } from 'date-fns';
import { exportRowsToCSV } from '../../utils/excelParser';
import { getCssVar } from '../../utils/themeColors';
import ChartInfoHint from '../common/ChartInfoHint';

export default function RevenueBarChart() {
  const { transactions } = useApp();
  const [hoveredMonthIndex, setHoveredMonthIndex] = useState(null);

  const INCOME_COLOR = getCssVar('--color-chart-income');
  const EXPENSE_COLOR = getCssVar('--color-chart-expense');
  const AXIS_COLOR = getCssVar('--color-chart-axis');
  const GRID_COLOR = getCssVar('--color-chart-grid');
  const TOOLTIP_BG = getCssVar('--color-tooltip-bg');
  const TOOLTIP_BORDER = getCssVar('--color-tooltip-border');
  const TOOLTIP_TEXT = getCssVar('--color-tooltip-text');

  const data = useMemo(() => {
    const byMonth = new Map();

    transactions.forEach((t) => {
      if (!t?.date) return;
      const key = t.date.slice(0, 7); // yyyy-MM
      const current = byMonth.get(key) || { income: 0, expenses: 0 };
      if (t.type === 'income') current.income += t.amount;
      if (t.type === 'expense') current.expenses += t.amount;
      byMonth.set(key, current);
    });

    return [...byMonth.entries()]
      .filter(([, v]) => v.income !== 0 || v.expenses !== 0)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-12)
      .map(([key, v]) => ({
        month: format(parseISO(`${key}-01`), 'MMM yy'),
        income: v.income,
        expenses: v.expenses,
      }));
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
      textStyle: { color: AXIS_COLOR, fontSize: 13, fontFamily: 'Inter' },
    },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: data.map((d) => d.month),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: AXIS_COLOR, margin: 16 },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { type: 'dashed', color: GRID_COLOR } },
      axisLabel: { color: AXIS_COLOR, formatter: (val) => '₹' + val / 1000 + 'k' },
    },
    series: [
      {
        name: 'Income',
        type: 'bar',
        barGap: '30%',
        barWidth: 12,
        itemStyle: { color: INCOME_COLOR, borderRadius: [4, 4, 0, 0] },
        data: data.map((d) => d.income),
      },
      {
        name: 'Expenses',
        type: 'bar',
        barWidth: 12,
        itemStyle: { color: EXPENSE_COLOR, borderRadius: [4, 4, 0, 0] },
        data: data.map((d) => d.expenses),
      },
    ],
  };

  const handleViewReport = () => {
    const headers = ['Month', 'Income', 'Expenses', 'Net'];
    const rows = data.map((row) => [
      row.month,
      row.income,
      row.expenses,
      row.income - row.expenses,
    ]);
    exportRowsToCSV(headers, rows, 'balance-trend-report.csv');
  };

  const activeIndex =
    hoveredMonthIndex != null && hoveredMonthIndex >= 0 && hoveredMonthIndex < data.length
      ? hoveredMonthIndex
      : Math.max(0, data.length - 1);
  const activeMonth = data[activeIndex] || { month: 'N/A', income: 0, expenses: 0 };
  const activeNet = activeMonth.income - activeMonth.expenses;
  const isSaved = activeNet >= 0;

  const chartEvents = {
    updateAxisPointer: (params) => {
      const axisInfo = params?.axesInfo?.[0];
      if (axisInfo && typeof axisInfo.value === 'number') {
        setHoveredMonthIndex(axisInfo.value);
      }
    },
    globalout: () => {
      setHoveredMonthIndex(null);
    },
  };

  return (
    <div className="card shadow-sm p-6 w-full h-full animate-fade-up stagger-2">
      <div className="flex justify-between items-start mb-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold" style={{ color: 'var(--color-text)' }}>
              Balance Trend
            </h2>
            <ChartInfoHint
              title="About Balance Trend"
              lines={[
                'Compares total monthly income and expense for the last 6 months.',
                'Use it to quickly see whether cashflow is improving or declining month over month.',
              ]}
            />
          </div>
          <div className="flex items-center gap-2 mt-3">
            <span className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
              ₹{Math.abs(activeNet).toLocaleString('en-IN')}
            </span>
            <span className="text-sm font-semibold" style={{ color: isSaved ? 'var(--color-success)' : 'var(--color-danger)' }}>
              {isSaved ? '↑' : '↓'} {isSaved ? 'Saved' : 'Overspent'} in {activeMonth.month}
            </span>
          </div>
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-faint)' }}>
            Hover a month in the chart to inspect that month (last 12 active months)
          </p>
        </div>
        <button
          className="btn-ghost h-[42px] shrink-0 whitespace-nowrap justify-center"
          style={{ fontSize: '0.75rem', padding: '0.4rem 0.8rem' }}
          onClick={handleViewReport}
        >
          Download Report
        </button>
      </div>

      <div style={{ height: '320px', width: '100%' }}>
        <ReactECharts option={option} style={{ height: '100%', width: '100%' }} onEvents={chartEvents} />
      </div>
    </div>
  );
}
