import React, { useRef } from 'react';
import GstShowcase from './showcases/GstShowcase';
import HeroFloatCards from './three/HeroFloatCards';
import { useScene } from '../lib/anim';

/**
 * The opening scene. A tall scroll stage pins the approved hero:
 * the wordmark sits between floating glass objects, then recedes while the
 * objects accelerate into a tornado, merge into liquid glass and finally
 * resolve into the GST reconciliation interface.
 *
 * The 3D glass itself is rendered by GlassStage (fixed WebGL canvas).
 */
const HeroExperience: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);

  useScene(rootRef, (g, _ST, root) => {
    const wordmark = root.querySelector('.hero-wordmark-wrap');
    const hint = root.querySelector('.scroll-hint');
    const ui = root.querySelector('.constructed-ui');
    const floats = root.querySelector('.hero-float-backdrop');
    if (!wordmark || !ui) return;

    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
      },
    });

    tl.to(hint, { autoAlpha: 0, y: 24, duration: 0.1 }, 0.02)
      .to(floats, { autoAlpha: 0, duration: 0.18 }, 0.1)
      .to(
        wordmark,
        {
          scale: 0.6,
          y: -110,
          autoAlpha: 0,
          filter: 'blur(14px)',
          duration: 0.26,
          ease: 'power2.in',
        },
        0.1,
      )
      .fromTo(
        ui,
        { autoAlpha: 0, y: 90, scale: 0.84, rotateX: 14, transformPerspective: 1200 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 0.2,
          ease: 'power3.out',
          immediateRender: true,
        },
        0.72,
      )
      .set({}, {}, 1);
  });

  return (
    <section id="hero-stage" ref={rootRef} className="relative" style={{ height: '540vh' }}>
      <div className="hero-sticky sticky top-0 h-screen overflow-hidden">
        {/* Wordmark */}
        <div className="hero-wordmark-wrap pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4">
          <h1 className="hero-wordmark select-none whitespace-nowrap text-[clamp(4.2rem,13.5vw,12rem)] t-ink">
            Rapt XI
          </h1>
        </div>

        {/* Floating glass cards orbiting the wordmark */}
        <HeroFloatCards />

        {/* Scroll hint */}
        <div className="scroll-hint pointer-events-none absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
          <span className="mono-label !text-[0.66rem] !tracking-[0.42em]">Scroll</span>
          <span className="scroll-line" />
        </div>

        {/* The interface built by the liquid glass */}
        <div className="constructed-ui absolute inset-0 z-20 flex items-center justify-center px-3 pt-16 md:px-8">
          <div className="w-full max-w-[1000px]">
            <GstShowcase label="Rapt XI · GST reconciliation" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroExperience;
