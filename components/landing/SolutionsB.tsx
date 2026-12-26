import React, { useRef } from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import SectionFrame from './SectionFrame';
import { useScene } from '../../lib/anim';

/* ========================================================================== */
/* 04 — TAX AUDIT AND LEDGER SCRUTINY                                          */
/* ========================================================================== */

const auditEntries = [
  { date: '14-Apr', v: 'JV-0210', text: 'Opening balance sync', amount: '₹1,20,000' },
  { date: '18-Jun', v: 'CP-0844', text: 'Cash payment above limit', amount: '₹2,50,000', flag: 'Cash-limit flag', tone: 'warn' as const },
  { date: '22-Oct', v: 'CP-1102', text: 'Round-figure payment, no narration', amount: '₹5,00,000', flag: 'Round figure', tone: 'bad' as const },
  { date: '12-Feb', v: 'JV-0133', text: 'Unusual party balance', amount: '₹4,05,000', flag: 'TDS miss?', tone: 'warn' as const },
  { date: '31-Mar', v: 'JV-0291', text: 'Year-end provision', amount: '₹8,00,000' },
  { date: '04-Apr', v: 'JV-0304', text: 'Entry after year-end', amount: '₹75,000', flag: 'Post year-end', tone: 'bad' as const },
];

const auditClauses = [
  { clause: 'Clause 21', risk: 'High', note: '2 exceptions', tone: 'bad' as const, width: '86%' },
  { clause: 'Clause 26', risk: 'Medium', note: '1 exception', tone: 'warn' as const, width: '58%' },
  { clause: 'Clause 34', risk: 'High', note: '3 exceptions', tone: 'bad' as const, width: '92%' },
];

