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
    <section
      id="team"
      className={`relative scroll-mt-28 ${embedded ? 'py-16 md:py-24' : 'py-10 md:py-16'}`}
    >
      <div className="mx-auto max-w-[1100px] px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mono-label inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[var(--ink)] opacity-30" />
            Team
          </span>
          <h2 className="h2 mt-4 t-ink">The team behind Rapt XI.</h2>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="glass glass-hover relative overflow-hidden rounded-[32px] p-7 md:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="monogram" aria-hidden="true">
                  {member.initials}
                </div>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] t-ink transition-colors hover:bg-[var(--surface)]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>

              <h3 className="mt-7 text-[1.5rem] font-extrabold tracking-tight t-ink">{member.name}</h3>
              <p className="mono-label mt-2">{member.role}</p>
              <p className="mt-4 text-[0.9rem] leading-relaxed t-muted">{member.desc}</p>

              <div className="mt-7 flex items-center gap-2 border-t border-[var(--line)] pt-5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-[0.72rem] font-semibold t-muted">Rapt XI</span>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-[0.95rem] font-medium t-muted">
          &ldquo;Built in collaboration with Chartered Accountants and audit professionals.&rdquo;
        </p>
      </div>
    </section>
  );
};

export default TeamSection;
