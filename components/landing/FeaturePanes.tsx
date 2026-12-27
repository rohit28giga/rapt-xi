import React from 'react';
import { AlertTriangle, ArrowRight, Check, Database, FileSpreadsheet, FileText, ShieldCheck } from 'lucide-react';
import GstShowcase from '../showcases/GstShowcase';

/* ---------- 02 TDS ---------- */
const tdsRows = [
  { party: 'Sharma Traders', sec: '194C', books: '₹2,400', ret: '₹2,000', diff: '₹400', flag: 'Short deduction', tone: 'warn' as const },
  { party: 'Nimbus & Co', sec: '194J', books: '₹8,000', ret: '₹10,000', diff: '₹2,000', flag: 'Incorrect rate', tone: 'bad' as const },
  { party: 'Orbit Estates', sec: '194I', books: '₹20,000', ret: '₹20,000', diff: '—', flag: 'Late deposit', tone: 'warn' as const },
  { party: 'Vertex Infra', sec: '194C', books: '₹6,000', ret: '₹6,000', diff: '—', flag: 'Late filing', tone: 'bad' as const },
];
const tdsColumns = [
  { title: 'Books', sub: 'Deduction as recorded', rows: ['194C · ₹2,400', '194J · ₹8,000', '194I · ₹20,000'] },
  { title: 'Returns', sub: '26Q / 24Q', rows: ['194C · ₹2,000', '194J · ₹10,000', '194I · ₹20,000'] },
  { title: '26AS / TRACES', sub: 'Credits as shown', rows: ['194C · ₹2,000', '194J · ₹8,000', '194I · ₹20,000'] },
];

/* ---------- 04 Tax audit ---------- */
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

/* ---------- 05 Workpapers ---------- */
const wpRows = [
  ['Sundry Debtors', '18,42,000', "='Trial Balance'!D42", 'Agreed'],
  ['Trade Payables', '36,40,000', "='Trial Balance'!D58", 'Agreed'],
  ['Fixed Assets', '92,00,000', "='Trial Balance'!D71", 'Agreed'],
  ['Cash & Bank', '46,40,000', "='Trial Balance'!D84", 'Agreed'],
];

/* ---------- 06 Exceptions ---------- */
const exceptionCards = [
  { priority: 'High', assertion: 'Occurrence', title: 'Round-figure payment', amount: '₹5,00,000', next: 'Verify approval, narration and nature of expense.', follow: 'Vendor follow-up', tone: 'bad' as const },
  { priority: 'Medium', assertion: 'Cut-off', title: 'Entry after year-end', amount: '₹75,000', next: 'Inspect supporting documents and posting date.', follow: 'Client query', tone: 'warn' as const },
  { priority: 'Medium', assertion: 'Compliance', title: 'Cash-limit flag', amount: '₹2,50,000', next: 'Check approvals and payment nature.', follow: 'Vendor follow-up', tone: 'warn' as const },
];

/* ---------- 07 IRL ---------- */
const irlColumns = [
  { title: 'Requested', tone: 'warn' as const, items: ['Bank statements', 'Ledger extract'] },
  { title: 'Received', tone: 'good' as const, items: ['GST returns', 'TDS challans', 'Invoices — sample', 'Prior year workpapers'] },
  { title: 'Pending', tone: 'muted' as const, items: ['Fixed asset register', 'Loan agreements', 'Vendor confirmations'] },
];
const irlToneFlag: Record<'warn' | 'good' | 'muted', string> = { warn: 'flag-warn', good: 'flag-good', muted: 'flag-warn' };

/* ---------- 08 Books ---------- */
const bookSources = [
  { name: 'Tally', sub: 'Ledger & voucher data' },
  { name: 'Zoho', sub: 'Books data' },
  { name: 'Accounting exports', sub: 'Files you already have' },
];

