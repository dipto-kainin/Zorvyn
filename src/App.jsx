import { AppProvider, useApp } from './context/AppContext';
import Header from './components/layout/Header';
import DashboardPage from './pages/Dashboard/DashboardPage';
import TransactionsPage from './pages/Transactions/TransactionsPage';
import BudgetPage from './pages/budget/BudgetPage';
import DeveloperPage from './pages/Developer/DeveloperPage';

function AppContent() {
  const { activePage } = useApp();

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <Header />
      <main className="flex-1 overflow-y-auto" style={{ background: 'var(--color-bg)' }}>
        <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-6 overflow-x-hidden">
          {activePage === 'dashboard' && <DashboardPage />}
          {activePage === 'transactions' && <TransactionsPage />}
          {activePage === 'budget' && <BudgetPage />}
          {activePage === 'developer' && <DeveloperPage />}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
