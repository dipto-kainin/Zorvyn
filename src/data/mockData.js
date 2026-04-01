export const CATEGORY_COLORS = {
  'Food & Dining': 'var(--color-cat-food-dining)',
  'Transport': 'var(--color-cat-transport)',
  'Shopping': 'var(--color-cat-shopping)',
  'Bills & Utilities': 'var(--color-cat-bills)',
  'Healthcare': 'var(--color-cat-healthcare)',
  'Entertainment': 'var(--color-cat-entertainment)',
  'Salary': 'var(--color-cat-salary)',
  'Freelance': 'var(--color-cat-freelance)',
};

export const CATEGORY_ICONS = {
  'Food & Dining': 'food',
  'Transport': 'transport',
  'Shopping': 'shopping',
  'Bills & Utilities': 'utilities',
  'Healthcare': 'healthcare',
  'Entertainment': 'entertainment',
  'Salary': 'salary',
  'Freelance': 'freelance',
};

export const CATEGORIES = [
  'Food & Dining', 'Transport', 'Shopping', 'Bills & Utilities',
  'Healthcare', 'Entertainment', 'Salary', 'Freelance',
];

export const EXPENSE_CATEGORIES = ['Food & Dining', 'Transport', 'Shopping', 'Bills & Utilities', 'Healthcare', 'Entertainment'];
export const INCOME_CATEGORIES = ['Salary', 'Freelance'];

import { format, subMonths, startOfMonth } from 'date-fns';

const descriptions = {
  'Food & Dining': ['Swiggy Order', 'Zomato Delivery', 'Grocery Store', 'Restaurant Dinner', 'Coffee Shop', 'Lunch at Cafe', 'Supermarket'],
  'Transport': ['Ola Cab', 'Uber Ride', 'Metro Pass', 'Petrol Fill', 'Auto Rickshaw', 'Bus Pass', 'Parking Fee'],
  'Shopping': ['Amazon Purchase', 'Myntra Order', 'Flipkart Order', 'Clothing Store', 'Electronics Buy', 'Bookstore'],
  'Bills & Utilities': ['Electricity Bill', 'Water Bill', 'Internet Bill', 'Mobile Recharge', 'Gas Bill', 'OTT Subscription'],
  'Healthcare': ['Pharmacy', 'Doctor Consultation', 'Lab Test', 'Medicine', 'Gym Membership'],
  'Entertainment': ['Netflix', 'Spotify', 'Movie Tickets', 'Gaming', 'Concert Tickets'],
  'Salary': ['Monthly Salary', 'Performance Bonus', 'Annual Bonus'],
  'Freelance': ['Client Payment', 'Design Project', 'Consulting Fee', 'Contract Work'],
};

let seed = 42;
function rand(min, max) {
  seed = (seed * 1664525 + 1013904223) & 0xffffffff;
  const r = (seed >>> 0) / 0xffffffff;
  return Math.floor(r * (max - min + 1)) + min;
}
function pick(arr) { return arr[rand(0, arr.length - 1)]; }

function makeTransaction(date, type, category, index) {
  let amount;
  if (type === 'income') {
    amount = category === 'Salary' ? rand(72000, 90000) : rand(12000, 35000);
  } else {
    const ranges = {
      'Food & Dining': [300, 3200],
      'Transport': [80, 1200],
      'Shopping': [400, 9000],
      'Bills & Utilities': [400, 4500],
      'Healthcare': [150, 5500],
      'Entertainment': [200, 2500],
    };
    const [mn, mx] = ranges[category] || [200, 2000];
    amount = rand(mn, mx);
  }
  return {
    id: String(index),
    date: format(date, 'yyyy-MM-dd'),
    description: pick(descriptions[category]),
    category,
    type,
    amount,
  };
}

function buildMonth(monthOffset, counter) {
  const now = new Date(2026, 2, 31);
  const month = subMonths(now, monthOffset);
  const y = month.getFullYear();
  const m = month.getMonth();
  const txs = [];

  // Salary first of month
  txs.push(makeTransaction(new Date(y, m, 1), 'income', 'Salary', counter++));
  // Occasional freelance
  if ((monthOffset % 2) === 0) {
    txs.push(makeTransaction(new Date(y, m, rand(5, 15)), 'income', 'Freelance', counter++));
  }

  // 14–18 expense transactions
  const expCats = EXPENSE_CATEGORIES;
  const count = 14 + (monthOffset % 5);
  for (let i = 0; i < count; i++) {
    const day = rand(1, 28);
    txs.push(makeTransaction(new Date(y, m, day), 'expense', expCats[i % expCats.length], counter++));
  }
  return { txs, counter };
}

function generateMockData() {
  let counter = 1;
  const all = [];
  for (let i = 5; i >= 0; i--) {
    const { txs, counter: next } = buildMonth(i, counter);
    counter = next;
    all.push(...txs);
  }
  return all.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export const mockTransactions = generateMockData();
