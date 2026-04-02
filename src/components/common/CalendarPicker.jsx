import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import CustomSelect from './CustomSelect';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

function toISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseISO(value) {
  if (!value) return null;
  const [y, m, d] = value.split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

function dateOnly(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isBetween(target, start, end) {
  const t = dateOnly(target).getTime();
  return t > dateOnly(start).getTime() && t < dateOnly(end).getTime();
}

function formatLabel(value) {
  const parsed = parseISO(value);
  if (!parsed) return '';
  return parsed.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function useOutsideClose(rootRef, menuRef, onClose) {
  useEffect(() => {
    const onMouseDown = (e) => {
      if (!rootRef.current) return;
      const insideRoot = rootRef.current.contains(e.target);
      const insideMenu = menuRef?.current ? menuRef.current.contains(e.target) : false;
      if (!insideRoot && !insideMenu) onClose();
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onEscape);
    };
  }, [rootRef, menuRef, onClose]);
}

function CalendarShell({ children }) {
  return (
    <div
      className="w-80 flex flex-col rounded-xl overflow-hidden"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        boxShadow: '0 10px 30px color-mix(in srgb, var(--color-text) 18%, transparent)',
      }}
    >
      {children}
    </div>
  );
}

function DayGrid({ viewMonth, selected, rangeStart, rangeEnd, onSelect, isDisabled }) {
  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const monthDays = new Date(year, month + 1, 0).getDate();
  const mondayOffset = (firstDay.getDay() + 6) % 7;

  const cells = [];
  for (let i = 0; i < 42; i++) {
    const dayNum = i - mondayOffset + 1;
    const date = new Date(year, month, dayNum);
    const inCurrentMonth = date.getMonth() === month;
    const disabled = isDisabled(date);
    const isSelected = selected ? isSameDay(date, selected) : false;
    const isRangeStart = rangeStart ? isSameDay(date, rangeStart) : false;
    const isRangeEnd = rangeEnd ? isSameDay(date, rangeEnd) : false;
    const inRange = rangeStart && rangeEnd ? isBetween(date, rangeStart, rangeEnd) : false;

    cells.push(
      <div
        key={`${year}-${month}-${i}`}
        className={inRange ? 'rounded-full' : ''}
        style={inRange ? { background: 'var(--color-primary-muted)' } : undefined}
      >
        <button
          type="button"
          disabled={disabled}
          onClick={() => !disabled && onSelect(date)}
          className="m-px size-10 flex justify-center items-center border-[1.5px] border-transparent text-sm rounded-full disabled:opacity-50 disabled:pointer-events-none"
          style={{
            color: inCurrentMonth ? 'var(--color-text)' : 'var(--color-text-muted)',
            background:
              isSelected || isRangeStart || isRangeEnd ? 'var(--color-primary)' : 'transparent',
            borderColor:
              isSelected || isRangeStart || isRangeEnd ? 'var(--color-primary)' : 'transparent',
            fontWeight: isSelected || isRangeStart || isRangeEnd ? 700 : 500,
          }}
        >
          <span style={{ color: isSelected || isRangeStart || isRangeEnd ? '#fff' : 'inherit' }}>
            {date.getDate()}
          </span>
        </button>
      </div>,
    );
  }

  return (
    <>
      <div className="flex pb-1.5">
        {WEEKDAYS.map((d) => (
          <span
            key={d}
            className="m-px w-10 block text-center text-sm"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7">{cells}</div>
    </>
  );
}

function MonthYearHeader({ viewMonth, setViewMonth, canPrev, canNext }) {
  const currentYear = new Date().getFullYear();
  const yearOptions = [];
  for (let y = currentYear - 10; y <= currentYear + 5; y++) yearOptions.push(y);
  const monthOptions = MONTHS.map((m, i) => ({ value: String(i), label: m }));
  const yearSelectOptions = yearOptions.map((y) => ({ value: String(y), label: String(y) }));

  const changeMonth = (delta) => {
    setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + delta, 1));
  };

  return (
    <div className="grid grid-cols-5 items-center gap-x-3 mx-1.5 pb-3">
      <div className="col-span-1">
        <button
          type="button"
          className="size-8 flex justify-center items-center rounded-full disabled:opacity-50 disabled:pointer-events-none"
          style={{ color: 'var(--color-text)' }}
          onClick={() => changeMonth(-1)}
          disabled={!canPrev}
          aria-label="Previous"
        >
          <svg
            className="shrink-0 size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
      </div>
      <div className="col-span-3 flex justify-center items-center gap-x-2">
        <CustomSelect
          value={String(viewMonth.getMonth())}
          onChange={(e) =>
            setViewMonth(new Date(viewMonth.getFullYear(), Number(e.target.value), 1))
          }
          options={monthOptions}
          minWidth={120}
        />
        <span style={{ color: 'var(--color-text-muted)' }}>/</span>
        <CustomSelect
          value={String(viewMonth.getFullYear())}
          onChange={(e) => setViewMonth(new Date(Number(e.target.value), viewMonth.getMonth(), 1))}
          options={yearSelectOptions}
          minWidth={88}
        />
      </div>
      <div className="col-span-1 flex justify-end">
        <button
          type="button"
          className="size-8 flex justify-center items-center rounded-full disabled:opacity-50 disabled:pointer-events-none"
          style={{ color: 'var(--color-text)' }}
          onClick={() => changeMonth(1)}
          disabled={!canNext}
          aria-label="Next"
        >
          <svg
            className="shrink-0 size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export function DatePicker({
  value,
  onChange,
  min,
  max,
  placeholder = 'Select date',
  error,
  portalToBody = false,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const [portalStyle, setPortalStyle] = useState({});
  const selectedDate = parseISO(value);
  const minDate = parseISO(min);
  const maxDate = parseISO(max);
  const [viewMonth, setViewMonth] = useState(selectedDate || maxDate || new Date());

  useOutsideClose(rootRef, menuRef, () => setOpen(false));

  const updatePortalPosition = useCallback(() => {
    if (!portalToBody || !open || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const menuWidth = Math.max(rect.width, 320);
    const measuredHeight = menuRef.current?.offsetHeight || 420;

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
      zIndex: 1300,
    });
  }, [open, portalToBody]);

  useEffect(() => {
    if (!open) return;
    setViewMonth(selectedDate || maxDate || new Date());
  }, [open, value]); // eslint-disable-line react-hooks/exhaustive-deps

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
  }, [open, portalToBody, updatePortalPosition]);

  const canPrev = true;
  const canNext = useMemo(() => {
    if (!maxDate) return true;
    const nextMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1);
    return nextMonth <= new Date(maxDate.getFullYear(), maxDate.getMonth(), 1);
  }, [viewMonth, maxDate]);

  const isDisabled = (d) => {
    if (minDate && dateOnly(d) < dateOnly(minDate)) return true;
    if (maxDate && dateOnly(d) > dateOnly(maxDate)) return true;
    return false;
  };

  const menuNode = (
    <div
      ref={menuRef}
      className={portalToBody ? '' : 'absolute right-0 mt-2 z-[1300]'}
      style={portalToBody ? portalStyle : undefined}
    >
      <CalendarShell>
        <div className="p-3">
          <MonthYearHeader
            viewMonth={viewMonth}
            setViewMonth={setViewMonth}
            canPrev={canPrev}
            canNext={canNext}
          />
          <DayGrid
            viewMonth={viewMonth}
            selected={selectedDate}
            onSelect={(d) => {
              onChange(toISO(d));
              setOpen(false);
            }}
            isDisabled={isDisabled}
          />
        </div>
      </CalendarShell>
    </div>
  );

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        ref={triggerRef}
        className={`input-base w-full text-left flex items-center justify-between ${error ? 'input-error' : ''}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{value ? formatLabel(value) : placeholder}</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      </button>
      {open &&
        (portalToBody && typeof document !== 'undefined'
          ? createPortal(menuNode, document.body)
          : menuNode)}
    </div>
  );
}

export function DateRangePicker({ from, to, onChange, max, min }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const fromDate = parseISO(from);
  const toDate = parseISO(to);
  const maxDate = parseISO(max);
  const minDate = parseISO(min);
  const [draftFrom, setDraftFrom] = useState(from);
  const [draftTo, setDraftTo] = useState(to);
  const [viewMonth, setViewMonth] = useState(fromDate || maxDate || new Date());

  useOutsideClose(rootRef, null, () => setOpen(false));

  useEffect(() => {
    setDraftFrom(from);
    setDraftTo(to);
  }, [from, to]);

  const isDisabled = (d) => {
    if (minDate && dateOnly(d) < dateOnly(minDate)) return true;
    if (maxDate && dateOnly(d) > dateOnly(maxDate)) return true;
    return false;
  };

  const canNext = useMemo(() => {
    if (!maxDate) return true;
    const nextMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1);
    return nextMonth <= new Date(maxDate.getFullYear(), maxDate.getMonth(), 1);
  }, [viewMonth, maxDate]);

  const selectDate = (d) => {
    const iso = toISO(d);
    if (!draftFrom || (draftFrom && draftTo)) {
      setDraftFrom(iso);
      setDraftTo('');
      return;
    }
    if (iso < draftFrom) {
      setDraftTo(draftFrom);
      setDraftFrom(iso);
      return;
    }
    setDraftTo(iso);
  };

  const label =
    draftFrom && draftTo
      ? `${formatLabel(draftFrom)} - ${formatLabel(draftTo)}`
      : draftFrom
        ? `${formatLabel(draftFrom)} - ...`
        : 'Date range';

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        className="input-base text-sm min-w-[240px] text-left flex items-center justify-between"
        onClick={() => setOpen((v) => !v)}
      >
        <span>{label}</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      </button>
      {open && (
        <div className="absolute left-0 mt-2 z-[1300]">
          <CalendarShell>
            <div className="p-3">
              <MonthYearHeader
                viewMonth={viewMonth}
                setViewMonth={setViewMonth}
                canPrev={true}
                canNext={canNext}
              />
              <DayGrid
                viewMonth={viewMonth}
                rangeStart={parseISO(draftFrom)}
                rangeEnd={parseISO(draftTo)}
                onSelect={selectDate}
                isDisabled={isDisabled}
              />
            </div>
            <div
              className="py-3 px-4 flex items-center justify-end gap-x-2 border-t"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <button
                type="button"
                className="btn-ghost text-xs"
                onClick={() => {
                  setDraftFrom('');
                  setDraftTo('');
                  onChange({ from: '', to: '' });
                  setOpen(false);
                }}
              >
                Clear
              </button>
              <button
                type="button"
                className="btn-primary text-xs"
                onClick={() => {
                  onChange({ from: draftFrom, to: draftTo });
                  setOpen(false);
                }}
              >
                Apply
              </button>
            </div>
          </CalendarShell>
        </div>
      )}
    </div>
  );
}
