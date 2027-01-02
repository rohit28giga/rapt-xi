import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  FileSpreadsheet,
  FileText,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';

/* ---------- shared parts ---------- */

export const AppWindow: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({
  title,
  children,
  className = '',
}) => (
  <div className={`app-window ${className}`}>
    <div className="app-bar">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="win-dot" />
        <span className="win-dot" />
        <span className="win-dot" />
      </div>
      <span className="app-bar-title hidden sm:block">{title}</span>
      <span className="app-bar-tag">Illustrative data</span>
    </div>
    {children}
  </div>
);

const Matched: React.FC = () => (
  <span className="flag flag-good">
    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
    MATCHED
  </span>
);

const Mismatch: React.FC<{ label?: string }> = ({ label = 'MISMATCH' }) => (
  <span className="flag flag-warn">
    <AlertTriangle className="h-3 w-3" aria-hidden="true" />
    {label}
  </span>
);

const Scroll: React.FC<{ children: React.ReactNode; minWidth?: string }> = ({
  children,
  minWidth = '620px',
}) => (
  <div className="overflow-x-auto">
    <div style={{ minWidth }}>{children}</div>
  </div>
);

/* ---------- HERO: GST reconciliation ---------- */

const gstRows = [
  { gstin: '27AAHCS4821R1ZQ', invoice: 'MH/26-27/8841', value: '₹12,87,650.00', itc: '₹2,31,777.00', status: 'matched' },
  { gstin: '29AABCP7629D1Z6', invoice: 'KA-90412', value: '₹7,64,210.00', itc: '₹1,37,558.00', status: 'mismatch' },
  { gstin: '07AAQFT2137L1Z4', invoice: 'DL/26-27/3178', value: '₹21,95,770.00', itc: '₹3,95,239.00', status: 'matched' },
  { gstin: '24AABCL9087K1Z9', invoice: 'GJ/26-27/6719', value: '₹9,48,320.00', itc: '₹1,70,698.00', status: 'matched' },
];

