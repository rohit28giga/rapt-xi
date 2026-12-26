import React, { useState } from 'react';
import { Mail, Phone, Building2, Users, FileBarChart, Send, CheckCircle2 } from 'lucide-react';

const inputClass =
  'w-full rounded-2xl border border-[var(--line)] bg-[var(--bg)] py-3.5 pl-11 pr-4 text-[0.9rem] t-ink placeholder:text-[var(--muted)] transition-colors focus:border-[var(--ink)] focus:outline-none';

const ContactUs: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firmName: '',
    partners: '',
    audits: '',
    mobile: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert('Failed to send request. Please try again or contact us directly.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again.');
    }
  };

  if (submitted) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center px-5 py-12">
        <div className="glass w-full max-w-md rounded-[32px] p-8 text-center md:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)]">
            <CheckCircle2 className="h-8 w-8 text-[#111111]" />
          </div>
          <h2 className="mt-6 text-[1.7rem] font-extrabold tracking-tight t-ink">Request received</h2>
          <p className="mt-3 text-[0.92rem] leading-relaxed t-muted">
            Our deployment team will reach out to your firm within 24 hours to schedule your
            personalized RAPT Xi demonstration.
          </p>
          <button
            type="button"
            onClick={() => (window.location.href = '/')}
            className="btn-primary mt-7 w-full"
          >
            Back to home
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="relative pb-16 pt-4 md:pb-24 md:pt-8">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: content */}
          <div>
            <span className="mono-label inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-[var(--ink)] opacity-30" />
              Contact
            </span>
            <h1 className="display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] t-ink">
              Reach out to us.
            </h1>
            <p className="copy mt-5 max-w-lg">
              Tell us about your firm and we will schedule a Rapt XI demonstration for your team.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)]">
                  <Phone className="h-5 w-5 t-ink" />
                </div>
                <div>
                  <h4 className="text-[0.9rem] font-bold t-ink">Direct lines</h4>
                  <p className="mt-1 text-[0.86rem] t-muted">
                    <a href="tel:+919632441733" className="transition-colors hover:text-[var(--ink)]">
                      +91 96324 41733
                    </a>
                  </p>
                  <p className="text-[0.86rem] t-muted">
                    <a href="tel:+919739101333" className="transition-colors hover:text-[var(--ink)]">
                      +91 97391 01333
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--chip-bg)]">
                  <Mail className="h-5 w-5 t-ink" />
                </div>
                <div>
                  <h4 className="text-[0.9rem] font-bold t-ink">Email</h4>
                  <p className="mt-1 text-[0.86rem] t-muted">
                    <a href="mailto:solutions@rapt.ai" className="transition-colors hover:text-[var(--ink)]">
                      solutions@rapt.ai
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="glass rounded-[32px] p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="firmName" className="mono-label ml-1">
                  Firm name
                </label>
                <div className="relative mt-2">
                  <Building2 className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 t-muted" />
                  <input
                    id="firmName"
                    required
                    type="text"
                    className={inputClass}
                    value={formData.firmName}
                    onChange={(e) => setFormData({ ...formData, firmName: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="partners" className="mono-label ml-1">
                    Partners
                  </label>
                  <div className="relative mt-2">
                    <Users className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 t-muted" />
                    <input
                      id="partners"
                      required
                      type="number"
                      min={1}
                      className={inputClass}
                      value={formData.partners}
                      onChange={(e) => setFormData({ ...formData, partners: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="audits" className="mono-label ml-1">
                    Annual audits
                  </label>
                  <div className="relative mt-2">
                    <FileBarChart className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 t-muted" />
                    <input
                      id="audits"
                      required
                      type="number"
                      min={0}
                      className={inputClass}
                      value={formData.audits}
                      onChange={(e) => setFormData({ ...formData, audits: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="mobile" className="mono-label ml-1">
                  Mobile number
                </label>
                <div className="relative mt-2">
                  <Phone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 t-muted" />
                  <input
                    id="mobile"
                    required
                    type="tel"
                    className={inputClass}
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full !py-4">
                Submit enquiry
                <Send className="h-4 w-4" />
              </button>

              <p className="text-center text-[0.68rem] t-muted">
                We use these details only to contact you about Rapt XI.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
