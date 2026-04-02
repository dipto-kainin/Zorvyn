import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import CustomSelect from '../common/CustomSelect';

const navItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    id: 'transactions',
    label: 'Transactions',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 6h16M4 12h10M4 18h14" />
      </svg>
    ),
  },
  {
    id: 'budget',
    label: 'Budget',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
];

export default function Header() {
  const { activePage, setActivePage, role, setRole, theme, toggleTheme, resetAllLocalData } =
    useApp();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const handleNavClick = (id) => {
    setActivePage(id);
    setIsMobileNavOpen(false);
  };

  return (
    <>
      <header
        className="shrink-0"
        style={{
          background: 'var(--color-surface)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-3 sm:py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn-icon lg:hidden"
              onClick={() => setIsMobileNavOpen(true)}
              aria-label="Open navigation menu"
              title="Open navigation menu"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-white shadow-md text-sm"
              style={{ background: 'var(--color-primary)' }}
            >
              F
            </div>
            <div
              className="font-bold text-base sm:text-lg tracking-wide uppercase"
              style={{ color: 'var(--color-primary)' }}
            >
              FinFlow
            </div>
          </div>

          <nav
            className="hidden lg:flex items-center gap-2 p-1 rounded-xl"
            style={{ background: 'var(--color-surface-2)' }}
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePage(item.id)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
                  style={{
                    background: isActive ? 'var(--color-surface)' : 'transparent',
                    color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                    border: `1px solid ${isActive ? 'var(--color-border)' : 'transparent'}`,
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <div className="flex items-center gap-2">
              <button
                className="btn-icon"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </button>
              {role === 'admin' && (
                <button
                  className="btn-icon"
                  onClick={() => {
                    if (
                      window.confirm(
                        'Reset all user added data? This clears localStorage and restores defaults.',
                      )
                    ) {
                      resetAllLocalData();
                    }
                  }}
                  aria-label="Reset all user added data"
                  title="Reset all user added data"
                >
                  <RefreshIcon />
                </button>
              )}
            </div>

            {/* User Profile / Role Switch */}
            <div
              className="flex items-center gap-2 sm:gap-3 pl-4 sm:pl-6"
              style={{ borderLeft: '1px solid var(--color-border)' }}
            >
              <div
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-base sm:text-lg"
                style={{ background: 'var(--color-profile-bg)', color: 'var(--color-profile-fg)' }}
              >
                {role === 'admin' ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                )}
              </div>
              <div className="sm:hidden">
                <CustomSelect
                  minWidth={120}
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  options={[
                    { value: 'viewer', label: 'Viewer' },
                    { value: 'admin', label: 'Admin' },
                  ]}
                  portalToBody
                />
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  {role === 'admin' ? 'Finance Admin' : 'John Doe'}
                </div>
                <div style={{ marginTop: 4 }}>
                  <CustomSelect
                    minWidth={138}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    options={[
                      { value: 'viewer', label: 'Viewer Mode' },
                      { value: 'admin', label: 'Admin Mode' },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <>
        <div
          className={`lg:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] transition-opacity duration-300 ${
            isMobileNavOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setIsMobileNavOpen(false)}
        />
        <aside
          className={`lg:hidden fixed top-0 left-0 bottom-0 z-50 p-4 border-r transition-transform duration-300 ease-out ${
            isMobileNavOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{
            width: 250,
            background: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div
              className="font-bold text-base tracking-wide uppercase"
              style={{ color: 'var(--color-primary)' }}
            >
              Menu
            </div>
            <button
              type="button"
              className="btn-icon"
              onClick={() => setIsMobileNavOpen(false)}
              aria-label="Close navigation menu"
              title="Close navigation menu"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors text-left"
                  style={{
                    background: isActive ? 'var(--color-primary-muted)' : 'transparent',
                    color: isActive ? 'var(--color-primary)' : 'var(--color-text)',
                    border: `1px solid ${isActive ? 'var(--color-primary-muted)' : 'var(--color-border)'}`,
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>
      </>
    </>
  );
}

function SunIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="2" y1="12" x2="5" y2="12" />
      <line x1="19" y1="12" x2="22" y2="12" />
      <line x1="4.9" y1="4.9" x2="7" y2="7" />
      <line x1="17" y1="17" x2="19.1" y2="19.1" />
      <line x1="17" y1="7" x2="19.1" y2="4.9" />
      <line x1="4.9" y1="19.1" x2="7" y2="17" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 2v6h-6" />
      <path d="M3 12a9 9 0 0 1 15.55-6.36L21 8" />
      <path d="M3 22v-6h6" />
      <path d="M21 12a9 9 0 0 1-15.55 6.36L3 16" />
    </svg>
  );
}
