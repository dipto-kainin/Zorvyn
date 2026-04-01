import { useApp } from '../../context/AppContext';
import CustomSelect from '../common/CustomSelect';

export default function Header({ onMenuClick }) {
  const { role, setRole, theme, toggleTheme } = useApp();

  return (
    <header
      className="flex items-center gap-4 px-4 sm:px-8 py-4 sm:py-5 shrink-0 justify-between lg:justify-end"
      style={{
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      {/* Mobile Hamburger Menu */}
      <button 
        className="header-menu-btn lg:hidden p-2 rounded-lg text-muted transition-colors"
        onClick={onMenuClick}
        aria-label="Open Menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <div className="flex items-center gap-4 sm:gap-6 shrink-0">
        <div>
          <button
            className="btn-icon"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>

        {/* User Profile / Role Switch */}
        <div className="flex items-center gap-2 sm:gap-3 pl-4 sm:pl-6" style={{ borderLeft: '1px solid var(--color-border)' }}>
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-base sm:text-lg" style={{ background: 'var(--color-profile-bg)', color: 'var(--color-profile-fg)' }}>
            {role === 'admin' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            )}
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              {role === 'admin' ? 'Finance Admin' : 'John Doe'}
            </div>
            <div style={{ marginTop: 4 }}>
              <CustomSelect
                minWidth={138}
              value={role}
              onChange={e => setRole(e.target.value)}
                options={[
                  { value: 'viewer', label: 'Viewer Mode' },
                  { value: 'admin', label: 'Admin Mode' },
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}
