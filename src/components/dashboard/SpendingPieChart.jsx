import React, { useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { aggregateByCategory } from '../../utils/formatters';
import { CATEGORY_COLORS } from '../../data/mockData';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { category, amount } = payload[0].payload;
  return (
    <div style={{
      background: 'var(--bg-elevated)',
      border: '1px solid var(--border-strong)',
      borderRadius: 'var(--radius-md)',
      padding: '10px 16px',
      boxShadow: 'var(--shadow-md)',
    }}>
      <p style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{category}</p>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
        ₹{amount.toLocaleString('en-IN')}
      </p>
    </div>
  );
};

const renderLegend = (props) => {
  const { payload } = props;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.78rem', overflowY: 'auto', maxHeight: 180 }}>
      {payload.slice(0, 8).map((entry, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: entry.color, flexShrink: 0 }} />
          <span style={{ color: 'var(--text-secondary)', flex: 1 }}>{entry.value}</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
            ₹{Number(entry.payload.amount).toLocaleString('en-IN')}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function SpendingPieChart({ transactions }) {
  const data = aggregateByCategory(transactions);

  const total = data.reduce((s, d) => s + d.amount, 0);

  return (
    <div className="chart-card card animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
      <div className="card-header">
        <span className="card-title">Spending Breakdown</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>By category</span>
      </div>
      <div className="card-body" style={{ padding: '0 var(--space-md) var(--space-lg)' }}>
        {data.length === 0 ? (
          <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            No expense data
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div style={{ flex: '0 0 180px', position: 'relative' }}>
              <ResponsiveContainer width={180} height={180}>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%" cy="50%"
                    innerRadius={55} outerRadius={82}
                    dataKey="amount"
                    nameKey="category"
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {data.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={CATEGORY_COLORS[entry.category] || `hsl(${(i * 37) % 360}, 65%, 60%)`}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              {/* Center label */}
              <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center', pointerEvents: 'none',
              }}>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  ₹{(total / 1000).toFixed(1)}K
                </div>
              </div>
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              {renderLegend({ payload: data.map((d, i) => ({
                value: d.category,
                color: CATEGORY_COLORS[d.category] || `hsl(${(i * 37) % 360}, 65%, 60%)`,
                payload: d,
              })) })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
