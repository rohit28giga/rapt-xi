import React from 'react';
import { Linkedin } from 'lucide-react';
import { LogoMark } from './Navbar';

interface TeamMember {
  name: string;
  role: string;
  desc: string;
  linkedin: string;
  initials: string;
}

/* Only the two approved team members. Details come from the existing site. */
const teamMembers: TeamMember[] = [
  {
    name: 'Rohit Sairam',
    role: 'Founder & CEO',
    desc: 'Leading product vision and execution at RAPT Xi, focused on building automation systems that simplify audit workflows and help CA firms scale efficiently.',
    linkedin: 'https://www.linkedin.com/in/rohit-sairam-ba1666264',
    initials: 'RS',
  },
  {
    name: 'Abhay Prakash',
    role: 'Co-Founder & CFO',
    desc: 'Bridging the gap between cutting-edge technology and real-world compliance needs for modern CA firms.',
    linkedin: 'https://linkedin.com/in/abhayprakash03',
    initials: 'AP',
  },
];

interface TeamSectionProps {
  /** Inline section on the landing page, or the /team route page. */
  embedded?: boolean;
}

const TeamSection: React.FC<TeamSectionProps> = ({ embedded = false }) => {
  return (
    <main
      id="team"
      className={`relative scroll-mt-24 ${embedded ? 'py-16 md:py-24' : 'py-12 md:py-16'}`}
    >
      <div className="mx-auto max-w-[1100px] px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="mono-label">About and team</p>
          <h1 className="h2 mt-3 t-ink">The team behind Rapt XI.</h1>
          <p className="copy mt-4">
            We build structured reconciliation and audit workpapers for Chartered Accountant firms
            and enterprise tax teams.
          </p>
        </div>

        <div className="mt-10 grid max-w-[980px] gap-5 md:grid-cols-2 md:gap-6">
          {teamMembers.map((member, index) => (
            <article
              key={member.name}
              className="team-card card card-shadow"
              data-reveal
              style={{ '--d': `${index * 90}ms` } as React.CSSProperties}
            >
              <div className="team-plate">
                <div className="flex w-full items-start justify-between gap-4">
                  <span className="team-plate-meta">Team / {String(index + 1).padStart(2, '0')}</span>
                  <LogoMark size={18} />
                </div>
                <span className="team-monogram" aria-hidden="true">
                  {member.initials}
                </span>
              </div>

              <div className="p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-[1.3rem] font-semibold tracking-[-0.02em] t-ink">{member.name}</h2>
                    <p className="mono-label mt-1.5">{member.role}</p>
                  </div>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--line-strong)] t-ink transition-colors hover:bg-[var(--surface-2)]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-4 text-[0.9rem] leading-relaxed t-muted">{member.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-[0.92rem] font-medium t-muted">
          &ldquo;Built in collaboration with Chartered Accountants and audit professionals.&rdquo;
        </p>
      </div>
    </main>
  );
};

export default TeamSection;
