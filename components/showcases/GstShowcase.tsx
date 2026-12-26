import React from 'react';
import { AlertTriangle, Check, ShieldCheck } from 'lucide-react';

interface GstRow {
  inv: string;
  party: string;
  amount: string;
  status: string;
  tone: 'good' | 'warn' | 'bad';
}

const gstRows: GstRow[] = [
  { inv: 'INV-2041', party: 'Sharma Traders', amount: '₹1,24,000', status: 'Matched', tone: 'good' },
  { inv: 'INV-2042', party: 'Nimbus Logistics', amount: '₹86,500', status: 'Matched', tone: 'good' },
  { inv: 'INV-2043', party: 'Orbit Supplies', amount: '₹2,40,000', status: 'ITC not in 2B', tone: 'bad' },
  { inv: 'INV-2044', party: 'Kaveri Foods', amount: '₹48,200', status: 'Rate mismatch', tone: 'warn' },
  { inv: 'INV-2045', party: 'Vertex Infra', amount: '₹3,15,000', status: 'Matched', tone: 'good' },
];

const toneClass: Record<GstRow['tone'], string> = {
  good: 'flag-good',
  warn: 'flag-warn',
  bad: 'flag-bad',
};

const ToneIcon: React.FC<{ tone: GstRow['tone'] }> = ({ tone }) =>
  tone === 'good' ? <Check className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />;

/**
 * The GST reconciliation interface. It is first built by the liquid glass
 * inside the hero, then continues as the Section 01 showcase.
 */
const GstShowcase: React.FC<{ label?: string }> = ({ label = 'Rapt XI · GST reconciliation' }) => {
  return (
    <div className="showcase glass">
      <div className="showcase-bar">
        <div className="flex items-center gap-1.5">
          <span className="win-dot" />
          <span className="win-dot" />
          <span className="win-dot" />
        </div>
        <span className="mono-label hidden sm:block">{label}</span>
        <span className="illustrative">Illustrative data</span>
      </div>

      <div className="p-3.5 md:p-6">
        {/* Sources */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
            {['GSTR-1', 'GSTR-2B', 'GSTR-3B', 'Books'].map((src, i) => (
              <span key={src} className="gst-source chip !py-1.5 !text-[0.66rem] md:!text-[0.72rem]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    i === 3 ? 'bg-[var(--ink)]' : 'bg-[var(--accent)]'
                  }`}
                />
                {src}
              </span>
            ))}
          </div>
          <span className="chip chip-accent !py-1.5 !text-[0.66rem] md:!text-[0.72rem]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Tri-way matching
          </span>
        </div>

        {/* Source totals */}
        <div className="mt-3.5 hidden gap-3 md:grid md:grid-cols-3">
          {[
            { name: 'Books', meta: 'Sales & input tax credit', value: '₹1,24,80,000' },
            { name: 'GSTR-1', meta: 'Outward supplies filed', value: '₹1,22,40,000' },
            { name: 'GSTR-2B', meta: 'Available input tax credit', value: '₹18,42,000' },
          ].map((s) => (
            <div key={s.name} className="gst-source rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] px-3.5 py-3">
              <div className="flex items-center justify-between">
                <span className="text-[0.78rem] font-bold t-ink">{s.name}</span>
                <span className="mono-label !text-[0.52rem]">{s.meta}</span>
              </div>
              <p className="mt-1.5 text-[1.05rem] font-extrabold tabular-nums tracking-tight t-ink">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Invoice matching table */}
        <div className="mt-3.5 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] md:mt-4">
          <div className="hidden grid-cols-[1.05fr_1.3fr_0.9fr_1.05fr] gap-3 border-b border-[var(--line)] px-4 py-2.5 md:grid">
            <span className="mono-label !text-[0.56rem]">Invoice</span>
            <span className="mono-label !text-[0.56rem]">Party</span>
            <span className="mono-label !text-right !text-[0.56rem]">Taxable value</span>
            <span className="mono-label !text-right !text-[0.56rem]">Status</span>
          </div>

          {gstRows.map((r) => (
            <div
              key={r.inv}
              className="gst-row relative grid grid-cols-[1fr_auto] items-center gap-2 overflow-hidden border-b border-[var(--line)] px-3 py-2.5 last:border-b-0 md:grid-cols-[1.05fr_1.3fr_0.9fr_1.05fr] md:gap-3 md:px-4 md:py-2.5"
            >
              {r.tone === 'good' && (
                <span
                  className="gst-match-fill pointer-events-none absolute inset-y-0 left-0 w-full origin-left"
                  style={{
                    background: 'linear-gradient(90deg, rgba(223,255,69,0.5), rgba(223,255,69,0.06) 70%, rgba(223,255,69,0))',
                  }}
                />
              )}
              <span className="relative z-10 text-[0.76rem] font-bold tabular-nums t-ink md:text-[0.84rem]">
                {r.inv}
              </span>
              <span className="relative z-10 hidden truncate text-[0.82rem] t-muted md:block">{r.party}</span>
              <span className="relative z-10 hidden text-right text-[0.82rem] font-semibold tabular-nums t-ink md:block">
                {r.amount}
              </span>
              <span className="relative z-10 col-start-2 flex items-center justify-end gap-2 md:col-start-4">
                <span className="text-[0.76rem] font-semibold tabular-nums t-ink md:hidden">{r.amount}</span>
                <span className={`gst-badge flag ${toneClass[r.tone]}`}>
                  <ToneIcon tone={r.tone} />
                  {r.status}
                </span>
              </span>
            </div>
          ))}
        </div>

        {/* Footer summary */}
        <div className="mt-3.5 grid grid-cols-3 gap-2 md:mt-4 md:gap-3">
          {[
            { k: 'Matched', v: '3', tone: 'good' },
            { k: 'Exceptions', v: '2', tone: 'bad' },
            { k: 'Reverse charge', v: 'Tracked', tone: 'ink' },
          ].map((s) => (
            <div key={s.k} className="gst-summary rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] px-3 py-2.5">
              <span className="mono-label !text-[0.52rem]">{s.k}</span>
              <p
                className={`mt-1 text-[0.9rem] font-extrabold tabular-nums md:text-[1rem] ${
                  s.tone === 'good' ? 't-ink' : s.tone === 'bad' ? 't-bad' : 't-ink'
                }`}
              >
                {s.v === 'Tracked' ? <span className="text-[0.82rem] font-bold">Tracked</span> : s.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GstShowcase;
