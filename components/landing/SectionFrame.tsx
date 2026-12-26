import React, { forwardRef, type ReactNode } from 'react';

interface SectionFrameProps {
  id: string;
  index: string;
  label: string;
  title: string;
  copy: string;
  bullets?: string[];
  note?: string;
  children: ReactNode;
}

/**
 * Shared layout for product sections: a sticky text column on the left and the
 * scroll-driven glass showcase on the right. Consistent rhythm on every section.
 */
const SectionFrame = forwardRef<HTMLElement, SectionFrameProps>(function SectionFrame(
  { id, index, label, title, copy, bullets, note = 'Illustrative interface data', children },
  ref,
) {
  return (
    <section ref={ref} id={id} className="relative scroll-mt-28 py-16 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <span className="mono-label inline-flex items-center gap-2.5">
                <span className="h-px w-6 bg-[var(--ink)] opacity-30" />
                {index} — {label}
              </span>
              <h2 className="h2 mt-5 t-ink">{title}</h2>
              <p className="copy mt-5 max-w-md">{copy}</p>

              {bullets && bullets.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {bullets.map((b) => (
                    <span key={b} className="chip !text-[0.68rem]">
                      {b}
                    </span>
                  ))}
                </div>
              )}

              <p className="illustrative mt-6">{note}</p>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">{children}</div>
        </div>
      </div>
    </section>
  );
});

export default SectionFrame;
