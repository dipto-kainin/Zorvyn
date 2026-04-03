import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import CustomSelect from '../../components/common/CustomSelect';

export default function BudgetModal({ isOpen, onClose, defaultCategory, defaultAmount, onSave }) {
  const { EXPENSE_CATEGORIES } = useApp();
  const [category, setCategory] = useState(defaultCategory || EXPENSE_CATEGORIES[0]);
  const [amount, setAmount] = useState(defaultAmount || '');

  useEffect(() => {
    if (isOpen) {
      setCategory(defaultCategory || EXPENSE_CATEGORIES[0]);
      setAmount(defaultAmount || '');
    }
  }, [isOpen, defaultCategory, defaultAmount, EXPENSE_CATEGORIES]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!category || !amount) return;
    onSave(category, parseFloat(amount));
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box animate-fade-in" style={{ width: '400px' }}>
        <div className="modal-header">
          <h2 className="text-lg font-bold">{defaultCategory ? 'Edit Budget' : 'Add Budget'}</h2>
          <button type="button" className="btn-icon border-none" onClick={onClose}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body p-6">
            <div className="form-group mb-4">
              <label className="label">Category</label>
              <CustomSelect
                value={category}
                options={EXPENSE_CATEGORIES.map((c) => ({ value: c, label: c }))}
                onChange={(e) => setCategory(e.target.value)}
                disabled={!!defaultCategory}
                fullWidth
                portalToBody
              />
            </div>

            <div className="form-group mb-6">
              <label className="label">Budget Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted font-bold">
                  ₹
                </span>
                <input
                  type="number"
                  step="0.01"
                  className="input pl-8"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Budget
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
