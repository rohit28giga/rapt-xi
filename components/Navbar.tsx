import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { PRODUCT_URL } from '../lib/anim';

interface NavbarProps {
  onNavigate: (path: string) => void;
  currentRoute?: string;
}

interface MenuItem {
  label: string;
  hint?: string;
  href: string;
}

const productMenu: MenuItem[] = [
  { label: 'GST Reconciliation', href: '#feature-gst-reconciliation' },
  { label: 'TDS Reconciliation', href: '#feature-tds-reconciliation' },
  { label: 'ITR Workpapers', href: '#feature-itr-workpapers' },
  { label: 'Tax Audit — Form 3CD', href: '#feature-tax-audit' },
  { label: 'Schedule III Financials', href: '#feature-schedule-iii' },
  { label: 'Ledger Scrutiny', href: '#feature-ledger-scrutiny' },
  { label: 'Audit-ready Workpapers', href: '#feature-audit-workpapers' },
];

const solutionsMenu: MenuItem[] = [
  { label: 'CA Firms', hint: 'Multiple clients, partners and financial years', href: '#built-for-firms' },
  { label: 'Enterprise Tax Teams', hint: 'Structured review and traceable workpapers', href: '#enterprise-tax-teams' },
];

const resourcesMenu: MenuItem[] = [
  { label: 'Documentation', href: '/resources#documentation' },
  { label: 'FAQs', href: '/resources#faqs' },
  { label: 'Product information', href: '/resources#product' },
  { label: 'Team', href: '/team' },
];

type DropdownKey = 'product' | 'solutions' | 'resources' | null;

export const LogoMark: React.FC<{ size?: number }> = ({ size = 22 }) => (
  <span className="inline-flex items-end gap-[3px]" aria-hidden="true" style={{ height: size }}>
    <span
      className="block rounded-[2px] bg-[var(--accent)]"
      style={{ width: size * 0.3, height: size, transform: 'skewX(-18deg)' }}
    />
    <span
      className="block rounded-[2px] bg-[var(--accent)]"
      style={{ width: size * 0.3, height: size, transform: 'skewX(-18deg)' }}
    />
  </span>
);

