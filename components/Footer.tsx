import React from 'react';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { PRODUCT_URL, scrollToHash } from '../lib/anim';
import { scrollToFeature } from '../lib/features';

interface FooterProps {
  onNavigate?: (path: string) => void;
  currentRoute?: string;
}

const footerLink =
  'text-left text-[var(--muted)] transition-colors hover:text-[var(--ink)]';

const Footer: React.FC<FooterProps> = ({ onNavigate, currentRoute = '/' }) => {
  const isLanding = currentRoute === '/';

  const go = (path: string) => {
    if (onNavigate) onNavigate(path);
    else window.location.href = path;
  };

  const onAnchor = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (isLanding) return;
    e.preventDefault();
    go('/');
    if (hash.startsWith('#feature-')) {
      scrollToFeature(hash.replace('#feature-', ''), 300);
    } else {
      scrollToHash(hash, 260);
    }
  };

  return (
    <footer className="relative z-20 mt-6 border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex select-none items-center gap-2.5">
              <span className="flex -space-x-1">
                <span className="block h-4 w-[5px] rotate-[24deg] rounded-[2px] bg-[var(--accent)]" />
                <span className="block h-4 w-[5px] rotate-[24deg] rounded-[2px] bg-[var(--accent)]" />
              </span>
              <span className="text-[1.25rem] font-extrabold leading-none tracking-[-0.035em] t-ink">
                Rapt XI
              </span>
            </div>
            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed t-muted">
              Transforming the audit workflow into an autonomous, real-time intelligence engine for
              the modern Chartered Accountant.
            </p>
            <span className="chip mt-6 !py-1.5 !text-[0.62rem]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
              NFRA Compliance v3.2
            </span>
          </div>

          {/* Platform */}
          <div className="md:col-span-2">
            <h4 className="mono-label">Platform</h4>
            <ul className="mt-4 space-y-2.5 text-[0.86rem]">
              <li>
                <a href="#feature-gst-reconciliation" onClick={(e) => onAnchor(e, '#feature-gst-reconciliation')} className={footerLink}>
                  GST reconciliation
                </a>
              </li>
              <li>
                <a href="#feature-tds-reconciliation" onClick={(e) => onAnchor(e, '#feature-tds-reconciliation')} className={footerLink}>
                  TDS reconciliation
                </a>
              </li>
              <li>
                <a href="#feature-itr-workpapers" onClick={(e) => onAnchor(e, '#feature-itr-workpapers')} className={footerLink}>
                  ITR workpapers
                </a>
              </li>
              <li>
                <a href="#feature-tax-audit" onClick={(e) => onAnchor(e, '#feature-tax-audit')} className={footerLink}>
                  Tax audit
                </a>
              </li>
              <li>
                <a href="#feature-schedule-iii" onClick={(e) => onAnchor(e, '#feature-schedule-iii')} className={footerLink}>
                  Schedule III
                </a>
              </li>
              <li>
                <a href="#pricing" onClick={(e) => onAnchor(e, '#pricing')} className={footerLink}>
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="mono-label">Company</h4>
            <ul className="mt-4 space-y-2.5 text-[0.86rem]">
              <li>
                <button type="button" onClick={() => go('/team')} className={footerLink}>
                  Team
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('/contact')} className={footerLink}>
                  Contact
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('/contact')} className={footerLink}>
                  Book a demo
                </button>
              </li>
              <li>
                <a href={PRODUCT_URL} target="_blank" rel="noopener noreferrer" className={footerLink}>
                  Product
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="mono-label">Contact</h4>
            <ul className="mt-4 space-y-3 text-[0.86rem] t-muted">
              <li>
                <a href="mailto:solutions@rapt.ai" className={`flex items-center gap-3 ${footerLink}`}>
                  <Mail className="h-4 w-4 shrink-0" />
                  solutions@rapt.ai
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0" />
                Bengaluru, KA, IN
              </li>
              <li className="flex flex-col gap-1.5">
                <span className="mono-label !text-[0.54rem]">Direct support</span>
                <a href="tel:+919632441733" className={`flex items-center gap-3 ${footerLink}`}>
                  <Phone className="h-4 w-4 shrink-0" />
                  +91 96324 41733
                </a>
                <a href="tel:+919739101333" className={`flex items-center gap-3 ${footerLink}`}>
                  <Phone className="h-4 w-4 shrink-0" />
                  +91 97391 01333
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--line)] pt-6 text-[0.62rem] md:flex-row md:items-center md:justify-between">
          <div className="mono-label flex flex-wrap items-center gap-x-4 gap-y-1 !text-[0.56rem]">
            <span>© 2026 RAPT TECHNOLOGIES INC.</span>
            <span className="hidden h-1 w-1 rounded-full bg-[var(--line-strong)] sm:block" />
            <span>ALL RIGHTS RESERVED.</span>
          </div>
          <div className="mono-label flex flex-wrap items-center gap-x-6 gap-y-2 !text-[0.56rem]">
            <button
              type="button"
              onClick={() => go('/admin')}
              className="uppercase tracking-[0.16em] t-muted transition-colors hover:text-[var(--ink)]"
            >
              ADMIN_ACCESS
            </button>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="uppercase tracking-[0.16em] t-muted transition-colors hover:text-[var(--ink)]"
            >
              PRIVACY_PROTOCOL
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="uppercase tracking-[0.16em] t-muted transition-colors hover:text-[var(--ink)]"
            >
              SERVICE_LEVEL_AGREEMENT
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
