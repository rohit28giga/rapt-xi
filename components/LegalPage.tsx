import React from 'react';

interface LegalPageProps {
  kind: 'privacy' | 'terms';
  onNavigate: (path: string) => void;
}

const LegalPage: React.FC<LegalPageProps> = ({ kind, onNavigate }) => {
  const isPrivacy = kind === 'privacy';
  return (
    <main className="relative">
      <div className="mx-auto max-w-[820px] px-5 py-12 md:px-8 md:py-16">
        <p className="mono-label">Legal</p>
        <h1 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.2rem)] t-ink">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </h1>
        <p className="mt-3 text-[0.8rem] t-muted">Last updated: January 2027</p>

        <div className="prose-simple mt-8">
          {isPrivacy ? (
            <>
              <p>
                This policy explains what information Rapt XI collects through this website and how
                we use it.
              </p>
              <h2>Information you give us</h2>
              <p>
                When you book a demo or contact us, you can share your name, firm name, number of
                partners, annual audits and phone number. We use these details only to contact you
                about Rapt XI and to schedule a demonstration.
              </p>
              <h2>Information collected automatically</h2>
              <p>
                This website may use basic analytics to understand page visits. We store your theme
                preference (light or dark) in your browser so the site shows the same theme on your
                next visit.
              </p>
              <h2>How we use information</h2>
              <ul>
                <li>To respond to demo requests and enquiries.</li>
                <li>To operate and improve this website.</li>
                <li>To meet legal and accounting obligations.</li>
              </ul>
              <h2>Sharing</h2>
              <p>
                We do not sell your details. We share information only with service providers that
                help us run the website and our business, or when the law requires it.
              </p>
              <h2>Your choices</h2>
              <p>
                To ask for a copy of your details, or to ask us to delete them, write to{' '}
                <a href="mailto:solutions@rapt.ai" className="link-underline">
                  solutions@rapt.ai
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                These terms apply to your use of this website. By using the website, you agree to
                these terms.
              </p>
              <h2>About this website</h2>
              <p>
                This website describes the Rapt XI product. Product interface previews on this
                website use sample data and are marked as illustrative. They show how the product
                works and are not real client data.
              </p>
              <h2>Use of the website</h2>
              <ul>
                <li>Do not misuse the website or attempt to disrupt it.</li>
                <li>Do not rely on website content as tax, legal or accounting advice.</li>
                <li>Product availability and features may change.</li>
              </ul>
              <h2>Intellectual property</h2>
              <p>
                The Rapt XI name, design, text and product previews on this website belong to Rapt
                XI. Third-party product names are used only to show file compatibility.
              </p>
              <h2>Contact</h2>
              <p>
                Questions about these terms can be sent to{' '}
                <a href="mailto:solutions@rapt.ai" className="link-underline">
                  solutions@rapt.ai
                </a>
                .
              </p>
            </>
          )}
        </div>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-[var(--line)] pt-6">
          <button type="button" onClick={() => onNavigate('/contact')} className="btn-primary">
            Contact us
          </button>
          <button type="button" onClick={() => onNavigate('/')} className="btn-secondary">
            Back to home
          </button>
        </div>
      </div>
    </main>
  );
};

export default LegalPage;
