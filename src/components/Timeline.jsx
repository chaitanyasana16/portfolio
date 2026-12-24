import { Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SpotlightCard from './SpotlightCard';

export default function Timeline() {
  const { timeline } = portfolioData;
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="timeline"
      className="border-y border-[#DCD9D0] bg-[#ECEAE4]/60 pt-6 pb-8 sm:pt-7 sm:pb-9 dark:border-[#2E2C28] dark:bg-[#191816]"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="mb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C2410C] dark:text-[#E06D44]">
            06 / Experience &amp; Education
          </p>
          <h2 className="mt-1.5 font-display text-[clamp(1.2rem,2.1vw,1.7rem)] font-bold text-[#1C1B18] sm:whitespace-nowrap dark:text-[#F2EFE9]">
            Academic foundation &amp; hands-on milestones
          </h2>
        </div>

        <ol className="relative ml-2 space-y-5 border-l border-[#DCD9D0] pl-5 sm:ml-0 sm:space-y-6 sm:pl-6 dark:border-[#33312C]">
          {timeline.map((item, index) => {
            const isEdu = item.type === 'Education';
            return (
              <li key={`${item.title}-${index}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] flex h-7 w-7 items-center justify-center rounded-full border border-[#DCD9D0] bg-white text-[#C2410C] shadow-xs sm:-left-[37px] dark:border-[#33312C] dark:bg-[#1E1D1B] dark:text-[#E06D44]"
                >
                  {isEdu ? (
                    <GraduationCap className="h-3.5 w-3.5" />
                  ) : (
                    <Briefcase className="h-3.5 w-3.5" />
                  )}
                </span>

                <SpotlightCard className="rounded-2xl border border-[#DCD9D0] bg-white p-5 shadow-xs hover:border-[#C2410C]/60 hover:shadow-md dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#ECEAE4] px-3 py-0.5 font-mono text-xs font-semibold text-[#C2410C] dark:bg-[#262420] dark:text-[#E06D44]">
                      {item.period}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#636058] dark:text-[#A39E93]">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold text-[#1C1B18] dark:text-[#F2EFE9]">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-[#C2410C] dark:text-[#E06D44]">
                    {item.organization}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#636058] dark:text-[#A39E93]">
                    {item.description}
                  </p>
                </SpotlightCard>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
