import { formatCurrency } from '../../utils/formatters';

export default function BudgetSummaryBar({ totalBudgeted, totalSpent }) {
  const remaining = totalBudgeted - totalSpent;
  const isOver = remaining < 0;
  
  return (
    <div className="card shadow-sm p-4 sm:p-6 mb-8 flex flex-col sm:flex-row gap-6 justify-between items-center animate-fade-up stagger-1">
      <div className="flex flex-col items-center sm:items-start text-center sm:text-left flex-1 border-b sm:border-b-0 sm:border-r border-(--color-border) pb-4 sm:pb-0 pr-0 sm:pr-6">
        <span className="text-xs font-bold uppercase tracking-wider text-muted mb-1">Total Budgeted</span>
        <span className="text-2xl sm:text-3xl font-bold">{formatCurrency(totalBudgeted)}</span>
      </div>
      
      <div className="flex flex-col items-center sm:items-start text-center sm:text-left flex-1 border-b sm:border-b-0 sm:border-r border-(--color-border) pb-4 sm:pb-0 pr-0 sm:pr-6">
        <span className="text-xs font-bold uppercase tracking-wider text-muted mb-1">Total Spent</span>
        <span className="text-2xl sm:text-3xl font-bold">{formatCurrency(totalSpent)}</span>
      </div>
      
      <div className="flex flex-col items-center sm:items-start text-center sm:text-left flex-1">
        <span className="text-xs font-bold uppercase tracking-wider text-muted mb-1">Remaining</span>
        <span className={`text-2xl sm:text-3xl font-bold ${isOver ? 'text-(--budget-over)' : 'text-(--budget-safe)'}`}>
          {isOver ? '-' : ''}{formatCurrency(Math.abs(remaining))}
        </span>
      </div>
    </div>
  );
}
