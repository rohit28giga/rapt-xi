import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { PRODUCT_URL, prefersReducedMotion, scrollToHash } from '../lib/anim';
import { scrollToFeature } from '../lib/features';

interface NavbarProps {
  onNavigate: (path: string) => void;
  currentRoute?: string;
}

interface MenuItem {
  label: string;
  href: string;
  kind: 'hash' | 'route' | 'external';
}

const solutionsMenu: MenuItem[] = [
  { label: 'GST reconciliation', href: '#feature-gst-reconciliation', kind: 'hash' },
  { label: 'TDS reconciliation', href: '#feature-tds-reconciliation', kind: 'hash' },
  { label: 'ITR workpapers', href: '#feature-itr-workpapers', kind: 'hash' },
  { label: 'Tax audit', href: '#feature-tax-audit', kind: 'hash' },
  { label: 'Schedule III', href: '#feature-schedule-iii', kind: 'hash' },
  { label: 'Ledger scrutiny', href: '#feature-ledger-scrutiny', kind: 'hash' },
  { label: 'Information requests', href: '#feature-information-requests', kind: 'hash' },
  { label: 'Audit-ready workpapers', href: '#feature-audit-workpapers', kind: 'hash' },
  { label: 'Client queries', href: '#feature-client-queries', kind: 'hash' },
];

const resourcesMenu: MenuItem[] = [
  { label: 'Pricing', href: '#pricing', kind: 'hash' },
  { label: 'Team', href: '/team', kind: 'route' },
];

type DropdownKey = 'solutions' | 'resources' | null;

