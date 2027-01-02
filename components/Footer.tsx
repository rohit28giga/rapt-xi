import React from 'react';
import { LogoMark } from './Navbar';

interface FooterProps {
  onNavigate?: (path: string) => void;
  currentRoute?: string;
}

const footerLinkClass = 'text-left text-[0.86rem] text-[var(--muted)] hover:text-[var(--ink)]';

const Footer: React.FC<FooterProps> = ({ onNavigate, currentRoute = '/' }) => {
  const isLanding = currentRoute === '/';
  const go = (path: string) => {
    if (onNavigate) onNavigate(path);
    else window.location.href = path;
  };

  const onHash = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (isLanding) {
      e.preventDefault();
      document.querySelector(hash)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    } else {
      e.preventDefault();
      go(`/${hash}`);
    }
  };

  const productLinks = [
    { label: 'GST Reconciliation', hash: '#feature-gst-reconciliation' },
    { label: 'TDS Reconciliation', hash: '#feature-tds-reconciliation' },
    { label: 'ITR Workpapers', hash: '#feature-itr-workpapers' },
    { label: 'Tax Audit', hash: '#feature-tax-audit' },
    { label: 'Schedule III', hash: '#feature-schedule-iii' },
    { label: 'Ledger Scrutiny', hash: '#feature-ledger-scrutiny' },
  ];

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <button type="button" onClick={() => go('/')} className="flex select-none items-center gap-2.5" aria-label="Rapt XI home">
              <LogoMark size={20} />
              <span className="text-[1.15rem] font-semibold leading-none tracking-[-0.03em] t-ink">Rapt XI</span>
            </button>
            <p className="mt-4 max-w-xs text-[0.86rem] leading-relaxed t-muted">
              Reconciliation, reporting and audit workpapers for Indian CA firms and enterprise tax teams.
            </p>
            <p className="mono-label mt-5">Bengaluru, India</p>
          </div>

          {/* Product */}
          <div className="md:col-span-2">
            <h4 className="mono-label">Product</h4>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.hash} onClick={(e) => onHash(e, l.hash)} className={footerLinkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="md:col-span-2">
            <h4 className="mono-label">Solutions</h4>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button type="button" onClick={() => go('/#built-for-firms')} className={footerLinkClass}>
                  CA Firms
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('/#enterprise-tax-teams')} className={footerLinkClass}>
                  Enterprise Tax Teams
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="mono-label">Company</h4>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button type="button" onClick={() => go('/team')} className={footerLinkClass}>
                  About
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('/team')} className={footerLinkClass}>
                  Team
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('/contact')} className={footerLinkClass}>
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-2">
            <h4 className="mono-label">Resources</h4>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button type="button" onClick={() => go('/resources#documentation')} className={footerLinkClass}>
                  Documentation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('/resources#faqs')} className={footerLinkClass}>
                  FAQs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('/resources#product')} className={footerLinkClass}>
                  Product information
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--line)] pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-[0.8rem] t-muted">&copy; 2027 Rapt XI. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] t-muted">
            <a href="mailto:solutions@rapt.ai" className="hover:text-[var(--ink)]">
              solutions@rapt.ai
            </a>
            <button type="button" onClick={() => go('/privacy')} className="hover:text-[var(--ink)]">
              Privacy Policy
            </button>
            <button type="button" onClick={() => go('/terms')} className="hover:text-[var(--ink)]">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
