import React from 'react';
import { Linkedin } from 'lucide-react';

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

        <div className="mt-10 grid max-w-4xl gap-4 md:grid-cols-2 md:gap-5">
          {teamMembers.map((member) => (
            <article key={member.name} className="card p-6 md:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#141714] text-[1.05rem] font-semibold tracking-[-0.02em] text-[var(--accent)]">
                  {member.initials}
                </div>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line-strong)] t-ink hover:bg-[var(--surface-2)]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <h2 className="mt-6 text-[1.3rem] font-semibold tracking-[-0.02em] t-ink">{member.name}</h2>
              <p className="mono-label mt-1.5">{member.role}</p>
              <p className="mt-3 text-[0.9rem] leading-relaxed t-muted">{member.desc}</p>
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
