import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/formatters';
import './BudgetPage.css';

export default function BudgetCard({ category, budgeted, spent, onEdit, onDelete }) {
  const { role } = useApp();
  
  const percent = Math.min((spent / budgeted) * 100, 100);
  const remaining = budgeted - spent;
  const isOver = remaining < 0;
  
  // 🟢 Green  → under 80% spent
  // 🟡 Yellow → 80–99% spent  
  // 🔴 Red    → over budget
  let statusColor = 'var(--budget-safe)';
  if (percent >= 100) statusColor = 'var(--budget-over)';
  else if (percent >= 80) statusColor = 'var(--budget-warn)';

  return (
    <div className="card shadow-sm p-5 hover:-translate-y-1 transition-transform cursor-default relative overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-lg mb-0.5">{category}</h3>
          <p className="text-xs font-medium text-muted uppercase tracking-wider">
            {isOver ? 'Over Budget' : `${formatCurrency(Math.abs(remaining))} left`}
          </p>
        </div>
        
        {role === 'admin' && (
          <div className="flex items-center gap-1">
            <button className="txn-action-btn txn-action-edit" onClick={() => onEdit(category, budgeted)} title="Edit">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            </button>
            <button className="txn-action-btn txn-action-delete" onClick={() => onDelete(category)} title="Delete">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
            </button>
          </div>
        )}
      </div>

      <div className="flex justify-between items-end mb-2 text-sm">
        <span className="font-bold">{formatCurrency(spent)}</span>
        <span className="text-muted">of {formatCurrency(budgeted)}</span>
      </div>

      <div className="budget-progress-bg">
        <div 
          className="budget-progress-fill" 
          style={{ width: `${percent}%`, backgroundColor: statusColor }}
        />
      </div>
    </div>
  );
}
