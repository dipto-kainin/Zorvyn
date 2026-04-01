import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { mockTransactions, CATEGORIES, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../data/mockData';

const AppContext = createContext(null);
const STORAGE_KEY = 'finflow_state_v2';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const p = JSON.parse(saved);
      return {
        transactions: p.transactions || mockTransactions,
        role: p.role || 'viewer',
        theme: p.theme || 'light',
      };
    }
  } catch (_) {}
  return { transactions: mockTransactions, role: 'viewer', theme: 'light' };
}

export function AppProvider({ children }) {
  const initial = loadState();

  const [transactions, setTransactions] = useState(initial.transactions);
  const [role, setRole] = useState(initial.role);
  const [theme, setTheme] = useState(initial.theme);
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    type: 'all',
    dateFrom: '',
    dateTo: '',
    sortBy: 'date',
    sortDir: 'desc',
  });

  // Persist
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ transactions, role, theme }));
  }, [transactions, role, theme]);

  // Theme on body
  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark');
    document.body.classList.toggle('light', theme === 'light');
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme(t => t === 'dark' ? 'light' : 'dark'), []);

  const addTransaction = useCallback((tx) => {
    setTransactions(prev => [{ ...tx, id: String(Date.now()) }, ...prev]);
  }, []);

  const updateTransaction = useCallback((tx) => {
    setTransactions(prev => prev.map(t => t.id === tx.id ? tx : t));
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const openAddModal = useCallback(() => { setSelectedTransaction(null); setIsModalOpen(true); }, []);
  const openEditModal = useCallback((tx) => { setSelectedTransaction(tx); setIsModalOpen(true); }, []);
  const closeModal = useCallback(() => { setIsModalOpen(false); setSelectedTransaction(null); }, []);
  const resetTransactions = useCallback(() => setTransactions(mockTransactions), []);

  // Filtered + sorted transactions
  const filteredTransactions = transactions.filter(tx => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!tx.description.toLowerCase().includes(q) && !tx.category.toLowerCase().includes(q)) return false;
    }
    if (filters.category !== 'all' && tx.category !== filters.category) return false;
    if (filters.type !== 'all' && tx.type !== filters.type) return false;
    if (filters.dateFrom && tx.date < filters.dateFrom) return false;
    if (filters.dateTo && tx.date > filters.dateTo) return false;
    return true;
  }).sort((a, b) => {
    let cmp = 0;
    if (filters.sortBy === 'date') cmp = new Date(a.date) - new Date(b.date);
    else if (filters.sortBy === 'amount') cmp = a.amount - b.amount;
    else if (filters.sortBy === 'category') cmp = a.category.localeCompare(b.category);
    else if (filters.sortBy === 'description') cmp = a.description.localeCompare(b.description);
    return filters.sortDir === 'desc' ? -cmp : cmp;
  });

  const totalIncome   = transactions.reduce((s, t) => t.type === 'income'  ? s + t.amount : s, 0);
  const totalExpenses = transactions.reduce((s, t) => t.type === 'expense' ? s + t.amount : s, 0);
  const totalBalance  = totalIncome - totalExpenses;

  return (
    <AppContext.Provider value={{
      transactions, filteredTransactions,
      role, setRole,
      theme, toggleTheme,
      filters, setFilters,
      activePage, setActivePage,
      selectedTransaction, isModalOpen,
      addTransaction, updateTransaction, deleteTransaction,
      openAddModal, openEditModal, closeModal,
      resetTransactions,
      totalBalance, totalIncome, totalExpenses,
      CATEGORIES, EXPENSE_CATEGORIES, INCOME_CATEGORIES,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
