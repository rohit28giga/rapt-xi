import { useEffect } from 'react';
import type { DependencyList, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export function ensureGsap() {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function isCompactViewport(): boolean {
  return typeof window !== 'undefined' && window.innerWidth < 1024;
}

/**
 * Build a scoped, scroll-driven GSAP scene. Every trigger and tween created
 * inside `build` is removed when the component unmounts or the route changes.
 * With reduced motion, the scene is skipped and the static (final) layout stays.
 */
export function useScene(
  rootRef: RefObject<HTMLElement | null>,
  build: (g: typeof gsap, ST: typeof ScrollTrigger, root: HTMLElement) => void,
  deps: DependencyList = [],
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === 'undefined' || prefersReducedMotion()) return;

    const { gsap: g, ScrollTrigger: ST } = ensureGsap();
    const ctx = g.context(() => build(g, ST, root), root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Scroll to a section. Uses native smooth scroll unless reduced motion is on. */
export function scrollToHash(hash: string, delay = 80) {
  if (typeof window === 'undefined') return;
  const run = () => {
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };
  if (delay > 0) window.setTimeout(run, delay);
  else run();
}

export const PRODUCT_URL =
  'https://claude.ai/public/artifacts/22c1f2e6-6895-49a6-9153-daac3939c5d8';
export const EARLY_ACCESS_URL = 'https://forms.gle/fABebj1XbMeUsK8H6';
