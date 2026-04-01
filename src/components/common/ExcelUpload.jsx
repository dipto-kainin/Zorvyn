import React, { useRef, useState, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { parseExcelFile } from '../../utils/excelParser';

export default function ExcelUpload({ onClose }) {
  const { dispatch } = useApp();
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | parsing | success | error
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const processFile = useCallback(async (file) => {
    if (!file) return;
    const ext = file.name.split('.').pop().toLowerCase();
    if (!['xlsx', 'xls', 'csv'].includes(ext)) {
      setError('Please upload a .xlsx, .xls, or .csv file.');
      setStatus('error');
      return;
    }

    setStatus('parsing');
    setError('');
    setResult(null);

    try {
      const { transactions, errors } = await parseExcelFile(file);
      setResult({ transactions, errors, filename: file.name });
      setStatus(errors.length > 0 && transactions.length === 0 ? 'error' : 'success');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  }, [processFile]);

  const handleFileInput = (e) => {
    processFile(e.target.files[0]);
  };

  const handleConfirm = () => {
    if (result?.transactions?.length) {
      dispatch({ type: 'APPEND_TRANSACTIONS', payload: result.transactions });
      onClose();
    }
  };

  const handleAppend = () => {
    if (result?.transactions?.length) {
      // For append, we read current transactions from app context
      dispatch({ type: 'APPEND_TRANSACTIONS', payload: result.transactions });
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box excel-upload-modal">
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Import Excel / CSV</h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
              Upload transactions from a spreadsheet
            </p>
          </div>
          <button className="btn-icon" onClick={onClose} aria-label="Close">
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          {/* Expected format hint */}
          <div className="format-hint">
            <span className="format-hint-label">Expected columns:</span>
            {['Date', 'Amount', 'Category', 'Type', 'Description'].map(col => (
              <span key={col} className="col-chip">{col}</span>
            ))}
          </div>

          {/* Drop zone */}
          {status === 'idle' || status === 'error' ? (
            <div
              className={`drop-zone ${drag ? 'dragging' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileInput}
                style={{ display: 'none' }}
                id="excel-file-input"
              />
              <div className="drop-icon"><UploadCloudIcon /></div>
              <p className="drop-text">Drag & drop your file here</p>
              <p className="drop-sub">or <span className="drop-link">browse to upload</span></p>
              <p className="drop-formats">.xlsx · .xls · .csv</p>
            </div>
          ) : null}

          {/* Parsing state */}
          {status === 'parsing' && (
            <div className="upload-status parsing">
              <div className="spinner" />
              <p>Parsing file…</p>
            </div>
          )}

          {/* Error state */}
          {status === 'error' && (
            <div className="upload-message error">
              <ErrorIcon />
              <div>
                <p style={{ fontWeight: 600, color: 'var(--danger)' }}>Parse failed</p>
                <p style={{ fontSize: '0.8rem', marginTop: 4 }}>{error}</p>
              </div>
            </div>
          )}

          {/* Success state */}
          {status === 'success' && result && (
            <div className="upload-result">
              <div className="upload-message success">
                <CheckIcon />
                <div>
                  <p style={{ fontWeight: 600, color: 'var(--success)' }}>
                    {result.transactions.length} transactions found
                  </p>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
                    from <strong style={{ color: 'var(--text-secondary)' }}>{result.filename}</strong>
                  </p>
                </div>
              </div>

              {result.errors.length > 0 && (
                <div className="row-errors">
                  <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--warning)', marginBottom: 6, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <WarningIcon />
                    {result.errors.length} row{result.errors.length > 1 ? 's' : ''} skipped:
                  </p>
                  <ul>
                    {result.errors.slice(0, 4).map((e, i) => (
                      <li key={i} style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{e}</li>
                    ))}
                    {result.errors.length > 4 && (
                      <li style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        …and {result.errors.length - 4} more
                      </li>
                    )}
                  </ul>
                </div>
              )}

              {/* Preview table */}
              <div className="preview-table-wrap">
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Preview (first 3 rows)
                </p>
                <table style={{ width: '100%', fontSize: '0.75rem', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-overlay)' }}>
                      {['Date', 'Amount', 'Category', 'Type', 'Description'].map(h => (
                        <th key={h} style={{ padding: '6px 8px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.transactions.slice(0, 3).map((t, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '6px 8px' }}>{t.date}</td>
                        <td style={{ padding: '6px 8px' }}>₹{t.amount.toLocaleString('en-IN')}</td>
                        <td style={{ padding: '6px 8px' }}>{t.category}</td>
                        <td style={{ padding: '6px 8px' }}>
                          <span className={`badge badge-${t.type}`}>{t.type}</span>
                        </td>
                        <td style={{ padding: '6px 8px', maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          {status === 'error' && (
            <button className="btn btn-ghost" onClick={() => setStatus('idle')}>Try Again</button>
          )}
          {status === 'success' && result?.transactions?.length > 0 && (
            <button className="btn btn-primary" onClick={handleConfirm} id="confirm-import-btn">
              <CheckIcon size={15} />
              Load {result.transactions.length} Transactions
            </button>
          )}
        </div>
      </div>

      <style>{`
        .excel-upload-modal { max-width: 580px; }
        .format-hint {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
          padding: 10px 14px;
          background: var(--bg-overlay);
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
        }
        .format-hint-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 600;
          margin-right: 4px;
        }
        .col-chip {
          padding: 2px 8px;
          background: rgba(124, 106, 247, 0.12);
          color: var(--primary-light);
          border-radius: var(--radius-full);
          font-size: 0.72rem;
          font-weight: 600;
          font-family: var(--font-mono);
        }
        .drop-zone {
          border: 2px dashed var(--border-strong);
          border-radius: var(--radius-lg);
          padding: var(--space-2xl) var(--space-xl);
          text-align: center;
          cursor: pointer;
          transition: all var(--transition-fast);
          background: var(--glass-bg);
        }
        .drop-zone:hover, .drop-zone.dragging {
          border-color: var(--primary);
          background: rgba(124, 106, 247, 0.06);
        }
        .drop-icon {
          width: 52px; height: 52px;
          border-radius: 50%;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto var(--space-md);
          color: var(--primary);
        }
        .drop-icon svg { width: 24px; height: 24px; }
        .drop-text { font-weight: 600; color: var(--text-primary); margin-bottom: 4px; }
        .drop-sub { font-size: 0.875rem; color: var(--text-muted); }
        .drop-link { color: var(--primary-light); text-decoration: underline; }
        .drop-formats { font-size: 0.72rem; color: var(--text-disabled); margin-top: 8px; font-family: var(--font-mono); }
        .upload-status {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-md);
          padding: var(--space-xl);
          color: var(--text-secondary);
        }
        .spinner {
          width: 22px; height: 22px;
          border: 2px solid var(--border-strong);
          border-top-color: var(--primary);
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        .upload-message {
          display: flex;
          align-items: flex-start;
          gap: var(--space-md);
          padding: var(--space-md) var(--space-lg);
          border-radius: var(--radius-md);
        }
        .upload-message.success {
          background: var(--success-bg);
          border: 1px solid rgba(0, 229, 160, 0.2);
        }
        .upload-message.error {
          background: var(--danger-bg);
          border: 1px solid rgba(255, 107, 107, 0.2);
        }
        .upload-message svg { flex-shrink: 0; margin-top: 2px; }
        .upload-result { display: flex; flex-direction: column; gap: var(--space-md); }
        .row-errors {
          padding: var(--space-md);
          background: rgba(255, 169, 77, 0.08);
          border: 1px solid rgba(255, 169, 77, 0.2);
          border-radius: var(--radius-md);
        }
        .row-errors ul { padding-left: var(--space-md); display: flex; flex-direction: column; gap: 2px; }
        .preview-table-wrap {
          background: var(--bg-overlay);
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          overflow: hidden;
          padding: var(--space-md);
        }
      `}</style>
    </div>
  );
}

function UploadCloudIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 16 12 12 8 16" />
      <line x1="12" y1="12" x2="12" y2="21" />
      <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
function CheckIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function ErrorIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}
function WarningIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.72 3h16.92a2 2 0 0 0 1.72-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}
