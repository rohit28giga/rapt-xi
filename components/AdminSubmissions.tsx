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
    <div className="px-5 py-10 text-[var(--ink)] md:px-8 md:py-14">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mono-label inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-[var(--ink)] opacity-30" />
              Admin
            </span>
            <h1 className="mt-4 flex items-center gap-3 text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-tight t-ink">
              <Database className="h-7 w-7 text-[var(--ink)]" />
              Form submissions
            </h1>
            <p className="mt-2 text-[0.92rem] t-muted">
              View and manage demo enquiries from the website.
            </p>
          </div>
          <button type="button" onClick={fetchSubmissions} className="btn-ghost !py-3">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        <div className="mt-8">
          {loading && submissions.length === 0 ? (
            <div className="glass flex flex-col items-center justify-center rounded-[28px] py-20 t-muted">
              <RefreshCw className="mb-3 h-8 w-8 animate-spin" />
              <p className="text-[0.9rem]">Loading submissions…</p>
            </div>
          ) : submissions.length === 0 ? (
            <div className="rounded-[28px] border border-dashed border-[var(--line-strong)] py-20 text-center">
              <p className="text-[0.9rem] t-muted">No submissions found yet.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {submissions.map((sub) => (
                <div key={sub.id} className="glass rounded-[26px] p-5 md:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)]">
                        <Building2 className="h-5 w-5 t-ink" />
                      </div>
                      <div>
                        <h3 className="text-[1.05rem] font-bold t-ink">{sub.firmName}</h3>
                        <div className="mt-1 flex items-center gap-2 text-[0.66rem] t-muted">
                          <Clock className="h-3 w-3" />
                          {new Date(sub.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <a href={`tel:${sub.mobile}`} className="btn-primary !px-4 !py-2.5 !text-[0.78rem]">
                      <Phone className="h-3.5 w-3.5" />
                      Call now
                    </a>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[var(--line)] pt-5 sm:grid-cols-3">
                    <div className="flex items-center gap-3">
                      <Users className="h-4 w-4 t-muted" />
                      <div>
                        <p className="mono-label !text-[0.52rem]">Partners</p>
                        <p className="mt-0.5 text-[0.86rem] font-bold t-ink">{sub.partners}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FileBarChart className="h-4 w-4 t-muted" />
                      <div>
                        <p className="mono-label !text-[0.52rem]">Annual audits</p>
                        <p className="mt-0.5 text-[0.86rem] font-bold t-ink">{sub.audits}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 t-muted" />
                      <div>
                        <p className="mono-label !text-[0.52rem]">Mobile</p>
                        <p className="mt-0.5 text-[0.86rem] font-bold t-ink">{sub.mobile}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass mt-8 rounded-[26px] p-5 md:p-6">
          <h4 className="text-[0.9rem] font-bold t-ink">Traffic insights</h4>
          <p className="mt-2 text-[0.82rem] leading-relaxed t-muted">
            To view detailed website traffic (visitors, page views, location), please log in to your{' '}
            <a
              href="https://analytics.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline t-ink"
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
