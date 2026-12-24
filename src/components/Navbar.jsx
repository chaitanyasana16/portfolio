import { useState } from 'react';
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ activeSection, theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile, navLinks } = portfolioData;

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#DCD9D0] bg-[#F6F5F1]/90 backdrop-blur-md dark:border-[#2E2C28] dark:bg-[#141413]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="group flex min-h-[44px] items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#1C1B18] transition-colors hover:text-[#C2410C] dark:text-[#F2EFE9] dark:hover:text-[#E06D44]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C2410C] text-[#F6F5F1] shadow-xs transition-all duration-200 group-hover:scale-105 group-hover:bg-[#9A3412] dark:bg-[#E06D44] dark:text-[#141413] dark:group-hover:bg-[#ea805b]">
            <Terminal className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
          </span>
          <span>{profile.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors lg:text-sm ${
                  isActive
                    ? 'bg-[#ECEAE4] text-[#C2410C] dark:bg-[#262420] dark:text-[#E06D44]'
                    : 'text-[#636058] hover:text-[#1C1B18] dark:text-[#A39E93] dark:hover:text-[#F2EFE9]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCD9D0] bg-white text-[#1C1B18] transition-colors hover:border-[#C2410C] hover:text-[#C2410C] md:h-10 md:w-10 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:text-[#F2EFE9] dark:hover:border-[#E06D44] dark:hover:text-[#E06D44]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="hidden rounded-lg bg-[#C2410C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] sm:inline-flex dark:bg-[#E06D44] dark:text-[#141413] dark:hover:bg-[#ea805b]"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCD9D0] bg-white text-[#1C1B18] md:hidden dark:border-[#33312C] dark:bg-[#1E1D1B] dark:text-[#F2EFE9]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#DCD9D0] bg-[#F6F5F1] px-4 py-4 md:hidden dark:border-[#2E2C28] dark:bg-[#141413]"
        >
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleNavClick}
                  className={`flex min-h-[44px] items-center rounded-lg px-4 text-sm font-medium ${
                    isActive
                      ? 'bg-[#ECEAE4] text-[#C2410C] dark:bg-[#262420] dark:text-[#E06D44]'
                      : 'text-[#636058] hover:bg-[#ECEAE4] dark:text-[#A39E93] dark:hover:bg-[#1E1D1B]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#C2410C] px-4 text-sm font-semibold text-white dark:bg-[#E06D44] dark:text-[#141413]"
            >
              Hire Me
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
