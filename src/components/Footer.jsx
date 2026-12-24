import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { profile } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#DCD9D0] bg-[#ECEAE4]/70 pt-5 pb-4 dark:border-[#2E2C28] dark:bg-[#111110]">
      {/* Subtle ambient glow matching the portfolio palette */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-16 h-64 w-64 rounded-full bg-[#C2410C]/12 blur-3xl dark:bg-[#E06D44]/15" />
        <div className="absolute -bottom-24 left-1/2 h-64 w-80 -translate-x-1/2 rounded-full bg-[#C2410C]/8 blur-3xl dark:bg-[#9A3412]/18" />
        <div className="absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#2D6A4F]/12 blur-3xl dark:bg-[#52B788]/12" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex justify-center overflow-hidden">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap bg-gradient-to-b from-[#1C1B18]/24 via-[#1C1B18]/10 to-transparent bg-clip-text font-display text-[clamp(1.75rem,8.5vw,5.25rem)] font-extrabold uppercase leading-none tracking-[0.04em] text-transparent dark:from-[#F2EFE9]/24 dark:via-[#F2EFE9]/10 dark:to-transparent"
          >
            {profile.name}
          </p>
        </div>

        <div className="mt-3 flex flex-col items-center justify-between gap-3 border-t border-[#DCD9D0]/70 pt-3.5 text-xs text-[#636058] sm:flex-row dark:border-[#2E2C28]/80 dark:text-[#A39E93]">
          <p className="text-center sm:text-left">
            © {year}{' '}
            <strong className="font-semibold uppercase tracking-wide text-[#1C1B18] dark:text-[#F2EFE9]">
              {profile.name}
            </strong>
            . Designed &amp; built with{' '}
            <span className="text-[#C2410C] dark:text-[#E06D44]" aria-label="love">
              ♥
            </span>
            .
          </p>

          <a
            href="#top"
            aria-label="Back to top"
            title="Back to top"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#DCD9D0] bg-white/80 text-[#636058] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C2410C] hover:bg-[#C2410C] hover:text-white hover:shadow-md sm:h-9 sm:w-9 dark:border-[#33312C] dark:bg-[#1E1D1B]/80 dark:text-[#A39E93] dark:hover:border-[#E06D44] dark:hover:bg-[#E06D44] dark:hover:text-[#141413]"
          >
            <ArrowUp
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
