import { Quote } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SpotlightCard from './SpotlightCard';

export default function Testimonials() {
  const { testimonials } = portfolioData;
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="testimonials" className="pt-6 pb-8 sm:pt-7 sm:pb-9">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="mb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C2410C] dark:text-[#E06D44]">
            07 / Testimonials
          </p>
          <h2 className="mt-1.5 font-display text-[clamp(1.2rem,2.1vw,1.7rem)] font-bold text-[#1C1B18] sm:whitespace-nowrap dark:text-[#F2EFE9]">
            What clients &amp; collaborators say
          </h2>
          <p className="mt-2 text-xs text-[#636058] dark:text-[#A39E93]">
            Sample placeholders shown below—replace with real feedback in{' '}
            <code className="font-mono">src/data/portfolioData.js</code>.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <SpotlightCard
              as="figure"
              key={item.author}
              className="flex flex-col justify-between rounded-2xl border border-[#DCD9D0] bg-white p-6 shadow-xs hover:border-[#C2410C]/60 hover:shadow-md dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60"
            >
              <div>
                <Quote className="mb-3 h-6 w-6 text-[#C2410C]/60 dark:text-[#E06D44]/60" aria-hidden="true" />
                <blockquote className="text-sm leading-relaxed text-[#1C1B18] dark:text-[#F2EFE9]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-5 border-t border-[#ECEAE4] pt-4 dark:border-[#2E2C28]">
                <div className="text-sm font-semibold text-[#1C1B18] dark:text-[#F2EFE9]">
                  {item.author}
                </div>
                <div className="text-xs text-[#636058] dark:text-[#A39E93]">{item.role}</div>
              </figcaption>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
