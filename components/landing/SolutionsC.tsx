import React, { useRef } from 'react';
import { Check, Database, FileSpreadsheet, FileText, ListChecks, ShieldCheck, Sparkles } from 'lucide-react';
import SectionFrame from './SectionFrame';
import { useScene } from '../../lib/anim';

/* ========================================================================== */
/* 07 — INFORMATION REQUEST LIST                                               */
/* ========================================================================== */

const irlColumns = [
  {
    title: 'Requested',
    tone: 'warn' as const,
    items: ['Bank statements', 'Ledger extract'],
  },
  {
    title: 'Received',
    tone: 'good' as const,
    items: ['GST returns', 'TDS challans', 'Invoices — sample', 'Prior year workpapers'],
  },
  {
    title: 'Pending',
    tone: 'muted' as const,
    items: ['Fixed asset register', 'Loan agreements', 'Vendor confirmations'],
  },
];

const irlToneFlag: Record<'warn' | 'good' | 'muted', string> = {
  warn: 'flag-warn',
  good: 'flag-good',
  muted: 'flag-warn',
};

export const IrlSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, _ST, root) => {
    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 46%', scrub: 0.7 },
    });

    tl.fromTo(root.querySelector('.irl-fill'), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.out' }, 0.05)
      .fromTo(
        root.querySelectorAll('.irl-frag'),
        { y: 16, x: -14, autoAlpha: 0 },
        { y: 0, x: 0, autoAlpha: 1, stagger: 0.08, duration: 0.24 },
        0.12,
      )
      .fromTo(
        root.querySelectorAll('.irl-col'),
        { y: 30, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.12, duration: 0.3, ease: 'power2.out' },
        0.24,
      )
      .fromTo(
        root.querySelectorAll('.irl-item'),
        { x: -14, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, stagger: 0.07, duration: 0.2 },
        0.36,
      )
      .fromTo(
        root.querySelectorAll('.irl-status'),
        { scale: 0.75, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, stagger: 0.07, duration: 0.18, ease: 'back.out(2)' },
        0.46,
      );
  });

  return (
    <SectionFrame
      ref={rootRef}
      id="information-requests"
      index="07"
      label="Information request list"
      title="Get the documents you need. Keep everything moving."
      copy="Generate client-specific document requests and track what has arrived, what is pending and what still needs attention."
      bullets={[
        'Client-specific document requests',
        'Requested documents',
        'Received documents',
        'Pending documents',
        'Progress tracking',
      ]}
    >
      <div className="showcase glass">
        <div className="showcase-bar">
          <div className="flex items-center gap-1.5">
            <span className="win-dot" />
            <span className="win-dot" />
            <span className="win-dot" />
          </div>
          <span className="mono-label hidden sm:block">Rapt XI · Information request list</span>
          <span className="illustrative">Illustrative data</span>
        </div>

        <div className="p-3.5 md:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[0.9rem] font-bold t-ink">Client-specific document requests</p>
              <p className="mt-0.5 text-[0.74rem] t-muted">
                What has arrived, what is pending, what still needs attention.
              </p>
            </div>
            <div className="w-full sm:w-[210px]">
              <div className="mb-1.5 flex justify-between text-[0.66rem] t-muted">
                <span>Documents received</span>
                <span className="font-semibold t-ink">4 of 9</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[var(--line)]">
                <div className="irl-fill h-full w-[44%] origin-left rounded-full bg-[var(--accent)]" />
              </div>
            </div>
          </div>

          {/* Incoming document fragments */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-2xl border border-dashed border-[var(--line-strong)] px-3 py-2.5">
            <span className="mono-label mr-1 shrink-0 !text-[0.5rem]">Incoming</span>
            {['Bank statements', 'Ledger extract', 'GSTR-3B', 'TDS challans'].map((f) => (
              <span key={f} className="irl-frag chip !py-1.5 !text-[0.62rem]">
                <FileText className="h-3 w-3 t-muted" />
                {f}
              </span>
            ))}
          </div>

          {/* Three status columns */}
          <div className="mt-3.5 grid gap-2.5 md:grid-cols-3">
            {irlColumns.map((col) => (
              <div key={col.title} className="irl-col rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3">
                <div className="flex items-center justify-between pb-2">
                  <span className="flex items-center gap-2 text-[0.78rem] font-bold t-ink">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        background:
                          col.tone === 'good'
                            ? 'var(--accent)'
                            : col.tone === 'warn'
                              ? 'var(--warn)'
                              : 'var(--line-strong)',
                      }}
                    />
                    {col.title}
                  </span>
                  <span className="mono-label !text-[0.54rem]">{col.items.length}</span>
                </div>
                <div className="space-y-1.5">
                  {col.items.map((item) => (
                    <div
                      key={item}
                      className="irl-item flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-2.5 py-2"
                    >
                      <span className="truncate text-[0.7rem] font-medium t-ink">{item}</span>
                      {col.tone === 'good' ? (
                        <span className="irl-status flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]">
                          <Check className="h-2.5 w-2.5 text-[#111]" />
                        </span>
                      ) : (
                        <span className={`irl-status flag !px-1.5 !text-[0.52rem] ${irlToneFlag[col.tone]}`}>
                          {col.tone === 'warn' ? 'Awaiting' : 'Pending'}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
};

/* ========================================================================== */
/* 08 — WORKS WITH YOUR BOOKS                                                  */
/* ========================================================================== */

const bookSources = [
  { name: 'Tally', sub: 'Ledger & voucher data', Icon: Database },
  { name: 'Zoho', sub: 'Books data', Icon: FileSpreadsheet },
  { name: 'Accounting exports', sub: 'Files you already have', Icon: FileText },
];

export const BooksSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, _ST, root) => {
    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 46%', scrub: 0.7 },
    });

    tl.fromTo(
      root.querySelectorAll('.book-src'),
      { y: 22, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.26, ease: 'power2.out' },
      0,
    )
      .fromTo(root.querySelector('.book-flow'), { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 0.24 }, 0.16)
      .fromTo(
        root.querySelectorAll('.book-row'),
        { x: -16, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, stagger: 0.08, duration: 0.2 },
        0.24,
      )
      // the two duplicate records converge and disappear
      .fromTo(root.querySelector('.book-dup-a'), { y: 0, autoAlpha: 1 }, { y: 21, autoAlpha: 0, duration: 0.24 }, 0.44)
      .fromTo(root.querySelector('.book-dup-b'), { y: 0, autoAlpha: 1 }, { y: -21, autoAlpha: 0, duration: 0.24 }, 0.44)
      // one merged record remains
      .fromTo(
        root.querySelector('.book-merge'),
        { autoAlpha: 0, scale: 0.95 },
        { autoAlpha: 1, scale: 1, duration: 0.26, ease: 'power2.out' },
        0.6,
      )
      .fromTo(
        root.querySelector('.book-badge'),
        { scale: 0.75, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.2, ease: 'back.out(2)' },
        0.72,
      );
  });

  return (
    <SectionFrame
      ref={rootRef}
      id="books"
      index="08"
      label="Works with your books"
      title="Bring your books. Rapt handles the rest."
      copy="Work with Tally, Zoho and accounting exports. Rapt reads the data inside each file and avoids counting the same information twice."
      bullets={['Tally', 'Zoho', 'Accounting exports']}
      note="Illustrative data · supported sources only"
    >
      <div className="showcase glass">
        <div className="showcase-bar">
          <div className="flex items-center gap-1.5">
            <span className="win-dot" />
            <span className="win-dot" />
            <span className="win-dot" />
          </div>
          <span className="mono-label hidden sm:block">Rapt XI · Works with your books</span>
          <span className="illustrative">Illustrative data</span>
        </div>

        <div className="p-3.5 md:p-6">
          {/* Sources */}
          <div className="grid grid-cols-3 gap-2 md:gap-3">
            {bookSources.map(({ name, sub, Icon }) => (
              <div
                key={name}
                className="book-src flex flex-col gap-2 rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3 md:p-3.5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg)]">
                  <Icon className="h-4 w-4 t-ink" />
                </span>
                <div>
                  <p className="text-[0.74rem] font-bold leading-tight t-ink md:text-[0.82rem]">{name}</p>
                  <p className="mt-0.5 hidden text-[0.66rem] t-muted sm:block">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Flow strip */}
          <div className="relative my-3.5 flex items-center justify-center overflow-hidden rounded-xl border border-dashed border-[var(--line-strong)] px-3 py-2">
            <span className="book-flow absolute inset-0 origin-left bg-gradient-to-r from-transparent via-[rgba(223,255,69,0.35)] to-transparent" />
            <span className="relative mono-label !text-[0.56rem]">Read · Classify · De-duplicate</span>
          </div>

          {/* Unified dataset */}
          <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)]">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] px-3.5 py-2.5">
              <span className="text-[0.76rem] font-bold t-ink">Unified dataset</span>
              <span className="book-badge chip chip-accent !py-1 !text-[0.58rem]">
                <Check className="h-2.5 w-2.5" />
                Duplicates counted once
              </span>
            </div>

            <div className="relative">
              {/* Duplicate records from two sources */}
              <div className="book-row book-dup-a flex items-center justify-between gap-2 border-b border-[var(--line)] px-3.5 py-2.5">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="mono text-[0.72rem] font-bold t-ink">INV-2041</span>
                  <span className="truncate text-[0.7rem] t-muted">Sharma Traders</span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="text-[0.72rem] font-semibold tabular-nums t-ink">₹1,24,000</span>
                  <span className="flag flag-warn !px-1.5 !text-[0.52rem]">Tally</span>
                </span>
              </div>
              <div className="book-row book-dup-b flex items-center justify-between gap-2 border-b border-[var(--line)] px-3.5 py-2.5">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="mono text-[0.72rem] font-bold t-ink">INV-2041</span>
                  <span className="truncate text-[0.7rem] t-muted">Sharma Traders</span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="text-[0.72rem] font-semibold tabular-nums t-ink">₹1,24,000</span>
                  <span className="flag flag-warn !px-1.5 !text-[0.52rem]">Export</span>
                </span>
              </div>

              {/* Merged record */}
              <div
                className="book-merge relative flex items-center justify-between gap-2 border-b border-[var(--line)] px-3.5 py-2.5"
                style={{ background: 'linear-gradient(90deg, rgba(223,255,69,0.55), rgba(223,255,69,0.12) 75%, rgba(223,255,69,0))' }}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="mono text-[0.72rem] font-bold text-[#111]">INV-2041</span>
                  <span className="truncate text-[0.7rem] font-medium text-[#111]">Sharma Traders</span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="text-[0.72rem] font-bold tabular-nums text-[#111]">₹1,24,000</span>
                  <span className="flag bg-[#111] text-[#DFFF45] !px-1.5 !text-[0.52rem]">
                    <Check className="h-2.5 w-2.5" />
                    Merged
                  </span>
                </span>
              </div>

              {/* Remaining unique records */}
              {[
                ['INV-2042', 'Nimbus Logistics', '₹86,500'],
                ['INV-2043', 'Orbit Supplies', '₹2,40,000'],
                ['INV-2044', 'Kaveri Foods', '₹48,200'],
              ].map(([inv, party, amt]) => (
                <div
                  key={inv}
                  className="book-row flex items-center justify-between gap-2 border-b border-[var(--line)] px-3.5 py-2.5 last:border-b-0"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="mono text-[0.72rem] font-bold t-ink">{inv}</span>
                    <span className="truncate text-[0.7rem] t-muted">{party}</span>
                  </span>
                  <span className="shrink-0 text-[0.72rem] font-semibold tabular-nums t-ink">{amt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
};

/* ========================================================================== */
/* 09 — ACCURACY AND PROFESSIONAL CONTROL                                      */
/* ========================================================================== */

const controlPillars = [
  {
    n: '01',
    title: 'Rules',
    line: 'Rules calculate.',
    copy: 'Every calculation follows defined logic. The same input gives the same result.',
    chips: ['Deterministic', 'Consistent'],
    Icon: ListChecks,
    featured: false,
  },
  {
    n: '02',
    title: 'AI assist',
    line: 'AI assists.',
    copy: 'AI helps identify issues and suggests next steps. A suggestion never becomes a decision on its own.',
    chips: ['Identify', 'Suggest'],
    Icon: Sparkles,
    featured: false,
  },
  {
    n: '03',
    title: 'CA review',
    line: 'CAs decide.',
    copy: 'The CA reviews, decides and signs off. Every decision is recorded and traceable to its source.',
    chips: ['Review', 'Record', 'Trace'],
    Icon: ShieldCheck,
    featured: true,
  },
];

export const ControlSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, _ST, root) => {
    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 46%', scrub: 0.7 },
    });

    tl.fromTo(
      root.querySelectorAll('.ctl-pillar'),
      { y: 38, scale: 0.93, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, stagger: 0.14, duration: 0.34, ease: 'power2.out' },
      0,
    )
      .fromTo(
        root.querySelectorAll('.ctl-link'),
        { scaleX: 0, autoAlpha: 0 },
        { scaleX: 1, autoAlpha: 1, stagger: 0.1, duration: 0.2, transformOrigin: 'left center' },
        0.4,
      )
      .fromTo(
        root.querySelectorAll('.ctl-node'),
        { scale: 0 },
        { scale: 1, stagger: 0.1, duration: 0.24, ease: 'back.out(2)' },
        0.46,
      )
      .fromTo(
        root.querySelectorAll('.ctl-step'),
        { x: -10, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, stagger: 0.08, duration: 0.18 },
        0.56,
      )
      .fromTo(
        root.querySelector('.ctl-merge'),
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.28, ease: 'power2.out' },
        0.66,
      );
  });

  return (
    <SectionFrame
      ref={rootRef}
      id="control"
      index="09"
      label="Accuracy & professional control"
      title="Rules calculate. AI assists. CAs decide."
      copy="Every calculation follows defined logic. AI helps identify and suggest. The CA remains in control, with decisions recorded and work traceable."
      bullets={[
        'Deterministic calculations',
        'Consistent results',
        'AI-assisted suggestions',
        'Professional review',
        'Recorded decisions',
        'Source traceability',
      ]}
    >
      <div className="showcase glass">
        <div className="showcase-bar">
          <div className="flex items-center gap-1.5">
            <span className="win-dot" />
            <span className="win-dot" />
            <span className="win-dot" />
          </div>
          <span className="mono-label hidden sm:block">Rapt XI · Accuracy &amp; control</span>
          <span className="illustrative">Illustrative data</span>
        </div>

        <div className="p-3.5 md:p-6">
          <div className="grid items-stretch gap-3 md:grid-cols-[1fr_18px_1fr_18px_1fr]">
            {controlPillars.map((p, i) => (
              <React.Fragment key={p.n}>
                {i > 0 && (
                  <div className="relative hidden items-center justify-center md:flex" aria-hidden="true">
                    <span className="ctl-link h-px w-full bg-[var(--line-strong)]" />
                    <span className="ctl-node absolute h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_0_4px_rgba(223,255,69,0.25)]" />
                  </div>
                )}
                <div
                  className={`ctl-pillar relative flex flex-col rounded-2xl border p-4 ${
                    p.featured
                      ? 'border-[rgba(17,17,17,0.1)] bg-[linear-gradient(160deg,#1a1d19,#0d0f0d)] text-white shadow-[var(--shadow-soft)]'
                      : 'border-[var(--line)] bg-[var(--chip-bg)]'
                  }`}
                >
                  {p.featured && (
                    <span
                      className="absolute inset-x-5 top-0 h-[3px] rounded-b-full"
                      style={{ background: 'var(--accent)' }}
                    />
                  )}
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                        p.featured
                          ? 'border-white/15 bg-white/10'
                          : 'border-[var(--line)] bg-[var(--bg)]'
                      }`}
                    >
                      <p.Icon className={`h-4 w-4 ${p.featured ? 'text-[#DFFF45]' : 't-ink'}`} />
                    </span>
                    <span
                      className={`mono-label !text-[0.56rem] ${p.featured ? '!text-white/50' : ''}`}
                    >
                      {p.n} · {p.title}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 text-[1.25rem] font-extrabold tracking-tight ${
                      p.featured ? 'text-white' : 't-ink'
                    }`}
                  >
                    {p.line}
                  </h3>
                  <p
                    className={`mt-2 text-[0.78rem] leading-relaxed ${
                      p.featured ? 'text-white/65' : 't-muted'
                    }`}
                  >
                    {p.copy}
                  </p>

                  {/* Mini visual per pillar */}
                  <div className="mt-4 space-y-1.5">
                    {p.n === '01' &&
                      ['Same rules', 'Same result'].map((s) => (
                        <div
                          key={s}
                          className="ctl-step flex items-center justify-between rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-[0.66rem] font-semibold t-ink"
                        >
                          {s}
                          <Check className="h-3 w-3 t-muted" />
                        </div>
                      ))}
                    {p.n === '02' &&
                      ['Flag: round-figure payment', 'Suggest: draft vendor query'].map((s) => (
                        <div
                          key={s}
                          className="ctl-step rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-[0.64rem] t-muted"
                        >
                          {s}
                        </div>
                      ))}
                    {p.n === '03' &&
                      ['Prepared', 'Reviewed by CA', 'Signed off'].map((s) => (
                        <div
                          key={s}
                          className="ctl-step flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[0.66rem] font-semibold text-white/90"
                        >
                          {s}
                          <Check className="h-3 w-3 text-[#DFFF45]" />
                        </div>
                      ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.chips.map((c) => (
                      <span
                        key={c}
                        className={`chip !py-1 !text-[0.58rem] ${p.featured ? '!border-white/15 !bg-white/10 !text-white' : ''}`}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>

          <div className="ctl-merge mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] px-4 py-3">
            <p className="text-[0.78rem] font-semibold t-ink">
              One coordinated workflow. Automation stays under professional judgement.
            </p>
            <span className="chip chip-accent !py-1.5 !text-[0.62rem]">
              <ShieldCheck className="h-3 w-3" />
              Decisions recorded · work traceable
            </span>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
};