const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  );

  useEffect(() => {
    const sync = () => {
      setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    };
    window.addEventListener('rapt-theme-change', sync);
    return () => window.removeEventListener('rapt-theme-change', sync);
  }, []);

  const set = (next: 'light' | 'dark') => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setTheme(next);
    if (next === 'dark') root.dataset.theme = 'dark';
    else delete root.dataset.theme;
    try {
      localStorage.setItem('rapt-theme', next);
    } catch {
      /* storage may be blocked */
    }
    window.dispatchEvent(new Event('rapt-theme-change'));

    // Fade every colour on the page while the theme changes.
    if (!reduce) {
      root.classList.add('theme-switching');
      window.setTimeout(() => root.classList.remove('theme-switching'), 420);
    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === 'dark'}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => set(theme === 'dark' ? 'light' : 'dark')}
      className="theme-toggle"
    >
      <span className="theme-toggle-track">
        <span className={`theme-toggle-thumb${theme === 'dark' ? ' is-dark' : ''}`} aria-hidden="true" />
        <span className={`theme-toggle-side${theme === 'light' ? ' is-active' : ''}`}>
          <Sun className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className={`theme-toggle-side${theme === 'dark' ? ' is-active' : ''}`}>
          <Moon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        </span>
      </span>
    </button>
  );
};

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentRoute = '/' }) => {
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  const isLanding = currentRoute === '/';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [currentRoute]);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);

  const goHome = () => {
    setMobileOpen(false);
    setOpenMenu(null);
    if (currentRoute !== '/') onNavigate('/');
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goItem = (item: MenuItem) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (item.href.startsWith('#')) {
      if (isLanding) {
        document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        onNavigate(`/${item.href}`);
      }
      return;
    }
    onNavigate(item.href);
  };

  const openDropdown = (key: DropdownKey) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };
  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 120);
  };

  const renderDropdown = (key: 'product' | 'solutions' | 'resources', items: MenuItem[]) => (
    <div
      className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
      onMouseEnter={() => openDropdown(key)}
      onMouseLeave={scheduleClose}
    >
      <div className={`nav-dropdown ${key === 'product' || key === 'solutions' ? 'w-[300px]' : 'w-[230px]'}`}>
        {items.map((item, index) => (
          <button
            key={item.label}
            type="button"
            onClick={() => goItem(item)}
            className="nav-dropdown-item"
            style={{ '--i': index } as React.CSSProperties}
          >
            <span className="flex flex-col gap-0.5 text-left">
              <span>{item.label}</span>
              {item.hint && <span className="text-[0.72rem] font-normal text-[var(--muted)]">{item.hint}</span>}
            </span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]">
      <nav
        aria-label="Main"
        className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between gap-3 px-5 md:px-8"
      >
        {/* Left: logo */}
        <button type="button" onClick={goHome} className="flex select-none items-center gap-2.5" aria-label="Rapt XI home">
          <LogoMark size={22} />
          <span className="text-[1.2rem] font-semibold leading-none tracking-[-0.03em] t-ink">Rapt XI</span>
        </button>

        {/* Centre links */}
        <div className="hidden items-center gap-0.5 lg:flex">
          <div className="relative" onMouseEnter={() => openDropdown('product')} onMouseLeave={scheduleClose}>
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={openMenu === 'product'}
              onClick={() => setOpenMenu(openMenu === 'product' ? null : 'product')}
              className="nav-link"
            >
              Product
              <ChevronDown className="nav-chevron h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </button>
            {openMenu === 'product' && renderDropdown('product', productMenu)}
          </div>

          <div className="relative" onMouseEnter={() => openDropdown('solutions')} onMouseLeave={scheduleClose}>
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={openMenu === 'solutions'}
              onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
              className="nav-link"
            >
              Solutions
              <ChevronDown className="nav-chevron h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </button>
            {openMenu === 'solutions' && renderDropdown('solutions', solutionsMenu)}
          </div>

          <div className="relative" onMouseEnter={() => openDropdown('resources')} onMouseLeave={scheduleClose}>
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={openMenu === 'resources'}
              onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
              className="nav-link"
            >
              Resources
              <ChevronDown className="nav-chevron h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </button>
            {openMenu === 'resources' && renderDropdown('resources', resourcesMenu)}
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-1.5 md:gap-3">
          <a
            href={PRODUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link hidden !px-2 sm:inline-flex"
          >
            Sign in
          </a>
          <span className="hidden h-4 w-px bg-[var(--line-strong)] sm:block" aria-hidden="true" />
          <a
            href={PRODUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link hidden !px-2 md:inline-flex"
          >
            See a demo
          </a>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="btn-primary btn-sm hidden sm:inline-flex"
          >
            Book a demo
          </button>
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line-strong)] t-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="mobile-menu max-h-[calc(100vh-104px)] overflow-y-auto border-t border-[var(--line)] bg-[var(--bg)] px-5 py-4 lg:hidden">
          <div className="flex items-center justify-between pb-3">
            <span className="mono-label">Theme</span>
            <ThemeToggle />
          </div>

          <p className="mono-label pb-1 pt-3">Product</p>
          {productMenu.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => goItem(item)}
              className="block w-full rounded-lg px-2 py-2 text-left text-[0.92rem] font-medium t-ink hover:bg-[var(--surface-2)]"
            >
              {item.label}
            </button>
          ))}

          <p className="mono-label pb-1 pt-3">Solutions</p>
          {solutionsMenu.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => goItem(item)}
              className="block w-full rounded-lg px-2 py-2 text-left text-[0.92rem] font-medium t-ink hover:bg-[var(--surface-2)]"
            >
              {item.label}
            </button>
          ))}

          <p className="mono-label pb-1 pt-3">Resources</p>
          {resourcesMenu.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => goItem(item)}
              className="block w-full rounded-lg px-2 py-2 text-left text-[0.92rem] font-medium t-ink hover:bg-[var(--surface-2)]"
            >
              {item.label}
            </button>
          ))}

          <div className="mt-4 flex flex-col gap-2 border-t border-[var(--line)] pt-4">
            <a
              href={PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full"
            >
              See a demo
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('/contact');
              }}
              className="btn-primary w-full"
            >
              Book a demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
