import React, { useRef } from 'react';
import { AlertTriangle, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import SectionFrame from './SectionFrame';
import GstShowcase from '../showcases/GstShowcase';
import { useScene } from '../../lib/anim';

/* ========================================================================== */
/* 01 — GST RECONCILIATION                                                    */
/* ========================================================================== */

export const GstSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, ST, root) => {
    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 50%', scrub: 0.7 },
    });

    tl.fromTo(
      root.querySelectorAll('.gst-source'),
      { y: 18, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.09, duration: 0.3 },
      0,
    )
      .fromTo(
        root.querySelectorAll('.gst-row'),
        { x: -22, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, stagger: 0.12, duration: 0.28 },
        0.12,
      )
      .fromTo(
        root.querySelectorAll('.gst-match-fill'),
        { scaleX: 0 },
        { scaleX: 1, stagger: 0.12, duration: 0.34, ease: 'power2.out' },
        0.26,
      )
      .fromTo(
        root.querySelectorAll('.gst-badge'),
        { scale: 0.7, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, stagger: 0.1, duration: 0.2, ease: 'back.out(2)' },
        0.3,
      )
      .fromTo(
        root.querySelectorAll('.gst-summary'),
        { y: 14, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.22 },
        0.58,
      );
  });

  return (
    <SectionFrame
      ref={rootRef}
      id="gst-reconciliation"
      index="01"
      label="GST reconciliation"
      title="Every GST entry. Accounted for."
      copy="Bring your sales, input tax credit and reverse charge records together. Find mismatches, understand differences and reconcile transactions down to the paisa."
      bullets={[
        'GSTR-1',
        'GSTR-2B',
        'GSTR-3B',
        'Books',
        'Invoice matching',
        'Sales reconciliation',
        'Input tax credit',
        'Reverse charge',
      ]}
    >
      <GstShowcase label="Rapt XI · GST reconciliation" />
    </SectionFrame>
  );
};

/* ========================================================================== */
/* 02 — TDS RECONCILIATION                                                    */
/* ========================================================================== */

interface TdsRow {
  party: string;
  sec: string;
  books: string;
  ret: string;
  diff: string;
  flag: string;
  tone: 'warn' | 'bad';
}

const tdsRows: TdsRow[] = [
  { party: 'Sharma Traders', sec: '194C', books: '₹2,400', ret: '₹2,000', diff: '₹400', flag: 'Short deduction', tone: 'warn' },
  { party: 'Nimbus & Co', sec: '194J', books: '₹8,000', ret: '₹10,000', diff: '₹2,000', flag: 'Incorrect rate', tone: 'bad' },
  { party: 'Orbit Estates', sec: '194I', books: '₹20,000', ret: '₹20,000', diff: '—', flag: 'Late deposit', tone: 'warn' },
  { party: 'Vertex Infra', sec: '194C', books: '₹6,000', ret: '₹6,000', diff: '—', flag: 'Late filing', tone: 'bad' },
];

const tdsColumns = [
  { title: 'Books', sub: 'Deduction as recorded', rows: ['194C · ₹2,400', '194J · ₹8,000', '194I · ₹20,000'] },
  { title: 'Returns', sub: '26Q / 24Q', rows: ['194C · ₹2,000', '194J · ₹10,000', '194I · ₹20,000'] },
  { title: '26AS / TRACES', sub: 'Credits as shown', rows: ['194C · ₹2,000', '194J · ₹8,000', '194I · ₹20,000'] },
];

