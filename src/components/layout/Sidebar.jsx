import { useApp } from '../../context/AppContext';

const navItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16M4 12h10M4 18h14" />
      </svg>
    ),
  },
];

export default function Sidebar({ isOpen, onClose }) {
  const { activePage, setActivePage } = useApp();

  const handleNav = (id) => {
    setActivePage(id);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed lg:sticky lg:top-0 inset-y-0 left-0 z-50 w-64 border-r transform transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col h-screen shrink-0 ${
          isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
        style={{
          background: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-3 px-8 py-8 mb-4 shrink-0">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-white shadow-md text-sm"
            style={{ background: 'var(--color-primary)' }}
          >
          F
        </div>
        <div className="font-bold text-lg tracking-wide uppercase" style={{ color: 'var(--color-primary)' }}>
          FinFlow
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 px-4 flex flex-col gap-1.5">
        <div className="text-xs font-bold mb-3 px-4 uppercase tracking-widest text-faint">
          Menu
        </div>
        {navItems.map(item => (
          <button
            key={item.id}
            className={`sidebar-nav-item${activePage === item.id ? ' active' : ''}`}
            onClick={() => handleNav(item.id)}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
        
        <div className="text-xs font-bold mt-8 mb-3 px-4 uppercase tracking-widest text-faint">
          Others
        </div>
        <button className="sidebar-nav-item opacity-50 cursor-not-allowed">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" /><line x1="12" y1="14" x2="12" y2="14.01" /><path d="M12 10a2 2 0 1 0-2-2" /></svg>
          Help
        </button>
      </nav>

    </aside>
    </>
  );
}
