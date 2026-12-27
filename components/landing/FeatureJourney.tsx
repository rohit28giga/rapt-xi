import React, { useEffect, useRef } from 'react';
import { FEATURES, registerJourneyRange } from '../../lib/features';
import FeaturePanes from './FeaturePanes';
import { ensureGsap, prefersReducedMotion, isCompactViewport } from '../../lib/anim';

const FeatureJourney: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage || typeof window === 'undefined') return;
    if (prefersReducedMotion()) return;

    const { gsap: g, ScrollTrigger: ST } = ensureGsap();

    const fit = () => {
      const fitEls = stage.querySelectorAll<HTMLElement>('.fj-fit');
      fitEls.forEach((el) => {
        const parent = el.parentElement as HTMLElement;
        if (!parent) return;
        el.style.transform = 'none';
        const pw = parent.clientWidth;
        const ph = parent.clientHeight;
        const cw = el.scrollWidth;
        const ch = el.scrollHeight;
        if (cw === 0 || ch === 0) return;
        const scale = Math.min(pw / cw, ph / ch, 1);
        el.style.transform = `scale(${scale})`;
        el.style.transformOrigin = 'top left';
      });
    };

    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    fit();

    const ctx = g.context(() => {
      const copies = root.querySelectorAll<HTMLElement>('.fj-copy');
      const panes = root.querySelectorAll<HTMLElement>('.fj-pane');
      const bars = root.querySelectorAll<HTMLElement>('.fj-bar');

      const n = FEATURES.length;

      const tl = g.timeline({ defaults: { ease: 'none' } });

      tl.set(copies[0], { autoAlpha: 1, y: 0 }, 0);
      tl.set(panes[0], { autoAlpha: 1, y: 0, scale: 1 }, 0);

      for (let i = 0; i < n; i++) {
        if (i > 0) {
          tl.fromTo(copies[i], { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.22, ease: 'power2.out' }, i - 0.08);
          tl.fromTo(panes[i], { y: 38, scale: 0.975, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.26, ease: 'power2.out' }, i - 0.06);
        }
        tl.fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, i);
        if (i < n - 1) {
          tl.to(copies[i], { y: -18, autoAlpha: 0, duration: 0.14, ease: 'power1.in' }, i + 0.84);
          tl.to(panes[i], { y: -24, scale: 0.985, autoAlpha: 0, duration: 0.14, ease: 'power1.in' }, i + 0.84);
        }
      }
      tl.set({}, {}, n);

      const st = ST.create({
        trigger: root,
        start: 'top top',
        end: () => {
          const travel = window.innerHeight * (isCompactViewport() ? 1.35 : 1.5) * n;
          return root.offsetTop + root.offsetHeight - window.innerHeight + travel;
        },
        pin: root.querySelector('.fj-pin'),
        animation: tl,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          registerJourneyRange({ start: self.start, end: self.end });
        },
      });
      window.setTimeout(() => {
        const { ScrollTrigger } = ensureGsap();
        ScrollTrigger.refresh();
      }, 300);
    }, root);

    return () => {
      ctx.revert();
      ro.disconnect();
    };
  }, []);

  return (
    <section ref={rootRef} id="features" className="relative">
      <div className="fj-pin h-screen w-full overflow-hidden">
        <div className="mx-auto flex h-full max-w-[1240px] items-center px-3 sm:px-6 md:px-8">
          <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="fj-copies relative z-10 lg:col-span-4">
              {FEATURES.map((f, i) => (
                <div
                  key={f.id}
                  className="fj-copy"
                  style={{
                    position: i === 0 ? 'relative' : 'absolute',
                    top: i === 0 ? undefined : 0,
                    left: i === 0 ? undefined : 0,
                    right: i === 0 ? undefined : 0,
                    opacity: i === 0 ? 1 : 0,
                    visibility: i === 0 ? 'visible' : 'hidden',
                  }}
                >
                  <span className="mono-label inline-flex items-center gap-2.5">
                    <span className="h-px w-6 bg-[var(--ink)] opacity-30" />
                    {f.number} — {f.title}
                  </span>
                  <h2 className="h2 mt-5 t-ink">{f.title}</h2>
                  <p className="copy mt-5 max-w-md">{f.description}</p>
                </div>
              ))}
              <div className="mt-8 flex gap-1.5">
                {FEATURES.map((_, i) => (
                  <span key={i} className="fj-bar-track">
                    <span className="fj-bar" style={{ transformOrigin: 'left center', transform: 'scaleX(0)' }} />
                  </span>
                ))}
              </div>
            </div>

            <div ref={stageRef} className="fj-stage pointer-events-none relative z-0 min-w-0 lg:col-span-8">
              <div className="fj-fit">
                <FeaturePanes />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureJourney;