export const TdsSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, _ST, root) => {
    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 48%', scrub: 0.7 },
    });

    tl.fromTo(
      root.querySelectorAll('.tds-col'),
      { y: 28, scale: 0.94, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, stagger: 0.1, duration: 0.3, ease: 'power2.out' },
      0,
    )
      .fromTo(
        root.querySelectorAll('.tds-pulse'),
        { xPercent: -160, autoAlpha: 0 },
        { xPercent: 260, autoAlpha: 1, stagger: 0.15, duration: 0.42, ease: 'power1.inOut' },
        0.1,
      )
      .fromTo(
        root.querySelectorAll('.tds-row'),
        { x: -20, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, stagger: 0.1, duration: 0.26 },
        0.22,
      )
      .fromTo(
        root.querySelectorAll('.tds-flag'),
        { scale: 0.72, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, stagger: 0.1, duration: 0.2, ease: 'back.out(2)' },
        0.34,
      )
      .fromTo(
        root.querySelectorAll('.tds-chip'),
        { y: 12, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.2 },
        0.6,
      );
  });

  return (
    <SectionFrame
      ref={rootRef}
      id="tds-reconciliation"
      index="02"
      label="TDS reconciliation"
      title="Find the differences. Before they become problems."
      copy="Compare your books, TDS returns and tax records to uncover deduction, deposit and filing discrepancies."
      bullets={[
        '26Q and 24Q',
        '26AS and TRACES',
        'Short deductions',
        'Incorrect rates',
        'Late deposits',
        'Late filings',
        'Interest flags',
        'Section-wise and party-wise exceptions',
      ]}
    >
      <div className="showcase glass">
        <div className="showcase-bar">
          <div className="flex items-center gap-1.5">
            <span className="win-dot" />
            <span className="win-dot" />
            <span className="win-dot" />
          </div>
          <span className="mono-label hidden sm:block">Rapt XI · TDS reconciliation</span>
          <span className="illustrative">Illustrative data</span>
        </div>

        <div className="p-3.5 md:p-6">
          {/* Three columns */}
          <div className="grid grid-cols-3 gap-2 md:gap-3">
            {tdsColumns.map((col, ci) => (
              <div
                key={col.title}
                className={`tds-col rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-2.5 md:p-4 ${
                  ci === 1 ? 'md:translate-y-3' : ''
                }`}
              >
                <div className="text-[0.64rem] font-bold leading-tight t-ink md:text-[0.82rem]">{col.title}</div>
                <div className="mono-label mt-0.5 !text-[0.46rem] md:!text-[0.56rem]">{col.sub}</div>
                <div className="mt-2.5 space-y-1.5">
                  {col.rows.map((r) => (
                    <div
                      key={r}
                      className="rounded-lg border border-[var(--line)] bg-[var(--bg)] px-1.5 py-1.5 text-[0.56rem] font-semibold tabular-nums t-ink md:px-2.5 md:text-[0.72rem]"
                    >
                      {r}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Flow strip: data moving between the three sources */}
          <div className="relative my-4 h-5">
            <div className="absolute inset-x-4 top-1/2 h-px bg-[var(--line-strong)]" />
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="tds-pulse absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_0_4px_rgba(223,255,69,0.22)]"
                style={{ marginLeft: `${14 + i * 22}%` }}
              />
            ))}
          </div>

          {/* Desktop exception table */}
          <div className="hidden overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] md:block">
            <div className="grid grid-cols-[1.25fr_0.55fr_0.75fr_0.75fr_0.7fr_1.15fr] gap-2 border-b border-[var(--line)] px-4 py-2.5">
              {['Party', 'Section', 'Books', 'Return', 'Diff', 'Exception'].map((h, i) => (
                <span key={h} className={`mono-label !text-[0.56rem] ${i > 1 ? 'text-right' : ''}`}>
                  {h}
                </span>
              ))}
            </div>
            {tdsRows.map((r) => (
              <div
                key={r.party}
                className="tds-row grid grid-cols-[1.25fr_0.55fr_0.75fr_0.75fr_0.7fr_1.15fr] items-center gap-2 border-b border-[var(--line)] px-4 py-2.5 last:border-b-0"
              >
                <span className="truncate text-[0.8rem] font-semibold t-ink">{r.party}</span>
                <span className="mono-label !text-[0.6rem]">{r.sec}</span>
                <span className="text-right text-[0.78rem] tabular-nums t-muted">{r.books}</span>
                <span className="text-right text-[0.78rem] tabular-nums t-muted">{r.ret}</span>
                <span className={`text-right text-[0.78rem] font-semibold tabular-nums ${r.diff === '—' ? 't-muted' : 't-bad'}`}>
                  {r.diff}
                </span>
                <span className="flex justify-end">
                  <span className={`tds-flag flag ${r.tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}>
                    <AlertTriangle className="h-3 w-3" />
                    {r.flag}
                  </span>
                </span>
              </div>
            ))}
          </div>

          {/* Mobile exception list */}
          <div className="space-y-2 md:hidden">
            {tdsRows.map((r) => (
              <div
                key={r.party}
                className="tds-row rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[0.8rem] font-semibold t-ink">{r.party}</span>
                  <span className={`tds-flag flag ${r.tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}>
                    <AlertTriangle className="h-3 w-3" />
                    {r.flag}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[0.68rem] tabular-nums t-muted">
                  <span className="mono-label !text-[0.56rem]">{r.sec}</span>
                  <span>Books {r.books}</span>
                  <ArrowRight className="h-3 w-3 opacity-50" />
                  <span>Return {r.ret}</span>
                  {r.diff !== '—' && <span className="font-bold t-bad">Δ {r.diff}</span>}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {['Section-wise', 'Party-wise', 'Interest flags', '26AS vs Books'].map((c) => (
              <span key={c} className="tds-chip chip !py-1.5 !text-[0.66rem]">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
};

/* ========================================================================== */
/* 03 — FINANCIAL REPORTING                                                    */
/* ========================================================================== */

export const ReportingSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, _ST, root) => {
    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 48%', scrub: 0.7 },
    });

    tl.fromTo(
      root.querySelectorAll('.rep-card'),
      { y: 32, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.14, duration: 0.34, ease: 'power2.out' },
      0,
    )
      .fromTo(
        root.querySelectorAll('.rep-step'),
        { x: -16, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, stagger: 0.08, duration: 0.22 },
        0.14,
      )
      .fromTo(
        root.querySelectorAll('.rep-tb-row'),
        { x: -14, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, stagger: 0.07, duration: 0.22 },
        0.34,
      )
      .fromTo(
        root.querySelectorAll('.rep-arrow'),
        { scaleX: 0, autoAlpha: 0 },
        { scaleX: 1, autoAlpha: 1, duration: 0.16, transformOrigin: 'left center' },
        0.48,
      )
      .fromTo(
        root.querySelectorAll('.rep-stmt'),
        { y: 22, scale: 0.92, autoAlpha: 0 },
        { y: 0, scale: 1, autoAlpha: 1, stagger: 0.1, duration: 0.26, ease: 'power2.out' },
        0.54,
      )
      .fromTo(
        root.querySelectorAll('.rep-stamp'),
        { scale: 0.7, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.2, ease: 'back.out(2)' },
        0.78,
      );
  });

  return (
    <SectionFrame
      ref={rootRef}
      id="financial-reporting"
      index="03"
      label="Financial reporting"
      title="From trial balance to financial statements."
      copy="Turn accounting records into structured financial outputs, with every adjustment and classification connected to its source."
      bullets={[
        'Income computation',
        'Adjustments',
        'Disallowances',
        'Deductions',
        'Source-linked calculations',
        'Trial balance mapping',
        'Balance sheet',
        'Profit and loss statement',
        'Notes to accounts',
        'Ledger classification',
      ]}
      note="Illustrative data"
    >
      <div className="grid gap-4">
        {/* ITR workpapers */}
        <div className="rep-card showcase glass">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5">
              <span className="win-dot" />
              <span className="win-dot" />
              <span className="win-dot" />
            </div>
            <span className="mono-label hidden sm:block">Rapt XI · ITR workpapers</span>
            <span className="illustrative">Illustrative data</span>
          </div>

          <div className="p-3.5 md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[0.95rem] font-bold t-ink">ITR workpapers</p>
                <p className="mt-0.5 text-[0.78rem] t-muted">
                  Income computation with source-linked calculations
                </p>
              </div>
              <span className="chip chip-accent !py-1.5 !text-[0.66rem]">
                <Check className="h-3 w-3" />
                Source-linked
              </span>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-[1.05fr_0.95fr]">
              <ul className="space-y-2">
                {['Income computation', 'Adjustments', 'Disallowances', 'Deductions'].map((step) => (
                  <li
                    key={step}
                    className="rep-step flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--chip-bg)] px-3 py-2.5 text-[0.8rem] font-semibold t-ink"
                  >
                    <span className="flex items-center gap-2">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)]">
                        <Check className="h-2.5 w-2.5 text-[#111]" />
                      </span>
                      {step}
                    </span>
                    <span className="mono-label !text-[0.52rem]">Linked</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-4">
                <div>
                  <span className="mono-label !text-[0.56rem]">Income as per computation</span>
                  <p className="mt-2 text-2xl font-extrabold tabular-nums tracking-tight t-ink">₹42,80,000</p>
                </div>
                <div className="mt-4 space-y-1.5 border-t border-[var(--line)] pt-3 text-[0.72rem] t-muted">
                  <p className="flex justify-between">
                    <span>Add: disallowances</span>
                    <span className="font-semibold tabular-nums t-ink">₹3,15,000</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Less: deductions</span>
                    <span className="font-semibold tabular-nums t-ink">₹2,40,000</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Source records linked</span>
                    <span className="font-semibold t-ink">24</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule III */}
        <div className="rep-card showcase glass">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5">
              <span className="win-dot" />
              <span className="win-dot" />
              <span className="win-dot" />
            </div>
            <span className="mono-label hidden sm:block">Rapt XI · Schedule III</span>
            <span className="illustrative">Illustrative data</span>
          </div>

          <div className="p-3.5 md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[0.95rem] font-bold t-ink">Schedule III financials</p>
                <p className="mt-0.5 text-[0.78rem] t-muted">
                  Trial balance mapped to balance sheet, P&amp;L and notes
                </p>
              </div>
              <span className="chip !py-1.5 !text-[0.66rem]">Ledger classification</span>
            </div>

            <div className="mt-4 grid items-stretch gap-3 lg:grid-cols-[0.95fr_auto_1.35fr]">
              {/* Trial balance */}
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3">
                <div className="flex items-center justify-between pb-2">
                  <span className="mono-label !text-[0.54rem]">Trial balance</span>
                  <span className="mono-label !text-[0.54rem]">FY 2025-26</span>
                </div>
                <div className="space-y-1.5">
                  {[
                    ['Share capital & reserves', '₹1,01,00,000'],
                    ['Borrowings & payables', '₹85,40,000'],
                    ['Fixed assets', '₹92,00,000'],
                    ['Current assets', '₹94,40,000'],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="rep-tb-row flex items-center justify-between gap-3 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-2 text-[0.68rem] md:text-[0.74rem]"
                    >
                      <span className="t-muted">{k}</span>
                      <span className="font-semibold tabular-nums t-ink">{v}</span>
                    </div>
                  ))}
                  <div className="rep-tb-row flex items-center justify-between px-2.5 pt-1.5 text-[0.72rem] font-bold t-ink">
                    <span>Total</span>
                    <span className="tabular-nums">₹3,72,80,000</span>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden items-center justify-center lg:flex">
                <ArrowRight className="rep-arrow h-5 w-5 t-muted" />
              </div>

              {/* Statements */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rep-stmt rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.8rem] font-bold t-ink">Balance sheet</span>
                    <ShieldCheck className="h-4 w-4 t-muted" />
                  </div>
                  <div className="mt-3 space-y-1.5 text-[0.7rem]">
                    <p className="flex justify-between gap-2">
                      <span className="t-muted">Equity &amp; liabilities</span>
                      <span className="font-semibold tabular-nums t-ink">₹1,86,40,000</span>
                    </p>
                    <p className="flex justify-between gap-2">
                      <span className="t-muted">Assets</span>
                      <span className="font-semibold tabular-nums t-ink">₹1,86,40,000</span>
                    </p>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[0.62rem] font-bold text-[#111]">
                    <Check className="h-3 w-3" />
                    Balanced
                  </div>
                </div>

                <div className="rep-stmt rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.8rem] font-bold t-ink">Profit &amp; loss</span>
                    <span className="mono-label !text-[0.5rem]">Schedule III</span>
                  </div>
                  <div className="mt-3 space-y-1.5 text-[0.7rem]">
                    <p className="flex justify-between gap-2">
                      <span className="t-muted">Revenue</span>
                      <span className="font-semibold tabular-nums t-ink">₹2,40,00,000</span>
                    </p>
                    <p className="flex justify-between gap-2">
                      <span className="t-muted">Expenses</span>
                      <span className="font-semibold tabular-nums t-ink">₹2,12,00,000</span>
                    </p>
                    <p className="flex justify-between gap-2 border-t border-[var(--line)] pt-1.5">
                      <span className="font-semibold t-ink">Profit</span>
                      <span className="font-bold tabular-nums t-ink">₹28,00,000</span>
                    </p>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-2.5 py-1 text-[0.62rem] font-semibold t-muted">
                    Notes to accounts · linked
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rep-stamp chip chip-accent !py-1.5 !text-[0.68rem]">
                <Check className="h-3.5 w-3.5" />
                Totals reconciled to trial balance
              </span>
              <span className="illustrative">Source-ledger trace available for every line</span>
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
};
