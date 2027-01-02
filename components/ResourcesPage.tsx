import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ResourcesPageProps {
  onNavigate: (path: string) => void;
}

const faqs = [
  {
    q: 'What data does Rapt XI work with?',
    a: 'Rapt XI works with GST returns such as GSTR-1, GSTR-2B and GSTR-3B, TDS returns and Form 26AS, and accounting exports from Tally Prime, SAP and Zoho Books. File import compatibility is supported through accounting exports.',
  },
  {
    q: 'How are calculations performed?',
    a: 'Calculations use defined rules. The same input data produces the same result each time. AI helps with suggestions, but it does not independently decide financial outcomes.',
  },
  {
    q: 'Who reviews exceptions and decisions?',
    a: 'The CA reviews every exception, query and decision. Decisions are recorded in the workpaper so the review trail stays visible.',
  },
  {
    q: 'Can I work with multiple clients and financial years?',
    a: 'Yes. Clients, financial years and engagements are organised in one workspace. You can switch between clients and years from the same account.',
  },
  {
    q: 'What do the workpapers export to?',
    a: 'Workpapers export to Excel with a workpaper index, lead sheets, source-linked formulas and review sign-offs.',
  },
  {
    q: 'How do I book a demo?',
    a: 'Use the Book a demo button on any page and share your firm details. We will contact you to schedule a demonstration.',
  },
];

const ResourcesPage: React.FC<ResourcesPageProps> = ({ onNavigate }) => (
  <main className="relative">
    <div className="mx-auto max-w-[900px] px-5 py-12 md:px-8 md:py-16">
      <p className="mono-label">Resources</p>
      <h1 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.2rem)] t-ink">Documentation and product information</h1>
      <p className="copy mt-4 max-w-2xl">
        Plain answers about Rapt XI: what it does, how the calculations work, and how CA firms use
        it.
      </p>

      {/* Documentation */}
      <section id="documentation" className="mt-14 scroll-mt-24">
        <h2 className="h2 !text-[1.6rem] t-ink">Documentation</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {[
            {
              title: 'Reconciliation basics',
              body: 'Import accounting data and GST returns, run invoice-level reconciliation and review matched, mismatched and missing entries.',
            },
            {
              title: 'Workpaper export',
              body: 'Generate structured Excel workpapers with an index, lead sheets, live formulas and source references for each figure.',
            },
            {
              title: 'Exceptions and queries',
              body: 'Review exceptions with the amount involved, the relevant assertion and a suggested next procedure. Approve client queries before they go out.',
            },
            {
              title: 'Firm setup',
              body: 'Set up your firm, partners, clients and financial-year-wise engagements. Deleted clients can be restored.',
            },
          ].map((d) => (
            <div key={d.title} className="card p-5">
              <h3 className="h3 !text-[1rem] t-ink">{d.title}</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed t-muted">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="mt-14 scroll-mt-24">
        <h2 className="h2 !text-[1.6rem] t-ink">FAQs</h2>
        <div className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {faqs.map((f) => (
            <div key={f.q} className="py-5">
              <h3 className="text-[0.98rem] font-semibold t-ink">{f.q}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed t-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product information */}
      <section id="product" className="mt-14 scroll-mt-24">
        <h2 className="h2 !text-[1.6rem] t-ink">Product information</h2>
        <div className="card mt-5 p-6">
          <ul className="space-y-3">
            {[
              'GST reconciliation across GSTR-1, GSTR-2B and GSTR-3B, invoice by invoice.',
              'TDS reconciliation across books, Form 26Q and 24Q, Form 26AS and TRACES.',
              'ITR workpapers, tax audit (Form 3CD) and Schedule III financial statements.',
              'Ledger scrutiny, information request lists, exceptions and client queries.',
              'Audit-ready Excel workpapers with source-linked figures and sign-off.',
              'Rules-based calculations with recorded, reviewable CA decisions.',
            ].map((line) => (
              <li key={line} className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed t-ink">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 t-muted" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--line)] pt-5">
            <button type="button" onClick={() => onNavigate('/contact')} className="btn-primary">
              Book a demo
            </button>
            <button type="button" onClick={() => onNavigate('/')} className="btn-secondary">
              Back to home
            </button>
          </div>
        </div>
      </section>
    </div>
  </main>
);

export default ResourcesPage;
