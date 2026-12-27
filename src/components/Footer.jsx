import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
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
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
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
            <nav aria-label="Footer legal and info links" className="flex flex-wrap items-center justify-center gap-3 text-[11px] sm:justify-start">
              <a href="/about" aria-label="About Chaitanya Sana page" className="hover:text-[#9A3412] hover:underline dark:hover:text-[#E06D44]">
                About Page
              </a>
              <a href="/contact" aria-label="Contact Chaitanya Sana page" className="hover:text-[#9A3412] hover:underline dark:hover:text-[#E06D44]">
                Contact Page
              </a>
              <a href="/terms" className="hover:text-[#C2410C] hover:underline dark:hover:text-[#E06D44]">
                Terms
              </a>
              <a href="/privacy" className="hover:text-[#C2410C] hover:underline dark:hover:text-[#E06D44]">
                Privacy
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email Chaitanya Sana"
              title={profile.contact.email}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCD9D0] bg-white/80 text-[#636058] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EA4335] hover:bg-[#EA4335] hover:text-white sm:h-9 sm:w-9 dark:border-[#33312C] dark:bg-[#1E1D1B]/80 dark:text-[#A39E93] dark:hover:border-[#EA4335] dark:hover:bg-[#EA4335] dark:hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub (@chaitanyasana16)"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCD9D0] bg-white/80 text-[#636058] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1C1B18] hover:bg-[#1C1B18] hover:text-white sm:h-9 sm:w-9 dark:border-[#33312C] dark:bg-[#1E1D1B]/80 dark:text-[#A39E93] dark:hover:border-[#F2EFE9] dark:hover:bg-[#F2EFE9] dark:hover:text-[#141413]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCD9D0] bg-white/80 text-[#636058] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white sm:h-9 sm:w-9 dark:border-[#33312C] dark:bg-[#1E1D1B]/80 dark:text-[#A39E93] dark:hover:border-[#0A66C2] dark:hover:bg-[#0A66C2] dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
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
      </div>
    </footer>
  );
}
