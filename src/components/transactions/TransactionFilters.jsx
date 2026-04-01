import React from 'react';
import { useApp }   from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';

export default function TransactionFilters() {
  const { state, dispatch } = useApp();
  const { filters } = state;

  const set = (key, value) => dispatch({ type: 'SET_FILTER', payload: { key, value } });

  return (
    <div className="filters-bar">
      {/* Search */}
      <div className="filter-search">
        <span className="search-icon"><SearchIcon /></span>
        <input
          className="input search-input"
          type="text"
          placeholder="Search transactions…"
          value={filters.search}
          onChange={e => set('search', e.target.value)}
          id="txn-search"
        />
        {filters.search && (
          <button className="search-clear btn-icon" onClick={() => set('search', '')} aria-label="Clear search">
            <ClearIcon />
          </button>
        )}
      </div>

      {/* Category Filter */}
      <select
        className="select filter-select"
        value={filters.category}
        onChange={e => set('category', e.target.value)}
        id="filter-category"
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>

      {/* Type Filter */}
      <select
        className="select filter-select"
        value={filters.type}
        onChange={e => set('type', e.target.value)}
        id="filter-type"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Date From */}
      <div className="date-range">
        <input
          className="input filter-date"
          type="date"
          value={filters.dateFrom}
          onChange={e => set('dateFrom', e.target.value)}
          title="From date"
          id="filter-date-from"
        />
        <span style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>to</span>
        <input
          className="input filter-date"
          type="date"
          value={filters.dateTo}
          onChange={e => set('dateTo', e.target.value)}
          title="To date"
          id="filter-date-to"
        />
      </div>

      {/* Sort */}
      <select
        className="select filter-select"
        value={`${filters.sortBy}-${filters.sortDir}`}
        onChange={e => {
          const [sortBy, sortDir] = e.target.value.split('-');
          set('sortBy', sortBy);
          set('sortDir', sortDir);
        }}
        id="filter-sort"
      >
        <option value="date-desc">Date (Newest)</option>
        <option value="date-asc">Date (Oldest)</option>
        <option value="amount-desc">Amount (High–Low)</option>
        <option value="amount-asc">Amount (Low–High)</option>
        <option value="category-asc">Category (A–Z)</option>
      </select>

      {/* Reset */}
      {hasActiveFilters(filters) && (
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => dispatch({ type: 'RESET_FILTERS' })}
          id="reset-filters-btn"
        >
          <ResetIcon />
          Reset
        </button>
      )}

      <style>{`
        .filters-bar {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-md);
          align-items: center;
          padding: var(--space-lg);
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-lg);
          animation: fadeInUp 0.3s ease;
        }
        .filter-search {
          position: relative;
          flex: 1;
          min-width: 200px;
        }
        .search-icon {
          position: absolute;
          left: 12px; top: 50%;
          transform: translateY(-50%);
          color: var(--color-text-muted);
          display: flex; align-items: center;
          pointer-events: none;
        }
        .search-icon svg { width: 15px; height: 15px; }
        .search-input { padding-left: 38px; padding-right: 36px; }
        .search-clear {
          position: absolute;
          right: 8px; top: 50%;
          transform: translateY(-50%);
          border: none !important;
          padding: 4px !important;
        }
        .search-clear svg { width: 14px; height: 14px; }
        .filter-select { min-width: 150px; flex-shrink: 0; }
        .date-range {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .filter-date { width: 140px; }

        @media (max-width: 900px) {
          .filter-select, .filter-date { min-width: 120px; }
        }
        @media (max-width: 640px) {
          .date-range { flex-direction: column; gap: 4px; }
          .filter-date { width: 100%; }
        }
      `}</style>
    </div>
  );
}

const hasActiveFilters = (f) =>
  f.search || f.category !== 'all' || f.type !== 'all' || f.dateFrom || f.dateTo;

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
function ClearIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
function ResetIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="1 4 1 10 7 10" />
      <path d="M3.51 15a9 9 0 1 0 .49-4" />
    </svg>
  );
}