export const AuditSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, _ST, root) => {
    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 48%', scrub: 0.7 },
    });

    tl.fromTo(
      root.querySelectorAll('.audit-row'),
      { y: 18, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.24 },
      0,
    )
      .fromTo(root.querySelector('.audit-beam'), { y: -70, autoAlpha: 0 }, { y: 440, autoAlpha: 1, duration: 1.0 }, 0.06)
      .fromTo(
        root.querySelectorAll('.audit-flag'),
        { scale: 0.7, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, stagger: 0.1, duration: 0.18, ease: 'back.out(2)' },
        0.3,
      )
      .fromTo(
        root.querySelectorAll('.audit-clause'),
        { x: 24, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, stagger: 0.12, duration: 0.26, ease: 'power2.out' },
        0.34,
      )
      .fromTo(
        root.querySelectorAll('.audit-risk'),
        { scaleX: 0 },
        { scaleX: 1, stagger: 0.12, duration: 0.3, ease: 'power2.out' },
        0.46,
      )
      .fromTo(
        root.querySelectorAll('.audit-chip'),
        { y: 10, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.05, duration: 0.16 },
        0.68,
      );
  });

  return (
    <SectionFrame
      ref={rootRef}
      id="tax-audit"
      index="04"
      label="Tax audit & ledger scrutiny"
      title="Know where to look."
      copy="Review clause-wise tax audit workings and identify unusual ledger activity before it gets missed."
      bullets={[
        'Form 3CD clause-wise working papers',
        'Clause-specific exceptions',
        'Unusual entries',
        'Round-figure payments',
        'Cash-limit flags',
        'Entries after year-end',
        'Potential TDS misses',
        'Unusual balances',
        'Risk ratings',
      ]}
    >
      <div className="showcase glass">
        <div className="showcase-bar">
          <div className="flex items-center gap-1.5">
            <span className="win-dot" />
            <span className="win-dot" />
            <span className="win-dot" />
          </div>
          <span className="mono-label hidden sm:block">Rapt XI · Tax audit &amp; ledger scrutiny</span>
          <span className="illustrative">Illustrative data</span>
        </div>

        <div className="p-3.5 md:p-6">
          <div className="grid gap-4 lg:grid-cols-[1.3fr_0.9fr]">
            {/* Ledger entries with scanning beam */}
            <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] px-3.5 py-3 md:px-4">
                <span className="text-[0.8rem] font-bold t-ink">Ledger entries · 13-month view</span>
                <span className="mono-label !text-[0.5rem]">Every entry</span>
              </div>
              <div className="relative overflow-hidden">
                <div
                  className="audit-beam pointer-events-none absolute inset-x-0 top-0 z-10 h-14"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(223,255,69,0) 0%, rgba(223,255,69,0.3) 50%, rgba(223,255,69,0) 100%)',
                  }}
                />
                {auditEntries.map((e) => (
                  <div
                    key={e.v}
                    className="audit-row flex items-start justify-between gap-3 border-b border-[var(--line)] px-3 py-2.5 last:border-b-0 md:px-4"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="mono-label !text-[0.52rem]">{e.date}</span>
                        <span className="text-[0.76rem] font-semibold t-ink md:text-[0.8rem]">{e.text}</span>
                      </div>
                      <div className="mono-label mt-0.5 !text-[0.5rem]">{e.v}</div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className={`text-[0.78rem] font-bold tabular-nums ${e.tone === 'bad' ? 't-bad' : 't-ink'}`}>
                        {e.amount}
                      </span>
                      {e.flag && (
                        <span className={`audit-flag flag ${e.tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}>
                          {e.flag}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clause-wise working papers */}
            <div className="flex flex-col gap-3">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[0.8rem] font-bold t-ink">Form 3CD · clause-wise</span>
                  <span className="mono-label !text-[0.5rem]">Risk rating</span>
                </div>
                <div className="mt-3 space-y-2">
                  {auditClauses.map((c) => (
                    <div key={c.clause} className="audit-clause rounded-xl border border-[var(--line)] bg-[var(--bg)] p-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[0.78rem] font-semibold t-ink">{c.clause}</span>
                        <span className={`flag ${c.tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}>
                          {c.risk} risk
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
                          <div
                            className="audit-risk h-full origin-left rounded-full"
                            style={{
                              width: c.width,
                              background: c.tone === 'bad' ? 'var(--bad)' : 'var(--warn)',
                            }}
                          />
                        </div>
                        <span className="text-[0.62rem] t-muted">{c.note}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-4">
                <span className="mono-label !text-[0.52rem]">What gets surfaced</span>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {[
                    'Unusual entries',
                    'Round-figure payments',
                    'Cash-limit flags',
                    'After year-end',
                    'Potential TDS misses',
                    'Unusual balances',
                  ].map((x) => (
                    <span key={x} className="audit-chip chip !py-1.5 !text-[0.62rem]">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
};

/* ========================================================================== */
/* 05 — AUDIT-READY WORKPAPERS                                                 */
/* ========================================================================== */

const wpRows = [
  ['Sundry Debtors', '18,42,000', "='Trial Balance'!D42", 'Agreed'],
  ['Trade Payables', '36,40,000', "='Trial Balance'!D58", 'Agreed'],
  ['Fixed Assets', '92,00,000', "='Trial Balance'!D71", 'Agreed'],
  ['Cash & Bank', '46,40,000', "='Trial Balance'!D84", 'Agreed'],
];

export const WorkpapersSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, _ST, root) => {
    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 46%', scrub: 0.7 },
    });

    tl.fromTo(
      root.querySelector('.wp-sheet-1'),
      { rotate: -18, x: -48, y: 36, autoAlpha: 0.3 },
      { rotate: -6, x: -12, y: 8, autoAlpha: 1, duration: 0.4, ease: 'power2.out' },
      0,
    )
      .fromTo(
        root.querySelector('.wp-sheet-2'),
        { rotate: 15, x: 42, y: 28, autoAlpha: 0.35 },
        { rotate: 4, x: 10, y: 4, autoAlpha: 1, duration: 0.4, ease: 'power2.out' },
        0.04,
      )
      .fromTo(
        root.querySelector('.wp-sheet-3'),
        { y: 34, scale: 0.92, autoAlpha: 0 },
        { y: 0, scale: 1, autoAlpha: 1, duration: 0.36, ease: 'power2.out' },
        0.1,
      )
      .fromTo(
        root.querySelectorAll('.wp-row'),
        { x: -16, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, stagger: 0.09, duration: 0.22 },
        0.24,
      )
      .fromTo(
        root.querySelector('.wp-formula'),
        { x: -10, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: 0.2 },
        0.3,
      )
      .fromTo(
        root.querySelector('.wp-target'),
        { scale: 0.78, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.22, ease: 'back.out(2)' },
        0.5,
      )
      .fromTo(
        root.querySelector('.wp-source'),
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.26, ease: 'power2.out' },
        0.62,
      );
  });

  return (
    <SectionFrame
      ref={rootRef}
      id="workpapers"
      index="05"
      label="Audit-ready workpapers"
      title="From working papers to work ready."
      copy="Generate organised Excel workpapers with indexed documentation, lead sheets, sign-offs, exceptions and source-linked formulas."
      bullets={['Excel workpapers', 'Indexing', 'Sign-offs', 'Lead sheets', 'Exception lists', 'Source data', 'Live formulas']}
    >
      <div className="showcase glass">
        <div className="showcase-bar">
          <div className="flex items-center gap-1.5">
            <span className="win-dot" />
            <span className="win-dot" />
            <span className="win-dot" />
          </div>
          <span className="mono-label hidden sm:block">Rapt XI · Audit-ready workpapers</span>
          <span className="illustrative">Illustrative data</span>
        </div>

        <div className="p-3.5 md:p-6">
          <div className="grid gap-4 md:grid-cols-[0.78fr_1.35fr]">
            {/* Stacked sheets */}
            <div className="relative min-h-[250px] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-4 md:min-h-[320px]">
              <span className="mono-label !text-[0.52rem]">Document layers</span>
              <div className="absolute inset-x-5 bottom-5 top-12">
                <div className="wp-sheet wp-sheet-1 absolute inset-0 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3 shadow-[var(--shadow-soft)]">
                  <span className="mono-label !text-[0.48rem]">01 · Index</span>
                  <div className="mt-3 space-y-1.5">
                    {[70, 52, 60, 44].map((w, i) => (
                      <div key={i} className="h-1.5 rounded-full bg-[var(--line)]" style={{ width: `${w}%` }} />
                    ))}
                  </div>
                </div>
                <div className="wp-sheet wp-sheet-2 absolute inset-0 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3 shadow-[var(--shadow-soft)]">
                  <span className="mono-label !text-[0.48rem]">02 · Lead sheet</span>
                  <div className="mt-3 space-y-1.5">
                    {[56, 72, 48, 64, 40].map((w, i) => (
                      <div key={i} className="h-1.5 rounded-full bg-[var(--line)]" style={{ width: `${w}%` }} />
                    ))}
                  </div>
                </div>
                <div className="wp-sheet wp-sheet-3 absolute inset-0 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3 shadow-[var(--shadow-soft)]">
                  <div className="flex items-center justify-between">
                    <span className="mono-label !text-[0.48rem]">03 · Workpaper</span>
                    <span className="flag flag-good-soft !px-1.5 !text-[0.5rem]">Signed off</span>
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className="flex justify-between rounded-md px-2 py-1 text-[0.6rem] font-semibold text-[#111]" style={{ background: 'var(--accent)' }}>
                      <span>Sundry Debtors</span>
                      <span className="tabular-nums">18,42,000</span>
                    </div>
                    {[['Trade Payables', '36,40,000'], ['Fixed Assets', '92,00,000'], ['Cash & Bank', '46,40,000']].map(([a, b]) => (
                      <div key={a} className="flex justify-between rounded-md border border-[var(--line)] px-2 py-1 text-[0.6rem] t-muted">
                        <span>{a}</span>
                        <span className="tabular-nums t-ink">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Excel-style workpaper */}
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3 md:p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5">
                  <span className="mono text-[0.62rem] font-bold t-muted">fx</span>
                  <span className="wp-formula mono truncate text-[0.62rem] font-semibold t-ink md:text-[0.68rem]">
                    ='Trial Balance'!D42
                  </span>
                </div>
                <span className="chip chip-accent !py-1.5 !text-[0.62rem]">Live formula</span>
              </div>

              <div className="excel-grid mt-3 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)]">
                <div className="grid grid-cols-[1.35fr_0.8fr_1.15fr_0.6fr] border-b border-[var(--line)] bg-[var(--chip-bg)] px-3 py-1.5">
                  {['Ledger', 'Books', 'Formula', 'Status'].map((h, i) => (
                    <span key={h} className={`mono-label !text-[0.48rem] ${i === 3 ? 'text-right' : ''}`}>
                      {h}
                    </span>
                  ))}
                </div>
                {wpRows.map((r, i) => (
                  <div
                    key={r[0]}
                    className="wp-row grid grid-cols-[1.35fr_0.8fr_1.15fr_0.6fr] items-center border-b border-[var(--line)] px-3 py-2.5 last:border-b-0"
                  >
                    <span className="truncate pr-2 text-[0.66rem] font-semibold t-ink md:text-[0.74rem]">{r[0]}</span>
                    <span className="text-[0.64rem] tabular-nums t-muted md:text-[0.72rem]">{r[1]}</span>
                    <span
                      className={`mono inline-flex w-fit max-w-full truncate rounded-md px-1.5 py-0.5 text-[0.52rem] font-semibold md:text-[0.6rem] ${
                        i === 0 ? 'wp-target bg-[var(--accent)] text-[#111]' : 't-muted'
                      }`}
                    >
                      {r[2]}
                    </span>
                    <span className="flag flag-good-soft justify-self-end !gap-0.5 !px-1.5 !text-[0.5rem] md:!text-[0.56rem]">
                      <Check className="h-2.5 w-2.5" />
                      {r[3]}
                    </span>
                  </div>
                ))}
              </div>

              {/* Source link */}
              <div className="wp-source mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-3">
                <div className="flex items-center gap-2">
                  <span className="mono-label !text-[0.5rem]">Source</span>
                  <span className="text-[0.72rem] font-semibold t-ink">Trial Balance · D42</span>
                </div>
                <div className="relative hidden h-3 min-w-[48px] flex-1 items-center sm:flex">
                  <span className="absolute inset-x-0 border-t border-dashed border-[var(--line-strong)]" />
                  <span className="pulse-dot absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--accent)]" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="mono-label !text-[0.5rem]">Workpaper</span>
                  <span className="text-[0.72rem] font-semibold t-ink">Cell C4 · ₹18,42,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
};

/* ========================================================================== */
/* 06 — EXCEPTIONS AND CLIENT QUERIES                                          */
/* ========================================================================== */

const exceptionCards = [
  {
    priority: 'High',
    assertion: 'Occurrence',
    title: 'Round-figure payment',
    amount: '₹5,00,000',
    next: 'Verify approval, narration and nature of expense.',
    follow: 'Vendor follow-up',
    tone: 'bad' as const,
  },
  {
    priority: 'Medium',
    assertion: 'Cut-off',
    title: 'Entry after year-end',
    amount: '₹75,000',
    next: 'Inspect supporting documents and posting date.',
    follow: 'Client query',
    tone: 'warn' as const,
  },
  {
    priority: 'Medium',
    assertion: 'Compliance',
    title: 'Cash-limit flag',
    amount: '₹2,50,000',
    next: 'Check approvals and payment nature.',
    follow: 'Vendor follow-up',
    tone: 'warn' as const,
  },
];

export const ExceptionsSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, _ST, root) => {
    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 46%', scrub: 0.7 },
    });

    tl.fromTo(
      root.querySelectorAll('.ex-card'),
      { x: -22, y: 12, autoAlpha: 0 },
      { x: 0, y: 0, autoAlpha: 1, stagger: 0.12, duration: 0.28, ease: 'power2.out' },
      0,
    )
      .fromTo(
        root.querySelector('.ex-query'),
        { y: 28, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.3, ease: 'power2.out' },
        0.16,
      )
      .fromTo(
        root.querySelectorAll('.ex-line'),
        { y: 12, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.2 },
        0.36,
      )
      .fromTo(
        root.querySelectorAll('.ex-badge'),
        { scale: 0.72, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, stagger: 0.08, duration: 0.18, ease: 'back.out(2)' },
        0.3,
      )
      .fromTo(
        root.querySelectorAll('.ex-attach'),
        { scale: 0.85, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, stagger: 0.1, duration: 0.2, ease: 'back.out(1.8)' },
        0.68,
      );
  });

  return (
    <SectionFrame
      ref={rootRef}
      id="exceptions"
      index="06"
      label="Exceptions & client queries"
      title="Know what needs attention. Know what to ask."
      copy="Bring exceptions, amounts, audit assertions and next steps together, with client and vendor follow-ups ready to review."
      bullets={[
        'Automatic issue identification',
        'Amounts',
        'Assertions',
        'Suggested next procedures',
        'Vendor follow-ups',
        'Draft client queries',
      ]}
    >
      <div className="showcase glass">
        <div className="showcase-bar">
          <div className="flex items-center gap-1.5">
            <span className="win-dot" />
            <span className="win-dot" />
            <span className="win-dot" />
          </div>
          <span className="mono-label hidden sm:block">Rapt XI · Exceptions &amp; client queries</span>
          <span className="illustrative">Illustrative data</span>
        </div>

        <div className="p-3.5 md:p-6">
          <div className="grid gap-4 md:grid-cols-[1.05fr_0.95fr]">
            {/* Prioritised review */}
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-[0.8rem] font-bold t-ink">Prioritised review</span>
                <span className="mono-label !text-[0.5rem]">3 open exceptions</span>
              </div>
              <div className="space-y-2.5">
                {exceptionCards.map((c) => (
                  <div key={c.title} className="ex-card rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className={`ex-badge flag ${c.tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}>
                          {c.priority}
                        </span>
                        <span className="chip !py-1 !text-[0.6rem]">{c.assertion}</span>
                      </div>
                      <span className={`text-[0.82rem] font-bold tabular-nums ${c.tone === 'bad' ? 't-bad' : 't-ink'}`}>
                        {c.amount}
                      </span>
                    </div>
                    <p className="mt-2 text-[0.84rem] font-bold t-ink">{c.title}</p>
                    <p className="mt-1 text-[0.72rem] leading-relaxed t-muted">
                      <span className="font-semibold t-ink">Next: </span>
                      {c.next}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-[0.66rem] t-muted">Suggested follow-up</span>
                      <span className="chip !py-1 !text-[0.6rem]">{c.follow}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Draft client query */}
            <div className="ex-query flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[0.8rem] font-bold t-ink">Draft client query</span>
                <span className="ex-badge flag flag-warn">Draft</span>
              </div>

              <div className="ex-line mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[var(--line)] pb-2.5 text-[0.68rem] t-muted">
                <span>To: Client</span>
                <span>FY 2025-26</span>
                <span className="mono-label !text-[0.5rem]">Auto-assembled</span>
              </div>

              <p className="ex-line mt-3 text-[0.82rem] font-bold t-ink">
                Query on round-figure payment (CP-1102)
              </p>
              <div className="ex-line mt-2.5 space-y-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 text-[0.74rem] leading-relaxed t-muted">
                <p>We observed a payment of ₹5,00,000 recorded on 22 Oct 2024 without narration.</p>
                <p>
                  Please share the nature of the expense, the approver and the supporting documents.
                </p>
              </div>

              <div className="ex-line mt-3">
                <span className="mono-label !text-[0.5rem]">Suggested next procedure</span>
                <p className="mt-1 text-[0.74rem] leading-relaxed t-ink">
                  Verify occurrence and confirm the vendor balance.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="ex-attach chip !py-1.5 !text-[0.64rem]">CP-1102 · Ledger extract</span>
                <span className="ex-attach chip !py-1.5 !text-[0.64rem]">Vendor follow-up</span>
              </div>

              <div className="mt-auto flex items-start gap-2 pt-4 text-[0.66rem] leading-relaxed t-muted">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Draft only. The CA reviews and approves every query before it is sent.
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
};
