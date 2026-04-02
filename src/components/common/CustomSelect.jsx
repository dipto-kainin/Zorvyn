import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';

export default function CustomSelect({
  value,
  onChange,
  options,
  minWidth,
  placeholder,
  error,
  fullWidth,
  disabled = false,
  portalToBody = false
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const [portalStyle, setPortalStyle] = useState({});

  const updatePortalPosition = useCallback(() => {
    if (!portalToBody || !open || !triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    const menuWidth = Math.max(rect.width, Number(minWidth) || 0);
    const measuredHeight = menuRef.current?.offsetHeight || 260;

    let left = rect.left;
    if (left + menuWidth > window.innerWidth - 8) left = window.innerWidth - menuWidth - 8;
    if (left < 8) left = 8;

    let top = rect.bottom + 6;
    if (top + measuredHeight > window.innerHeight - 8 && rect.top - measuredHeight - 6 > 8) {
      top = rect.top - measuredHeight - 6;
    }

    setPortalStyle({
      position: 'fixed',
      top: `${top}px`,
      left: `${left}px`,
      width: `${menuWidth}px`,
      minWidth: `${menuWidth}px`,
      zIndex: 1200,
    });
  }, [portalToBody, open, minWidth]);

  useEffect(() => {
    function handleClickOutside(event) {
      const insideTrigger = ref.current && ref.current.contains(event.target);
      const insideMenu = menuRef.current && menuRef.current.contains(event.target);
      if (!insideTrigger && !insideMenu) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [ref, menuRef]);

  useEffect(() => {
    if (!open || !portalToBody) return;
    updatePortalPosition();
    const handleViewportChange = () => updatePortalPosition();
    window.addEventListener('resize', handleViewportChange);
    window.addEventListener('scroll', handleViewportChange, true);
    return () => {
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('scroll', handleViewportChange, true);
    };
  }, [open, portalToBody, updatePortalPosition, options.length]);

  const selectedOpt = options.find(o => o.value === value) || options[0];
  const menuNode = (
    <div
      ref={menuRef}
      className={`${portalToBody ? '' : 'absolute mt-1.5 right-0 w-full'} z-50 overflow-hidden animate-fade-in origin-top-right custom-select-menu`}
      style={{
        borderRadius: '10px',
        border: '1px solid var(--color-border)',
        minWidth: '100%',
        ...(portalToBody ? portalStyle : {}),
      }}
    >
      <ul className="max-h-60 overflow-y-auto py-1 custom-scrollbar">
        {options.map(opt => (
          <li
            key={opt.value}
            className={`custom-select-option px-4 py-2.5 text-sm cursor-pointer transition-colors ${value === opt.value ? 'is-selected font-semibold' : ''}`}
            onClick={() => {
              onChange({ target: { value: opt.value } });
              setOpen(false);
            }}
          >
            {opt.label}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className={`relative inline-block text-left ${fullWidth ? 'w-full' : ''}`} style={{ minWidth }} ref={ref}>
      <button
        type="button"
        ref={triggerRef}
        className={`input-base custom-select-trigger w-full flex items-center justify-between ${error ? 'input-error' : ''} ${open ? 'is-open' : ''}`}
        style={{
          paddingRight: '1rem',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.7 : 1,
          fontWeight: 500,
          border: `1px solid ${error ? 'var(--color-danger)' : open ? 'var(--color-primary)' : 'var(--color-border)'}`,
          borderRadius: '10px',
          textAlign: 'left'
        }}
        disabled={disabled}
        onClick={() => {
          if (!disabled) setOpen(!open);
        }}
      >
        <span className="truncate">{selectedOpt?.label || placeholder}</span>
        <svg 
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          className="shrink-0 transition-transform duration-200"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', color: 'var(--color-text-muted)', marginLeft: '8px', opacity: disabled ? 0.5 : 1 }}
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      {open && (
        portalToBody && typeof document !== 'undefined'
          ? createPortal(menuNode, document.body)
          : menuNode
      )}
    </div>
  );
}
