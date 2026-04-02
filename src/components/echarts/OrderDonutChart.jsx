import React, { useMemo, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { useApp } from '../../context/AppContext';
import { exportRowsToCSV } from '../../utils/excelParser';
import { CATEGORY_COLORS } from '../../data/mockData';
import { getCssVar } from '../../utils/themeColors';
import ChartInfoHint from '../common/ChartInfoHint';
import CustomSelect from '../common/CustomSelect';
import { format, parseISO } from 'date-fns';

export default function OrderDonutChart() {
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

  const resolveColor = (color) => {
    if (!color) return '';
    if (color.startsWith('var(') && color.endsWith(')')) {
      return getCssVar(color.slice(4, -1));
    }
    return color;
  };

  const data = useMemo(() => {
    const expenses = transactions.filter((t) => {
      if (t.type !== 'expense') return false;
      if (selectedPeriod === 'all') return true;
      return t.date?.startsWith(selectedPeriod);
    });
    const byCategory = {};
    let total = 0;

    expenses.forEach((t) => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
      total += t.amount;
    });

    return Object.keys(byCategory)
      .map((name) => ({
        name,
        value: byCategory[name],
        percent: total > 0 ? Math.round((byCategory[name] / total) * 100) : 0,
      }))
      .filter((item) => item.value > 0)
      .sort((a, b) => b.value - a.value);
  }, [transactions, selectedPeriod]);

  const fallbackColors = [
    getCssVar('--color-primary'),
    getCssVar('--color-primary-light'),
    getCssVar('--color-border-2'),
    getCssVar('--color-text-faint'),
    getCssVar('--color-success'),
    getCssVar('--color-warning'),
    getCssVar('--color-info'),
    getCssVar('--color-danger'),
  ];
  const colors = data.map((item, i) => {
    const categoryColor = resolveColor(CATEGORY_COLORS[item.name]);
    return categoryColor || fallbackColors[i % fallbackColors.length];
  });

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)',
      confine: true,
    },
    color: colors,
    series: [
      {
        name: 'Spending',
        type: 'pie',
        radius: ['50%', '80%'],
        center: ['50%', '50%'],
        padAngle: 2,
        avoidLabelOverlap: false,
        label: { show: false },
        itemStyle: {
          borderRadius: 8,
        },
        data: data.map((d, i) => ({
          name: d.name,
          value: d.value,
          itemStyle: { color: colors[i % colors.length] },
        })),
      },
    ],
  };

  const handleViewReport = () => {
    const headers = ['Category', 'Percentage'];
    const rows = data.map((item) => [item.name, `${item.percent}%`]);
    exportRowsToCSV(headers, rows, 'spending-breakdown-report.csv');
  };

  return (
    <div className="card shadow-sm p-6 w-full h-full flex flex-col animate-fade-up stagger-3">
      <div className="flex flex-col gap-3 mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-bold" style={{ color: 'var(--color-text)' }}>
            Spending Breakdown
          </h2>
          <ChartInfoHint
            title="About Spending Breakdown"
            lines={[
              'Shows how total expense amount is distributed across categories.',
              'Each slice percent is category expense divided by total expenses.',
            ]}
          />
        </div>
        <div className="flex items-stretch gap-2">
          <div className="flex items-center gap-2">
            <CustomSelect
              minWidth={150}
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              options={monthOptions}
              portalToBody
            />
          </div>
          <button
            className="btn-ghost shrink-0 whitespace-nowrap justify-center h-[42px]"
            style={{ fontSize: '0.75rem', padding: '0.4rem 0.8rem' }}
            onClick={handleViewReport}
          >
            Download Report
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center overflow-visible">
        <div style={{ height: '220px', width: '100%', position: 'relative' }}>
          <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
        </div>

        {/* Legend */}
        <div className="mt-6 px-2 grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-2">
          {data.map((item, i) => (
            <div key={item.name} className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 mb-1">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: colors[i % colors.length] }}
                ></span>
                <span className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
                  {item.name}
                </span>
              </div>
              <span className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                {item.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