const linkClass =
  'flex items-center gap-1 rounded-full px-3 py-2 text-[0.86rem] font-medium t-ink opacity-80 transition-all hover:bg-[var(--chip-bg)] hover:opacity-100';

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentRoute = '/' }) => {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  );
  const closeTimer = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const isLanding = currentRoute === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  // Close any open menu when the pointer goes down outside the header.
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

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('rapt-theme', next);
    } catch {
      /* storage may be blocked */
    }
  };

  const goHome = () => {
    setMobileOpen(false);
    if (currentRoute !== '/') {
      onNavigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  const goItem = (item: MenuItem) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (item.kind === 'external') {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (item.kind === 'route') {
      onNavigate(item.href);
      return;
    }
    if (item.href.startsWith('#feature-')) {
      const id = item.href.replace('#feature-', '');
      if (isLanding) {
        scrollToFeature(id, 0);
      } else {
        onNavigate('/');
        scrollToFeature(id, 260);
      }
      return;
    }
    if (isLanding) {
      scrollToHash(item.href, 0);
    } else {
      onNavigate('/');
      scrollToHash(item.href, 260);
    }
  };

  const openDropdown = (key: DropdownKey) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };
  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  };

  const renderDropdown = (key: 'solutions' | 'resources', items: MenuItem[]) => (
    <div
      className="absolute left-1/2 top-full -translate-x-1/2 pt-3"
      onMouseEnter={() => openDropdown(key)}
      onMouseLeave={scheduleClose}
    >
      <div className="glass w-[300px] rounded-[26px] p-2">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => goItem(item)}
            className="flex w-full items-center justify-between gap-3 rounded-[18px] px-3.5 py-2.5 text-left text-[0.84rem] font-medium t-ink transition-colors hover:bg-[var(--surface)]"
          >
            {item.label}
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-0 transition-opacity" />
          </button>
        ))}
      </div>
    </div>
  );

  const themeToggle = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      className="relative flex h-8 w-[62px] shrink-0 items-center justify-between rounded-full border border-[var(--line)] bg-[var(--chip-bg)] px-2.5 transition-colors"
    >
      <span
        className={`absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[var(--ink)] shadow-sm transition-transform duration-300 ${
          theme === 'dark' ? 'translate-x-[28px]' : 'translate-x-[-9px]'
        }`}
        style={{ left: '6px' }}
      />
      <Sun
        className={`relative z-10 h-3.5 w-3.5 transition-colors ${
          theme === 'light' ? 'text-[var(--bg)]' : 'text-[var(--muted)]'
        }`}
      />
      <Moon
        className={`relative z-10 h-3.5 w-3.5 transition-colors ${
          theme === 'dark' ? 'text-[var(--bg)]' : 'text-[var(--muted)]'
        }`}
      />
    </button>
  );

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-[44px] z-50 px-3">
      <nav
        aria-label="Main"
        className={`glass-pill relative mx-auto flex max-w-[1180px] items-center justify-between rounded-full pl-4 pr-2 transition-all duration-500 md:pl-6 md:pr-2.5 ${
          scrolled ? 'py-2' : 'py-2.5 md:py-3'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 md:gap-5">
          <button type="button" onClick={goHome} className="flex select-none items-center gap-2.5" aria-label="Rapt XI home">
            <span className="flex -space-x-1">
              <span className="block h-[18px] w-[5px] rotate-[24deg] rounded-[2px] bg-[var(--accent)]" />
              <span className="block h-[18px] w-[5px] rotate-[24deg] rounded-[2px] bg-[var(--accent)]" />
            </span>
            <span className="text-[1.15rem] font-extrabold leading-none tracking-[-0.035em] t-ink md:text-[1.28rem]">
              Rapt XI
            </span>
          </button>
          <span className="hidden h-6 w-px bg-[var(--line-strong)] md:block" />
        </div>

        {/* Desktop links */}
        <div className="hidden items-center gap-0.5 md:flex">
          <a
            href={PRODUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Product
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
          </a>

          <div className="relative" onMouseEnter={() => openDropdown('solutions')} onMouseLeave={scheduleClose}>
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={openMenu === 'solutions'}
              onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
              className={linkClass}
            >
              Solutions
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${openMenu === 'solutions' ? 'rotate-180' : ''}`}
              />
            </button>
            {openMenu === 'solutions' && renderDropdown('solutions', solutionsMenu)}
          </div>

          <div className="relative" onMouseEnter={() => openDropdown('resources')} onMouseLeave={scheduleClose}>
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={openMenu === 'resources'}
              onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
              className={linkClass}
            >
              Resources
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${openMenu === 'resources' ? 'rotate-180' : ''}`}
              />
            </button>
            {openMenu === 'resources' && renderDropdown('resources', resourcesMenu)}
          </div>

          <button type="button" onClick={() => onNavigate('/team')} className={linkClass}>
            Company
          </button>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 md:gap-2.5">
          <div className="hidden md:block">{themeToggle}</div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="btn-primary hidden !px-5 !py-2.5 !text-[0.82rem] md:inline-flex"
          >
            Book a demo
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] t-ink md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="glass absolute inset-x-0 top-full mt-2 max-h-[calc(100vh-130px)] overflow-y-auto rounded-[26px] p-5 md:hidden">
            <div className="flex items-center justify-between pb-4">
              <span className="mono-label">Theme</span>
              {themeToggle}
            </div>

            <a
              href={PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl px-3 py-3 text-[0.95rem] font-semibold t-ink hover:bg-[var(--surface)]"
            >
              Product <ArrowUpRight className="h-4 w-4 opacity-60" />
            </a>

            <p className="mono-label mt-4 px-3 pb-1">Solutions</p>
            {solutionsMenu.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => goItem(item)}
                className="block w-full rounded-2xl px-3 py-2.5 text-left text-[0.9rem] font-medium t-ink hover:bg-[var(--surface)]"
              >
                {item.label}
              </button>
            ))}

            <p className="mono-label mt-4 px-3 pb-1">Company</p>
            {resourcesMenu.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => goItem(item)}
                className="block w-full rounded-2xl px-3 py-2.5 text-left text-[0.9rem] font-medium t-ink hover:bg-[var(--surface)]"
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('/contact');
              }}
              className="btn-primary mt-5 w-full"
            >
              Book a demo
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
