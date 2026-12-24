# Chaitanya Sana — Developer, Cloud & DevOps Portfolio

A production-ready, mobile-first personal portfolio built with **React 19, Vite, and Tailwind CSS v4**, featuring a built-in **DevOps CI/CD & Docker showcase**.

## Architecture Overview

- **Frontend:** React + Vite + Tailwind CSS (dark/light mode, semantic HTML, WCAG AA contrast, IntersectionObserver active-section highlighting).
- **Single Data Source:** All personal info, services, skills, projects, certifications, timeline, testimonials, and learning log notes live in `src/data/portfolioData.js`.
- **Containerization:** Multi-stage `Dockerfile` (`node:22-alpine` builder -> `nginx:alpine` runtime) with gzip compression, security headers, and SPA fallback (`nginx.conf`).
- **CI/CD Pipeline (`.github/workflows/ci-cd.yml`):**
  1. `Lint`: ESLint checks code quality and React hook rules.
  2. `Test`: Vitest validates portfolio data integrity.
  3. `Build`: Vite compiles an optimized production bundle (`dist/`).
  4. `Docker / Deploy`: Builds the production container image on every push to `main` (ready to connect to Vercel, Netlify, or AWS S3 + CloudFront via GitHub Secrets).

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

## Run Quality Gates Locally

```bash
npm run lint
npm test
npm run build
```

## Run with Docker

```bash
docker build -t chaitanya-portfolio .
docker run -p 8080:80 chaitanya-portfolio
```
Then open `http://localhost:8080`.
