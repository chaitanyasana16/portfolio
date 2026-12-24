import { useState } from 'react';
import { ArrowRight, BookOpen, Clock, Lightbulb, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SpotlightCard from './SpotlightCard';

export default function LearningLog() {
  const { learningLog } = portfolioData;
  const [activePost, setActivePost] = useState(null);
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="blog"
      className="border-y border-[#DCD9D0] bg-[#ECEAE4]/60 pt-6 pb-8 sm:pt-7 sm:pb-9 dark:border-[#2E2C28] dark:bg-[#191816]"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C2410C] dark:text-[#E06D44]">
              08 / Engineering &amp; Learning Log
            </p>
            <h2 className="mt-1 font-display text-[clamp(1.2rem,2.1vw,1.7rem)] font-bold text-[#1C1B18] sm:whitespace-nowrap dark:text-[#F2EFE9]">
              Notes from building &amp; deploying in public
            </h2>
          </div>
          <p className="text-xs text-[#636058] dark:text-[#A39E93]">
            Click any note to read the full technical breakdown.
          </p>
        </div>

        {/* Swipeable horizontal snap-cards on mobile, clean 3-column grid on desktop */}
        <div className="-mx-4 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {learningLog.map((post) => (
            <SpotlightCard
              as="article"
              key={post.id}
              className="group flex w-[84vw] max-w-[330px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#DCD9D0] bg-white p-5 shadow-xs hover:border-[#C2410C]/60 hover:shadow-md sm:w-auto sm:max-w-none dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#636058] dark:text-[#A39E93]">
                  <span className="rounded-md bg-[#ECEAE4] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#C2410C] dark:bg-[#262420] dark:text-[#E06D44]">
                    {post.tag}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[11px]">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-base font-bold leading-snug text-[#1C1B18] group-hover:text-[#C2410C] dark:text-[#F2EFE9] dark:group-hover:text-[#E06D44]">
                  {post.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#636058] dark:text-[#A39E93]">
                  {post.summary}
                </p>

                {post.takeaway && (
                  <div className="mt-3.5 flex items-start gap-2 rounded-xl border border-[#ECEAE4] bg-[#F6F5F1] p-3 text-[11px] leading-snug text-[#1C1B18] dark:border-[#2E2C28] dark:bg-[#141413] dark:text-[#F2EFE9]">
                    <Lightbulb
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2410C] dark:text-[#E06D44]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold">Key takeaway: </strong>
                      {post.takeaway}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#ECEAE4] pt-3 dark:border-[#2E2C28]">
                <span className="font-mono text-[11px] text-[#636058] dark:text-[#A39E93]">
                  {post.date}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[#C2410C] hover:underline sm:min-h-0 dark:text-[#E06D44]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Read full note
                  <ArrowRight
                    className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="post-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DCD9D0] bg-white p-6 shadow-2xl dark:border-[#33312C] dark:bg-[#1E1D1B]">
            <div className="flex items-start justify-between gap-4 border-b border-[#ECEAE4] pb-4 dark:border-[#2E2C28]">
              <div>
                <span className="font-mono text-xs font-semibold text-[#C2410C] dark:text-[#E06D44]">
                  {activePost.tag} · {activePost.date} · {activePost.readTime}
                </span>
                <h3
                  id="post-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#1C1B18] dark:text-[#F2EFE9]"
                >
                  {activePost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close note"
                className="rounded-lg p-2 text-[#636058] hover:bg-[#ECEAE4] hover:text-[#1C1B18] dark:text-[#A39E93] dark:hover:bg-[#262420] dark:hover:text-[#F2EFE9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activePost.takeaway && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#ECEAE4] bg-[#F6F5F1] p-3 text-xs font-medium text-[#1C1B18] dark:border-[#2E2C28] dark:bg-[#141413] dark:text-[#F2EFE9]">
                <Lightbulb
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C] dark:text-[#E06D44]"
                  aria-hidden="true"
                />
                <span>{activePost.takeaway}</span>
              </div>
            )}

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4A4740] dark:text-[#A39E93]">
              {activePost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
