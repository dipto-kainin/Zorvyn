import { useApp } from '../../context/AppContext';

export default function EmptyBudgetState({ monthFormat, onAddClick }) {
  const { role } = useApp();

  return (
    <div className="card shadow-sm p-12 flex flex-col items-center justify-center text-center animate-fade-in">
      <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'var(--color-primary-muted)', color: 'var(--color-primary)' }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
          <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
          <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
        </svg>
      </div>
      <h3 className="text-lg font-bold mb-2">No Budgets for {monthFormat}</h3>
      <p className="text-muted text-sm max-w-sm mb-6">
        {role === 'admin' 
          ? 'Set up category budgets to track your spending and stay on top of your financial goals.'
          : 'The admin has not set up any budgets for this month yet.'}
      </p>
      
      {role === 'admin' && (
        <button className="btn-primary px-6" onClick={onAddClick}>
          Create First Budget
        </button>
      )}
    </div>
  );
}
