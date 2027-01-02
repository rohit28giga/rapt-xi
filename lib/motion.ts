/* Motion helpers: smooth wheel scrolling and scroll reveal. */

export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  // Touch devices already have native inertia.
  if (window.matchMedia('(pointer: coarse)').matches) return () => {};

  let target = window.scrollY;
  let current = window.scrollY;
  let raf = 0;
  let animating = false;

  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const jump = (y: number) => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });

  const cancel = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    animating = false;
  };

  const tick = () => {
    const diff = target - current;
    if (Math.abs(diff) < 0.4) {
      current = target;
      jump(current);
      raf = 0;
      animating = false;
      return;
    }
    current += diff * 0.16;
    jump(current);
    raf = requestAnimationFrame(tick);
  };

  const onWheel = (e: WheelEvent) => {
    if (e.ctrlKey || e.metaKey || document.hidden) return;
    const el = e.target as Element | null;
    if (
      el &&
      typeof el.closest === 'function' &&
      el.closest('.overflow-y-auto, .overflow-auto, textarea, select, [data-native-scroll]')
    ) {
      return;
    }
    e.preventDefault();
    if (!animating) {
      current = window.scrollY;
      target = current;
    }
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
    target = Math.max(0, Math.min(maxScroll(), target + e.deltaY * unit));
    if (!animating) {
      animating = true;
      raf = requestAnimationFrame(tick);
    }
  };

  const onScroll = () => {
    if (animating) {
      // An external jump (anchor, keyboard, scrollbar) moved the page.
      if (Math.abs(window.scrollY - current) > 4) {
        cancel();
        current = target = window.scrollY;
      }
    } else {
      current = target = window.scrollY;
    }
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onScroll, { passive: true });

  return () => {
    cancel();
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('scroll', onScroll);
  };
}

export function initReveal(): () => void {
  if (typeof window === 'undefined') return () => {};
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!els.length) return () => {};

  if (
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    els.forEach((el) => el.classList.add('is-in'));
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
