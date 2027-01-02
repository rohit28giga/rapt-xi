export type Feature = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export const FEATURES: Feature[] = [
  { id: 'gst-reconciliation', number: '01', title: 'GST Reconciliation', description: 'Reconcile GSTR-1, GSTR-2B and GSTR-3B against your books, invoice by invoice.' },
  { id: 'tds-reconciliation', number: '02', title: 'TDS Reconciliation', description: 'Compare books, returns and tax records to identify deduction and filing discrepancies.' },
  { id: 'itr-workpapers', number: '03', title: 'ITR Workpapers', description: 'Prepare income computations with adjustments, deductions and disallowances linked to their source.' },
  { id: 'tax-audit', number: '04', title: 'Tax Audit — Form 3CD', description: 'Prepare clause-wise working papers and surface the exceptions requiring auditor attention.' },
  { id: 'schedule-iii', number: '05', title: 'Schedule III Financials', description: 'Map ledger balances into Schedule III financial statements with structured classifications.' },
  { id: 'ledger-scrutiny', number: '06', title: 'Ledger Scrutiny', description: 'Review ledger activity and identify entries that deserve closer attention.' },
  { id: 'information-requests', number: '07', title: 'Information Request List', description: 'Generate and track document requests based on the engagement and audit requirements.' },
  { id: 'audit-workpapers', number: '08', title: 'Audit-ready Workpapers', description: 'Generate structured Excel workpapers with source-linked calculations and review information.' },
  { id: 'client-queries', number: '09', title: 'Exceptions and Client Queries', description: 'Identify issues, understand their financial impact and prepare the relevant follow-ups.' },
  { id: 'rules-based-accuracy', number: '10', title: 'Rules-based Accuracy', description: 'Calculations are performed through defined rules, while AI assists with suggestions and the CA retains control.' },
  { id: 'client-management', number: '11', title: 'Client and Firm Management', description: 'Organise clients, financial years and audit engagements in one workspace.' },
];

export const FEATURE_HASH_PREFIX = '#feature-';

export function scrollToFeature(id: string, delay = 0) {
  if (typeof window === 'undefined') return;
  const run = () => {
    const el = document.querySelector(`${FEATURE_HASH_PREFIX}${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  if (delay > 0) window.setTimeout(run, delay);
  else run();
}
