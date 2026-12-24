import { useEffect, useState } from 'react';
import { ArrowRight, Download, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const ROLES = [
  'Full-Stack Web Developer',
  'Cloud & DevOps Engineer',
  'Digital Marketing Strategist',
  'Computer Science Student',
];

export default function Hero() {
  const { profile } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#DCD9D0] bg-grid-pattern pt-8 pb-10 sm:pt-12 sm:pb-12 dark:border-[#2E2C28]"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-4 inline-flex max-w-full items-start gap-2 rounded-full border border-[#DCD9D0] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#636058] sm:items-center sm:py-1 sm:text-xs dark:border-[#33312C] dark:bg-[#1E1D1B] dark:text-[#A39E93]">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#2D6A4F] sm:mt-0 dark:bg-[#52B788]" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="font-display text-[clamp(1.85rem,3.6vw,2.95rem)] font-bold leading-[1.12] tracking-tight text-[#1C1B18] dark:text-[#F2EFE9]">
              Hi, I&apos;m{' '}
              <span className="whitespace-nowrap text-[#C2410C] dark:text-[#E06D44]">
                {profile.name}
              </span>
              .
            </h1>

            <p className="mt-3 flex flex-col items-start gap-1.5 font-mono text-xs font-semibold tracking-wide uppercase sm:flex-row sm:flex-wrap sm:items-center sm:gap-2 sm:text-sm">
              <span className="rounded-md bg-[#ECEAE4] px-2.5 py-1 text-[#C2410C] dark:bg-[#262420] dark:text-[#E06D44]">
                {ROLES[roleIndex]}
              </span>
              <span className="hidden text-[#A39E93] sm:inline">·</span>
              <span className="text-[#636058] dark:text-[#A39E93]">{profile.college}</span>
            </p>

            <p className="mt-4 max-w-2xl text-[clamp(0.95rem,1.25vw,1.05rem)] leading-relaxed text-[#4A4740] dark:text-[#A39E93]">
              {profile.tagline}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href="#contact"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9A3412] sm:px-6 dark:bg-[#E06D44] dark:text-[#141413] dark:hover:bg-[#ea805b]"
              >
                Hire Me
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#DCD9D0] bg-white px-4 py-3 text-sm font-semibold text-[#1C1B18] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C2410C] hover:text-[#C2410C] sm:px-5 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:text-[#F2EFE9] dark:hover:border-[#E06D44] dark:hover:text-[#E06D44]"
              >
                View Projects
              </a>

              <a
                href={profile.resumeUrl}
                download
                className="col-span-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#DCD9D0] bg-[#ECEAE4]/70 px-5 py-3 text-sm font-medium text-[#4A4740] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ECEAE4] sm:col-span-1 dark:border-[#33312C] dark:bg-[#262420] dark:text-[#A39E93] dark:hover:text-[#F2EFE9]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-2.5 text-sm text-[#636058] dark:text-[#A39E93]">
              <span className="w-full whitespace-nowrap font-mono text-xs uppercase tracking-wider sm:w-auto">Connect &amp; Follow:</span>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                title="Follow on GitHub (@chaitanyasana16)"
                aria-label="Follow on GitHub"
                className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCD9D0] bg-white text-[#1C1B18] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1C1B18] hover:bg-[#1C1B18] hover:text-white hover:shadow-md sm:h-9 sm:w-9 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:text-[#F2EFE9] dark:hover:border-[#F2EFE9] dark:hover:bg-[#F2EFE9] dark:hover:text-[#141413]"
              >
                <Github className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                title="Connect on LinkedIn"
                aria-label="Connect on LinkedIn"
                className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCD9D0] bg-white text-[#0A66C2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-md sm:h-9 sm:w-9 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:text-[#60A5FA] dark:hover:border-[#0A66C2] dark:hover:bg-[#0A66C2] dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
              </a>
              <a
                href={profile.contact.instagram}
                target="_blank"
                rel="noreferrer"
                title="Follow on Instagram (@iam.chaitanya18)"
                aria-label="Follow on Instagram"
                className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCD9D0] bg-white text-[#E1306C] transition-all duration-200 hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:text-white hover:shadow-md sm:h-9 sm:w-9 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:text-[#F472B6] dark:hover:border-transparent dark:hover:text-white"
              >
                <Instagram className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                title={`Email ${profile.contact.email}`}
                aria-label="Send email"
                className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCD9D0] bg-white text-[#EA4335] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EA4335] hover:bg-[#EA4335] hover:text-white hover:shadow-md sm:h-9 sm:w-9 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:text-[#F87171] dark:hover:border-[#EA4335] dark:hover:bg-[#EA4335] dark:hover:text-white"
              >
                <Mail className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <SpotlightCard className="overflow-hidden rounded-2xl border border-[#DCD9D0] bg-white p-6 shadow-sm hover:border-[#C2410C]/60 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60">
              <div className="mb-4 flex items-center justify-between border-b border-[#ECEAE4] pb-3 dark:border-[#2E2C28]">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-[#E06D44]">
                  Profile Snapshot
                </span>
                <span className="font-mono text-xs text-[#636058] dark:text-[#A39E93]">
                  {profile.location}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {profile.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#ECEAE4] bg-[#F6F5F1] p-3.5 dark:border-[#2E2C28] dark:bg-[#141413]"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#636058] dark:text-[#A39E93]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#1C1B18] dark:text-[#F2EFE9]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-[#ECEAE4] bg-[#F6F5F1] p-3.5 font-mono text-xs text-[#4A4740] dark:border-[#2E2C28] dark:bg-[#141413] dark:text-[#A39E93]">
                <span className="font-semibold text-[#1C1B18] dark:text-[#F2EFE9]">Pipeline:</span>{' '}
                lint → test → build → docker → deploy
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
