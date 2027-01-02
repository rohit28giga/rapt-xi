import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PRODUCT_URL } from '../../lib/anim';
import { FirmDashboardPreview } from './ProductPreviews';

interface Props {
  onNavigate: (path: string) => void;
}

/* ---------- How Rapt XI works ---------- */

const steps = [
  {
    number: '01',
    label: 'IMPORT',
    title: 'Bring in your accounting data',
    body: 'Bring in accounting data from Tally, Zoho, SAP or supported accounting exports.',
  },
  {
    number: '02',
    label: 'ANALYSE',
    title: 'Let the rules run',
    body: 'Rapt XI processes the data, performs defined calculations and identifies discrepancies.',
  },
  {
    number: '03',
    label: 'REVIEW AND EXPORT',
    title: 'Review and export',
    body: 'Review exceptions, make decisions and generate structured working papers.',
  },
];

export const HowItWorks: React.FC = () => (
  <section id="how-it-works" className="scroll-mt-24 border-t border-[var(--line)] bg-[var(--surface)]">
    <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
      <div className="max-w-2xl">
        <p className="mono-label">How Rapt XI works</p>
        <h2 className="h2 mt-3 t-ink">Three steps. One structured workflow.</h2>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
        {steps.map((s, i) => (
          <div
            key={s.number}
            className="card flex flex-col p-6 md:p-7"
            data-reveal
            style={{ '--d': `${i * 80}ms` } as React.CSSProperties}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="mono-label">{s.number}</span>
              <span className="mono-label !text-[0.6rem]">{s.label}</span>
            </div>
            <h3 className="h3 mt-6 t-ink">{s.title}</h3>
            <p className="mt-2.5 text-[0.9rem] leading-relaxed t-muted">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Built for professional CA firms ---------- */

const firmPoints = [
  'Managing multiple clients',
  'Handling multiple financial years',
  'Organising engagements',
  'Reducing repetitive reconciliation work',
  'Reviewing exceptions',
  'Preparing audit documentation',
  'Maintaining traceability',
];

export const BuiltForFirms: React.FC = () => (
  <section id="built-for-firms" className="scroll-mt-24 border-t border-[var(--line)]">
    <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-4">
          <p className="mono-label">Built for professional CA firms</p>
          <h2 className="h2 mt-3 t-ink">Built for firms that run many engagements at once.</h2>
          <p className="copy mt-4 max-w-md">
            Keep clients, financial years and audit engagements in one structured workspace, so
            every review starts from the same place.
          </p>
          <ul className="feature-list mt-6 max-w-md">
            {firmPoints.map((p) => (
              <li key={p}>
                <Check className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 lg:col-span-8">
          <FirmDashboardPreview />
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5">
        <div className="card p-6 md:p-7" data-reveal>
          <p className="mono-label">For CA firms</p>
          <h3 className="h3 mt-3 t-ink">Practical mocks for partner-led reviews</h3>
          <p className="mt-2.5 text-[0.9rem] leading-relaxed t-muted">
            Run GST, TDS and tax audit work across every client, with partner sign-off and
            workpapers the review team can follow.
          </p>
        </div>
        <div
          id="enterprise-tax-teams"
          className="card scroll-mt-24 p-6 md:p-7"
          data-reveal
          style={{ '--d': '90ms' } as React.CSSProperties}
        >
          <p className="mono-label">For enterprise tax teams</p>
          <h3 className="h3 mt-3 t-ink">Traceable outputs for in-house tax teams</h3>
          <p className="mt-2.5 text-[0.9rem] leading-relaxed t-muted">
            Give in-house teams a consistent way to reconcile returns, review exceptions and
            prepare documentation with clear source references.
          </p>
        </div>
      </div>
    </div>
  </section>
);

/* ---------- Accuracy and control ---------- */

const controlPoints = [
  'Calculations use defined rules.',
  'Results are repeatable.',
  'AI provides assistance rather than independently deciding financial outcomes.',
  'Every important decision can be reviewed.',
  'Source information remains traceable.',
];

export const AccuracyControl: React.FC<{ Preview: React.FC }> = ({ Preview }) => (
  <section id="accuracy-control" className="scroll-mt-24 border-t border-[var(--line)] bg-[var(--surface)]">
    <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-4" data-reveal>
          <p className="mono-label">Accuracy and control</p>
          <h2 className="h2 mt-3 t-ink">Automation that keeps the CA in control.</h2>
          <p className="copy mt-4 max-w-md">
            Rapt XI separates the calculation from the suggestion. Rules produce the numbers. AI
            helps with the review. The CA makes the decision.
          </p>
          <ul className="feature-list mt-6 max-w-md !grid-cols-1">
            {controlPoints.map((p) => (
              <li key={p}>
                <Check className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 lg:col-span-8" data-reveal style={{ '--d': '90ms' } as React.CSSProperties}>
          <Preview />
        </div>
      </div>
    </div>
  </section>
);

/* ---------- Final CTA ---------- */

export const FinalCTA: React.FC<Props> = ({ onNavigate }) => (
  <section id="final-cta" className="dot-grid scroll-mt-24 border-t border-[var(--line)]">
    <div className="mx-auto max-w-[1200px] px-5 py-20 text-center md:px-8 md:py-28">
      <h2 className="h2 mx-auto max-w-2xl t-ink">
        Spend less time reconciling. More time reviewing.
      </h2>
      <p className="copy mx-auto mt-4 max-w-xl">
        Bring your firm&rsquo;s reconciliation and audit workflows into one structured workspace.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={() => onNavigate('/contact')} className="btn-primary">
          Book a demo
        </button>
        <a href={PRODUCT_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          Explore Rapt XI
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
      <p className="mono-label mt-8 !text-[0.62rem]">Built for Indian CA firms and enterprise tax teams</p>
    </div>
  </section>
);
