import { GitBranch, ShieldCheck, X } from 'lucide-react';

export default function ArchitectureDiagram({ projectTitle, onClose }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="arch-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
    >
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#DCD9D0] bg-white p-6 shadow-2xl dark:border-[#33312C] dark:bg-[#1E1D1B]">
        <div className="flex items-start justify-between gap-4 border-b border-[#ECEAE4] pb-4 dark:border-[#2E2C28]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-[#E06D44]">
              Architecture &amp; CI/CD Pipeline
            </p>
            <h3
              id="arch-modal-title"
              className="mt-1 font-display text-xl font-bold text-[#1C1B18] dark:text-[#F2EFE9]"
            >
              {projectTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture diagram"
            className="rounded-lg p-2 text-[#636058] transition hover:bg-[#ECEAE4] hover:text-[#1C1B18] dark:text-[#A39E93] dark:hover:bg-[#262420] dark:hover:text-[#F2EFE9]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Inline Crisp SVG Architecture Diagram */}
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
          <svg
            viewBox="0 0 820 260"
            className="h-auto w-full min-w-[560px] sm:min-w-0"
            role="img"
            aria-label="CI/CD and Cloud Architecture Diagram: Developer pushes to GitHub, GitHub Actions runs Lint, Test, Build, and Docker image push, then deploys to AWS CloudFront/S3 or ECS behind HTTPS."
          >
            <g stroke="#06B6D4" strokeWidth="2" strokeDasharray="4 4" fill="none">
              <line x1="145" y1="80" x2="205" y2="80" />
              <line x1="365" y1="80" x2="425" y2="80" />
              <line x1="585" y1="80" x2="645" y2="80" />
              <line x1="505" y1="130" x2="505" y2="175" />
            </g>

            <rect x="15" y="35" width="130" height="90" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
            <text x="80" y="68" textAnchor="middle" fill="#22D3EE" fontSize="12" fontWeight="700" fontFamily="monospace">
              1. Git Push
            </text>
            <text x="80" y="88" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="sans-serif">
              GitHub Repo
            </text>
            <text x="80" y="106" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              main branch
            </text>

            <rect x="205" y="25" width="160" height="110" rx="12" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.5" />
            <text x="285" y="54" textAnchor="middle" fill="#22D3EE" fontSize="12" fontWeight="700" fontFamily="monospace">
              2. GitHub Actions
            </text>
            <text x="285" y="76" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">
              ESLint → Vitest
            </text>
            <text x="285" y="96" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">
              Vite Build
            </text>
            <text x="285" y="116" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              Env Secrets Injected
            </text>

            <rect x="425" y="30" width="160" height="100" rx="12" fill="#0F172A" stroke="#6366F1" strokeWidth="1.5" />
            <text x="505" y="58" textAnchor="middle" fill="#818CF8" fontSize="12" fontWeight="700" fontFamily="monospace">
              3. Docker Build
            </text>
            <text x="505" y="80" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="sans-serif">
              Node Builder → Nginx
            </text>
            <text x="505" y="100" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              Alpine (~25MB)
            </text>

            <rect x="645" y="30" width="160" height="100" rx="12" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
            <text x="725" y="58" textAnchor="middle" fill="#34D399" fontSize="12" fontWeight="700" fontFamily="monospace">
              4. Cloud Deploy
            </text>
            <text x="725" y="80" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="sans-serif">
              AWS S3 / ECS / Vercel
            </text>
            <text x="725" y="100" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              HTTPS + CDN Edge
            </text>

            <rect x="375" y="175" width="260" height="65" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
            <text x="505" y="202" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="700" fontFamily="monospace">
              Terraform IaC + Health Checks
            </text>
            <text x="505" y="222" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="sans-serif">
              Zero-downtime rollouts · Gzip + immutable asset caching
            </text>
          </svg>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div className="flex items-center gap-2 font-display text-sm font-semibold text-slate-900 dark:text-white">
              <GitBranch className="h-4 w-4 text-cyan-500" aria-hidden="true" />
              Automated CI/CD Stages
            </div>
            <ol className="mt-2.5 list-inside list-decimal space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <li>
                <strong>Lint:</strong> ESLint enforces code quality and React hook rules.
              </li>
              <li>
                <strong>Test:</strong> Vitest runs unit &amp; data integrity checks.
              </li>
              <li>
                <strong>Build:</strong> Vite bundles optimized assets with code-splitting.
              </li>
              <li>
                <strong>Containerize &amp; Deploy:</strong> Multi-stage Docker build + push/deploy on <code className="font-mono">main</code>.
              </li>
            </ol>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div className="flex items-center gap-2 font-display text-sm font-semibold text-slate-900 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              Security &amp; Performance Practices
            </div>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <li>• Secrets stored in GitHub Actions Secrets, never in source code.</li>
              <li>• Multi-stage Docker image excludes Node/npm from production runtime.</li>
              <li>• Nginx serves gzipped assets with security headers &amp; SPA fallback.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
