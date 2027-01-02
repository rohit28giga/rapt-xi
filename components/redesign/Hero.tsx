import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PRODUCT_URL } from '../../lib/anim';
import { GstHeroPreview } from './ProductPreviews';

interface HeroProps {
  onNavigate: (path: string) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      setError('Enter your work email to book a demo.');
      return;
    }
    if (!EMAIL_RE.test(value)) {
      setError('Enter a valid email address, for example name@firm.com.');
      return;
    }
    setError('');
    try {
      sessionStorage.setItem('rapt-demo-email', value);
    } catch {
      /* storage may be blocked */
    }
    onNavigate('/contact');
  };

  return (
    <section id="hero" className="dot-grid relative border-b border-[var(--line)]">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1fr_1.12fr] lg:gap-10 lg:py-24">
        {/* Left column */}
        <div>
          <h1 className="display text-[clamp(2.7rem,5.1vw,4.15rem)] t-ink">
            Reconcile in
            <br />
            2 seconds,
            <br />
            not 2 weeks.
          </h1>
          <p className="copy mt-6 max-w-lg">
            Powered by deterministic tax calculations. Reconcile financial data, identify
            discrepancies and prepare audit-ready workpapers with confidence.
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-7 max-w-[460px]">
            <label htmlFor="hero-email" className="sr-only">
              Work email
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] p-1.5">
              <input
                id="hero-email"
                type="email"
                autoComplete="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'hero-email-error' : undefined}
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-[0.9rem] t-ink outline-none placeholder:text-[var(--muted-2)]"
              />
              <button type="submit" className="btn-primary shrink-0">
                Book a demo
              </button>
            </div>
            {error && (
              <p id="hero-email-error" role="alert" className="mt-2 text-[0.78rem] t-bad">
                {error}
              </p>
            )}
          </form>

          <div className="mt-5">
            <a
              href={PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-1.5 text-[0.88rem]"
            >
              See how Rapt XI works
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right column */}
        <div className="min-w-0">
          <GstHeroPreview />
        </div>
      </div>
    </section>
  );
};

/* ---------- Integration strip ---------- */

const integrations = [
  { name: 'GSTR-2B', note: 'GST return data' },
  { name: 'Tally Prime', note: 'Accounting export' },
  { name: 'SAP', note: 'Accounting export' },
  { name: 'Zoho Books', note: 'Accounting export' },
];

export const IntegrationStrip: React.FC = () => (
  <section aria-label="Supported integrations and file compatibility" className="border-b border-[var(--line)] bg-[var(--surface)]">
    <div className="mx-auto max-w-[1200px] px-5 py-8 md:px-8 md:py-9">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="shrink-0">
          <p className="mono-label">Works with your data</p>
          <p className="mt-1.5 text-[0.86rem] t-muted">
            Import from returns and accounting exports you already use.
          </p>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-4 md:max-w-[640px]">
          {integrations.map((it) => (
            <div key={it.name} className="card flex flex-col gap-1 px-3.5 py-3">
              <span className="text-[0.9rem] font-semibold tracking-[-0.01em] t-ink">{it.name}</span>
              <span className="mono-label !text-[0.56rem]">{it.note}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-5 text-[0.72rem] t-muted">
        File import compatibility with accounting exports and GST returns. Integration names are
        shown for compatibility only and do not imply an official partnership.
      </p>
    </div>
  </section>
);

export default Hero;
