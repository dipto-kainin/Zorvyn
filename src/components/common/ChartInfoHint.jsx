import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';

export default function ChartInfoHint({ title = 'About this chart', lines = [] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const popoverRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [popoverStyle, setPopoverStyle] = useState({});

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    if (!open || !triggerRef.current) return;

    const updatePosition = () => {
      if (!triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const width = 288;
      const measuredHeight = popoverRef.current?.offsetHeight || 140;

      let left = rect.right - width;
      if (left < 8) left = 8;
      if (left + width > window.innerWidth - 8) left = window.innerWidth - width - 8;

      let top = rect.bottom + 8;
      if (top + measuredHeight > window.innerHeight - 8 && rect.top - measuredHeight - 8 > 8) {
        top = rect.top - measuredHeight - 8;
      }

      setPopoverStyle({
        position: 'fixed',
        top: `${top}px`,
        left: `${left}px`,
        width: `${width}px`,
        zIndex: 1300,
      });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e) => {
      const inRoot = rootRef.current?.contains(e.target);
      const inPopover = popoverRef.current?.contains(e.target);
      if (!inRoot && !inPopover) setOpen(false);
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onEscape);
    };
  }, [open]);

  useEffect(() => () => clearCloseTimer(), []);

  const popover = (
    <div
      ref={popoverRef}
      className="p-3 rounded-lg border shadow-md"
      onMouseEnter={clearCloseTimer}
      onMouseLeave={scheduleClose}
      style={{
        ...popoverStyle,
        borderColor: 'var(--color-border)',
        background: 'var(--color-surface)',
        color: 'var(--color-text)',
      }}
    >
      <div className="text-xs font-bold mb-2">{title}</div>
      <div className="text-xs leading-5" style={{ color: 'var(--color-text-muted)' }}>
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        ref={triggerRef}
        className="w-6 h-6 rounded-md border text-xs font-bold flex items-center justify-center"
        style={{
          borderColor: 'var(--color-border)',
          background: 'var(--color-surface-2)',
          color: 'var(--color-text-muted)',
        }}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => {
          clearCloseTimer();
          setOpen(true);
        }}
        onMouseLeave={scheduleClose}
        onFocus={() => setOpen(true)}
        onBlur={scheduleClose}
        aria-label="Chart information"
        title="What does this chart represent?"
      >
        ?
      </button>

      {open && typeof document !== 'undefined' ? createPortal(popover, document.body) : null}
    </div>
  );
}
