import { Award, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SpotlightCard from './SpotlightCard';

export default function Certifications() {
  const { certifications } = portfolioData;
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="certifications" className="pt-6 pb-8 sm:pt-7 sm:pb-9">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="mb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C2410C] dark:text-[#E06D44]">
            05 / Certifications
          </p>
          <h2 className="mt-1.5 font-display text-[clamp(1.2rem,2.1vw,1.7rem)] font-bold text-[#1C1B18] sm:whitespace-nowrap dark:text-[#F2EFE9]">
            Verified credentials &amp; continuous learning
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert) => (
            <SpotlightCard
              as="article"
              key={cert.credentialId}
              className="group flex flex-col justify-between rounded-2xl border border-[#DCD9D0] bg-white p-5 shadow-xs hover:border-[#C2410C]/60 hover:shadow-md dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex h-10 items-center justify-center rounded-xl bg-[#ECEAE4] px-3 font-mono text-xs font-bold text-[#C2410C] dark:bg-[#262420] dark:text-[#E06D44]">
                    {cert.issuerCode}
                  </span>
                  <span className="font-mono text-xs text-[#636058] dark:text-[#A39E93]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-display text-base font-semibold leading-snug text-[#1C1B18] dark:text-[#F2EFE9]">
                  {cert.name}
                </h3>

                <p className="mt-2 flex items-center gap-1.5 text-xs text-[#636058] dark:text-[#A39E93]">
                  <Award className="h-3.5 w-3.5 text-[#C2410C] dark:text-[#E06D44]" aria-hidden="true" />
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#ECEAE4] pt-3 dark:border-[#2E2C28]">
                <span className="font-mono text-[11px] text-[#636058] dark:text-[#A39E93]">
                  {cert.credentialId}
                </span>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Verify ${cert.name} credential`}
                    className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[#9A3412] hover:underline sm:min-h-0 dark:text-[#E06D44]"
                  >
                  Verify
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
