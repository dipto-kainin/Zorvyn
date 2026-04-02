import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { startOfMonth, subMonths, addMonths, format, parse, isSameMonth } from 'date-fns';
import BudgetSummaryBar from './BudgetSummaryBar';
import BudgetCard from './BudgetCard';
import EmptyBudgetState from './EmptyBudgetState';
import BudgetModal from './BudgetModal';
import CustomSelect from '../../components/common/CustomSelect';
import './BudgetPage.css';

export default function BudgetPage() {
  const { transactions, budgets, updateBudget, deleteBudget, role } = useApp();
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(new Date()));
  
  const [modalState, setModalState] = useState({ isOpen: false, category: null, amount: '' });

  // Month Key Format (YYYY-MM)
  const monthKey = format(currentMonth, 'yyyy-MM');
  const monthFormat = format(currentMonth, 'MMMM yyyy');

  // Month Switcher Options (6 months back → 2 forward)
  const monthOptions = useMemo(() => {
    const today = startOfMonth(new Date());
    const opts = [];
    for (let i = -6; i <= 2; i++) {
      const d = i < 0 ? subMonths(today, Math.abs(i)) : addMonths(today, i);
      opts.push({
        value: format(d, 'yyyy-MM'),
        label: format(d, 'MMMM yyyy'),
        date: d
      });
    }
    // Sort chronologically
    return opts.sort((a, b) => a.date - b.date);
  }, []);

  const activeBudgets = budgets[monthKey] || {};
  const hasBudgets = Object.keys(activeBudgets).length > 0;

  // Filter expenses for current month
  const currentExpenses = useMemo(() => {
    return transactions.filter(tx => 
      tx.type === 'expense' && isSameMonth(new Date(tx.date), currentMonth)
    );
  }, [transactions, currentMonth]);

  // Aggregate spending per category
  const spendingByCategory = useMemo(() => {
    const map = {};
    currentExpenses.forEach(tx => {
      map[tx.category] = (map[tx.category] || 0) + tx.amount;
    });
    return map;
  }, [currentExpenses]);

  const totalBudgeted = Object.values(activeBudgets).reduce((a, b) => a + b, 0);
  const totalSpent = Object.keys(activeBudgets).reduce((sum, cat) => sum + (spendingByCategory[cat] || 0), 0);

  const handleSaveBudget = (cat, amount) => {
    updateBudget(monthKey, cat, amount);
  };

  const handleDeleteBudget = (cat) => {
    if (confirm(`Remove budget for ${cat}?`)) {
      deleteBudget(monthKey, cat);
    }
  };

  return (
    <div className="animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Budget Planner</h1>
          <p className="text-muted text-sm">Track your spending limits and goals.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <CustomSelect
            value={monthKey}
            options={monthOptions}
            onChange={(e) => setCurrentMonth(parse(e.target.value, 'yyyy-MM', new Date()))}
            minWidth={180}
          />
          
          {role === 'admin' && hasBudgets && (
            <button className="btn-primary" onClick={() => setModalState({ isOpen: true, category: null, amount: '' })}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add Category
            </button>
          )}
        </div>
      </div>

      {hasBudgets ? (
        <>
          <BudgetSummaryBar totalBudgeted={totalBudgeted} totalSpent={totalSpent} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(activeBudgets).map(([cat, amount], idx) => (
              <div key={cat} className={`animate-fade-up stagger-${Math.min((idx % 6) + 1, 6)}`}>
                <BudgetCard 
                  category={cat}
                  budgeted={amount}
                  spent={spendingByCategory[cat] || 0}
                  onEdit={(c, a) => setModalState({ isOpen: true, category: c, amount: a })}
                  onDelete={handleDeleteBudget}
                />
              </div>
            ))}
          </div>
        </>
      ) : (
        <EmptyBudgetState 
          monthFormat={monthFormat} 
          onAddClick={() => setModalState({ isOpen: true, category: null, amount: '' })} 
        />
      )}

      {/* Modal is strictly for admin, conditionally rendered via open state */}
      {role === 'admin' && (
        <BudgetModal 
          isOpen={modalState.isOpen}
          onClose={() => setModalState({ isOpen: false, category: null, amount: '' })}
          defaultCategory={modalState.category}
          defaultAmount={modalState.amount}
          onSave={handleSaveBudget}
        />
      )}
    </div>
  );
}
