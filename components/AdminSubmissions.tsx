import React, { useState, useEffect } from 'react';
import {
  Database,
  Clock,
  Building2,
  Users,
  FileBarChart,
  Phone,
  RefreshCw,
} from 'lucide-react';

interface Submission {
  id: number;
  firmName: string;
  partners: string;
  audits: string;
  mobile: string;
  timestamp: string;
}

const AdminSubmissions: React.FC = () => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/submissions');
      if (response.ok) {
        const data = await response.json();
        setSubmissions(data.reverse()); // Newest first
      }
    } catch (error) {
      console.error('Error fetching submissions:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  return (
    <div className="px-5 py-8 text-[var(--ink)] md:px-8 md:py-10">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mono-label">Admin</p>
            <h1 className="mt-3 flex items-center gap-3 text-[clamp(1.8rem,3.6vw,2.5rem)] font-semibold tracking-[-0.03em] t-ink">
              <Database className="h-6 w-6" aria-hidden="true" />
              Form submissions
            </h1>
            <p className="mt-2 text-[0.9rem] t-muted">
              View and manage demo enquiries from the website.
            </p>
          </div>
          <button type="button" onClick={fetchSubmissions} className="btn-secondary btn-sm" disabled={loading}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            {loading ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        <div className="mt-8">
          {loading && submissions.length === 0 ? (
            <div className="card py-20 text-center text-[0.9rem] t-muted">Loading submissions…</div>
          ) : submissions.length === 0 ? (
            <div className="rounded-[14px] border border-dashed border-[var(--line-strong)] py-20 text-center">
              <p className="text-[0.9rem] t-muted">No submissions found yet.</p>
            </div>
          ) : (
            <div className="grid gap-3">
              {submissions.map((sub) => (
                <div key={sub.id} className="card p-5 md:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-2)]">
                        <Building2 className="h-4 w-4 t-ink" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="text-[1rem] font-semibold t-ink">{sub.firmName}</h2>
                        <div className="mono mt-1 flex items-center gap-1.5 text-[0.68rem] t-muted">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {new Date(sub.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <a href={`tel:${sub.mobile}`} className="btn-primary btn-sm">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      Call now
                    </a>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[var(--line)] pt-5 sm:grid-cols-3">
                    <div className="flex items-center gap-2.5">
                      <Users className="h-4 w-4 t-muted" aria-hidden="true" />
                      <div>
                        <p className="mono-label !text-[0.56rem]">Partners</p>
                        <p className="mt-0.5 text-[0.86rem] font-semibold t-ink">{sub.partners}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <FileBarChart className="h-4 w-4 t-muted" aria-hidden="true" />
                      <div>
                        <p className="mono-label !text-[0.56rem]">Annual audits</p>
                        <p className="mt-0.5 text-[0.86rem] font-semibold t-ink">{sub.audits}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 t-muted" aria-hidden="true" />
                      <div>
                        <p className="mono-label !text-[0.56rem]">Mobile</p>
                        <p className="mt-0.5 text-[0.86rem] font-semibold t-ink">{sub.mobile}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card mt-8 p-5 md:p-6">
          <h2 className="text-[0.9rem] font-semibold t-ink">Traffic insights</h2>
          <p className="mt-2 text-[0.82rem] leading-relaxed t-muted">
            To view detailed website traffic (visitors, page views, location), please log in to your{' '}
            <a
              href="https://analytics.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              Google Analytics Dashboard
            </a>
            . The tracking code is included in the website source.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminSubmissions;