export const GstHeroPreview: React.FC = () => (
  <div className="space-y-3">
    {/* Client selector bar */}
    <div className="card card-shadow flex items-center justify-between gap-3 px-4 py-3.5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-2)]">
          <Building2 className="h-4 w-4 t-ink" aria-hidden="true" />
        </span>
        <span className="truncate text-[0.82rem] font-medium t-ink">
          Client: Apex Manufacturing Pvt Ltd (14 GSTINs)
        </span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0 t-muted" aria-hidden="true" />
      </div>
      <span className="flag flag-neutral hidden shrink-0 md:inline-flex">FY 2025-26</span>
    </div>

    {/* Reconciliation window */}
    <div className="app-window">
      <div className="border-b border-[var(--line)] px-4 pb-3 pt-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[0.95rem] font-semibold t-ink">GSTR-2B Reconciliation</h3>
          <span className="flag flag-neutral">Books vs 2B</span>
        </div>
      </div>
      <Scroll minWidth="500px">
        <table className="tbl hero-tbl">
          <thead>
            <tr>
              <th>Vendor GSTIN</th>
              <th>Invoice No.</th>
              <th className="num">Invoice Value</th>
              <th className="num">ITC Claimable</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {gstRows.map((r) => (
              <tr key={r.invoice}>
                <td className="mono !text-[0.76rem]">{r.gstin}</td>
                <td>{r.invoice}</td>
                <td className="num">{r.value}</td>
                <td className="num">{r.itc}</td>
                <td>{r.status === 'matched' ? <Matched /> : <Mismatch />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Scroll>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] px-4 py-3.5">
        <p className="text-[0.85rem] font-semibold tabular t-ink">
          Total Eligible ITC: <span>₹9,35,272.00</span>
        </p>
        <a
          href="#feature-gst-reconciliation"
          className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold t-ink underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-[var(--ink)]"
        >
          Export GSTR-3B Working
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  </div>
);

/* ---------- 01 GST reconciliation (detail) ---------- */

export const GstPreview: React.FC = () => (
  <AppWindow title="Rapt XI · GST reconciliation">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="chip chip-accent !text-[0.7rem]">GSTR-2B</span>
          <span className="chip !text-[0.7rem]">GSTR-1</span>
          <span className="chip !text-[0.7rem]">GSTR-3B</span>
          <span className="chip !text-[0.7rem]">Reverse charge</span>
        </div>
        <span className="mono-label !text-[0.62rem]">Apex Manufacturing · Apr 2025 – Mar 2026</span>
      </div>
      <Scroll minWidth="560px">
        <table className="tbl tbl-compact">
          <thead>
            <tr>
              <th>Month</th>
              <th>Vendor GSTIN</th>
              <th>Invoice No.</th>
              <th className="num">Books ITC</th>
              <th className="num">GSTR-2B ITC</th>
              <th className="num">Diff</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Apr 2025', '27AAHCS4821R1ZQ', 'MH/26-27/8841', '₹2,31,777.00', '₹2,31,777.00', '—', 'Matched'],
              ['May 2025', '29AABCP7629D1Z6', 'KA-90412', '₹1,37,558.00', '₹1,37,558.00', '—', 'Matched'],
              ['Jul 2025', '07AAQFT2137L1Z4', 'DL/26-27/3178', '₹3,95,239.00', '₹3,86,112.00', '₹9,127.00', 'Rate difference'],
              ['Sep 2025', '24AABCL9087K1Z9', 'GJ/26-27/6719', '₹1,70,698.00', '₹1,70,698.00', '—', 'Matched'],
              ['Nov 2025', '33AACCN5512H1Z8', 'TN/26-27/2290', '—', '₹64,800.00', '₹64,800.00', 'Missing in books'],
              ['Jan 2026', '06AAECP1182K1Z3', 'HR/26-27/4417', '₹88,000.00', '₹88,000.00', '—', 'Reverse charge'],
            ].map(([m, g, inv, b, g2b, diff, status]) => (
              <tr key={inv}>
                <td className="mono !text-[0.68rem] t-muted">{m}</td>
                <td className="mono !text-[0.68rem]">{g}</td>
                <td>{inv}</td>
                <td className="num">{b}</td>
                <td className="num">{g2b}</td>
                <td className={`num ${diff !== '—' ? 't-bad font-semibold' : 't-muted'}`}>{diff}</td>
                <td>
                  {status === 'Matched' ? (
                    <Matched />
                  ) : status === 'Reverse charge' ? (
                    <span className="flag flag-neutral">RCM</span>
                  ) : status === 'Rate difference' ? (
                    <Mismatch label="RATE DIFF" />
                  ) : (
                    <span className="flag flag-bad">
                      <XCircle className="h-3 w-3" aria-hidden="true" />
                      MISSING
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Scroll>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] px-4 py-3">
        <p className="text-[0.8rem] font-semibold tabular t-ink">Total eligible ITC: ₹9,35,272.00</p>
        <span className="text-[0.72rem] t-muted">Discrepancy notes linked to each invoice</span>
      </div>
  </AppWindow>
);

/* ---------- 02 TDS reconciliation ---------- */

export const TdsPreview: React.FC = () => (
  <AppWindow title="Rapt XI · TDS reconciliation">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="chip chip-accent !text-[0.7rem]">26Q</span>
        <span className="chip !text-[0.7rem]">24Q</span>
        <span className="chip !text-[0.7rem]">Form 26AS</span>
        <span className="chip !text-[0.7rem]">TRACES</span>
      </div>
      <span className="mono-label !text-[0.62rem]">FY 2025-26 · Q4</span>
    </div>
    <Scroll minWidth="520px">
      <table className="tbl tbl-compact">
        <thead>
          <tr>
            <th>Deductee</th>
            <th>Section</th>
            <th className="num">Books</th>
            <th className="num">Return</th>
            <th className="num">26AS</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Sharma Traders', '194C', '₹2,400', '₹2,000', '₹2,000', 'Short deduction', 'warn'],
            ['Nimbus & Co', '194J', '₹8,000', '₹10,000', '₹8,000', 'Incorrect rate', 'bad'],
            ['Orbit Estates', '194I', '₹20,000', '₹20,000', '₹20,000', 'Late deposit', 'warn'],
            ['Vertex Infra', '194C', '₹6,000', '₹6,000', '—', 'Not in 26AS', 'bad'],
            ['Kaveri Logistics', '194C', '₹3,200', '₹3,200', '₹3,200', 'Matched', 'good'],
          ].map(([party, sec, books, ret, as26, status, tone]) => (
            <tr key={party}>
              <td className="font-medium">{party}</td>
              <td className="mono !text-[0.74rem]">{sec}</td>
              <td className="num">{books}</td>
              <td className="num">{ret}</td>
              <td className="num">{as26}</td>
              <td>
                {tone === 'good' ? (
                  <Matched />
                ) : tone === 'warn' ? (
                  <span className="flag flag-warn">
                    <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                    {status}
                  </span>
                ) : (
                  <span className="flag flag-bad">
                    <XCircle className="h-3 w-3" aria-hidden="true" />
                    {status}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Scroll>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] px-4 py-3">
      <span className="text-[0.78rem] t-muted">Section-wise, party-wise and quarter-wise views</span>
      <span className="chip !text-[0.68rem]">Interest calculation</span>
    </div>
  </AppWindow>
);

/* ---------- 03 ITR workpapers ---------- */

export const ItrPreview: React.FC = () => (
  <AppWindow title="Rapt XI · ITR workpapers">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
      <span className="text-[0.85rem] font-semibold t-ink">Computation of Total Income</span>
      <span className="mono-label !text-[0.62rem]">AY 2026-27</span>
    </div>
    <Scroll minWidth="520px">
      <table className="tbl tbl-compact">
        <thead>
          <tr>
            <th>Particulars</th>
            <th className="num">Amount</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Profits as per statement of profit and loss', '₹28,00,000', 'P&L A/c · Note 12'],
            ['Add: Disallowances u/s 40(a)(ia)', '₹45,000', 'TDS ledger · Party 14'],
            ['Add: Depreciation as per books', '₹12,40,000', 'Fixed asset register'],
            ['Less: Depreciation u/s 32', '(₹14,10,000)', 'Depreciation schedule'],
            ['Less: Deductions under Chapter VI-A', '(₹1,50,000)', '80C declaration'],
          ].map(([label, amt, src]) => (
            <tr key={label}>
              <td>{label}</td>
              <td className="num">{amt}</td>
              <td className="mono !text-[0.7rem] t-muted">{src}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Scroll>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] bg-[var(--surface-2)] px-4 py-3">
      <span className="text-[0.85rem] font-semibold tabular t-ink">Total computed income: ₹26,45,000</span>
      <span className="flag flag-good">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        Linked to source
      </span>
    </div>
  </AppWindow>
);

/* ---------- 04 Tax audit / Form 3CD ---------- */

export const TaxAuditPreview: React.FC = () => (
  <AppWindow title="Rapt XI · Tax audit · Form 3CD">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
      <span className="text-[0.85rem] font-semibold t-ink">Form 3CD · Clause-wise workpaper</span>
      <span className="flag flag-warn">
        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
        2 clauses need attention
      </span>
    </div>
    <Scroll minWidth="540px">
      <table className="tbl tbl-compact">
        <thead>
          <tr>
            <th>Clause</th>
            <th>Particulars</th>
            <th>Exception</th>
            <th>Review</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Clause 21', 'Payments to related parties', 'Exception found', 'Pending review', 'warn'],
            ['Clause 26', 'Change in method of accounting', 'No exception', 'Reviewed', 'good'],
            ['Clause 34', 'Cash payments above limit', '3 exceptions', 'Pending review', 'bad'],
            ['Clause 44', 'Expenditure on related parties', '1 exception', 'Reviewed', 'warn'],
          ].map(([clause, part, exc, rev, tone]) => (
            <tr key={clause}>
              <td className="font-medium">{clause}</td>
              <td>{part}</td>
              <td>
                <span className={`flag ${tone === 'good' ? 'flag-good' : tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}>
                  {exc}
                </span>
              </td>
              <td className="t-muted">{rev}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Scroll>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] px-4 py-3">
      <span className="text-[0.78rem] t-muted">Each clause links to its working note and source data</span>
      <span className="chip !text-[0.68rem]">Export clause worksheet</span>
    </div>
  </AppWindow>
);

/* ---------- 05 Schedule III financials ---------- */

export const ScheduleIiiPreview: React.FC = () => (
  <AppWindow title="Rapt XI · Schedule III financials">
    <div className="grid gap-3 p-4 md:grid-cols-2">
      <div className="card p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.85rem] font-semibold t-ink">Balance sheet</span>
          <span className="mono-label !text-[0.6rem]">As at 31 Mar 2026</span>
        </div>
        <div className="mt-3 space-y-2 text-[0.8rem]">
          {[
            ['Share capital', '₹50,00,000'],
            ['Reserves and surplus', '₹51,00,000'],
            ['Borrowings', '₹40,20,000'],
            ['Trade payables', '₹45,20,000'],
            ['Property, plant and equipment', '₹92,00,000'],
            ['Current assets', '₹94,40,000'],
          ].map(([k, v]) => (
            <p key={k} className="flex justify-between gap-2 border-b border-[var(--line)] pb-2 last:border-b-0 last:pb-0">
              <span className="t-muted">{k}</span>
              <span className="font-medium tabular t-ink">{v}</span>
            </p>
          ))}
        </div>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-2.5 py-1 text-[0.68rem] font-semibold text-[#111]">
          <Check className="h-3 w-3" aria-hidden="true" />
          Balanced
        </div>
      </div>
      <div className="card p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.85rem] font-semibold t-ink">Statement of profit and loss</span>
          <span className="mono-label !text-[0.6rem]">FY 2025-26</span>
        </div>
        <div className="mt-3 space-y-2 text-[0.8rem]">
          {[
            ['Revenue from operations', '₹2,40,00,000'],
            ['Other income', '₹1,20,000'],
            ['Employee benefits expense', '₹96,00,000'],
            ['Other expenses', '₹1,16,00,000'],
          ].map(([k, v]) => (
            <p key={k} className="flex justify-between gap-2 border-b border-[var(--line)] pb-2 last:border-b-0 last:pb-0">
              <span className="t-muted">{k}</span>
              <span className="font-medium tabular t-ink">{v}</span>
            </p>
          ))}
          <p className="flex justify-between gap-2 pt-1 text-[0.82rem] font-semibold t-ink">
            <span>Profit before tax</span>
            <span className="tabular">₹28,00,000</span>
          </p>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="chip !text-[0.66rem]">Notes to accounts</span>
          <span className="chip !text-[0.66rem]">Ledger classification</span>
        </div>
      </div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] bg-[var(--surface-2)] px-4 py-3">
      <span className="flag flag-good">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        Totals reconciled to trial balance
      </span>
      <span className="text-[0.72rem] t-muted">Every line traces to its ledger group</span>
    </div>
  </AppWindow>
);

/* ---------- 06 Ledger scrutiny ---------- */

export const LedgerScrutinyPreview: React.FC = () => (
  <AppWindow title="Rapt XI · Ledger scrutiny">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
      <span className="text-[0.85rem] font-semibold t-ink">Ledger entries · 13-month view</span>
      <span className="chip !text-[0.68rem]">Risk rated</span>
    </div>
    <Scroll minWidth="560px">
      <table className="tbl tbl-compact">
        <thead>
          <tr>
            <th>Date</th>
            <th>Voucher</th>
            <th>Observation</th>
            <th className="num">Amount</th>
            <th>Risk</th>
            <th>Review</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['14-Apr', 'JV-0210', 'Opening balance sync', '₹1,20,000', 'Low', 'Reviewed', 'good'],
            ['18-Jun', 'CP-0844', 'Cash payment above limit', '₹2,50,000', 'High', 'Pending', 'bad'],
            ['22-Oct', 'CP-1102', 'Round-figure payment, no narration', '₹5,00,000', 'High', 'Pending', 'bad'],
            ['12-Feb', 'JV-0133', 'Unusual party balance', '₹4,05,000', 'Medium', 'In review', 'warn'],
            ['04-Apr', 'JV-0304', 'Entry after year-end', '₹75,000', 'High', 'Pending', 'bad'],
          ].map(([date, v, note, amt, risk, review, tone]) => (
            <tr key={v}>
              <td className="mono !text-[0.68rem] t-muted">{date}</td>
              <td className="mono !text-[0.68rem]">{v}</td>
              <td>{note}</td>
              <td className="num">{amt}</td>
              <td>
                <span className={`flag ${tone === 'bad' ? 'flag-bad' : tone === 'warn' ? 'flag-warn' : 'flag-good'}`}>
                  {risk}
                </span>
              </td>
              <td className="t-muted">{review}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Scroll>
    <div className="flex flex-wrap gap-1.5 border-t border-[var(--line)] px-4 py-3">
      {['Round figures', 'Cash-limit exceptions', 'Post year-end entries', 'Potential TDS misses', 'Unusual balances'].map((t) => (
        <span key={t} className="chip !text-[0.66rem]">{t}</span>
      ))}
    </div>
  </AppWindow>
);

/* ---------- 07 Information request list ---------- */

const irlItems = [
  { name: 'GSTR-1 and GSTR-3B returns', tag: 'GST', status: 'Received' },
  { name: 'Bank statements · all accounts', tag: 'Audit', status: 'Received' },
  { name: 'TDS challans and returns', tag: 'TDS', status: 'Received' },
  { name: 'Trial balance and ledger extract', tag: 'Books', status: 'Received' },
  { name: 'Fixed asset register', tag: 'Audit', status: 'Pending' },
  { name: 'Loan agreements and sanctions', tag: 'Audit', status: 'Pending' },
  { name: 'Vendor balance confirmations', tag: 'Audit', status: 'Pending' },
  { name: 'Signed management representation', tag: 'Sign-off', status: 'Requested' },
];

export const InfoRequestPreview: React.FC = () => (
  <AppWindow title="Rapt XI · Information request list">
    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--line)] px-4 py-3">
      <div>
        <p className="text-[0.85rem] font-semibold t-ink">Apex Manufacturing Pvt Ltd · FY 2025-26</p>
        <p className="mt-0.5 text-[0.74rem] t-muted">GST reconciliation and tax audit engagement</p>
      </div>
      <span className="mono-label !text-[0.62rem]">4 of 9 received</span>
    </div>
    <div className="grid gap-2 p-4 sm:grid-cols-2">
      {irlItems.map((it) => (
        <div key={it.name} className="card flex items-center justify-between gap-2 px-3 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <FileText className="h-4 w-4 shrink-0 t-muted" aria-hidden="true" />
            <div className="min-w-0">
              <p className="truncate text-[0.8rem] font-medium t-ink">{it.name}</p>
              <p className="mono-label !text-[0.56rem]">{it.tag}</p>
            </div>
          </div>
          <span
            className={`flag shrink-0 ${
              it.status === 'Received' ? 'flag-good' : it.status === 'Pending' ? 'flag-warn' : 'flag-neutral'
            }`}
          >
            {it.status === 'Received' && <Check className="h-3 w-3" aria-hidden="true" />}
            {it.status}
          </span>
        </div>
      ))}
    </div>
  </AppWindow>
);

/* ---------- 08 Audit-ready workpapers ---------- */

const wpRows = [
  ['Sundry Debtors', '18,42,000', "='Trial Balance'!D42", 'Agreed'],
  ['Trade Payables', '36,40,000', "='Trial Balance'!D58", 'Agreed'],
  ['Fixed Assets', '92,00,000', "='Trial Balance'!D71", 'Agreed'],
  ['Cash & Bank', '46,40,000', "='Trial Balance'!D84", 'Agreed'],
];

export const WorkpaperPreview: React.FC = () => (
  <AppWindow title="Rapt XI · Audit-ready workpapers">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
      <div className="flex flex-wrap gap-1.5">
        <span className="chip chip-accent !text-[0.68rem]">Workpaper</span>
        <span className="chip !text-[0.68rem]">Lead sheet</span>
        <span className="chip !text-[0.68rem]">Index</span>
        <span className="chip !text-[0.68rem]">Exceptions</span>
      </div>
      <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-medium t-muted">
        <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
        Excel export · .xlsx
      </span>
    </div>
    <div className="px-4 pt-3">
      <div className="flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2">
        <span className="mono text-[0.7rem] font-semibold t-muted">fx</span>
        <span className="mono truncate text-[0.74rem] t-ink">='Trial Balance'!D42</span>
        <span className="flag flag-good ml-auto shrink-0">Live formula</span>
      </div>
    </div>
    <div className="p-4">
      <div className="overflow-hidden rounded-lg border border-[var(--line)]">
        <Scroll minWidth="560px">
          <table className="tbl">
            <thead>
              <tr>
                <th>Ledger</th>
                <th className="num">Books</th>
                <th>Formula</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {wpRows.map(([ledger, books, formula, status], i) => (
                <tr key={ledger}>
                  <td className="font-medium">{ledger}</td>
                  <td className="num">{books}</td>
                  <td>
                    <span
                      className={`mono rounded px-1.5 py-0.5 text-[0.64rem] ${
                        i === 0 ? 'bg-[var(--accent)] text-[#111]' : 't-muted'
                      }`}
                    >
                      {formula}
                    </span>
                  </td>
                  <td>
                    <span className="flag flag-good">
                      <Check className="h-3 w-3" aria-hidden="true" />
                      {status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Scroll>
      </div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] bg-[var(--surface-2)] px-4 py-3 text-[0.74rem]">
      <span className="t-muted">
        Source: <span className="font-medium t-ink">Trial Balance · D42</span>
      </span>
      <span className="t-muted">
        Workpaper: <span className="font-medium t-ink">Cell C4 · ₹18,42,000</span>
      </span>
    </div>
  </AppWindow>
);

/* ---------- 09 Exceptions and client queries ---------- */

export const ExceptionsPreview: React.FC = () => (
  <AppWindow title="Rapt XI · Exceptions and client queries">
    <div className="grid gap-3 p-4 md:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-2.5">
        {[
          { p: 'High', a: 'Occurrence', title: 'Round-figure payment', amt: '₹5,00,000', next: 'Verify approval, narration and nature of expense.', follow: 'Vendor follow-up', tone: 'bad' },
          { p: 'Medium', a: 'Cut-off', title: 'Entry after year-end', amt: '₹75,000', next: 'Inspect supporting documents and posting date.', follow: 'Client query', tone: 'warn' },
          { p: 'Medium', a: 'Compliance', title: 'Cash-limit flag', amt: '₹2,50,000', next: 'Check approvals and payment nature.', follow: 'Vendor follow-up', tone: 'warn' },
        ].map((c) => (
          <div key={c.title} className="card p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className={`flag ${c.tone === 'bad' ? 'flag-bad' : 'flag-warn'}`}>{c.p}</span>
                <span className="chip !py-0.5 !text-[0.64rem]">{c.a}</span>
              </div>
              <span className="text-[0.82rem] font-semibold tabular t-ink">{c.amt}</span>
            </div>
            <p className="mt-2 text-[0.84rem] font-semibold t-ink">{c.title}</p>
            <p className="mt-1 text-[0.74rem] leading-relaxed t-muted">
              <span className="font-medium t-ink">Next: </span>
              {c.next}
            </p>
            <p className="mt-2 text-[0.68rem] t-muted">Follow-up: {c.follow}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col rounded-lg border border-[var(--line)] bg-[var(--surface-2)] p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.82rem] font-semibold t-ink">Draft client query</span>
          <span className="flag flag-neutral">Draft</span>
        </div>
        <p className="mt-3 text-[0.8rem] font-semibold t-ink">Query on round-figure payment (CP-1102)</p>
        <div className="mt-2 space-y-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-3 text-[0.74rem] leading-relaxed t-muted">
          <p>We observed a payment of ₹5,00,000 recorded on 22 Oct 2024 without narration.</p>
          <p>Please share the nature of the expense, the approver and the supporting documents.</p>
        </div>
        <div className="mt-3">
          <span className="mono-label !text-[0.58rem]">Suggested next procedure</span>
          <p className="mt-1 text-[0.74rem] t-ink">Verify occurrence and confirm the vendor balance.</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="chip !text-[0.64rem]">CP-1102 · Ledger extract</span>
          <span className="chip !text-[0.64rem]">Vendor follow-up</span>
        </div>
        <p className="mt-4 flex items-start gap-1.5 text-[0.68rem] leading-relaxed t-muted">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Draft only. The CA reviews and approves every query before it is sent.
        </p>
      </div>
    </div>
  </AppWindow>
);

/* ---------- 10 Rules-based accuracy ---------- */

export const RulesTracePreview: React.FC = () => (
  <AppWindow title="Rapt XI · Calculation trace">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
      <div>
        <p className="text-[0.85rem] font-semibold t-ink">ITC claimable · Invoice MH/26-27/8841</p>
        <p className="mono-label mt-1 !text-[0.58rem]">Apex Manufacturing · GSTR-2B</p>
      </div>
      <Matched />
    </div>
    <ol className="space-y-0 p-4">
      {[
        { step: 'Source', title: 'Invoice values from GSTR-2B', body: 'Taxable value ₹12,87,650.00 · IGST 18% · Vendor 27AAHCS4821R1ZQ' },
        { step: 'Rule', title: 'Defined rate and eligibility rules applied', body: 'Expected ITC = ₹12,87,650.00 × 18% = ₹2,31,777.00' },
        { step: 'Match', title: 'Books compared with GSTR-2B', body: 'Books ITC ₹2,31,777.00 equals 2B ITC ₹2,31,777.00. No difference.' },
        { step: 'AI assist', title: 'Suggestion only', body: 'No follow-up suggested. AI does not alter the calculated figure.' },
        { step: 'CA decision', title: 'Reviewed and approved', body: 'Accepted by the engagement partner. Decision recorded in the workpaper.' },
      ].map((s, i, arr) => (
        <li key={s.step} className="relative flex gap-3 pb-4 last:pb-0">
          {i < arr.length - 1 && (
            <span className="absolute left-[11px] top-6 h-full w-px bg-[var(--line)]" aria-hidden="true" />
          )}
          <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)]">
            {s.step === 'AI assist' ? (
              <Sparkles className="h-3 w-3 t-muted" aria-hidden="true" />
            ) : s.step === 'CA decision' ? (
              <Check className="h-3 w-3 t-ink" aria-hidden="true" />
            ) : (
              <span className="mono text-[0.58rem] font-semibold t-muted">{i + 1}</span>
            )}
          </span>
          <div className="min-w-0">
            <p className="text-[0.82rem] font-semibold t-ink">
              <span className="mono-label mr-2 !text-[0.58rem]">{s.step}</span>
              {s.title}
            </p>
            <p className="mt-0.5 text-[0.76rem] leading-relaxed t-muted">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] bg-[var(--surface-2)] px-4 py-3">
      <span className="text-[0.74rem] t-muted">Repeatable · Explainable · Traceable</span>
      <span className="flag flag-neutral">Recorded</span>
    </div>
  </AppWindow>
);

/* ---------- 11 Client and firm management ---------- */

export const ClientMgmtPreview: React.FC = () => (
  <AppWindow title="Rapt XI · Clients and engagements">
    <div className="grid md:grid-cols-[170px_1fr]">
      <aside className="hidden border-r border-[var(--line)] bg-[var(--surface-2)] p-3 md:block">
        <p className="mono-label !text-[0.56rem]">Workspace</p>
        <div className="mt-2 space-y-1">
          {['Clients', 'Engagements', 'Deleted clients', 'Firm & partners', 'Usage', 'Billing'].map((item, i) => (
            <div
              key={item}
              className={`rounded-md px-2.5 py-1.5 text-[0.76rem] font-medium ${
                i === 0 ? 'bg-[var(--accent)] text-[#111]' : 't-muted'
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      </aside>
      <div className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.85rem] font-semibold t-ink">Clients</p>
          <span className="chip !text-[0.66rem]">Firm: 4 partners</span>
        </div>
        <div className="mt-3 overflow-hidden rounded-lg border border-[var(--line)]">
          <Scroll minWidth="500px">
            <table className="tbl tbl-compact">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Financial year</th>
                  <th>Engagement</th>
                  <th>Partner</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Apex Manufacturing Pvt Ltd', 'FY 2025-26', 'GST + Tax audit', 'R. Sairam', 'Active', 'good'],
                  ['Nimbus Retail LLP', 'FY 2025-26', 'GST reconciliation', 'A. Prakash', 'Active', 'good'],
                  ['Kaveri Logistics Pvt Ltd', 'FY 2024-25', 'ITR workpapers', 'R. Sairam', 'Completed', 'neutral'],
                  ['Orbit Estates', 'FY 2025-26', 'Schedule III', 'A. Prakash', 'Active', 'good'],
                ].map(([client, fy, eng, partner, status, tone]) => (
                  <tr key={client}>
                    <td className="font-medium">{client}</td>
                    <td className="mono !text-[0.72rem]">{fy}</td>
                    <td>{eng}</td>
                    <td className="t-muted">{partner}</td>
                    <td>
                      <span className={`flag ${tone === 'good' ? 'flag-good' : 'flag-neutral'}`}>{status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Scroll>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="chip !text-[0.66rem]">Restore deleted clients</span>
          <span className="chip !text-[0.66rem]">Financial-year-wise engagements</span>
          <span className="chip !text-[0.66rem]">Usage &amp; billing</span>
        </div>
      </div>
    </div>
  </AppWindow>
);

/* ---------- Built for CA firms: workspace dashboard ---------- */

export const FirmDashboardPreview: React.FC = () => (
  <AppWindow title="Rapt XI · Firm workspace" className="w-full">
    <div className="grid md:grid-cols-[176px_1fr]">
      <aside className="hidden border-r border-[var(--line)] bg-[var(--surface-2)] p-3 md:block">
        <p className="mono-label !text-[0.56rem]">Workspace</p>
        <div className="mt-2 space-y-1">
          {['Overview', 'GST reconciliation', 'TDS reconciliation', 'ITR workpapers', 'Tax audit', 'Workpapers', 'Exceptions', 'Document requests'].map((item, i) => (
            <div
              key={item}
              className={`rounded-md px-2.5 py-1.5 text-[0.74rem] font-medium ${
                i === 0 ? 'bg-[var(--accent)] text-[#111]' : 't-muted'
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      </aside>
      <div className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[0.88rem] font-semibold t-ink">Engagement overview</p>
            <p className="mt-0.5 text-[0.72rem] t-muted">All clients · All financial years</p>
          </div>
          <span className="chip chip-accent !text-[0.66rem]">FY 2025-26</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {[
            ['Clients', '14', 'Active engagements'],
            ['Financial years', '3', 'FY 2023-24 to 2025-26'],
            ['Open exceptions', '6', 'Across 4 clients'],
            ['Pending documents', '11', 'Across 5 clients'],
          ].map(([label, value, sub]) => (
            <div key={label} className="card p-3">
              <p className="mono-label !text-[0.54rem]">{label}</p>
              <p className="mt-1.5 text-[1.35rem] font-semibold tabular tracking-[-0.02em] t-ink">{value}</p>
              <p className="mt-0.5 text-[0.66rem] t-muted">{sub}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            ['Apex Manufacturing Pvt Ltd', 'GST reconciliation · Apr 2025 – Mar 2026', '2 mismatches', 'warn'],
            ['Nimbus Retail LLP', 'TDS reconciliation · Q4 FY 2025-26', '4 differences', 'bad'],
            ['Kaveri Logistics Pvt Ltd', 'Tax audit · Form 3CD', 'Ready for review', 'good'],
            ['Orbit Estates', 'Schedule III financials', 'Balanced', 'good'],
          ].map(([client, eng, status, tone]) => (
            <div key={client} className="card flex items-start justify-between gap-2 p-3">
              <div className="min-w-0">
                <p className="text-[0.8rem] font-semibold leading-snug t-ink">{client}</p>
                <p className="mt-0.5 text-[0.7rem] t-muted">{eng}</p>
              </div>
              <span className={`flag shrink-0 ${tone === 'good' ? 'flag-good' : tone === 'warn' ? 'flag-warn' : 'flag-bad'}`}>
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </AppWindow>
);
