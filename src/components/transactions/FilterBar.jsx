import React from 'react';
import { useApp } from '../../context/AppContext';
import CustomSelect from '../common/CustomSelect';

const allCategories = [
  'Food & Dining', 'Transport', 'Shopping', 'Bills & Utilities',
  'Healthcare', 'Entertainment', 'Salary', 'Freelance',
];

export default function FilterBar() {
  const { filters, setFilters } = useApp();

  const update = (key, val) => setFilters(f => ({ ...f, [key]: val }));

  const hasActiveFilters =
    filters.search || filters.category !== 'all' || filters.type !== 'all' ||
    filters.dateFrom || filters.dateTo;

  const reset = () => setFilters(f => ({
    ...f, search: '', category: 'all', type: 'all', dateFrom: '', dateTo: '',
  }));

  return (
    <div className="card p-4 flex flex-col gap-4 shadow-sm">
      {/* Row 1: Search + Type + Category */}
      <div className="flex flex-wrap gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>
          <input
            className="input-base"
            style={{ 
              paddingLeft: '2.4rem', 
              boxShadow: '0 1px 2px color-mix(in srgb, var(--color-text) 8%, transparent)', 
              border: '1px solid var(--color-border)' 
            }}
            placeholder="Search transactions..."
            value={filters.search}
            onChange={e => update('search', e.target.value)}
          />
        </div>

        {/* Type filter */}
        <CustomSelect
          minWidth={130}
          value={filters.type}
          onChange={e => update('type', e.target.value)}
          options={[
            { value: 'all', label: 'All Types' },
            { value: 'income', label: 'Income' },
            { value: 'expense', label: 'Expense' }
          ]}
        />

        {/* Category filter */}
        <CustomSelect
          minWidth={160}
          value={filters.category}
          onChange={e => update('category', e.target.value)}
          options={[
            { value: 'all', label: 'All Categories' },
            ...allCategories.map(c => ({ value: c, label: c }))
          ]}
        />
      </div>

      {/* Row 2: Date range + Sort + Reset */}
      <div className="flex flex-wrap items-center gap-3 border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-2">
          <input
            type="date"
            className="input-base text-sm"
            style={{ 
              width: 'auto', 
              boxShadow: '0 1px 2px color-mix(in srgb, var(--color-text) 8%, transparent)', 
              border: '1px solid var(--color-border)',
              paddingRight: '1rem'
            }}
            value={filters.dateFrom}
            onChange={e => update('dateFrom', e.target.value)}
            title="From date"
          />
          <span className="text-xs font-semibold text-muted uppercase tracking-wider">to</span>
          <input
            type="date"
            className="input-base text-sm"
            style={{ 
              width: 'auto', 
              boxShadow: '0 1px 2px color-mix(in srgb, var(--color-text) 8%, transparent)', 
              border: '1px solid var(--color-border)',
              paddingRight: '1rem'
            }}
            value={filters.dateTo}
            onChange={e => update('dateTo', e.target.value)}
            title="To date"
          />
        </div>

        {/* Sort */}
        <CustomSelect
          minWidth={180}
          value={`${filters.sortBy}_${filters.sortDir}`}
          onChange={e => {
            const [by, dir] = e.target.value.split('_');
            setFilters(f => ({ ...f, sortBy: by, sortDir: dir }));
          }}
          options={[
            { value: 'date_desc', label: 'Date: Newest' },
            { value: 'date_asc', label: 'Date: Oldest' },
            { value: 'amount_desc', label: 'Amount: High to Low' },
            { value: 'amount_asc', label: 'Amount: Low to High' },
            { value: 'category_asc', label: 'Category: A–Z' },
            { value: 'description_asc', label: 'Name: A–Z' }
          ]}
        />

        <div className="flex-1" />

        {hasActiveFilters && (
          <button 
            className="btn-ghost" 
            style={{ color: 'var(--color-danger)', border: 'none', background: 'var(--color-danger-muted)' }} 
            onClick={reset}
          >
            <XIcon />
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
