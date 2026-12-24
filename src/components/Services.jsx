import {
  Activity,
  ArrowRight,
  BarChart3,
  Box,
  Check,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Megaphone,
  Palette,
  Search,
  Server,
  TrendingUp,
  Workflow,
  Zap,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SpotlightCard from './SpotlightCard';

const serviceIconMap = {
  Code2,
  TrendingUp,
  Cloud,
  Workflow,
};

function getToolIcon(toolName) {
  const name = toolName.toLowerCase();
  if (name.includes('react') || name.includes('vite')) return Zap;
  if (name.includes('tailwind') || name.includes('canva')) return Palette;
  if (name.includes('node')) return Server;
  if (name.includes('mongo') || name.includes('rds')) return Database;
  if (name.includes('analytics')) return BarChart3;
  if (name.includes('search') || name.includes('semrush')) return Search;
  if (name.includes('meta')) return Megaphone;
  if (name.includes('aws') || name.includes('azure') || name.includes('gcp')) return Cloud;
  if (name.includes('cloudfront')) return Globe;
  if (name.includes('docker')) return Container;
  if (name.includes('github')) return GitBranch;
  if (name.includes('terraform')) return Layers;
  if (name.includes('kubernetes')) return Box;
  if (name.includes('nginx')) return Activity;
  return Cpu;
}

export default function Services({ onRequestService }) {
  const { services } = portfolioData;
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="services" className="pt-6 pb-8 sm:pt-7 sm:pb-9">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C2410C] dark:text-[#E06D44]">
              03 / Services
            </p>
            <h2 className="mt-1 font-display text-[clamp(1.2rem,2.1vw,1.7rem)] font-bold text-[#1C1B18] sm:whitespace-nowrap dark:text-[#F2EFE9]">
              How I can help your team or business
            </h2>
          </div>
          <p className="text-xs text-[#636058] dark:text-[#A39E93]">
            Click any service cube to pre-fill your inquiry below.
          </p>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:items-start">
          {services.map((service, index) => {
            const ServiceIcon = serviceIconMap[service.icon] || Code2;
            const isEvenColumn = index % 2 === 1;

            return (
              <div
                key={service.id}
                className={`flex w-[84vw] max-w-[330px] shrink-0 snap-start flex-col gap-3 sm:w-auto sm:max-w-none sm:min-w-0 ${isEvenColumn ? 'lg:pt-6' : ''}`}
              >
                <SpotlightCard
                  as="article"
                  className={`group flex flex-col justify-between rounded-3xl border border-[#DCD9D0] bg-white p-5 shadow-xs hover:border-[#C2410C]/60 hover:shadow-md dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#E06D44]/60 ${
                    isEvenColumn ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div>
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#ECEAE4] text-[#C2410C] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 dark:bg-[#262420] dark:text-[#E06D44]">
                        <ServiceIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-base font-bold leading-tight text-[#1C1B18] dark:text-[#F2EFE9]">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-xs leading-relaxed text-[#636058] dark:text-[#A39E93]">
                      {service.description}
                    </p>

                    <ul className="mt-3.5 space-y-1.5 border-t border-[#ECEAE4] pt-3 dark:border-[#2E2C28]">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-1.5 text-[11px] leading-snug text-[#1C1B18] dark:text-[#F2EFE9]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2D6A4F] dark:text-[#52B788]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 border-t border-[#ECEAE4] pt-3 dark:border-[#2E2C28]">
                    <button
                      type="button"
                      onClick={() => onRequestService(service.title)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#1C1B18] px-3 py-2 text-xs font-semibold text-[#F6F5F1] transition-colors hover:bg-[#C2410C] sm:min-h-[40px] dark:bg-[#262420] dark:text-[#E06D44] dark:hover:bg-[#E06D44] dark:hover:text-[#141413]"
                    >
                      Request service
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </SpotlightCard>

                <div
                  aria-label={`${service.title} technologies`}
                  className={`flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-dashed border-[#DCD9D0] bg-[#ECEAE4]/50 px-3 py-3 dark:border-[#33312C] dark:bg-[#191816] ${
                    isEvenColumn ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  {service.tools.map((tool) => {
                    const ToolIcon = getToolIcon(tool);
                    return (
                      <div
                        key={tool}
                        title={tool}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCD9D0] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#1C1B18] shadow-2xs transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#C2410C] dark:border-[#33312C] dark:bg-[#1E1D1B] dark:text-[#F2EFE9] dark:hover:border-[#E06D44]"
                      >
                        <ToolIcon
                          className="h-3.5 w-3.5 shrink-0 text-[#C2410C] dark:text-[#E06D44]"
                          aria-hidden="true"
                        />
                        <span>{tool}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
