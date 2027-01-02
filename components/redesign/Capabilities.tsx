import React, { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import {
  GstPreview,
  TdsPreview,
  ItrPreview,
  TaxAuditPreview,
  ScheduleIiiPreview,
  LedgerScrutinyPreview,
  InfoRequestPreview,
  WorkpaperPreview,
  ExceptionsPreview,
  RulesTracePreview,
  ClientMgmtPreview,
} from './ProductPreviews';

interface Capability {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  Preview: React.FC;
}

const capabilities: Capability[] = [
  {
    id: 'gst-reconciliation',
    number: '01',
    label: 'GST Reconciliation',
    title: 'Know exactly what matches. And what doesn\u2019t.',
    description: 'Reconcile GSTR-1, GSTR-2B and GSTR-3B against your books, invoice by invoice.',
    highlights: [
      'Sales reconciliation',
      'Input tax credit',
      'Reverse charge',
      'Month-wise reconciliation',
      'Invoice-level differences',
      'Explanation of discrepancies',
    ],
    Preview: GstPreview,
  },
  {
    id: 'tds-reconciliation',
    number: '02',
    label: 'TDS Reconciliation',
    title: 'Catch TDS discrepancies before they become problems.',
    description: 'Compare books, returns and tax records to identify deduction and filing discrepancies.',
    highlights: [
      'Form 26Q and 24Q',
      'Form 26AS',
      'TRACES',
      'Short deductions',
      'Incorrect rates',
      'Late deposits',
      'Filing issues',
      'Interest calculations',
    ],
    Preview: TdsPreview,
  },
  {
    id: 'itr-workpapers',
    number: '03',
    label: 'ITR Workpapers',
    title: 'Turn your trial balance into structured tax workpapers.',
    description: 'Prepare income computations with adjustments, deductions and disallowances linked to their source.',
    highlights: [
      'Income computation',
      'Adjustments',
      'Disallowances',
      'Deductions',
      'Source-linked figures',
    ],
    Preview: ItrPreview,
  },
  {
    id: 'tax-audit',
    number: '04',
    label: 'Tax Audit / Form 3CD',
    title: 'Make every tax audit clause easier to review.',
    description: 'Prepare clause-wise working papers and surface the exceptions requiring auditor attention.',
    highlights: [
      'Clause-wise working papers',
      'Exception identification',
      'Source references',
      'Review-ready information',
    ],
    Preview: TaxAuditPreview,
  },
  {
    id: 'schedule-iii',
    number: '05',
    label: 'Schedule III Financials',
    title: 'From trial balance to financial statements.',
    description: 'Map ledger balances into Schedule III financial statements with structured classifications.',
    highlights: [
      'Balance sheet',
      'Profit and loss',
      'Notes',
      'Ledger classification',
      'Trial balance reconciliation',
    ],
    Preview: ScheduleIiiPreview,
  },
  {
    id: 'ledger-scrutiny',
    number: '06',
    label: 'Ledger Scrutiny',
    title: 'Find unusual entries before they become audit issues.',
    description: 'Review ledger activity and identify entries that deserve closer attention.',
    highlights: [
      'Unusual transactions',
      'Round-figure payments',
      'Cash-limit exceptions',
      'Post-year-end entries',
      'Potential TDS misses',
      'Unusual balances',
      'Risk ratings',
    ],
    Preview: LedgerScrutinyPreview,
  },
  {
    id: 'information-requests',
    number: '07',
    label: 'Information Request List',
    title: 'Know what every client still needs to submit.',
    description: 'Generate and track document requests based on the engagement and audit requirements.',
    highlights: [
      'Client-wise document requests',
      'Required document tracking',
      'Received and pending status',
      'Engagement-specific requirements',
    ],
    Preview: InfoRequestPreview,
  },
  {
    id: 'audit-workpapers',
    number: '08',
    label: 'Audit-ready Workpapers',
    title: 'Every figure connected to its source.',
    description: 'Generate structured Excel workpapers with source-linked calculations and review information.',
    highlights: [
      'Excel exports',
      'Workpaper index',
      'Lead sheets',
      'Sign-off',
      'Exceptions',
      'Source data',
      'Live formulas',
    ],
    Preview: WorkpaperPreview,
  },
  {
    id: 'client-queries',
    number: '09',
    label: 'Exceptions and Client Queries',
    title: 'Turn exceptions into clear next steps.',
    description: 'Identify issues, understand their financial impact and prepare the relevant follow-ups.',
    highlights: [
      'Amount involved',
      'Relevant assertion',
      'Next audit procedure',
      'Vendor follow-ups',
      'Client queries',
    ],
    Preview: ExceptionsPreview,
  },
  {
    id: 'rules-based-accuracy',
    number: '10',
    label: 'Rules-based Accuracy',
    title: 'Deterministic calculations. Traceable decisions.',
    description: 'Calculations are performed through defined rules, while AI assists with suggestions and the CA retains control.',
    highlights: [
      'Consistent calculations',
      'Explainable results',
      'Source traceability',
      'Human review',
      'Recorded decisions',
    ],
    Preview: RulesTracePreview,
  },
  {
    id: 'client-management',
    number: '11',
    label: 'Client and Firm Management',
    title: 'Everything your firm needs to manage engagements.',
    description: 'Organise clients, financial years and audit engagements in one workspace.',
    highlights: [
      'Client management',
      'Financial-year-wise engagements',
      'Firm and partner details',
      'Deleted-client restoration',
      'Usage',
      'Billing',
    ],
    Preview: ClientMgmtPreview,
  },
];

const Capabilities: React.FC = () => {
  const rowRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const rows = rowRefs.current.filter(Boolean) as HTMLElement[];
    if (!rows.length) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reveal each row once when it enters the viewport.
    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window && !reduce) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              observer?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
      );
      rows.forEach((row) => observer?.observe(row));
    } else {
      rows.forEach((row) => row.classList.add('is-in'));
    }

    // Scroll-linked progress: each card rises, settles and becomes active as it
    // crosses the centre of the viewport.
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      let active = -1;
      let minDist = Infinity;

      rows.forEach((row, i) => {
        const rect = row.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;

        const center = rect.top + rect.height / 2;
        const dist = center - vh / 2;
        const range = vh / 2 + rect.height / 2;
        const p = Math.max(-1, Math.min(1, dist / range));

        if (!reduce) {
          row.style.setProperty('--row-y', `${(p * 26).toFixed(2)}px`);
          row.style.setProperty('--row-s', (1 - Math.min(Math.abs(p), 1) * 0.035).toFixed(4));
        }

        const focusDist = Math.abs(center - vh * 0.46);
        if (focusDist < minDist) {
          minDist = focusDist;
          active = i;
        }
      });

      rows.forEach((row, i) => row.classList.toggle('is-active', i === active));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      observer?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="features" className="relative">
      <div className="mx-auto max-w-[1200px] px-5 pt-20 md:px-8 md:pt-28">
        <div className="max-w-2xl">
          <p className="mono-label">Product capabilities</p>
          <h2 className="h2 mt-3 t-ink">One workspace for reconciliation, reporting and audit.</h2>
          <p className="copy mt-4">
            Every capability works on the same client data, with the same rules and the same source
            references.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {capabilities.map((c, i) => {
          const Preview = c.Preview;
          const flipped = i % 2 === 1;
          return (
            <section
              key={c.id}
              id={`feature-${c.id}`}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              className="feature-row grid scroll-mt-24 items-center gap-8 border-t border-[var(--line)] py-14 md:py-20 lg:grid-cols-12 lg:gap-14"
            >
              <div className={`feature-copy min-w-0 lg:col-span-4 ${flipped ? 'lg:order-2' : ''}`}>
                <p className="mono-label flex items-center">
                  <span className="feature-idx-dot" aria-hidden="true" />
                  {c.number} &mdash; {c.label}
                </p>
                <h3 className="mt-4 text-[clamp(1.55rem,2.4vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.03em] t-ink">
                  {c.title}
                </h3>
                <p className="copy mt-4 max-w-md">{c.description}</p>
                <ul className="feature-list mt-6 max-w-md">
                  {c.highlights.map((h) => (
                    <li key={h}>
                      <Check className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`feature-preview min-w-0 lg:col-span-8 ${flipped ? 'lg:order-1' : ''}`}>
                <div className="feature-preview-inner">
                  <Preview />
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
};

export default Capabilities;
