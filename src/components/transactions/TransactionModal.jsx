import React, { useMemo, useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import CustomSelect from '../common/CustomSelect';
import { DatePicker } from '../common/CalendarPicker';

const BLANK = { date: '', amount: '', category: '', type: 'expense', description: '' };
const getTodayString = () => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

export default function TransactionModal() {
  const {
    addTransaction,
    updateTransaction,
    selectedTransaction,
    closeModal,
    EXPENSE_CATEGORIES,
    INCOME_CATEGORIES
  } = useApp();
  const isEdit = !!selectedTransaction;

  const [form, setForm] = useState(isEdit ? {
    ...selectedTransaction,
    amount: String(selectedTransaction.amount),
  } : BLANK);

  const [errors, setErrors] = useState({});
  const todayString = getTodayString();

  const typeCategories = useMemo(
    () => (form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES),
    [form.type, EXPENSE_CATEGORIES, INCOME_CATEGORIES]
  );

  const categoryOptions = useMemo(() => {
    const base = typeCategories.map(c => ({ value: c, label: c }));
    if (form.category && !typeCategories.includes(form.category)) {
      return [{ value: form.category, label: form.category }, ...base];
    }
    return base;
  }, [typeCategories, form.category]);

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: '' }));
  };

  const handleTypeChange = (nextType) => {
    const nextCategories = nextType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    setForm(f => ({
      ...f,
      type: nextType,
      category: nextCategories.includes(f.category) ? f.category : ''
    }));
    setErrors(e => ({ ...e, type: '', category: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.date)                      e.date     = 'Date is required';
    else if (form.date > todayString)    e.date     = 'Future dates are not allowed';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
                                         e.amount   = 'Enter a valid positive amount';
    if (!form.category)                  e.category = 'Category is required';
    if (!form.description.trim())        e.description = 'Description is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const payload = {
      ...(isEdit ? { id: selectedTransaction.id } : {}),
      date:        form.date,
      amount:      parseFloat(form.amount),
      category:    form.category,
      type:        form.type,
      description: form.description.trim(),
    };

    isEdit ? updateTransaction(payload) : addTransaction(payload);
    closeModal();
  };

  // ESC to close
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && closeModal();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [closeModal]);

  // Prevent background scroll while modal is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && closeModal()}>
      <div className={`modal-box ${isEdit ? 'modal-box-edit' : ''}`}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>
              {isEdit ? 'Edit Transaction' : 'Add Transaction'}
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 2 }}>
              {isEdit ? 'Update the transaction details below' : 'Fill in the details for the new transaction'}
            </p>
            <div className={`mode-indicator ${isEdit ? 'is-edit' : 'is-add'}`}>
              {isEdit ? <EditPenIcon /> : <PlusIcon />}
              {isEdit ? 'Editing existing transaction' : 'Creating a new transaction'}
            </div>
          </div>
          <button type="button" className="btn-icon" onClick={closeModal} aria-label="Close modal">
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Type toggle */}
            <div className="form-group">
              <span className="label">Transaction Type</span>
              <div className="type-toggle">
                {['income', 'expense'].map(t => (
                  <button
                    key={t}
                    type="button"
                    className={`type-btn flex items-center justify-center gap-1.5 ${form.type === t ? 'active-' + t : ''}`}
                    onClick={() => handleTypeChange(t)}
                    id={`type-btn-${t}`}
                  >
                    {t === 'income' ? (
                      <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg> Income</>
                    ) : (
                      <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg> Expense</>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
              {/* Date */}
              <div className="form-group">
                <label className="label" htmlFor="txn-date">Date</label>
                <DatePicker
                  value={form.date}
                  onChange={(nextDate) => set('date', nextDate)}
                  max={todayString}
                  placeholder="Select transaction date"
                  error={!!errors.date}
                  portalToBody
                />
                {errors.date && <p className="field-error">{errors.date}</p>}
              </div>

              {/* Amount */}
              <div className="form-group">
                <label className="label" htmlFor="txn-amount">Amount (₹)</label>
                <input
                  id="txn-amount"
                  className={`input ${errors.amount ? 'input-error' : ''}`}
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={e => set('amount', e.target.value)}
                />
                {errors.amount && <p className="field-error">{errors.amount}</p>}
              </div>
            </div>

            {/* Category */}
            <div className="form-group">
              <label className="label">Category</label>
              <CustomSelect
                value={form.category}
                onChange={e => set('category', e.target.value)}
                options={categoryOptions}
                placeholder="Select a category…"
                error={!!errors.category}
                portalToBody
              />
              {errors.category && <p className="field-error">{errors.category}</p>}
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="label" htmlFor="txn-description">Description</label>
              <input
                id="txn-description"
                className={`input ${errors.description ? 'input-error' : ''}`}
                type="text"
                placeholder="What was this for?"
                value={form.description}
                onChange={e => set('description', e.target.value)}
                maxLength={120}
              />
              {errors.description && <p className="field-error">{errors.description}</p>}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={closeModal}>Cancel</button>
            <button type="submit" className="btn btn-primary" id="submit-txn-btn">
              {isEdit ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .modal-box-edit {
          box-shadow: 0 0 0 1px color-mix(in srgb, var(--color-primary) 35%, transparent);
        }
        .mode-indicator {
          margin-top: 8px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
          border: 1px solid transparent;
        }
        .mode-indicator.is-edit {
          color: var(--color-primary);
          background: var(--color-primary-muted);
          border-color: color-mix(in srgb, var(--color-primary) 28%, transparent);
        }
        .mode-indicator.is-add {
          color: var(--color-success);
          background: var(--color-success-muted);
          border-color: color-mix(in srgb, var(--color-success) 28%, transparent);
        }
        .type-toggle {
          display: flex;
          border-radius: var(--radius-md);
          overflow: hidden;
          border: 1px solid var(--color-border);
        }
        .type-btn {
          flex: 1;
          padding: 10px;
          background: transparent;
          border: none;
          color: var(--color-text-muted);
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: var(--font-sans);
        }
        .type-btn.active-income {
          background: var(--color-success-muted);
          color: var(--color-success);
        }
        .type-btn.active-expense {
          background: var(--color-danger-muted);
          color: var(--color-danger);
        }
        .input-error { border-color: var(--color-danger) !important; }
        .input-error:focus { box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-danger) 24%, transparent) !important; }
        .field-error {
          font-size: 0.75rem;
          color: var(--color-danger);
          margin-top: 4px;
        }
      `}</style>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function EditPenIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
