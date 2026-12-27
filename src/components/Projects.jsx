import { Suspense, lazy, useState } from 'react';
import { Activity, ArrowRight, ArrowUpRight, FolderGit2, Layers, Sparkles, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SpotlightCard from './SpotlightCard';

const ArchitectureDiagram = lazy(() => import('./ArchitectureDiagram'));

const CATEGORIES = ['All', 'Web', 'Cloud', 'DevOps', 'Marketing'];

export default function Projects({ onRequestService }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArchitectureProject, setActiveArchitectureProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const { projects } = portfolioData;
  const { ref, isVisible } = useScrollReveal();

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(selectedCategory));

  return (
    <section
      id="projects"
      className="border-y border-[#DCD9D0] bg-[#ECEAE4]/60 pt-6 pb-8 sm:pt-7 sm:pb-9 dark:border-[#2E2C28] dark:bg-[#191816]"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end lg:gap-4">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C2410C] dark:text-[#E06D44]">
              04 / Featured Projects
            </p>
            <h2 className="mt-1 font-display text-[clamp(1.25rem,2vw,1.65rem)] font-bold text-[#1C1B18] lg:whitespace-nowrap dark:text-[#F2EFE9]">
              Selected work across Web, Cloud &amp; DevOps
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="-mx-4 flex shrink-0 gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 lg:flex-nowrap"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:min-h-[34px] sm:px-2.5 sm:py-1 ${
                    active
                      ? 'bg-[#C2410C] text-white shadow-xs dark:bg-[#E06D44] dark:text-[#141413]'
                      : 'border border-[#DCD9D0] bg-white text-[#4A4740] hover:border-[#C2410C] dark:border-[#33312C] dark:bg-[#1E1D1B] dark:text-[#A39E93] dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <SpotlightCard
              as="article"
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#DCD9D0] bg-white p-4 shadow-xs hover:border-[#C2410C]/60 hover:shadow-md sm:p-5 dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ECEAE4] bg-[#F6F5F1] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#C2410C] dark:border-[#2E2C28] dark:bg-[#141413] dark:text-[#E06D44]">
                    {project.isRealTime && (
                      <Activity className="h-3 w-3 text-[#2D6A4F] dark:text-[#52B788]" aria-hidden="true" />
                    )}
                    {project.badge}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#636058] dark:text-[#A39E93]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-base font-bold leading-snug text-[#1C1B18] group-hover:text-[#C2410C] dark:text-[#F2EFE9] dark:group-hover:text-[#E06D44]">
                  {project.title}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#636058] dark:text-[#A39E93]">
                  {project.problemSolved}
                </p>

                {project.metrics[0] && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#ECEAE4]/80 px-2.5 py-1 text-[11px] font-medium text-[#1C1B18] dark:bg-[#262420] dark:text-[#F2EFE9]">
                    <Sparkles className="h-3 w-3 text-[#C2410C] dark:text-[#E06D44]" aria-hidden="true" />
                    {project.metrics[0]}
                  </div>
                )}

                <div className="mt-3 flex flex-wrap gap-1">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#ECEAE4] bg-[#F6F5F1] px-2 py-0.5 font-mono text-[10px] text-[#4A4740] dark:border-[#2E2C28] dark:bg-[#141413] dark:text-[#A39E93]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="rounded-md px-1.5 py-0.5 font-mono text-[10px] text-[#636058] dark:text-[#A39E93]">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#ECEAE4] pt-2.5 sm:pt-3 dark:border-[#2E2C28]">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[#C2410C] hover:underline sm:min-h-0 dark:text-[#E06D44]"
                >
                  Explore details
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-1.5">
                  {project.hasArchitecture && (
                    <button
                      type="button"
                      onClick={() => setActiveArchitectureProject(project.title)}
                      title="View Architecture & CI/CD Diagram"
                      aria-label={`View architecture for ${project.title}`}
                      className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCD9D0] bg-[#F6F5F1] text-[#C2410C] transition-colors hover:border-[#C2410C] sm:h-8 sm:w-8 dark:border-[#33312C] dark:bg-[#141413] dark:text-[#E06D44]"
                    >
                      <Layers className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    </button>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="GitHub Repository"
                    aria-label={`GitHub for ${project.title}`}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCD9D0] bg-[#F6F5F1] text-[#1C1B18] transition-colors hover:border-[#C2410C] sm:h-8 sm:w-8 dark:border-[#33312C] dark:bg-[#141413] dark:text-[#F2EFE9]"
                  >
                    <FolderGit2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="Live Demo"
                    aria-label={`Live demo for ${project.title}`}
                    className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#C2410C] text-white transition-colors hover:bg-[#9A3412] sm:h-8 sm:w-8 dark:bg-[#E06D44] dark:text-[#141413]"
                  >
                    <ArrowUpRight className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DCD9D0] bg-white p-6 shadow-2xl dark:border-[#33312C] dark:bg-[#1E1D1B]">
            <div className="flex items-start justify-between gap-4 border-b border-[#ECEAE4] pb-4 dark:border-[#2E2C28]">
              <div>
                <span className="font-mono text-xs font-semibold text-[#C2410C] dark:text-[#E06D44]">
                  {selectedProject.badge} · {selectedProject.categories.join(' / ')}
                </span>
                <h3
                  id="project-detail-title"
                  className="mt-1 font-display text-xl font-bold text-[#1C1B18] dark:text-[#F2EFE9]"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="rounded-lg p-2 text-[#636058] hover:bg-[#ECEAE4] hover:text-[#1C1B18] dark:text-[#A39E93] dark:hover:bg-[#262420] dark:hover:text-[#F2EFE9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-[#E06D44]">
                  Problem Solved
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1C1B18] dark:text-[#F2EFE9]">
                  {selectedProject.problemSolved}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-[#E06D44]">
                  My Role &amp; Execution
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#636058] dark:text-[#A39E93]">
                  {selectedProject.role}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-[#E06D44]">
                  Key Outcomes
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-lg border border-[#DCD9D0] bg-[#F6F5F1] px-3 py-1 text-xs font-medium text-[#1C1B18] dark:border-[#33312C] dark:bg-[#141413] dark:text-[#F2EFE9]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-[#E06D44]">
                  Tech Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#DCD9D0] bg-[#F6F5F1] px-2.5 py-1 font-mono text-xs text-[#4A4740] dark:border-[#33312C] dark:bg-[#141413] dark:text-[#A39E93]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#ECEAE4] pt-4 dark:border-[#2E2C28]">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9A3412] dark:bg-[#E06D44] dark:text-[#141413]"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#DCD9D0] bg-[#F6F5F1] px-4 py-2 text-xs font-semibold text-[#1C1B18] dark:border-[#33312C] dark:bg-[#141413] dark:text-[#F2EFE9]"
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </a>
              {onRequestService && (
                <button
                  type="button"
                  onClick={() => {
                    const projectTitle = selectedProject.title;
                    setSelectedProject(null);
                    onRequestService(`Similar to: ${projectTitle}`);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#C2410C] px-4 py-2 text-xs font-semibold text-[#C2410C] transition-colors hover:bg-[#C2410C] hover:text-white sm:ml-auto dark:border-[#E06D44] dark:text-[#E06D44] dark:hover:bg-[#E06D44] dark:hover:text-[#141413]"
                >
                  Build something similar
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {activeArchitectureProject && (
        <Suspense fallback={null}>
          <ArchitectureDiagram
            projectTitle={activeArchitectureProject}
            onClose={() => setActiveArchitectureProject(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
