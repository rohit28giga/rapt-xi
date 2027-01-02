/* Shared navigation helpers. No animation library: the site is static. */

export function scrollToHash(hash: string, delay = 0) {
  if (typeof window === 'undefined') return;
  const run = () => {
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
  };
  if (delay > 0) window.setTimeout(run, delay);
  else run();
}

export const PRODUCT_URL =
  'https://claude.ai/public/artifacts/22c1f2e6-6895-49a6-9153-daac3939c5d8';
export const EARLY_ACCESS_URL = 'https://forms.gle/fABebj1XbMeUsK8H6';
export const DEMO_FORM_URL = '/contact';
