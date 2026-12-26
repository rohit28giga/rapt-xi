import React, { useRef } from 'react';
import {
  Building2,
  Check,
  FileText,
  LayoutDashboard,
  RefreshCw,
  Users,
  Wallet,
} from 'lucide-react';
import { useScene } from '../../lib/anim';

const sidebarItems = [
  { label: 'Clients', Icon: Users, active: true },
  { label: 'Engagements', Icon: FileText },
  { label: 'Firm', Icon: Building2 },
  { label: 'Partners', Icon: Users },
  { label: 'Usage', Icon: LayoutDashboard },
  { label: 'Billing', Icon: Wallet },
];

const clientCards = [
  { name: 'Sharma & Associates', meta: '3 engagements', status: '2 active', tone: 'good' as const },
  { name: 'Nimbus Logistics', meta: 'Statutory audit', status: 'In progress', tone: 'warn' as const },
  { name: 'Kaveri Foods', meta: 'Tax audit', status: 'In review', tone: 'muted' as const },
];

const clientTone: Record<'good' | 'warn' | 'muted', string> = {
  good: 'flag-good',
  warn: 'flag-warn',
  muted: 'flag-warn',
};

/**
 * Built for CA firms — one workspace for client relationships and
 * financial-year engagements. Refined product showcase, not a card grid.
 */
const FirmSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, _ST, root) => {
    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 70%', end: 'bottom 55%', scrub: 0.7 },
    });

    tl.fromTo(root.querySelector('.firm-head'), { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3 }, 0)
      .fromTo(
        root.querySelector('.firm-window'),
        { y: 44, scale: 0.955, autoAlpha: 0 },
        { y: 0, scale: 1, autoAlpha: 1, duration: 0.5, ease: 'power2.out' },
        0.06,
      )
      .fromTo(
        root.querySelectorAll('.firm-card'),
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.07, duration: 0.22 },
        0.36,
      );
  });

  return (
    <section id="firms" ref={rootRef} className="relative scroll-mt-28 py-20 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="firm-head mx-auto max-w-3xl text-center">
          <span className="mono-label inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[var(--ink)] opacity-30" />
            Built for CA firms
          </span>
          <h2 className="h2 mx-auto mt-5 max-w-2xl t-ink">
            One workspace for every client engagement.
          </h2>
          <p className="copy mx-auto mt-5 max-w-xl">
            Keep your firm&rsquo;s client relationships and financial-year engagements organised in
            one place.
          </p>
        </div>

        <div className="firm-window showcase glass mx-auto mt-10 max-w-[1080px] md:mt-14">
          <div className="showcase-bar">
            <div className="flex items-center gap-1.5">
              <span className="win-dot" />
              <span className="win-dot" />
              <span className="win-dot" />
            </div>
            <span className="mono-label hidden sm:block">Rapt XI · Firm workspace</span>
            <span className="illustrative">Illustrative data</span>
          </div>

          <div className="grid md:grid-cols-[186px_1fr]">
            {/* Sidebar */}
            <aside className="hidden border-r border-[var(--line)] bg-[var(--chip-bg)] p-3.5 md:block">
              <div className="flex items-center gap-2 px-2 py-1.5">
                <span className="flex -space-x-1">
                  <span className="block h-3.5 w-[4px] rotate-[24deg] rounded-sm bg-[var(--accent)]" />
                  <span className="block h-3.5 w-[4px] rotate-[24deg] rounded-sm bg-[var(--accent)]" />
                </span>
                <span className="text-[0.9rem] font-extrabold tracking-tight t-ink">Rapt XI</span>
              </div>
              <div className="mt-4 space-y-0.5">
                {sidebarItems.map(({ label, Icon, active }) => (
                  <div
                    key={label}
                    className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[0.78rem] font-semibold ${
                      active ? 'bg-[var(--accent)] text-[#111]' : 't-muted'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3">
                <span className="mono-label !text-[0.5rem]">Financial year</span>
                <p className="mt-1 text-[0.78rem] font-bold t-ink">FY 2026-27</p>
                <p className="mt-0.5 text-[0.62rem] t-muted">Engagements organised by year</p>
              </div>
            </aside>

            {/* Main */}
            <div className="min-w-0 p-3.5 md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[0.92rem] font-bold t-ink">Client engagements</p>
                  <p className="mt-0.5 text-[0.72rem] t-muted">
                    Client management · Financial-year-wise engagements
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="chip chip-accent !py-1.5 !text-[0.62rem]">FY 2026-27</span>
                  <span className="chip !py-1.5 !text-[0.62rem]">FY 2025-26</span>
                </div>
              </div>

              {/* Client cards */}
              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {clientCards.map((c) => (
                  <div
                    key={c.name}
                    className="firm-card rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg)]">
                        <Building2 className="h-4 w-4 t-ink" />
                      </span>
                      <span className={`flag ${clientTone[c.tone]} !px-1.5 !text-[0.52rem]`}>{c.status}</span>
                    </div>
                    <p className="mt-3 truncate text-[0.82rem] font-bold t-ink">{c.name}</p>
                    <p className="mt-0.5 text-[0.68rem] t-muted">{c.meta}</p>
                  </div>
                ))}
              </div>

              {/* Firm operations */}
              <div className="mt-3 grid gap-2.5 md:grid-cols-3">
                <div className="firm-card rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.78rem] font-bold t-ink">Firm &amp; partners</span>
                    <Users className="h-3.5 w-3.5 t-muted" />
                  </div>
                  <div className="mt-2.5 space-y-1.5 text-[0.7rem]">
                    <p className="flex items-center justify-between gap-2">
                      <span className="t-muted">Firm profile</span>
                      <span className="inline-flex items-center gap-1 font-semibold t-ink">
                        <Check className="h-3 w-3" /> Complete
                      </span>
                    </p>
                    <p className="flex items-center justify-between gap-2">
                      <span className="t-muted">Partners on record</span>
                      <span className="font-semibold tabular-nums t-ink">4</span>
                    </p>
                    <p className="flex items-center justify-between gap-2">
                      <span className="t-muted">Partner details</span>
                      <span className="font-semibold t-ink">Stored per firm</span>
                    </p>
                  </div>
                </div>

                <div className="firm-card flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.78rem] font-bold t-ink">Deleted clients</span>
                    <RefreshCw className="h-3.5 w-3.5 t-muted" />
                  </div>
                  <p className="mt-2.5 text-[0.7rem] leading-relaxed t-muted">
                    A deleted client and its engagements can be restored.
                  </p>
                  <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--line-strong)] px-3 py-1.5 pt-1.5 text-[0.66rem] font-bold t-ink">
                    <RefreshCw className="h-3 w-3" />
                    Restore
                  </span>
                </div>

                <div className="firm-card rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.78rem] font-bold t-ink">Usage &amp; billing</span>
                    <Wallet className="h-3.5 w-3.5 t-muted" />
                  </div>
                  <div className="mt-2.5">
                    <div className="flex items-center justify-between text-[0.68rem] t-muted">
                      <span>Engagements this cycle</span>
                      <span className="font-semibold t-ink">8</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--line)]">
                      <div className="firm-meter h-full w-[62%] origin-left rounded-full bg-[var(--accent)]" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[0.68rem]">
                    <span className="t-muted">Plan</span>
                    <span className="chip !py-1 !text-[0.58rem]">Boutique</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FirmSection;
