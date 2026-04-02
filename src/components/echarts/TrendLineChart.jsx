import React, { useEffect, useMemo, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useApp } from '../../context/AppContext';
import { format, getDaysInMonth, parseISO } from 'date-fns';
import { exportRowsToCSV } from '../../utils/excelParser';
import { getCssVar } from '../../utils/themeColors';
import CustomSelect from '../common/CustomSelect';
import ChartInfoHint from '../common/ChartInfoHint';

export default function TrendLineChart() {
  const { transactions } = useApp();
  const [selectedMonth, setSelectedMonth] = useState('');
  const INCOME_COLOR = getCssVar('--color-chart-income');
  const EXPENSE_COLOR = getCssVar('--color-chart-expense');
  const AXIS_COLOR = getCssVar('--color-chart-axis');
  const GRID_COLOR = getCssVar('--color-chart-grid');
  const TOOLTIP_BG = getCssVar('--color-tooltip-bg');
  const TOOLTIP_BORDER = getCssVar('--color-tooltip-border');
  const TOOLTIP_TEXT = getCssVar('--color-tooltip-text');

  const monthOptions = useMemo(() => {
    const uniqueMonths = [
      ...new Set(
        transactions
          .map((t) => t.date)
          .filter(Boolean)
          .map((d) => d.slice(0, 7)),
      ),
    ].sort((a, b) => b.localeCompare(a));

    return uniqueMonths.map((key) => ({
      value: key,
      label: format(parseISO(`${key}-01`), 'MMM yyyy'),
    }));
  }, [transactions]);

  useEffect(() => {
    if (monthOptions.length === 0) {
      setSelectedMonth('');
      return;
    }
    if (!selectedMonth || !monthOptions.some((m) => m.value === selectedMonth)) {
      setSelectedMonth(monthOptions[0].value);
    }
  }, [monthOptions, selectedMonth]);

  const data = useMemo(() => {
    if (!selectedMonth) return [];

    const monthStart = parseISO(`${selectedMonth}-01`);
    const totalDays = getDaysInMonth(monthStart);
    const year = monthStart.getFullYear();
    const month = monthStart.getMonth();

    const byDay = Array.from({ length: totalDays }, (_, i) => ({
      day: i + 1,
      date: format(new Date(year, month, i + 1), 'yyyy-MM-dd'),
      income: 0,
      expenses: 0,
    }));

    transactions.forEach((t) => {
      if (!t.date?.startsWith(selectedMonth)) return;
      const day = Number(t.date.slice(8, 10));
      if (!Number.isFinite(day) || day < 1 || day > totalDays) return;

      if (t.type === 'income') byDay[day - 1].income += t.amount;
      else if (t.type === 'expense') byDay[day - 1].expenses += t.amount;
    });

    return byDay;
  }, [transactions, selectedMonth]);

  const monthLabel = useMemo(() => {
    const selected = monthOptions.find((m) => m.value === selectedMonth);
    return selected?.label || 'Selected month';
  }, [monthOptions, selectedMonth]);

  const monthIncome = useMemo(() => data.reduce((sum, d) => sum + d.income, 0), [data]);
  const monthExpenses = useMemo(() => data.reduce((sum, d) => sum + d.expenses, 0), [data]);

  const handleViewReport = () => {
    if (!selectedMonth || data.length === 0) return;
    const headers = ['Date', 'Income', 'Expenses', 'Net'];
    const rows = data.map((row) => [row.date, row.income, row.expenses, row.income - row.expenses]);
    exportRowsToCSV(headers, rows, `daily-trend-${selectedMonth}.csv`);
  };

  const option = {
    tooltip: {
      trigger: 'axis',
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
    grid: { left: '3%', right: '8%', bottom: '15%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.map((d) => d.day),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: AXIS_COLOR,
        margin: 12,
        interval: Math.max(0, Math.ceil(data.length / 9) - 1),
      },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { type: 'dashed', color: GRID_COLOR } },
      axisLabel: { color: AXIS_COLOR, formatter: (val) => `₹${Math.round(val / 1000)}k` },
    },
    series: [
      {
        name: 'Income',
        type: 'line',
        itemStyle: { color: INCOME_COLOR },
        lineStyle: { type: 'solid', width: 3 },
        symbol: 'circle',
        symbolSize: data.length > 20 ? 4 : 6,
        data: data.map((d) => d.income),
        smooth: true,
      },
      {
        name: 'Expenses',
        type: 'line',
        itemStyle: { color: EXPENSE_COLOR },
        lineStyle: { type: 'solid', width: 2.5 },
        symbol: 'circle',
        symbolSize: data.length > 20 ? 3 : 5,
        data: data.map((d) => d.expenses),
        smooth: true,
      },
    ],
  };

  return (
    <div className="card shadow-sm p-6 w-full h-full animate-fade-up stagger-6">
      <div className="flex justify-between items-start gap-3 mb-2 flex-wrap">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold" style={{ color: 'var(--color-text)' }}>
              Daily Trend
            </h2>
            <ChartInfoHint
              title="About Daily Trend"
              lines={[
                'Plots day-wise income and expenses for the selected month.',
                'Useful for spotting spikes and comparing daily earning vs spending patterns.',
              ]}
            />
          </div>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
              ₹{(monthIncome - monthExpenses).toLocaleString('en-IN')}
            </span>
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Net
            </span>
          </div>
          <p className="text-xs mt-1 mb-2" style={{ color: 'var(--color-text-faint)' }}>
            {monthLabel} daily income vs expenses
          </p>
        </div>
        <div className="flex items-center gap-2">
          <CustomSelect
            minWidth={150}
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            options={monthOptions}
            placeholder="Select month"
          />
          <button
            className="btn-ghost h-[42px] shrink-0 whitespace-nowrap justify-center"
            style={{ fontSize: '0.75rem', padding: '0.4rem 0.8rem' }}
            onClick={handleViewReport}
            disabled={!selectedMonth || data.length === 0}
          >
            Download Report
          </button>
        </div>
      </div>

      <div style={{ height: '200px', width: '100%' }}>
        <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
      </div>
    </div>
  );
}