export const FeaturePanes: React.FC = () => {
  return (
    <>
      {/* 01 GST */}
      <div className="fj-pane" data-index="0">
        <div className="showcase glass">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5"><span className="win-dot" /><span className="win-dot" /><span className="win-dot" /></div>
            <span className="mono-label hidden sm:block">Rapt XI · GST reconciliation</span>
            <span className="illustrative">Illustrative data</span>
          </div>
          <div className="p-3.5 md:p-6">
            <GstShowcase label="Rapt XI · GST reconciliation" />
          </div>
        </div>
      </div>

      {/* 02 TDS */}
      <div className="fj-pane" data-index="1">
        <div className="showcase glass">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5"><span className="win-dot" /><span className="win-dot" /><span className="win-dot" /></div>
            <span className="mono-label hidden sm:block">Rapt XI · TDS reconciliation</span>
            <span className="illustrative">Illustrative data</span>
          </div>
          <div className="p-3.5 md:p-6">
            <div className="grid grid-cols-3 gap-2 md:gap-3">
              {tdsColumns.map((col, ci) => (
                <div key={col.title} className={`tds-col rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-2.5 md:p-4 ${ci === 1 ? 'md:translate-y-3' : ''}`}>
                  <div className="text-[0.64rem] font-bold leading-tight t-ink md:text-[0.82rem]">{col.title}</div>
                  <div className="mono-label mt-0.5 !text-[0.46rem] md:!text-[0.56rem]">{col.sub}</div>
                  <div className="mt-2.5 space-y-1.5">
                    {col.rows.map((r) => (
                      <div key={r} className="rounded-lg border border-[var(--line)] bg-[var(--bg)] px-1.5 py-1.5 text-[0.56rem] font-semibold tabular-nums t-ink md:px-2.5 md:text-[0.72rem]">{r}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="relative my-4 h-5">
              <div className="absolute inset-x-4 top-1/2 h-px bg-[var(--line-strong)]" />
              {[0, 1, 2].map((i) => (
                <span key={i} className="tds-pulse absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_0_4px_rgba(223,255,69,0.22)]" style={{ marginLeft: `${14 + i * 22}%` }} />
              ))}
            </div>
            <div className="hidden overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] md:block">
              <div className="grid grid-cols-[1.25fr_0.55fr_0.75fr_0.75fr_0.7fr_1.15fr] gap-2 border-b border-[var(--line)] px-4 py-2.5">
                {['Party', 'Section', 'Books', 'Return', 'Diff', 'Exception'].map((h, i) => (
                  <span key={h} className={`mono-label !text-[0.56rem] ${i > 1 ? 'text-right' : ''}`}>{h}</span>
                ))}
              </div>
              {tdsRows.map((r) => (
                <div key={r.party} className="tds-row grid grid-cols-[1.25fr_0.55fr_0.75fr_0.75fr_0.7fr_1.15fr] items-center gap-2 border-b border-[var(--line)] px-4 py-2.5 last:border-b-0">
                  <span className="truncate text-[0.8rem] font-semibold t-ink">{r.party}</span>
                  <span className="mono-label !text-[0.6rem]">{r.sec}</span>
                  <span className="text-right text-[0.78rem] tabular-nums t-muted">{r.books}</span>
                  <span className="text-right text-[0.78rem] tabular-nums t-muted">{r.ret}</span>
                  <span className={`text-right text-[0.78rem] font-semibold tabular-nums ${r.diff === '—' ? 't-muted' : 't-bad'}`}>{r.diff}</span>
                  <span className="flex justify-end">
                    <span className={`tds-flag flag ${r.tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}>
                      <AlertTriangle className="h-3 w-3" />{r.flag}
                    </span>
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-2 md:hidden">
              {tdsRows.map((r) => (
                <div key={r.party} className="tds-row rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.8rem] font-semibold t-ink">{r.party}</span>
                    <span className={`tds-flag flag ${r.tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}><AlertTriangle className="h-3 w-3" />{r.flag}</span>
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
                <span key={c} className="tds-chip chip !py-1.5 !text-[0.66rem]">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 03 ITR workpapers */}
      <div className="fj-pane" data-index="2">
        <div className="showcase glass">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5"><span className="win-dot" /><span className="win-dot" /><span className="win-dot" /></div>
            <span className="mono-label hidden sm:block">Rapt XI · ITR workpapers</span>
            <span className="illustrative">Illustrative data</span>
          </div>
          <div className="p-3.5 md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[0.95rem] font-bold t-ink">ITR workpapers</p>
                <p className="mt-0.5 text-[0.78rem] t-muted">Income computation with source-linked calculations</p>
              </div>
              <span className="chip chip-accent !py-1.5 !text-[0.66rem]"><Check className="h-3 w-3" />Source-linked</span>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-[1.05fr_0.95fr]">
              <ul className="space-y-2">
                {['Income computation', 'Adjustments', 'Disallowances', 'Deductions'].map((step) => (
                  <li key={step} className="rep-step flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--chip-bg)] px-3 py-2.5 text-[0.8rem] font-semibold t-ink">
                    <span className="flex items-center gap-2">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)]"><Check className="h-2.5 w-2.5 text-[#111]" /></span>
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
                  <p className="flex justify-between"><span>Add: disallowances</span><span className="font-semibold tabular-nums t-ink">₹3,15,000</span></p>
                  <p className="flex justify-between"><span>Less: deductions</span><span className="font-semibold tabular-nums t-ink">₹2,40,000</span></p>
                  <p className="flex justify-between"><span>Source records linked</span><span className="font-semibold t-ink">24</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 04 Tax audit (clause-wise Form 3CD) */}
      <div className="fj-pane" data-index="3">
        <div className="showcase glass">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5"><span className="win-dot" /><span className="win-dot" /><span className="win-dot" /></div>
            <span className="mono-label hidden sm:block">Rapt XI · Tax audit · Form 3CD</span>
            <span className="illustrative">Illustrative data</span>
          </div>
          <div className="p-3.5 md:p-6">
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
                      <span className={`flag ${c.tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}>{c.risk} risk</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
                        <div className="audit-risk h-full origin-left rounded-full" style={{ width: c.width, background: c.tone === 'bad' ? 'var(--bad)' : 'var(--warn)' }} />
                      </div>
                      <span className="text-[0.62rem] t-muted">{c.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['Clause 21', 'Clause 26', 'Clause 34', 'Clause-wise workings'].map((x) => (
                <span key={x} className="audit-chip chip !py-1.5 !text-[0.62rem]">{x}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 05 Schedule III */}
      <div className="fj-pane" data-index="4">
        <div className="showcase glass">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5"><span className="win-dot" /><span className="win-dot" /><span className="win-dot" /></div>
            <span className="mono-label hidden sm:block">Rapt XI · Schedule III</span>
            <span className="illustrative">Illustrative data</span>
          </div>
          <div className="p-3.5 md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[0.95rem] font-bold t-ink">Schedule III financials</p>
                <p className="mt-0.5 text-[0.78rem] t-muted">Trial balance mapped to balance sheet, P&amp;L and notes</p>
              </div>
              <span className="chip !py-1.5 !text-[0.66rem]">Ledger classification</span>
            </div>
            <div className="mt-4 grid items-stretch gap-3 lg:grid-cols-[0.95fr_auto_1.35fr]">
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
                    <div key={k} className="rep-tb-row flex items-center justify-between gap-3 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-2 text-[0.68rem] md:text-[0.74rem]">
                      <span className="t-muted">{k}</span>
                      <span className="font-semibold tabular-nums t-ink">{v}</span>
                    </div>
                  ))}
                  <div className="rep-tb-row flex items-center justify-between px-2.5 pt-1.5 text-[0.72rem] font-bold t-ink">
                    <span>Total</span><span className="tabular-nums">₹3,72,80,000</span>
                  </div>
                </div>
              </div>
              <div className="hidden items-center justify-center lg:flex">
                <ArrowRight className="rep-arrow h-5 w-5 t-muted" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rep-stmt rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.8rem] font-bold t-ink">Balance sheet</span>
                    <ShieldCheck className="h-4 w-4 t-muted" />
                  </div>
                  <div className="mt-3 space-y-1.5 text-[0.7rem]">
                    <p className="flex justify-between gap-2"><span className="t-muted">Equity &amp; liabilities</span><span className="font-semibold tabular-nums t-ink">₹1,86,40,000</span></p>
                    <p className="flex justify-between gap-2"><span className="t-muted">Assets</span><span className="font-semibold tabular-nums t-ink">₹1,86,40,000</span></p>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[0.62rem] font-bold text-[#111]"><Check className="h-3 w-3" />Balanced</div>
                </div>
                <div className="rep-stmt rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.8rem] font-bold t-ink">Profit &amp; loss</span>
                    <span className="mono-label !text-[0.5rem]">Schedule III</span>
                  </div>
                  <div className="mt-3 space-y-1.5 text-[0.7rem]">
                    <p className="flex justify-between gap-2"><span className="t-muted">Revenue</span><span className="font-semibold tabular-nums t-ink">₹2,40,00,000</span></p>
                    <p className="flex justify-between gap-2"><span className="t-muted">Expenses</span><span className="font-semibold tabular-nums t-ink">₹2,12,00,000</span></p>
                    <p className="flex justify-between gap-2 border-t border-[var(--line)] pt-1.5"><span className="font-semibold t-ink">Profit</span><span className="font-bold tabular-nums t-ink">₹28,00,000</span></p>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-2.5 py-1 text-[0.62rem] font-semibold t-muted">Notes to accounts · linked</div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rep-stamp chip chip-accent !py-1.5 !text-[0.68rem]"><Check className="h-3.5 w-3.5" />Totals reconciled to trial balance</span>
              <span className="illustrative">Source-ledger trace available for every line</span>
            </div>
          </div>
        </div>
      </div>

      {/* 06 Ledger scrutiny */}
      <div className="fj-pane" data-index="5">
        <div className="showcase glass">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5"><span className="win-dot" /><span className="win-dot" /><span className="win-dot" /></div>
            <span className="mono-label hidden sm:block">Rapt XI · Ledger scrutiny</span>
            <span className="illustrative">Illustrative data</span>
          </div>
          <div className="p-3.5 md:p-6">
            <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] px-3.5 py-3 md:px-4">
                <span className="text-[0.8rem] font-bold t-ink">Ledger entries · 13-month view</span>
                <span className="mono-label !text-[0.5rem]">Every entry</span>
              </div>
              <div className="relative overflow-hidden">
                <div className="audit-beam pointer-events-none absolute inset-x-0 top-0 z-10 h-14" style={{ background: 'linear-gradient(180deg, rgba(223,255,69,0) 0%, rgba(223,255,69,0.3) 50%, rgba(223,255,69,0) 100%)' }} />
                {auditEntries.map((e) => (
                  <div key={e.v} className="audit-row flex items-start justify-between gap-3 border-b border-[var(--line)] px-3 py-2.5 last:border-b-0 md:px-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="mono-label !text-[0.52rem]">{e.date}</span>
                        <span className="text-[0.76rem] font-semibold t-ink md:text-[0.8rem]">{e.text}</span>
                      </div>
                      <div className="mono-label mt-0.5 !text-[0.5rem]">{e.v}</div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className={`text-[0.78rem] font-bold tabular-nums ${e.tone === 'bad' ? 't-bad' : 't-ink'}`}>{e.amount}</span>
                      {e.flag && <span className={`audit-flag flag ${e.tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}>{e.flag}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 07 Information requests */}
      <div className="fj-pane" data-index="6">
        <div className="showcase glass">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5"><span className="win-dot" /><span className="win-dot" /><span className="win-dot" /></div>
            <span className="mono-label hidden sm:block">Rapt XI · Information request list</span>
            <span className="illustrative">Illustrative data</span>
          </div>
          <div className="p-3.5 md:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[0.9rem] font-bold t-ink">Client-specific document requests</p>
                <p className="mt-0.5 text-[0.74rem] t-muted">What has arrived, what is pending, what still needs attention.</p>
              </div>
              <div className="w-full sm:w-[210px]">
                <div className="mb-1.5 flex justify-between text-[0.66rem] t-muted"><span>Documents received</span><span className="font-semibold t-ink">4 of 9</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-[var(--line)]">
                  <div className="irl-fill h-full w-[44%] origin-left rounded-full bg-[var(--accent)]" />
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-2xl border border-dashed border-[var(--line-strong)] px-3 py-2.5">
              <span className="mono-label mr-1 shrink-0 !text-[0.5rem]">Incoming</span>
              {['Bank statements', 'Ledger extract', 'GSTR-3B', 'TDS challans'].map((f) => (
                <span key={f} className="irl-frag chip !py-1.5 !text-[0.62rem]"><FileText className="h-3 w-3 t-muted" />{f}</span>
              ))}
            </div>
            <div className="mt-3.5 grid gap-2.5 md:grid-cols-3">
              {irlColumns.map((col) => (
                <div key={col.title} className="irl-col rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3">
                  <div className="flex items-center justify-between pb-2">
                    <span className="flex items-center gap-2 text-[0.78rem] font-bold t-ink">
                      <span className="h-2 w-2 rounded-full" style={{ background: col.tone === 'good' ? 'var(--accent)' : col.tone === 'warn' ? 'var(--warn)' : 'var(--line-strong)' }} />
                      {col.title}
                    </span>
                    <span className="mono-label !text-[0.54rem]">{col.items.length}</span>
                  </div>
                  <div className="space-y-1.5">
                    {col.items.map((item) => (
                      <div key={item} className="irl-item flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-2.5 py-2">
                        <span className="truncate text-[0.7rem] font-medium t-ink">{item}</span>
                        {col.tone === 'good' ? (
                          <span className="irl-status flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]"><Check className="h-2.5 w-2.5 text-[#111]" /></span>
                        ) : (
                          <span className={`irl-status flag !px-1.5 !text-[0.52rem] ${irlToneFlag[col.tone]}`}>{col.tone === 'warn' ? 'Awaiting' : 'Pending'}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 08 Audit-ready workpapers */}
      <div className="fj-pane" data-index="7">
        <div className="showcase glass">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5"><span className="win-dot" /><span className="win-dot" /><span className="win-dot" /></div>
            <span className="mono-label hidden sm:block">Rapt XI · Audit-ready workpapers</span>
            <span className="illustrative">Illustrative data</span>
          </div>
          <div className="p-3.5 md:p-6">
            <div className="grid gap-4 md:grid-cols-[0.78fr_1.35fr]">
              <div className="relative min-h-[250px] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-4 md:min-h-[320px]">
                <span className="mono-label !text-[0.52rem]">Document layers</span>
                <div className="absolute inset-x-5 bottom-5 top-12">
                  <div className="wp-sheet wp-sheet-1 absolute inset-0 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3 shadow-[var(--shadow-soft)]">
                    <span className="mono-label !text-[0.48rem]">01 · Index</span>
                    <div className="mt-3 space-y-1.5">{[70, 52, 60, 44].map((w, i) => <div key={i} className="h-1.5 rounded-full bg-[var(--line)]" style={{ width: `${w}%` }} />)}</div>
                  </div>
                  <div className="wp-sheet wp-sheet-2 absolute inset-0 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3 shadow-[var(--shadow-soft)]">
                    <span className="mono-label !text-[0.48rem]">02 · Lead sheet</span>
                    <div className="mt-3 space-y-1.5">{[56, 72, 48, 64, 40].map((w, i) => <div key={i} className="h-1.5 rounded-full bg-[var(--line)]" style={{ width: `${w}%` }} />)}</div>
                  </div>
                  <div className="wp-sheet wp-sheet-3 absolute inset-0 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3 shadow-[var(--shadow-soft)]">
                    <div className="flex items-center justify-between">
                      <span className="mono-label !text-[0.48rem]">03 · Workpaper</span>
                      <span className="flag flag-good-soft !px-1.5 !text-[0.5rem]">Signed off</span>
                    </div>
                    <div className="mt-3 space-y-1.5">
                      <div className="flex justify-between rounded-md px-2 py-1 text-[0.6rem] font-semibold text-[#111]" style={{ background: 'var(--accent)' }}><span>Sundry Debtors</span><span className="tabular-nums">18,42,000</span></div>
                      {[['Trade Payables', '36,40,000'], ['Fixed Assets', '92,00,000'], ['Cash & Bank', '46,40,000']].map(([a, b]) => (
                        <div key={a} className="flex justify-between rounded-md border border-[var(--line)] px-2 py-1 text-[0.6rem] t-muted"><span>{a}</span><span className="tabular-nums t-ink">{b}</span></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3 md:p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5">
                    <span className="mono text-[0.62rem] font-bold t-muted">fx</span>
                    <span className="wp-formula mono truncate text-[0.62rem] font-semibold t-ink md:text-[0.68rem]">='Trial Balance'!D42</span>
                  </div>
                  <span className="chip chip-accent !py-1.5 !text-[0.62rem]">Live formula</span>
                </div>
                <div className="excel-grid mt-3 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)]">
                  <div className="grid grid-cols-[1.35fr_0.8fr_1.15fr_0.6fr] border-b border-[var(--line)] bg-[var(--chip-bg)] px-3 py-1.5">
                    {['Ledger', 'Books', 'Formula', 'Status'].map((h, i) => (
                      <span key={h} className={`mono-label !text-[0.48rem] ${i === 3 ? 'text-right' : ''}`}>{h}</span>
                    ))}
                  </div>
                  {wpRows.map((r, i) => (
                    <div key={r[0]} className="wp-row grid grid-cols-[1.35fr_0.8fr_1.15fr_0.6fr] items-center border-b border-[var(--line)] px-3 py-2.5 last:border-b-0">
                      <span className="truncate pr-2 text-[0.66rem] font-semibold t-ink md:text-[0.74rem]">{r[0]}</span>
                      <span className="text-[0.64rem] tabular-nums t-muted md:text-[0.72rem]">{r[1]}</span>
                      <span className={`mono inline-flex w-fit max-w-full truncate rounded-md px-1.5 py-0.5 text-[0.52rem] font-semibold md:text-[0.6rem] ${i === 0 ? 'wp-target bg-[var(--accent)] text-[#111]' : 't-muted'}`}>{r[2]}</span>
                      <span className="flag flag-good-soft justify-self-end !gap-0.5 !px-1.5 !text-[0.5rem] md:!text-[0.56rem]"><Check className="h-2.5 w-2.5" />{r[3]}</span>
                    </div>
                  ))}
                </div>
                <div className="wp-source mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-3">
                  <div className="flex items-center gap-2"><span className="mono-label !text-[0.5rem]">Source</span><span className="text-[0.72rem] font-semibold t-ink">Trial Balance · D42</span></div>
                  <div className="relative hidden h-3 min-w-[48px] flex-1 items-center sm:flex">
                    <span className="absolute inset-x-0 border-t border-dashed border-[var(--line-strong)]" />
                    <span className="pulse-dot absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--accent)]" />
                  </div>
                  <div className="flex items-center gap-2"><span className="mono-label !text-[0.5rem]">Workpaper</span><span className="text-[0.72rem] font-semibold t-ink">Cell C4 · ₹18,42,000</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 09 Client queries */}
      <div className="fj-pane" data-index="8">
        <div className="showcase glass">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5"><span className="win-dot" /><span className="win-dot" /><span className="win-dot" /></div>
            <span className="mono-label hidden sm:block">Rapt XI · Client queries</span>
            <span className="illustrative">Illustrative data</span>
          </div>
          <div className="p-3.5 md:p-6">
            <div className="grid gap-4 md:grid-cols-[1.05fr_0.95fr]">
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
                          <span className={`ex-badge flag ${c.tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}>{c.priority}</span>
                          <span className="chip !py-1 !text-[0.6rem]">{c.assertion}</span>
                        </div>
                        <span className={`text-[0.82rem] font-bold tabular-nums ${c.tone === 'bad' ? 't-bad' : 't-ink'}`}>{c.amount}</span>
                      </div>
                      <p className="mt-2 text-[0.84rem] font-bold t-ink">{c.title}</p>
                      <p className="mt-1 text-[0.72rem] leading-relaxed t-muted"><span className="font-semibold t-ink">Next: </span>{c.next}</p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="text-[0.66rem] t-muted">Suggested follow-up</span>
                        <span className="chip !py-1 !text-[0.6rem]">{c.follow}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="ex-query flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[0.8rem] font-bold t-ink">Draft client query</span>
                  <span className="ex-badge flag flag-warn">Draft</span>
                </div>
                <div className="ex-line mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[var(--line)] pb-2.5 text-[0.68rem] t-muted">
                  <span>To: Client</span><span>FY 2025-26</span><span className="mono-label !text-[0.5rem]">Auto-assembled</span>
                </div>
                <p className="ex-line mt-3 text-[0.82rem] font-bold t-ink">Query on round-figure payment (CP-1102)</p>
                <div className="ex-line mt-2.5 space-y-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 text-[0.74rem] leading-relaxed t-muted">
                  <p>We observed a payment of ₹5,00,000 recorded on 22 Oct 2024 without narration.</p>
                  <p>Please share the nature of the expense, the approver and the supporting documents.</p>
                </div>
                <div className="ex-line mt-3">
                  <span className="mono-label !text-[0.5rem]">Suggested next procedure</span>
                  <p className="mt-1 text-[0.74rem] leading-relaxed t-ink">Verify occurrence and confirm the vendor balance.</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="ex-attach chip !py-1.5 !text-[0.64rem]">CP-1102 · Ledger extract</span>
                  <span className="ex-attach chip !py-1.5 !text-[0.64rem]">Vendor follow-up</span>
                </div>
                <div className="mt-auto flex items-start gap-2 pt-4 text-[0.66rem] leading-relaxed t-muted">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />Draft only. The CA reviews and approves every query before it is sent.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeaturePanes;
