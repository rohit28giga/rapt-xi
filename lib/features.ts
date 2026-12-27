export type Feature = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export const FEATURES: Feature[] = [
  { id: 'gst-reconciliation', number: '01', title: 'GST Reconciliation', description: 'Match GST returns against your books, down to every invoice.' },
  { id: 'tds-reconciliation', number: '02', title: 'TDS Reconciliation', description: 'Catch TDS mismatches, short deductions and missed deposits.' },
  { id: 'itr-workpapers', number: '03', title: 'ITR Workpapers', description: 'Prepare income computations directly from your books.' },
  { id: 'tax-audit', number: '04', title: 'Tax Audit', description: 'Generate structured, clause-wise Form 3CD working papers.' },
  { id: 'schedule-iii', number: '05', title: 'Schedule III', description: 'Turn your trial balance into complete financial statements.' },
  { id: 'ledger-scrutiny', number: '06', title: 'Ledger Scrutiny', description: 'Find unusual entries and potential compliance risks.' },
  { id: 'information-requests', number: '07', title: 'Information Requests', description: 'Generate and track the documents needed from every client.' },
  { id: 'audit-workpapers', number: '08', title: 'Audit-ready Workpapers', description: 'Create traceable Excel workpapers with linked source data.' },
  { id: 'client-queries', number: '09', title: 'Client Queries', description: 'Identify exceptions and prepare client follow-ups automatically.' },
];

export const FEATURE_HASH_PREFIX = '#feature-';

let journeyRange: { start: number; end: number } | null = null;

export function registerJourneyRange(range: { start: number; end: number }) {
  journeyRange = range;
}

export function scrollToFeature(id: string, delay = 0) {
  if (typeof window === 'undefined') return;
  const run = () => {
    const range = journeyRange;
    const index = FEATURES.findIndex((f) => f.id === id);
    if (index < 0) {
      const el = document.querySelector(`${FEATURE_HASH_PREFIX}${id}`);
      if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    if (range) {
      const unit = (range.end - range.start) / FEATURES.length;
      const target = range.start + unit * (index + 0.5);
      window.scrollTo({ top: Math.max(0, target), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    } else {
      const el = document.querySelector('#features');
      if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  };
  if (delay > 0) window.setTimeout(run, delay);
  else run();
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
