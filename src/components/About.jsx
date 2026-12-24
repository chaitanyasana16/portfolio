import { GraduationCap, MapPin, Target } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SpotlightCard from './SpotlightCard';

export default function About() {
  const { profile } = portfolioData;
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="pt-6 pb-8 sm:pt-7 sm:pb-9">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="mb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C2410C] dark:text-[#E06D44]">
            01 / About Me
          </p>
          <h2 className="mt-1.5 font-display text-[clamp(1.2rem,2.1vw,1.7rem)] font-bold text-[#1C1B18] sm:whitespace-nowrap dark:text-[#F2EFE9]">
            Engineering reliable software &amp; measurable digital growth
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <SpotlightCard className="rounded-2xl border border-[#DCD9D0] bg-white p-6 shadow-xs hover:border-[#C2410C]/60 sm:p-8 lg:col-span-7 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60">
            <p className="text-base leading-relaxed text-[#1C1B18] dark:text-[#F2EFE9]">
              {profile.shortBio}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#636058] dark:text-[#A39E93]">
              {profile.extendedBio}
            </p>
          </SpotlightCard>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <SpotlightCard className="group flex items-start gap-4 rounded-2xl border border-[#DCD9D0] bg-white p-5 shadow-xs hover:border-[#C2410C]/60 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECEAE4] text-[#C2410C] transition-transform duration-200 group-hover:scale-110 dark:bg-[#262420] dark:text-[#E06D44]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#1C1B18] dark:text-[#F2EFE9]">
                  Education
                </h3>
                <p className="mt-1 text-sm text-[#1C1B18] dark:text-[#F2EFE9]">
                  {profile.college}
                </p>
                <p className="text-xs text-[#636058] dark:text-[#A39E93]">{profile.year}</p>
              </div>
            </SpotlightCard>

            <SpotlightCard className="group flex items-start gap-4 rounded-2xl border border-[#DCD9D0] bg-white p-5 shadow-xs hover:border-[#C2410C]/60 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECEAE4] text-[#C2410C] transition-transform duration-200 group-hover:scale-110 dark:bg-[#262420] dark:text-[#E06D44]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#1C1B18] dark:text-[#F2EFE9]">
                  Location &amp; Remote Availability
                </h3>
                <p className="mt-1 text-sm text-[#636058] dark:text-[#A39E93]">
                  {profile.location} · Available worldwide for remote projects
                </p>
              </div>
            </SpotlightCard>

            <SpotlightCard className="group flex items-start gap-4 rounded-2xl border border-[#DCD9D0] bg-white p-5 shadow-xs hover:border-[#C2410C]/60 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECEAE4] text-[#C2410C] transition-transform duration-200 group-hover:scale-110 dark:bg-[#262420] dark:text-[#E06D44]">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#1C1B18] dark:text-[#F2EFE9]">
                  What Drives Me
                </h3>
                <p className="mt-1 text-sm text-[#636058] dark:text-[#A39E93]">
                  Shipping clean code, automating repetitive deployments, and helping clients turn traffic into results.
                </p>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
