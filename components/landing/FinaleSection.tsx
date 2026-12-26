import React, { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PRODUCT_URL, useScene } from '../../lib/anim';

interface FinaleSectionProps {
  onNavigate: (path: string) => void;
}

const modules = [
  { title: 'GST reconciliation', line: '3 matched · 2 exceptions', status: 'Reconciled', tone: 'good' as const },
  { title: 'TDS reconciliation', line: '4 differences flagged', status: 'Review', tone: 'warn' as const },
  { title: 'Financial statements', line: 'Balance sheet · P&L', status: 'Ready', tone: 'good' as const },
  { title: 'Workpapers', line: 'Lead sheets · sign-offs', status: 'Indexed', tone: 'good' as const },
  { title: 'Client queries', line: '2 drafts for CA review', status: 'Draft', tone: 'warn' as const },
  { title: 'Document requests', line: '4 of 9 received', status: 'Tracking', tone: 'warn' as const },
];

const toneClass: Record<'good' | 'warn', string> = {
  good: 'flag-good',
  warn: 'flag-warn',
};

const dashSidebar = [
  'Overview',
  'GST reconciliation',
  'TDS reconciliation',
  'Financial reporting',
  'Workpapers',
  'Exceptions',
  'Document requests',
];

/**
 * The final reveal. Glass fragments return from every previous section,
 * spiral inward and merge; the complete Rapt XI workspace emerges.
 * The 3D fragments are driven by GlassStage (#finale trigger).
 */
const FinaleSection: React.FC<FinaleSectionProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, _ST, root) => {
    const head = root.querySelector('.finale-head');
    const cta = root.querySelector('.finale-cta');
    const dash = root.querySelector('.finale-dash');
    const cards = root.querySelectorAll('.finale-card');
    if (!head || !cta || !dash) return;

    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
    });

    tl.set(head, { autoAlpha: 0, y: 44 }, 0)
      .set(cta, { autoAlpha: 0, y: 18 }, 0)
      .set(
        dash,
        { autoAlpha: 0, y: 130, scale: 0.84, rotateX: 12, transformPerspective: 1400 },
        0,
      )
      .set(cards, { autoAlpha: 0, y: 18 }, 0)
      .to(head, { autoAlpha: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.6)
      .to(cta, { autoAlpha: 1, y: 0, duration: 0.14, ease: 'power2.out' }, 0.72)
      .to(
        dash,
        { autoAlpha: 1, y: 0, scale: 1, rotateX: 0, duration: 0.24, ease: 'power3.out' },
        0.64,
      )
      .to(cards, { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.12 }, 0.76)
      .set({}, {}, 1);
  });

  return (
    <section id="finale" ref={rootRef} className="relative" style={{ height: '340vh' }}>
      <div className="finale-sticky px-4 pb-4 pt-16 md:px-6 md:pt-20">
        <div className="flex w-full max-w-[1080px] flex-col items-center text-center">
          {/* Headline + copy */}
          <div className="finale-head">
            <span className="chip !py-1.5 !text-[0.66rem]">
              <span className="pulse-dot mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Rapt XI workspace
            </span>
            <h2 className="h2 mx-auto mt-4 max-w-3xl t-ink md:mt-5">
              Everything your audit workflow needs. Together.
            </h2>
            <p className="copy finale-sub mx-auto mt-3 max-w-xl md:mt-4">
              Bring reconciliation, reporting and audit preparation into one connected workspace.
            </p>
          </div>

          {/* CTAs */}
          <div className="finale-cta mt-4 flex flex-wrap items-center justify-center gap-2.5 md:mt-6">
            <button type="button" onClick={() => onNavigate('/contact')} className="btn-primary">
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              Explore Rapt XI
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Workspace dashboard */}
          <div className="finale-dash showcase glass mt-5 w-full text-left md:mt-7">
            <div className="showcase-bar !py-2">
              <div className="flex items-center gap-1.5">
                <span className="win-dot" />
                <span className="win-dot" />
                <span className="win-dot" />
              </div>
              <span className="mono-label hidden sm:block">Rapt XI · Workspace overview</span>
              <span className="illustrative">Illustrative data</span>
            </div>

            <div className="grid md:grid-cols-[176px_1fr]">
              {/* Sidebar */}
              <aside className="hidden border-r border-[var(--line)] bg-[var(--chip-bg)] p-3 md:block">
                {dashSidebar.map((item, i) => (
                  <div
                    key={item}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[0.72rem] font-semibold ${
                      i === 0 ? 'bg-[var(--accent)] text-[#111]' : 't-muted'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        i === 0 ? 'bg-[#111]' : 'bg-[var(--line-strong)]'
                      }`}
                    />
                    {item}
                  </div>
                ))}
              </aside>

              {/* Main */}
              <div className="p-3 md:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[0.84rem] font-bold t-ink">Engagement overview</p>
                    <p className="text-[0.66rem] t-muted">
                      Reconciliation · Reporting · Audit preparation
                    </p>
                  </div>
                  <span className="chip chip-accent !py-1 !text-[0.58rem]">All modules connected</span>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-2 md:mt-3 md:grid-cols-3">
                  {modules.map((m) => (
                    <div
                      key={m.title}
                      className="finale-card rounded-xl border border-[var(--line)] bg-[var(--chip-bg)] p-2.5 md:p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[0.68rem] font-bold t-ink md:text-[0.76rem]">
                          {m.title}
                        </span>
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      </div>
                      <p className="mt-1 text-[0.58rem] t-muted md:text-[0.66rem]">{m.line}</p>
                      <span className={`flag mt-2 ${toneClass[m.tone]}`}>{m.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinaleSection;
