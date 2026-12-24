/**
 * CENTRALIZED PORTFOLIO DATA
 * Edit this single file to customize every section of your portfolio.
 */

export const portfolioData = {
  profile: {
    name: 'Chaitanya Sana',
    initials: 'CS',
    title: 'Computer Science Student | Web Developer | Cloud & DevOps Enthusiast | Digital Marketer',
    tagline: 'I build fast web apps, automate cloud infrastructure, and grow digital products.',
    college: 'Chaitanya Deemed To Be University',
    year: 'B.Tech Computer Science — 3rd Year (2024–2027)',
    location: 'Hyderabad, India',
    availability: 'Open to Freelance, Internships & Full-Time Roles',
    shortBio:
      'Computer Science student passionate about bridging full-stack web engineering with reliable Cloud/DevOps automation and data-driven Digital Marketing. I love turning ideas into fast, accessible, production-deployed products.',
    extendedBio:
      'Whether it is crafting responsive React interfaces, containerizing microservices with Docker and GitHub Actions, deploying serverless workloads on AWS, or optimizing SEO & conversion funnels—I focus on measurable outcomes, clean code, and zero-downtime delivery.',
    resumeUrl: '/resume.pdf',
    contact: {
      email: 'chaitanya.sana@outlook.com',
      phone: '+91 83744 05427',
      whatsapp: 'https://wa.me/918374405427',
      linkedin: 'https://www.linkedin.com/in/chaitanyasana/',
      github: 'https://github.com/chaitanyasana16',
      instagram: 'https://www.instagram.com/iam.chaitanya18/',
    },
    highlights: [
      { label: 'Focus Areas', value: 'Web · Cloud · DevOps · Growth' },
      { label: 'Deployments', value: 'Docker & CI/CD Ready' },
      { label: 'Performance Target', value: '90+ Lighthouse' },
      { label: 'Location', value: 'Hyderabad, India' },
    ],
  },

  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'timeline', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  services: [
    {
      id: 'web-development',
      title: 'Web Development',
      icon: 'Code2',
      description:
        'Fast, mobile-first websites, SaaS dashboards, high-converting landing pages, and e-commerce storefronts built with modern React & Node.js.',
      deliverables: [
        'Responsive UI (360px–1920px) & WCAG AA accessibility',
        'Clean REST API / database integration & auth',
        'SEO metadata, Core Web Vitals optimization (90+)',
      ],
      tools: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Vite'],
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      icon: 'TrendingUp',
      description:
        'Data-backed growth strategies combining technical SEO, social media campaigns, content calendars, and conversion analytics.',
      deliverables: [
        'Technical SEO audit, on-page optimization & sitemaps',
        'Google & Meta Ads setup with pixel/conversion tracking',
        'Monthly analytics reporting & content strategy',
      ],
      tools: ['Google Analytics', 'Search Console', 'Meta Ads', 'Canva', 'SEMrush'],
    },
    {
      id: 'cloud-projects',
      title: 'Cloud Projects',
      icon: 'Cloud',
      description:
        'Scalable, cost-effective cloud hosting and serverless architectures on AWS, Azure, or GCP with secure IAM and managed databases.',
      deliverables: [
        'Static & full-stack hosting (S3 + CloudFront / EC2 / ECS)',
        'Serverless APIs, object storage & managed DB setup',
        'HTTPS/SSL, custom DNS, and cost-budget alerts',
      ],
      tools: ['AWS (EC2, S3, Lambda)', 'CloudFront', 'RDS', 'Azure', 'GCP'],
    },
    {
      id: 'devops-realtime',
      title: 'DevOps & Real-Time Systems',
      icon: 'Workflow',
      description:
        'Automated CI/CD pipelines, containerized deployments, Infrastructure as Code, and real-time WebSocket monitoring systems.',
      deliverables: [
        'Lint -> Test -> Build -> Deploy GitHub Actions pipelines',
        'Multi-stage Dockerfiles & Nginx production configs',
        'Terraform IaC modules & uptime/log monitoring',
      ],
      tools: ['Docker', 'GitHub Actions', 'Terraform', 'Kubernetes', 'Nginx'],
    },
  ],

  skillGroups: [
    {
      category: 'Frontend',
      icon: 'Layout',
      skills: [
        { name: 'HTML5 & Semantic Markup', level: 'Advanced' },
        { name: 'CSS3 & Tailwind CSS', level: 'Advanced' },
        { name: 'JavaScript (ES6+)', level: 'Advanced' },
        { name: 'React & Vite', level: 'Intermediate' },
      ],
    },
    {
      category: 'Backend',
      icon: 'Server',
      skills: [
        { name: 'Node.js & Express', level: 'Intermediate' },
        { name: 'Python (FastAPI / Scripting)', level: 'Intermediate' },
        { name: 'Java (Core & OOP)', level: 'Intermediate' },
        { name: 'REST APIs & WebSockets', level: 'Intermediate' },
      ],
    },
    {
      category: 'Databases',
      icon: 'Database',
      skills: [
        { name: 'MySQL / PostgreSQL', level: 'Intermediate' },
        { name: 'MongoDB', level: 'Intermediate' },
        { name: 'Redis (Caching / PubSub)', level: 'Beginner' },
      ],
    },
    {
      category: 'Cloud',
      icon: 'Cloud',
      skills: [
        { name: 'AWS S3, CloudFront & IAM', level: 'Intermediate' },
        { name: 'AWS EC2, ECS & Lambda', level: 'Intermediate' },
        { name: 'Vercel & Netlify Edge', level: 'Advanced' },
      ],
    },
    {
      category: 'DevOps',
      icon: 'GitBranch',
      skills: [
        { name: 'Git & GitHub Actions', level: 'Advanced' },
        { name: 'Docker & Docker Compose', level: 'Intermediate' },
        { name: 'Terraform (IaC)', level: 'Beginner' },
        { name: 'Kubernetes & Jenkins Basics', level: 'Beginner' },
      ],
    },
    {
      category: 'Marketing Tools',
      icon: 'BarChart3',
      skills: [
        { name: 'Google Analytics 4 & Search Console', level: 'Intermediate' },
        { name: 'Technical & On-Page SEO', level: 'Intermediate' },
        { name: 'Meta Ads Manager', level: 'Intermediate' },
        { name: 'Canva & Content Strategy', level: 'Advanced' },
      ],
    },
  ],

  projects: [
    {
      id: 'pulseops-realtime',
      title: 'PulseOps — Real-Time Incident & Log Monitor',
      categories: ['DevOps', 'Web'],
      isRealTime: true,
      hasArchitecture: false,
      problemSolved:
        'Development teams waste time tailing scattered container logs during outages. PulseOps streams live service heartbeats, latency spikes, and structured logs into one sub-second dashboard.',
      techStack: ['React', 'Node.js', 'WebSockets', 'Redis Pub/Sub', 'Docker'],
      role: 'Full-Stack & DevOps Lead — designed WebSocket event bus, React live-stream UI, and Docker Compose stack.',
      liveUrl: 'https://pulseops-demo.example.com',
      githubUrl: 'https://github.com/chaitanya-sana/pulseops-realtime',
      accent: 'from-cyan-500/20 via-sky-500/10 to-indigo-500/20',
      badge: 'Real-Time Project',
      metrics: ['< 120ms WebSocket broadcast', 'Multi-container Docker Compose', 'Auto-reconnect & alert thresholds'],
    },
    {
      id: 'cloudscale-cicd',
      title: 'CloudScale — AWS Auto-Scaling & CI/CD Platform',
      categories: ['Cloud', 'DevOps'],
      isRealTime: false,
      hasArchitecture: true,
      problemSolved:
        'Manual server deployments cause configuration drift and downtime. CloudScale provisions reproducible AWS infrastructure via Terraform and deploys containerized apps automatically on every merge to main.',
      techStack: ['AWS ECS / S3', 'CloudFront', 'Terraform', 'GitHub Actions', 'Docker'],
      role: 'Cloud & DevOps Architect — authored Terraform VPC/ECS modules, IAM least-privilege roles, and GitHub Actions pipeline.',
      liveUrl: 'https://cloudscale-demo.example.com',
      githubUrl: 'https://github.com/chaitanya-sana/cloudscale-aws-terraform',
      accent: 'from-indigo-500/20 via-violet-500/10 to-cyan-500/20',
      badge: 'Cloud + Architecture',
      metrics: ['Zero-downtime rolling updates', '100% IaC with Terraform', 'Automated lint, test & scan gates'],
    },
    {
      id: 'portfolio-devops-showcase',
      title: 'Portfolio v2 — Containerized CI/CD Web App',
      categories: ['DevOps', 'Cloud', 'Web'],
      isRealTime: false,
      hasArchitecture: true,
      problemSolved:
        'Built this portfolio itself as a production DevOps reference: strict ESLint + Vitest gates, multi-stage Docker Nginx image, and automated GitHub Actions deployment.',
      techStack: ['React 19', 'Vite', 'Tailwind CSS', 'Docker', 'Nginx', 'GitHub Actions'],
      role: 'Sole Engineer & Designer — UI/UX, accessibility, SEO schema, Dockerfile, and CI/CD workflow.',
      liveUrl: 'https://chaitanyasana.dev',
      githubUrl: 'https://github.com/chaitanya-sana/portfolio',
      accent: 'from-emerald-500/20 via-cyan-500/10 to-sky-500/20',
      badge: 'This Site (Live Showcase)',
      metrics: ['Multi-stage Alpine image (~25MB)', '95+ Lighthouse target', 'Automated CI/CD on push'],
    },
    {
      id: 'growthpulse-seo',
      title: 'GrowthPulse — SaaS SEO & Conversion Funnel',
      categories: ['Marketing', 'Web'],
      isRealTime: false,
      hasArchitecture: false,
      problemSolved:
        'A local SaaS startup had high bounce rates and zero organic search visibility. Redesigned landing pages, added structured JSON-LD, and launched targeted Meta/Google ad funnels.',
      techStack: ['Technical SEO', 'Google Analytics 4', 'Meta Ads', 'React', 'Canva'],
      role: 'Digital Marketer & Frontend Developer — ran keyword research, A/B tested CTAs, and configured GA4 events.',
      liveUrl: 'https://growthpulse-demo.example.com',
      githubUrl: 'https://github.com/chaitanya-sana/growthpulse-landing',
      accent: 'from-amber-500/20 via-orange-500/10 to-rose-500/20',
      badge: 'Marketing + Growth',
      metrics: ['+48% organic impressions (sample)', 'GA4 conversion funnel tracking', 'WCAG AA accessible landing UI'],
    },
    {
      id: 'shopflow-ecommerce',
      title: 'ShopFlow — Full-Stack E-Commerce Storefront',
      categories: ['Web'],
      isRealTime: false,
      hasArchitecture: false,
      problemSolved:
        'Small retail businesses need fast mobile storefronts without bloated page builders. ShopFlow delivers instant cart state, product filtering, and checkout APIs.',
      techStack: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Stripe Test API'],
      role: 'Full-Stack Developer — built catalog search, persistent cart, and REST order API.',
      liveUrl: 'https://shopflow-demo.example.com',
      githubUrl: 'https://github.com/chaitanya-sana/shopflow-store',
      accent: 'from-fuchsia-500/20 via-purple-500/10 to-indigo-500/20',
      badge: 'Full-Stack Web',
      metrics: ['Mobile-first 360px+ layout', 'Lazy-loaded product media', 'Clean REST API validation'],
    },
  ],

  certifications: [
    {
      name: 'AWS Certified Cloud Practitioner (Prep / Foundational)',
      issuer: 'Amazon Web Services',
      issuerCode: 'AWS',
      date: '2026',
      credentialId: 'AWS-CP-2026-DEMO',
      verifyUrl: 'https://aws.amazon.com/verification',
    },
    {
      name: 'Docker & Kubernetes Fundamentals',
      issuer: 'Linux Foundation / CNCF',
      issuerCode: 'CNCF',
      date: '2025',
      credentialId: 'LF-DK-2025-DEMO',
      verifyUrl: 'https://training.linuxfoundation.org/certification/verify/',
    },
    {
      name: 'Google Analytics & Digital Marketing',
      issuer: 'Google Skillshop',
      issuerCode: 'GOOGLE',
      date: '2025',
      credentialId: 'G-GA4-2025-DEMO',
      verifyUrl: 'https://skillshop.exceedlms.com/',
    },
    {
      name: 'Meta Social Media Marketing',
      issuer: 'Meta / Coursera',
      issuerCode: 'META',
      date: '2025',
      credentialId: 'META-SMM-2025-DEMO',
      verifyUrl: 'https://www.coursera.org/verify',
    },
  ],

  timeline: [
    {
      period: '2024 — Present',
      type: 'Education',
      title: 'B.Tech in Computer Science',
      organization: 'Chaitanya Deemed To Be University',
      description:
        'Focusing on Data Structures, Operating Systems, Computer Networks, Cloud Computing, and Software Engineering while building real-world web and DevOps projects.',
    },
    {
      period: '2025 — Present',
      type: 'Experience',
      title: 'Freelance Web Developer & Digital Marketer',
      organization: 'Independent / Remote Clients',
      description:
        'Designed and deployed responsive websites, landing pages, SEO audits, and social media campaigns for startups and local businesses.',
    },
    {
      period: '2025',
      type: 'Experience',
      title: 'Cloud & DevOps Lab Lead (Campus Tech Club)',
      organization: 'University Developer Community',
      description:
        'Mentored peers on Git workflows, Docker containerization, and deploying student projects to AWS and Vercel with GitHub Actions.',
    },
  ],

  testimonials: [
    {
      quote:
        'Chaitanya delivered our responsive landing page ahead of schedule and set up Google Analytics + SEO tags so we could track leads from day one.',
      author: 'Aarav Mehta (Placeholder)',
      role: 'Founder, Local SaaS Startup',
      isPlaceholder: true,
    },
    {
      quote:
        'Clean code, clear communication, and strong DevOps fundamentals. His Docker and CI/CD setup saved our student team hours of manual deployment.',
      author: 'Priya Nair (Placeholder)',
      role: 'Team Lead, Hackathon Project',
      isPlaceholder: true,
    },
    {
      quote:
        'Rare combination of technical skill and marketing sense—he understands both how to build fast web apps and how to bring users to them.',
      author: 'Rahul Verma (Placeholder)',
      role: 'Digital Marketing Mentor',
      isPlaceholder: true,
    },
  ],

  learningLog: [
    {
      id: 'docker-multistage',
      date: 'Dec 2026',
      readTime: '3 min read',
      tag: 'DevOps',
      takeaway: 'Shrinks container images from ~900MB to ~25MB using Node builder -> Nginx Alpine.',
      title: 'Why I Use Multi-Stage Dockerfiles for React Apps',
      summary:
        'How separating the Node build stage from an Nginx Alpine runtime shrinks container images from ~900MB to ~25MB and improves security.',
      content: [
        'Shipping Node.js build tools (Vite, npm, devDependencies) into production containers wastes bandwidth and widens the attack surface.',
        'With a two-stage Dockerfile: Stage 1 uses node:22-alpine to run npm ci && npm run build, producing static assets in /app/dist. Stage 2 uses nginx:alpine, copies only /app/dist and a hardened nginx.conf, and serves gzipped assets with immutable cache headers.',
        'Combined with GitHub Actions, every push to main runs ESLint, Vitest unit tests, and a production build before publishing the container.',
      ],
    },
    {
      id: 'lighthouse-90-checklist',
      date: 'Nov 2026',
      readTime: '4 min read',
      tag: 'Web Performance',
      takeaway: 'Preconnect fonts, lean JS dependencies, semantic HTML, and WCAG AA contrast.',
      title: 'My 5-Step Checklist for 90+ Lighthouse Scores',
      summary:
        'Practical habits—font preconnects, minimal JS dependencies, WebP/SVG media, semantic landmarks, and WCAG AA contrast—that keep sites fast.',
      content: [
        '1. Keep dependencies lean: avoid heavy animation runtime libraries when CSS transitions and IntersectionObserver suffice.',
        '2. Preconnect to Google Fonts and use display=swap to prevent invisible text.',
        '3. Lazy-load below-the-fold media and prefer crisp SVGs or compressed WebP images.',
        '4. Use semantic HTML (<main>, <nav>, <section>, <article>) and test keyboard tab order.',
        '5. Include meta description, Open Graph tags, canonical URL, robots.txt, and sitemap.xml.',
      ],
    },
    {
      id: 'aws-s3-cloudfront',
      date: 'Oct 2026',
      readTime: '4 min read',
      tag: 'Cloud',
      takeaway: 'Private S3 bucket + CloudFront OAC + 403/404 SPA fallback to /index.html.',
      title: 'Hosting Static React Apps on AWS S3 + CloudFront',
      summary:
        'Notes on Origin Access Control (OAC), cache invalidation in GitHub Actions, and custom error pages for SPA routing.',
      content: [
        'Keep your S3 bucket completely private and serve traffic exclusively through CloudFront using Origin Access Control (OAC).',
        'For React SPAs, configure CloudFront custom error responses (403/404 -> /index.html with HTTP 200) so client-side routes work on refresh.',
        'In your CI/CD workflow, sync dist/ to S3 with long cache-control headers on hashed assets, no-cache on index.html, and trigger a CloudFront invalidation for /*.',
      ],
    },
    {
      id: 'websocket-redis-pubsub',
      date: 'Sep 2026',
      readTime: '4 min read',
      tag: 'Real-Time',
      takeaway: 'Decouple WebSocket servers with Redis Pub/Sub so log streams scale horizontally.',
      title: 'Sub-Second Log Streaming with WebSockets & Redis Pub/Sub',
      summary:
        'How I kept live incident dashboards under 120ms latency by fanning out container log events through Redis channels.',
      content: [
        'A single WebSocket server works great locally, but once you run multiple backend replicas, connected clients miss events published to other instances.',
        'Publishing log batches to a Redis Pub/Sub channel lets every Node.js WebSocket worker subscribe and broadcast updates to its connected browser tabs in real time.',
        'Adding exponential backoff on client reconnects and a ring buffer in React prevents UI freezes during bursty traffic.',
      ],
    },
    {
      id: 'zero-secret-cicd',
      date: 'Aug 2026',
      readTime: '3 min read',
      tag: 'Security',
      takeaway: 'Never commit .env files—inject VITE_* and AWS credentials at build time via Secrets.',
      title: 'Zero-Secret CI/CD: Protecting Keys in GitHub Actions',
      summary:
        'Simple guardrails I use on every repo: .env.example templates, branch protection, and scoped IAM credentials.',
      content: [
        'Hardcoding API keys or cloud credentials in frontend code or workflow YAML is one of the fastest ways to get compromised.',
        'Always commit a clean .env.example with empty placeholders, keep .env in .gitignore, and store real values inside GitHub Repository Secrets.',
        'For AWS deployments, prefer OIDC federation or least-privilege IAM policies restricted to a single S3 bucket and CloudFront distribution.',
      ],
    },
    {
      id: 'technical-seo-ga4',
      date: 'Jul 2026',
      readTime: '3 min read',
      tag: 'Growth & SEO',
      takeaway: 'Structured JSON-LD + clear CTA tracking turns portfolio traffic into measurable leads.',
      title: 'Technical SEO & Analytics Funnels That Convert',
      summary:
        'Why pairing fast frontend engineering with JSON-LD Person schema, clean URLs, and event tracking helps clients find and hire you.',
      content: [
        'A fast site without discoverability is invisible. Adding Open Graph tags, canonical links, sitemap.xml, and JSON-LD structured data helps search engines and social previews represent your work accurately.',
        'Tracking key actions—like project modal opens, resume downloads, and service inquiry submissions—shows which case studies actually drive client conversations.',
      ],
    },
  ],
};
