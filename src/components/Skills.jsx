import { BarChart3, Cloud, Database, GitBranch, Layout, Server } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SpotlightCard from './SpotlightCard';

const iconMap = {
  Layout,
  Server,
  Database,
  Cloud,
  GitBranch,
  BarChart3,
};

const levelDot = {
  Advanced: 'bg-[#2D6A4F] dark:bg-[#52B788]',
  Intermediate: 'bg-[#C2410C] dark:bg-[#E06D44]',
  Beginner: 'bg-[#A39E93] dark:bg-[#636058]',
};

export default function Skills() {
  const { skillGroups } = portfolioData;
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="skills"
      className="border-y border-[#DCD9D0] bg-[#ECEAE4]/60 pt-6 pb-8 sm:pt-7 sm:pb-9 dark:border-[#2E2C28] dark:bg-[#191816]"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C2410C] dark:text-[#E06D44]">
              02 / Skills &amp; Technologies
            </p>
            <h2 className="mt-1 font-display text-[clamp(1.2rem,2.1vw,1.7rem)] font-bold text-[#1C1B18] sm:whitespace-nowrap dark:text-[#F2EFE9]">
              Full-stack, Cloud, DevOps &amp; Marketing toolkit
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#636058] dark:text-[#A39E93]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#2D6A4F] dark:bg-[#52B788]" />
              Advanced
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#C2410C] dark:bg-[#E06D44]" />
              Intermediate
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#A39E93] dark:bg-[#636058]" />
              Beginner
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-3 sm:gap-4">
          {skillGroups.map((group) => {
            const Icon = iconMap[group.icon] || Layout;
            return (
              <SpotlightCard
                as="article"
                key={group.category}
                className="group min-w-0 rounded-2xl border border-[#DCD9D0] bg-white p-3.5 shadow-xs hover:border-[#C2410C]/60 hover:shadow-md sm:p-4 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60"
              >
                <div className="mb-2.5 flex items-center gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ECEAE4] text-[#C2410C] transition-transform duration-200 group-hover:scale-110 dark:bg-[#262420] dark:text-[#E06D44]">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                  <h3 className="truncate font-display text-sm font-semibold text-[#1C1B18] sm:text-base dark:text-[#F2EFE9]">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      title={`${skill.name} — ${skill.level}`}
                      className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-[#ECEAE4] bg-[#F6F5F1] px-2 py-1 text-[11px] font-medium text-[#1C1B18] transition-colors hover:border-[#C2410C]/40 sm:text-xs dark:border-[#2E2C28] dark:bg-[#141413] dark:text-[#F2EFE9] dark:hover:border-[#E06D44]/40"
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          levelDot[skill.level] || levelDot.Intermediate
                        }`}
                        aria-hidden="true"
                      />
                      <span className="break-words">{skill.name}</span>
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
