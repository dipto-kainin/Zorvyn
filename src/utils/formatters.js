/**
 * Format a number as Indian Rupee currency
 */
export const formatCurrency = (amount, compact = false) => {
  if (compact && Math.abs(amount) >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  if (compact && Math.abs(amount) >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format a date string to a readable format
 */
export const formatDate = (dateStr, format = 'medium') => {
  const date = new Date(dateStr);
  if (isNaN(date)) return dateStr;

  if (format === 'short') {
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  }
  if (format === 'medium') {
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  if (format === 'long') {
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'long', year: 'numeric' });
  }
  if (format === 'month-year') {
    return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  }
  if (format === 'month-short') {
    return date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
  }
  return date.toLocaleDateString('en-IN');
};

/**
 * Format percentage
 */
export const formatPercent = (value, decimals = 1) => {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
};

/**
 * Get month key like "2026-03" from a date string
 */
export const getMonthKey = (dateStr) => {
  const date = new Date(dateStr);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
};

/**
 * Get all unique months from transactions, sorted ascending
 */
export const getMonths = (transactions) => {
  const keys = [...new Set(transactions.map(t => getMonthKey(t.date)))];
  return keys.sort();
};

/**
 * Aggregate transactions by month
 */
export const aggregateByMonth = (transactions) => {
  const months = getMonths(transactions);
  return months.map(monthKey => {
    const txns = transactions.filter(t => getMonthKey(t.date) === monthKey);
    const income  = txns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = txns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const net = income - expense;

    const [year, month] = monthKey.split('-');
    const label = new Date(Number(year), Number(month) - 1, 1)
      .toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });

    return { monthKey, label, income, expense, net };
  });
};

/**
 * Aggregate expenses by category
 */
export const aggregateByCategory = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const map = {};
  expenses.forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });
  return Object.entries(map)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
};

/**
 * Compute running balance (cumulative) per month
 */
export const computeRunningBalance = (transactions, startBalance = 80000) => {
  const monthly = aggregateByMonth(transactions);
  let balance = startBalance;
  return monthly.map(m => {
    balance += m.net;
    return { label: m.label, balance };
  });
};

/**
 * Get percentage change between two numbers
 */
export const percentChange = (current, previous) => {
  if (!previous) return 0;
  return ((current - previous) / Math.abs(previous)) * 100;
};

/**
 * Clamp a number between min and max
 */
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
