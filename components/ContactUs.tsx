import React, { useState } from 'react';
import { Mail, Phone, CheckCircle2 } from 'lucide-react';

interface ContactUsProps {
  onNavigate: (path: string) => void;
}

const ContactUs: React.FC<ContactUsProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firmName: '',
    partners: '',
    audits: '',
    mobile: '',
  });

  const [heroEmail] = useState<string>(() => {
    try {
      return sessionStorage.getItem('rapt-demo-email') || '';
    } catch {
      return '';
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        try {
          sessionStorage.removeItem('rapt-demo-email');
        } catch {
          /* storage may be blocked */
        }
        setSubmitted(true);
      } else {
        setError('Could not send the request. Please try again or email solutions@rapt.ai.');
      }
    } catch (submitError) {
      console.error('Error submitting form:', submitError);
      setError('Could not send the request. Please try again or email solutions@rapt.ai.');
    }
  };

  if (submitted) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center px-5 py-14">
        <div className="card card-shadow w-full max-w-md p-8 text-center md:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)]">
            <CheckCircle2 className="h-7 w-7 text-[#111111]" aria-hidden="true" />
          </div>
          <h2 className="mt-6 text-[1.6rem] font-semibold tracking-[-0.03em] t-ink">Request received</h2>
          <p className="mt-3 text-[0.92rem] leading-relaxed t-muted">
            Our team will reach out to your firm within 24 hours to schedule your personalised Rapt
            XI demonstration.
          </p>
          <button type="button" onClick={() => onNavigate('/')} className="btn-primary mt-7 w-full">
            Back to home
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative">
      <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-8 md:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: content */}
          <div>
            <p className="mono-label">Book a demo</p>
            <h1 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.2rem)] t-ink">
              Reach out to us.
            </h1>
            <p className="copy mt-4 max-w-lg">
              Tell us about your firm and we will schedule a Rapt XI demonstration for your team.
            </p>
            {heroEmail && (
              <p className="mono-label mt-4 !normal-case !tracking-normal !text-[0.72rem]">
                Demo request for {heroEmail}
              </p>
            )}

            <div className="mt-9 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)]">
                  <Phone className="h-4 w-4 t-ink" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[0.88rem] font-semibold t-ink">Direct lines</h3>
                  <p className="mt-1 text-[0.86rem] t-muted">
                    <a href="tel:+919632441733" className="hover:text-[var(--ink)]">
                      +91 96324 41733
                    </a>
                  </p>
                  <p className="text-[0.86rem] t-muted">
                    <a href="tel:+919739101333" className="hover:text-[var(--ink)]">
                      +91 97391 01333
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)]">
                  <Mail className="h-4 w-4 t-ink" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[0.88rem] font-semibold t-ink">Email</h3>
                  <p className="mt-1 text-[0.86rem] t-muted">
                    <a href="mailto:solutions@rapt.ai" className="hover:text-[var(--ink)]">
                      solutions@rapt.ai
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="card card-shadow p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="firmName" className="field-label">
                  Firm name
                </label>
                <input
                  id="firmName"
                  required
                  type="text"
                  className="field"
                  value={formData.firmName}
                  onChange={(e) => setFormData({ ...formData, firmName: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="partners" className="field-label">
                    Partners
                  </label>
                  <input
                    id="partners"
                    required
                    type="number"
                    min={1}
                    className="field"
                    value={formData.partners}
                    onChange={(e) => setFormData({ ...formData, partners: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="audits" className="field-label">
                    Annual audits
                  </label>
                  <input
                    id="audits"
                    required
                    type="number"
                    min={0}
                    className="field"
                    value={formData.audits}
                    onChange={(e) => setFormData({ ...formData, audits: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="mobile" className="field-label">
                  Mobile number
                </label>
                <input
                  id="mobile"
                  required
                  type="tel"
                  className="field"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                />
              </div>

              {error && (
                <p role="alert" className="text-[0.8rem] t-bad">
                  {error}
                </p>
              )}

              <button type="submit" className="btn-primary w-full !py-3.5">
                Submit enquiry
              </button>

              <p className="text-center text-[0.74rem] t-muted">
                We use these details only to contact you about Rapt XI.
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactUs;
