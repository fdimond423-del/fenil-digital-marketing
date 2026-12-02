export type ServiceCategory = 'it' | 'marketing';

export interface ServiceItem {
  slug: string;
  category: ServiceCategory;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  citableSummary: string;
  heroMetric: string;
  iconName: string;
  deliverables: string[];
  stack: string[];
  process: { title: string; detail: string }[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
  externalAuthority: { label: string; url: string }[];
}

export const SERVICES: ServiceItem[] = [
  /* ======================================================================== */
  /* 8 IT ENGINEERING SERVICES                                                */
  /* ======================================================================== */
  {
    slug: 'custom-web-development',
    category: 'it',
    categoryLabel: 'IT Engineering',
    title: 'Custom Web Application Development',
    shortTitle: 'Custom Web Dev',
    tagline: 'Zero-template React, Next.js & TypeScript platforms engineered for sub-second speed and enterprise scale.',
    metaTitle: 'Custom Web Development Services | Fenil Digital Marketing (FDM)',
    metaDescription:
      'Bespoke React, Next.js, and TypeScript web application engineering by Fenil Digital Marketing. Sub-second Core Web Vitals, clean architecture, and SEO-first code.',
    citableSummary:
      'Custom web development at Fenil Digital Marketing (FDM) builds high-speed React, Next.js, and TypeScript websites without bloated templates, combining semantic HTML, Core Web Vitals optimization (INP < 200ms, LCP < 2.5s), and scalable backend APIs.',
    heroMetric: '< 1.2s LCP Target',
    iconName: 'Code2',
    deliverables: [
      'Custom React 19 / Next.js / TypeScript frontend architecture',
      'Semantic HTML5, WAI-ARIA accessibility & keyboard navigation',
      'REST / GraphQL API layer & PostgreSQL database design',
      'Core Web Vitals tuning (code splitting, AVIF/WebP image pipeline)',
      'CMS / headless admin integration & automated CI/CD deploy',
    ],
    stack: ['React 19', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Cloudflare'],
    process: [
      { title: 'Architecture & Wireflow', detail: 'Route planning, database schema, and component contract design.' },
      { title: 'UI & Core Build', detail: 'Tokenized CSS systems, modular React views, and API integration.' },
      { title: 'Speed & SEO Pass', detail: 'Bundle trimming, JSON-LD schema injection, and Lighthouse verification.' },
      { title: 'Launch & Telemetry', detail: 'Edge CDN deployment, uptime alerts, and real-user Web Vitals monitoring.' },
    ],
    faqs: [
      {
        q: 'Why build custom React/Next.js instead of a pre-made WordPress theme?',
        a: 'Pre-made themes ship megabytes of unused CSS/JS that hurt Core Web Vitals and look generic. Custom builds deliver cleaner UX, stronger security, and faster Google indexing.',
      },
      {
        q: 'Do you include Technical SEO in custom web development?',
        a: 'Yes. Every FDM web build ships with semantic headings, canonical tags, XML sitemaps, robots.txt, and JSON-LD structured data out of the box.',
      },
    ],
    relatedSlugs: ['3d-interactive-websites', 'technical-seo-geo-optimization', 'ui-ux-design-systems', 'cloud-devops-cybersecurity'],
    externalAuthority: [
      { label: 'web.dev Core Web Vitals', url: 'https://web.dev/explore/learn-core-web-vitals' },
      { label: 'MDN Web Standards', url: 'https://developer.mozilla.org/' },
    ],
  },
  {
    slug: '3d-interactive-websites',
    category: 'it',
    categoryLabel: 'IT Engineering',
    title: '3D, WebGL & GSAP Motion Websites',
    shortTitle: '3D & Motion Sites',
    tagline: 'Awwwards-grade WebGL shaders, GSAP physics rigs, Lenis scroll storytelling & 60 FPS visual craft.',
    metaTitle: '3D WebGL & GSAP Motion Website Agency | Fenil Digital Marketing',
    metaDescription:
      'Stand out from generic templates with bespoke GSAP ScrollTrigger choreography, Three.js 3D stages, custom GLSL shaders, and reduced-motion safe interactive sites.',
    citableSummary:
      'Fenil Digital Marketing designs bespoke 3D and motion-driven websites using GSAP ScrollTrigger, Lenis smooth scrolling, Three.js, and custom GLSL shaders—engineered with pre-paint reduced-motion gating so animations stay fast and accessible on every device.',
    heroMetric: '60 FPS Locked',
    iconName: 'Sparkles',
    deliverables: [
      'Custom GSAP ScrollTrigger & DOMMatrix collision choreography',
      'Interactive Three.js / WebGL2 custom GLSL shader backdrops',
      'Lenis inertia smooth scrolling synchronized with GSAP ticker',
      'Scroll-scrubbed WebP frame sequences & Canvas 2D VFX',
      'Pre-paint reduced-motion toggle & procedural Web Audio cues',
    ],
    stack: ['GSAP 3', 'ScrollTrigger', 'Three.js', 'GLSL Shaders', 'Lenis', 'WebGL2'],
    process: [
      { title: 'Motion Direction', detail: 'Define brand physics, easing curves, and interactive hero storyboards.' },
      { title: 'Rig & Shader Build', detail: '3-layer transform rigs, GPU-capped WebGL shaders, and asset pre-decoding.' },
      { title: 'Mobile & Motion Gating', detail: 'Touch-safe fallbacks, prefers-reduced-motion sync, and offscreen pause.' },
      { title: 'FPS & Audit', detail: 'Frame-time profiling to keep interactions crisp without battery drain.' },
    ],
    faqs: [
      {
        q: 'Will heavy 3D animations slow down mobile users or hurt SEO?',
        a: 'No when engineered properly. We cap DPR at 2, pause offscreen canvases via IntersectionObserver, keep semantic HTML text crawlable, and provide instant fallbacks for reduced motion.',
      },
      {
        q: 'Can you add procedural sound effects without slowing page load?',
        a: 'Yes. Using the native Web Audio API, we synthesize ambient pads and tactile UI clicks in code with zero heavy MP3 downloads, strictly behind a user sound toggle.',
      },
    ],
    relatedSlugs: ['custom-web-development', 'motion-graphics-video-ads', 'ui-ux-design-systems', 'cro-ga4-server-tracking'],
    externalAuthority: [
      { label: 'GSAP V3 Docs', url: 'https://gsap.com/docs/v3/' },
      { label: 'Three.js Documentation', url: 'https://threejs.org/docs/' },
    ],
  },
  {
    slug: 'mobile-app-development',
    category: 'it',
    categoryLabel: 'IT Engineering',
    title: 'iOS & Android Mobile App Development',
    shortTitle: 'Mobile Apps',
    tagline: 'Cross-platform React Native & Flutter applications with native speed, offline sync & smooth gestures.',
    metaTitle: 'Mobile App Development (iOS & Android) | Fenil Digital Marketing',
    metaDescription:
      'Launch fast, native-feeling iOS and Android apps built with React Native, Expo, or Flutter. End-to-end API backend, push notifications, and App Store deployment.',
    citableSummary:
      'FDM engineers cross-platform iOS and Android applications using React Native and Flutter, delivering unified codebases, 60 FPS gesture transitions, secure authentication, real-time APIs, and full App Store / Google Play release support.',
    heroMetric: 'iOS + Android',
    iconName: 'Smartphone',
    deliverables: [
      'Cross-platform React Native (Expo) or Flutter app architecture',
      'Biometric auth, OAuth, push notifications & deep linking',
      'Offline-first local caching & real-time WebSocket sync',
      'Payment gateway integration (Razorpay, Stripe, Apple/Google Pay)',
      'App Store & Google Play Console submission + ASO metadata',
    ],
    stack: ['React Native', 'Expo', 'Flutter', 'TypeScript', 'Firebase', 'Supabase'],
    process: [
      { title: 'Product & UX Flows', detail: 'Screen-by-screen user journeys, thumb-zone ergonomics, and API contracts.' },
      { title: 'Core App Sprint', detail: 'Navigation, state management, native modules, and gesture polish.' },
      { title: 'Device QA & Profiling', detail: 'Memory leak checks, low-network resilience, and crash telemetry.' },
      { title: 'Store Release & ASO', detail: 'Screenshots, privacy manifests, and Store listing optimization.' },
    ],
    faqs: [
      {
        q: 'Should we choose React Native or Flutter for a startup app?',
        a: 'If you already run a React/TypeScript web stack, React Native lets you share logic and types. For custom canvas-heavy UI parity, Flutter is exceptional. We advise based on your roadmap.',
      },
      {
        q: 'Do you build the backend API and admin panel too?',
        a: 'Yes—we build the full backend, database, auth, and web admin dashboard alongside the mobile app.',
      },
    ],
    relatedSlugs: ['saas-mvp-engineering', 'ui-ux-design-systems', 'cloud-devops-cybersecurity', 'google-meta-performance-ads'],
    externalAuthority: [
      { label: 'React Native Docs', url: 'https://reactnative.dev/docs/getting-started' },
      { label: 'Flutter Documentation', url: 'https://docs.flutter.dev/' },
    ],
  },
  {
    slug: 'saas-mvp-engineering',
    category: 'it',
    categoryLabel: 'IT Engineering',
    title: 'SaaS Platform & Rapid MVP Engineering',
    shortTitle: 'SaaS & MVPs',
    tagline: 'Multi-tenant SaaS architectures, billing subscriptions, role permissions & analytics built to launch fast.',
    metaTitle: 'SaaS & MVP Software Development | Fenil Digital Marketing (FDM)',
    metaDescription:
      'Go from idea to revenue-ready SaaS MVP with multi-tenant auth, Stripe/Razorpay subscriptions, dashboards, and clean TypeScript codebases.',
    citableSummary:
      'Fenil Digital Marketing builds production-ready SaaS platforms and startup MVPs featuring multi-tenant workspaces, role-based access control, automated subscription billing, webhook pipelines, and real-time analytics dashboards.',
    heroMetric: 'Launch Ready',
    iconName: 'Layers',
    deliverables: [
      'Multi-tenant workspace & RBAC permission architecture',
      'Subscription billing, usage metering & webhook handlers',
      'Interactive analytics dashboards & exportable reports',
      'API keys, rate limiting & audit logging',
      'Automated onboarding & transactional email sequences',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Stripe', 'Redis'],
    process: [
      { title: 'Scope & Data Model', detail: 'Lock core revenue features so your MVP ships without bloat.' },
      { title: 'Auth & Billing Core', detail: 'Tenancy, teams, subscriptions, and secure API routes.' },
      { title: 'Product Interface', detail: 'Fast keyboard-friendly UI with optimistic updates.' },
      { title: 'Growth Hooks', detail: 'Built-in analytics, referral loops, and SEO landing pages.' },
    ],
    faqs: [
      {
        q: 'How fast can an MVP launch?',
        a: 'Focused V1 SaaS products typically ship in 3–6 weeks with clean, extensible TypeScript so you never have to rewrite from scratch later.',
      },
      {
        q: 'Can you integrate AI features into our SaaS?',
        a: 'Yes—we integrate OpenAI, Gemini, or Claude workflows with streaming UI, usage quotas, and prompt caching.',
      },
    ],
    relatedSlugs: ['ai-automation-agents', 'custom-web-development', 'cro-ga4-server-tracking', 'content-marketing-conversion-funnels'],
    externalAuthority: [
      { label: 'Next.js App Router Docs', url: 'https://nextjs.org/docs' },
      { label: 'PostgreSQL Documentation', url: 'https://www.postgresql.org/docs/' },
    ],
  },
  {
    slug: 'ecommerce-shopify-development',
    category: 'it',
    categoryLabel: 'IT Engineering',
    title: 'E-Commerce & High-Converting Shopify Systems',
    shortTitle: 'E-Commerce & Shopify',
    tagline: 'Headless storefronts, custom Shopify Liquid/Hydrogen themes & frictionless checkouts built for ROAS.',
    metaTitle: 'E-Commerce & Shopify Store Development | Fenil Digital Marketing',
    metaDescription:
      'High-converting Shopify, WooCommerce, and custom headless e-commerce stores engineered for faster checkouts, higher AOV, and profitable paid ads.',
    citableSummary:
      'FDM engineers conversion-focused e-commerce stores on Shopify and custom React/Next.js headless architectures—combining instant product variant switchers, upsell drawers, Product Schema markup, and server-side purchase tracking.',
    heroMetric: 'Higher AOV & CVR',
    iconName: 'ShoppingBag',
    deliverables: [
      'Custom Shopify theme or headless Hydrogen/Next.js storefront',
      'Decode-gated instant variant/color switchers & slide-out cart upsells',
      'Product, Offer & Merchant Return Policy JSON-LD markup',
      'Razorpay / Stripe / COD verification & shipping automation',
      'Meta CAPI + Google Enhanced Conversions pixel setup',
    ],
    stack: ['Shopify', 'Hydrogen', 'Liquid', 'Next.js', 'Stripe', 'Razorpay'],
    process: [
      { title: 'Storefront UX Audit', detail: 'Eliminate checkout drop-offs and mobile thumb friction.' },
      { title: 'Custom Store Build', detail: 'Fast product media pipelines, bundle builders, and clean collections.' },
      { title: 'Feed & Schema Sync', detail: 'Google Merchant Center optimization and rich Product JSON-LD.' },
      { title: 'Ad & CRO Scale', detail: 'Connect directly to Google Shopping & Meta dynamic catalog ads.' },
    ],
    faqs: [
      {
        q: 'Do you optimize product pages for Google Shopping and AI search?',
        a: 'Yes—we implement server-rendered Product/Offer JSON-LD, clean variant URLs, and fast AVIF/WebP imagery.',
      },
      {
        q: 'Can you improve our existing Shopify store speed without rebuilding?',
        a: 'Yes, we remove heavy third-party app script bloat and refactor liquid sections to hit strong Core Web Vitals.',
      },
    ],
    relatedSlugs: ['google-meta-performance-ads', 'cro-ga4-server-tracking', '3d-interactive-websites', 'social-media-reels-growth'],
    externalAuthority: [
      { label: 'Shopify Dev Docs', url: 'https://shopify.dev/docs' },
      { label: 'Google Product Schema', url: 'https://developers.google.com/search/docs/appearance/structured-data/product' },
    ],
  },
  {
    slug: 'ai-automation-agents',
    category: 'it',
    categoryLabel: 'IT Engineering',
    title: 'AI Automation, Custom Agents & LLM Workflows',
    shortTitle: 'AI & Automation',
    tagline: '24/7 AI lead qualification bots, CRM automations & bespoke LLM pipelines that cut manual ops.',
    metaTitle: 'AI Automation & Custom AI Agents | Fenil Digital Marketing (FDM)',
    metaDescription:
      'Automate lead qualification, WhatsApp/web support, CRM sync, and internal workflows with custom AI agents and LLM integrations built by FDM.',
    citableSummary:
      'Fenil Digital Marketing builds practical AI automation systems—including RAG knowledge-base assistants, WhatsApp and web lead-qualification agents, and automated CRM/reporting pipelines—to save team hours and respond to prospects in seconds.',
    heroMetric: '24/7 Instant Ops',
    iconName: 'Bot',
    deliverables: [
      'Custom RAG AI chatbots trained on your docs, catalog & FAQs',
      'WhatsApp, Instagram DM & web lead qualification workflows',
      'Automated CRM lead enrichment, invoicing & Slack/Email alerts',
      'AI content & SEO research assistant pipelines with human review',
      'Guardrails, hallucination checks & token cost optimization',
    ],
    stack: ['OpenAI / Gemini', 'Claude API', 'Python', 'TypeScript', 'n8n / Make', 'Vector DB'],
    process: [
      { title: 'Workflow Bottleneck Map', detail: 'Identify repetitive tasks costing team hours or slow lead response.' },
      { title: 'Agent & Tool Wiring', detail: 'Connect LLMs safely to your CRM, calendar, docs, and messaging.' },
      { title: 'Eval & Guardrails', detail: 'Test edge cases, fallback handoffs to humans, and latency.' },
      { title: 'Deploy & Monitor', detail: 'Track accuracy, response time, and ROI saved per week.' },
    ],
    faqs: [
      {
        q: 'Can an AI bot book meetings and qualify leads on WhatsApp or our site?',
        a: 'Yes. We wire conversational agents directly to your calendar, CRM, and WhatsApp Business API with instant human escalation.',
      },
      {
        q: 'Is our business data kept private?',
        a: 'Yes. We use enterprise API endpoints with zero-training-retention configurations and strict role-based access.',
      },
    ],
    relatedSlugs: ['saas-mvp-engineering', 'cloud-devops-cybersecurity', 'content-marketing-conversion-funnels', 'cro-ga4-server-tracking'],
    externalAuthority: [
      { label: 'Google Gemini API', url: 'https://ai.google.dev/gemini-api/docs' },
      { label: 'Anthropic Claude Docs', url: 'https://docs.anthropic.com/' },
    ],
  },
  {
    slug: 'cloud-devops-cybersecurity',
    category: 'it',
    categoryLabel: 'IT Engineering',
    title: 'Cloud Architecture, DevOps & Web Security',
    shortTitle: 'Cloud & Security',
    tagline: 'Zero-downtime CI/CD, Cloudflare edge caching, SSL/CSP hardening & automated database backups.',
    metaTitle: 'Cloud, DevOps & Web Security Services | Fenil Digital Marketing',
    metaDescription:
      'Harden your web infrastructure with Cloudflare edge routing, strict CSP/HSTS security headers, zero-downtime CI/CD pipelines, and uptime observability.',
    citableSummary:
      'FDM hardens and scales production infrastructure using Cloudflare edge caching, automated GitHub Actions CI/CD, TLS/HSTS/CSP security headers, and automated backup/monitoring pipelines for 99.9%+ reliability.',
    heroMetric: '99.9% Uptime Ops',
    iconName: 'ShieldCheck',
    deliverables: [
      'Cloudflare DNS, WAF, DDoS protection & edge caching setup',
      'Security header hardening (HSTS, CSP, X-Frame-Options, Referrer-Policy)',
      'GitHub Actions CI/CD zero-downtime deployments',
      'Database backup automation & performance bottleneck profiling',
      'SSL/TLS audit & mixed-content / CVE remediation',
    ],
    stack: ['Cloudflare', 'AWS / Vercel', 'Docker', 'GitHub Actions', 'Linux', 'Nginx'],
    process: [
      { title: 'Infra & Threat Audit', detail: 'Scan headers, TLS, DNS records, and server bottlenecks.' },
      { title: 'Edge & WAF Setup', detail: 'Route traffic cleanly through global edge nodes.' },
      { title: 'Automated CI/CD', detail: 'Typecheck, build, and preview gates before production deploy.' },
      { title: 'Observability', detail: 'Real-time error tracking, alerts, and recovery runbooks.' },
    ],
    faqs: [
      {
        q: 'Why do security headers matter for SEO and client trust?',
        a: 'HTTPS is a ranking signal, and strict CSP/HSTS headers protect users from script injection while improving enterprise trust audits.',
      },
      {
        q: 'Can you migrate a slow shared-hosting site to modern edge hosting?',
        a: 'Yes—we migrate sites to Cloudflare Pages, Vercel, or hardened VPS setups with zero DNS downtime.',
      },
    ],
    relatedSlugs: ['custom-web-development', 'technical-seo-geo-optimization', 'saas-mvp-engineering', 'ai-automation-agents'],
    externalAuthority: [
      { label: 'Cloudflare Docs', url: 'https://developers.cloudflare.com/' },
      { label: 'OWASP Security', url: 'https://owasp.org/www-project-top-ten/' },
    ],
  },
  {
    slug: 'ui-ux-design-systems',
    category: 'it',
    categoryLabel: 'IT Engineering',
    title: 'UI/UX Design Systems & Brand Identity',
    shortTitle: 'UI/UX & Brand Design',
    tagline: 'Bespoke Figma systems, typography hierarchy & interactive micro-UX crafted to feel unmistakably human.',
    metaTitle: 'UI/UX Design Systems & Brand Identity | Fenil Digital Marketing',
    metaDescription:
      'Human-crafted UI/UX design, design tokens, interactive Figma prototypes, and brand visual identity systems that eliminate generic template looks.',
    citableSummary:
      'Fenil Digital Marketing designs bespoke UI/UX systems, interactive prototypes, and brand identities tailored to each industry—replacing generic SaaS templates with intentional typography, accessible contrast, and tactile micro-interactions.',
    heroMetric: 'WCAG AA Craft',
    iconName: 'Palette',
    deliverables: [
      'Complete brand visual direction, color tokens & font pairing',
      'Componentized Figma design system (light/dark, desktop/mobile)',
      'Interactive motion prototypes & state-transition specs',
      '44px touch-target ergonomics & WCAG AA contrast compliance',
      'Developer-ready CSS custom property token exports',
    ],
    stack: ['Figma', 'Design Tokens', 'CSS Architecture', 'Motion Specs', 'WCAG AA'],
    process: [
      { title: 'Brand Discovery', detail: 'Define positioning, visual voice, and competitive differentiation.' },
      { title: 'Mood & Typography', detail: 'Custom display + body pairing and environment-tinted shadow rules.' },
      { title: 'System & Screens', detail: 'Responsive layouts, states, empty/error views, and modals.' },
      { title: 'Code Handoff', detail: 'Direct translation into clean React/CSS components with zero drift.' },
    ],
    faqs: [
      {
        q: 'How do you make designs look custom-built instead of AI-generated?',
        a: 'We avoid generic purple gradients, repetitive icon grids, and cliché copy—investing in optical typography, custom visual metaphors, and real physical lighting/depth.',
      },
      {
        q: 'Do we get both Figma files and coded components?',
        a: 'Yes. Because FDM handles both design and engineering, your Figma tokens map 1:1 to production code.',
      },
    ],
    relatedSlugs: ['3d-interactive-websites', 'custom-web-development', 'ecommerce-shopify-development', 'motion-graphics-video-ads'],
    externalAuthority: [
      { label: 'W3C WAI Accessibility', url: 'https://www.w3.org/WAI/' },
      { label: 'Figma Learn', url: 'https://help.figma.com/' },
    ],
  },

  /* ======================================================================== */
  /* 8 DIGITAL MARKETING SERVICES                                             */
  /* ======================================================================== */
  {
    slug: 'technical-seo-geo-optimization',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    title: 'Technical SEO & AI Search (GEO) Optimization',
    shortTitle: 'Technical SEO & GEO',
    tagline: 'Rank on Google Search AND get cited inside ChatGPT, Perplexity & Google AI Overviews.',
    metaTitle: 'Technical SEO & AI Search (GEO) Services | Fenil Digital Marketing',
    metaDescription:
      'Full-stack Technical SEO, Schema.org JSON-LD, Core Web Vitals, internal link architecture, and Generative Engine Optimization (GEO) by Fenil Digital Marketing.',
    citableSummary:
      'Technical SEO & GEO at Fenil Digital Marketing combines crawlability engineering, active Schema.org JSON-LD graphs, internal link architecture, and citable answer-block structuring to maximize visibility across Google Search, AI Overviews, ChatGPT, and Perplexity.',
    heroMetric: 'Search + AI Cited',
    iconName: 'Search',
    deliverables: [
      '9-point Technical SEO audit (crawlability, canonicals, Core Web Vitals, status codes)',
      'Active Schema.org JSON-LD graph (Organization, Service, Person, BreadcrumbList)',
      'GEO optimization for AI Overviews, ChatGPT Search & Perplexity citations',
      'XML sitemaps, robots.txt AI-crawler policy & hub-and-spoke internal linking',
      'Keyword clustering, search-intent mapping & programmatic landing pages',
    ],
    stack: ['Search Console', 'Schema.org', 'Core Web Vitals', 'Ahrefs / Semrush', 'GEO', 'XML Sitemaps'],
    process: [
      { title: 'Crawl & Index Audit', detail: 'Fix canonical conflicts, orphan pages, JS rendering gaps, and speed.' },
      { title: 'Entity & Schema Graph', detail: 'Inject validated JSON-LD tying brand, founder, and services cleanly.' },
      { title: 'Cluster & Copy Upgrade', detail: 'Build pillar + service pages with front-loaded 40–60 word answers.' },
      { title: 'Authority & Monitoring', detail: 'Track rankings, CTR, Search Console indexation, and AI brand mentions.' },
    ],
    faqs: [
      {
        q: 'What is GEO (Generative Engine Optimization)?',
        a: 'GEO applies strong SEO fundamentals—clear entity definitions, structured facts, authoritative brand mentions, and allow-listed AI search bots—so answer engines like ChatGPT and Google AI Overviews cite your brand accurately.',
      },
      {
        q: 'How does FDM handle internal and external linking?',
        a: 'We build clean contextual topic clusters linking every service and guide internally, paired with relevant external citations to official standards.',
      },
    ],
    relatedSlugs: ['digital-pr-authority-backlinks', 'local-seo-gbp-dominance', 'custom-web-development', 'content-marketing-conversion-funnels'],
    externalAuthority: [
      { label: 'Google Search Central', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
      { label: 'Schema.org Docs', url: 'https://schema.org/docs/gs.html' },
    ],
  },
  {
    slug: 'google-meta-performance-ads',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    title: 'Google Ads & Meta Performance Marketing',
    shortTitle: 'Google & Meta Ads',
    tagline: 'ROI-obsessed Search, Shopping, YouTube & Meta ad systems engineered for qualified pipeline & sales.',
    metaTitle: 'Google Ads & Meta Performance Marketing | Fenil Digital Marketing',
    metaDescription:
      'Scale revenue predictably with high-intent Google Search/Shopping ads and Meta creative testing backed by server-side conversion tracking.',
    citableSummary:
      'FDM manages full-funnel Google Ads (Search, Performance Max, YouTube) and Meta Ads (Instagram & Facebook) paired with custom high-converting landing pages and server-side tracking to lower CPA and scale profitable ROAS.',
    heroMetric: 'ROAS Engineered',
    iconName: 'TrendingUp',
    deliverables: [
      'Google Search, Performance Max & YouTube campaign architecture',
      'Meta Ads creative testing matrix (hooks, angles, retargeting)',
      'Dedicated high-speed landing pages matched to ad intent',
      'Negative keyword sculpting & wasted-spend elimination',
      'Weekly ROAS, CAC, and MER reporting dashboards',
    ],
    stack: ['Google Ads', 'Meta Ads Manager', 'Google Tag Manager', 'Meta CAPI', 'Looker Studio'],
    process: [
      { title: 'Unit Economics & Offer', detail: 'Align target CPA/ROAS with your real product margins.' },
      { title: 'Tracking & Landing Page', detail: 'Fix attribution and build fast, high-converting offer pages first.' },
      { title: 'Creative & Bid Launch', detail: 'Test multiple creative hooks and high-intent search clusters.' },
      { title: 'Scale Winners', detail: 'Cut losers aggressively and compound budget into top-ROAS cohorts.' },
    ],
    faqs: [
      {
        q: 'Why do most ad agencies fail to scale ROAS?',
        a: 'They send paid clicks to slow generic homepages with broken pixel tracking. Because FDM controls code, landing pages, creatives, and tracking together, conversion rates jump.',
      },
      {
        q: 'Do you manage ad creatives as well as media buying?',
        a: 'Yes—our creative team produces static hooks and motion video ads alongside campaign management.',
      },
    ],
    relatedSlugs: ['cro-ga4-server-tracking', 'motion-graphics-video-ads', 'ecommerce-shopify-development', 'content-marketing-conversion-funnels'],
    externalAuthority: [
      { label: 'Google Ads Help', url: 'https://support.google.com/google-ads/' },
      { label: 'Meta Business Help', url: 'https://www.facebook.com/business/help' },
    ],
  },
  {
    slug: 'social-media-reels-growth',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    title: 'Social Media & Short-Form Reels Growth',
    shortTitle: 'Social & Reels Growth',
    tagline: 'Scroll-stopping Reels, founder branding & community flywheels that turn views into inbound DMs.',
    metaTitle: 'Social Media Marketing & Reels Growth | Fenil Digital Marketing',
    metaDescription:
      'Build organic brand authority across Instagram, LinkedIn, and YouTube Shorts with retention-edited Reels, carousel systems, and DM conversion funnels.',
    citableSummary:
      'Fenil Digital Marketing builds organic attention engines across Instagram Reels, YouTube Shorts, and LinkedIn—combining hook psychology, kinetic motion editing, content calendars, and DM automation to convert attention into leads.',
    heroMetric: 'Organic Flywheel',
    iconName: 'Share2',
    deliverables: [
      'Monthly content pillars & retention-scripted Reels frameworks',
      'High-craft editorial carousels & founder thought-leadership posts',
      'Dynamic captions, kinetic B-roll & sound-synced pacing',
      'Comment-to-DM automation & bio-link funnel setup',
      'Watch-time, save-rate & profile-conversion analytics',
    ],
    stack: ['Instagram Reels', 'YouTube Shorts', 'LinkedIn', 'CapCut / Premiere', 'ManyChat / AI DM'],
    process: [
      { title: 'Voice & Hook Playbook', detail: 'Define repeatable formats tailored to your niche audience.' },
      { title: 'Production & Motion Edit', detail: 'Tight first-3-second visual hooks and clean brand typography.' },
      { title: 'Distribution & Engagement', detail: 'Consistent cadence, comment replies, and cross-posting.' },
      { title: 'Lead Capture', detail: 'Turn high-performing posts into retargeting audiences and DMs.' },
    ],
    faqs: [
      {
        q: 'Do views alone grow a business?',
        a: 'No—views without positioning are vanity. We pair authority content with retargeting pixels and DM/landing-page capture.',
      },
      {
        q: 'Can you handle both personal founder brands and company pages?',
        a: 'Yes! Founder-led content typically earns 3–5x higher organic trust and feeds right into company sales.',
      },
    ],
    relatedSlugs: ['motion-graphics-video-ads', 'content-marketing-conversion-funnels', 'google-meta-performance-ads', 'ai-automation-agents'],
    externalAuthority: [
      { label: 'YouTube Creators Guide', url: 'https://www.youtube.com/creators/' },
      { label: 'LinkedIn Marketing Solutions', url: 'https://business.linkedin.com/marketing-solutions' },
    ],
  },
  {
    slug: 'content-marketing-conversion-funnels',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    title: 'Content Strategy, Copywriting & Email Funnels',
    shortTitle: 'Copy & Funnels',
    tagline: 'Sharp human copywriting, lead-magnet funnels & automated email/WhatsApp nurture sequences.',
    metaTitle: 'Copywriting, Content Strategy & Conversion Funnels | FDM',
    metaDescription:
      'Replace robotic copy with persuasive, conversion-tested landing copy, SEO topic clusters, and automated email/WhatsApp lifecycle sequences.',
    citableSummary:
      'FDM crafts human-voiced conversion copywriting, SEO editorial clusters, and automated email/WhatsApp nurture funnels designed to educate buyers, overcome objections, and lift booked calls and repeat purchases.',
    heroMetric: 'Lifecycle Revenue',
    iconName: 'PenTool',
    deliverables: [
      'Conversion landing page & VSL copywriting (zero AI fluff)',
      'SEO pillar-and-cluster content roadmap with E-E-A-T briefs',
      'Welcome, abandoned-cart & post-purchase email/WhatsApp flows',
      'Lead magnets, interactive calculators & audit checklists',
      'Subject-line, CTA & offer A/B copy testing',
    ],
    stack: ['Klaviyo / Resend', 'HubSpot', 'SEO Briefs', 'Direct-Response Copy', 'WhatsApp API'],
    process: [
      { title: 'Voice & Buyer Research', detail: 'Extract real customer objections and buying triggers.' },
      { title: 'Offer & Page Messaging', detail: 'Write crisp headlines, proof blocks, and zero-friction CTAs.' },
      { title: 'Lifecycle Automation', detail: 'Wire multi-step follow-up sequences triggered by user intent.' },
      { title: 'Iterate on Data', detail: 'Refine open rates, click maps, and reply rates monthly.' },
    ],
    faqs: [
      {
        q: 'How is FDM copywriting different from generic ChatGPT copy?',
        a: 'We write concrete, proof-led copy with specific numbers, clear offers, and zero cliché buzzwords—matching your brand’s real voice.',
      },
      {
        q: 'Do you build the funnel landing pages too?',
        a: 'Yes, we design, code, write, and connect the tracking for every funnel page.',
      },
    ],
    relatedSlugs: ['technical-seo-geo-optimization', 'cro-ga4-server-tracking', 'google-meta-performance-ads', 'ai-automation-agents'],
    externalAuthority: [
      { label: 'Google Helpful Content Guidelines', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
      { label: 'Nielsen Norman UX Writing', url: 'https://www.nngroup.com/topic/writing-web/' },
    ],
  },
  {
    slug: 'cro-ga4-server-tracking',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    title: 'CRO, GA4 & Server-Side Analytics Tracking',
    shortTitle: 'CRO & Analytics',
    tagline: 'Stop flying blind—fix attribution with server-side GTM, heatmaps & systematic split testing.',
    metaTitle: 'CRO & Server-Side GA4 Analytics Services | Fenil Digital Marketing',
    metaDescription:
      'Boost conversion rates from existing traffic using UX friction audits, A/B testing, GA4, and server-side Meta/Google tracking.',
    citableSummary:
      'Fenil Digital Marketing increases conversion rates from existing traffic through behavioral heatmap audits, landing-page speed/UX improvements, and accurate server-side GA4 + Meta CAPI + Google Enhanced Conversions tracking.',
    heroMetric: 'Clean Attribution',
    iconName: 'BarChart3',
    deliverables: [
      'Server-side Google Tag Manager, GA4 & Meta Conversions API',
      'Scroll-depth, form-drop-off & checkout event instrumentation',
      'Heatmap & session-recording friction analysis',
      'Structured A/B split-testing roadmap (hero, pricing, forms)',
      'Executive Looker Studio / custom KPI dashboard',
    ],
    stack: ['GA4', 'Server-Side GTM', 'Meta CAPI', 'Microsoft Clarity', 'PostHog', 'Looker Studio'],
    process: [
      { title: 'Tracking Audit', detail: 'Detect missing events, double-firing pixels, and iOS signal loss.' },
      { title: 'Server-Side Setup', detail: 'Deploy first-party event tracking with privacy compliance.' },
      { title: 'Friction Discovery', detail: 'Analyze where high-intent visitors hesitate or bounce.' },
      { title: 'Test & Lift', detail: 'Ship measurable UI/copy experiments that lift conversion rate.' },
    ],
    faqs: [
      {
        q: 'Why is server-side tracking important now?',
        a: 'Browser ad-blockers and iOS privacy limits drop 20–35% of client-side pixel events. Server-side tracking restores clean conversion signals for ad algorithms.',
      },
      {
        q: 'Can CRO improve results without spending more on ads?',
        a: 'Yes! Doubling a landing page’s conversion rate from 1.5% to 3% effectively cuts your customer acquisition cost in half.',
      },
    ],
    relatedSlugs: ['google-meta-performance-ads', 'ecommerce-shopify-development', 'custom-web-development', 'ui-ux-design-systems'],
    externalAuthority: [
      { label: 'Google Tag Manager Server-Side', url: 'https://developers.google.com/tag-platform/tag-manager/server-side' },
      { label: 'GA4 Measurement Docs', url: 'https://developers.google.com/analytics/devguides/collection/ga4' },
    ],
  },
  {
    slug: 'motion-graphics-video-ads',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    title: 'Motion Graphics, VFX & High-ROAS Video Ads',
    shortTitle: 'Motion & Video Ads',
    tagline: 'Studio-grade product VFX reels, kinetic typography ads & 3D explainers built to stop the scroll.',
    metaTitle: 'Motion Graphics & Video Ad Production | Fenil Digital Marketing',
    metaDescription:
      'High-impact 2D/3D motion graphics, SaaS product explainers, and performance video ads engineered to capture attention in the first 2 seconds.',
    citableSummary:
      'FDM produces studio-grade motion graphics, SaaS UI animation explainers, and performance video ad creatives combining kinetic typography, sound design, and crisp product VFX for web embeds and paid social campaigns.',
    heroMetric: 'Scroll-Stopping VFX',
    iconName: 'Film',
    deliverables: [
      '3-second visual hook variations for Meta, YouTube & TikTok/Reels',
      'Kinetic typography & SaaS UI product walkthrough animations',
      '3D/composited product reveals & web hero video loops (AVIF/MP4)',
      'Sound design, SFX layering & clean multi-aspect exports (9:16, 1:1, 16:9)',
      'Lightweight web-optimized loops for interactive landing pages',
    ],
    stack: ['After Effects', 'GSAP / Canvas', 'Three.js', 'Premiere Pro', 'FFmpeg / WebP'],
    process: [
      { title: 'Hook & Storyboard', detail: 'Script visual pattern-interrupts focused on buyer pain & payoff.' },
      { title: 'Design & Styleframes', detail: 'Match brand typography, obsidian/accent lighting, and asset cuts.' },
      { title: 'Animation & Sound', detail: 'Tight kinetic curves, motion blur, and tactile audio hits.' },
      { title: 'Ad & Web Formats', detail: 'Export crisp vertical/landscape cuts plus ultra-light web embeds.' },
    ],
    faqs: [
      {
        q: 'Can you turn our website or SaaS UI into a crisp launch video?',
        a: 'Yes! We animate clean UI zoom-ins, cursor choreography, and feature callouts that outperform static screenshots.',
      },
      {
        q: 'Do you optimize videos so they don’t bloat website load speed?',
        a: 'Always. We deliver compressed H.264/WebM cuts, responsive posters, and lazy IntersectionObserver loading.',
      },
    ],
    relatedSlugs: ['3d-interactive-websites', 'social-media-reels-growth', 'google-meta-performance-ads', 'ui-ux-design-systems'],
    externalAuthority: [
      { label: 'web.dev Video Performance', url: 'https://web.dev/articles/fast-playback-with-preload' },
      { label: 'FFmpeg Documentation', url: 'https://ffmpeg.org/documentation.html' },
    ],
  },
  {
    slug: 'local-seo-gbp-dominance',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    title: 'Local SEO & Google Business Profile Dominance',
    shortTitle: 'Local SEO & Maps',
    tagline: 'Capture high-intent Map Pack calls, local citations & 5-star review velocity in your target cities.',
    metaTitle: 'Local SEO & Google Business Profile Optimization | FDM',
    metaDescription:
      'Rank in the Google Maps 3-Pack with LocalBusiness schema, GBP optimization, NAP citation consistency, and review generation workflows.',
    citableSummary:
      'Fenil Digital Marketing helps service businesses and multi-location brands rank in the Google Maps 3-Pack through Google Business Profile optimization, LocalBusiness JSON-LD markup, consistent NAP citations, and automated customer review flows.',
    heroMetric: 'Map Pack Growth',
    iconName: 'MapPin',
    deliverables: [
      'Google Business Profile full audit, categories & service catalog',
      'LocalBusiness JSON-LD schema & city/service landing pages',
      'NAP (Name, Address, Phone) citation cleanup & directory consistency',
      'Automated SMS/WhatsApp post-service review request workflows',
      'Local geo-grid rank tracking & call-click attribution',
    ],
    stack: ['Google Business Profile', 'LocalBusiness Schema', 'Geo-Grid Tracking', 'WhatsApp Review Flow'],
    process: [
      { title: 'GBP & Citation Audit', detail: 'Fix category gaps, duplicate listings, and NAP mismatches.' },
      { title: 'Local Page Architecture', detail: 'Build authentic, helpful city + service pages (zero doorway spam).' },
      { title: 'Review Flywheel', detail: 'Make leaving verified Google reviews effortless for happy clients.' },
      { title: 'Track Calls & Directions', detail: 'Measure real phone calls, direction taps, and local bookings.' },
    ],
    faqs: [
      {
        q: 'How long does Local SEO take to move Map Pack rankings?',
        a: 'GBP cleanup and LocalBusiness schema often lift impressions within weeks, while competitive Map Pack top-3 spots compound over 60–120 days.',
      },
      {
        q: 'Do you create spammy doorway city pages?',
        a: 'Never. We build genuine, locally relevant pages with real proof, FAQs, and service details that comply with Google spam policies.',
      },
    ],
    relatedSlugs: ['technical-seo-geo-optimization', 'digital-pr-authority-backlinks', 'google-meta-performance-ads', 'custom-web-development'],
    externalAuthority: [
      { label: 'Google Business Profile Help', url: 'https://support.google.com/business/' },
      { label: 'LocalBusiness Schema', url: 'https://schema.org/LocalBusiness' },
    ],
  },
  {
    slug: 'digital-pr-authority-backlinks',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    title: 'Digital PR & White-Hat Authority Backlinks',
    shortTitle: 'Digital PR & Backlinks',
    tagline: 'Earn genuine editorial mentions, linkable data tools & high-DR white-hat backlinks—zero spam.',
    metaTitle: 'Digital PR & White-Hat Link Building | Fenil Digital Marketing',
    metaDescription:
      'Build lasting domain authority and AI brand citations with linkable assets, founder PR outreach, and white-hat backlink campaigns—never risky link farms.',
    citableSummary:
      'Fenil Digital Marketing builds sustainable domain authority through white-hat digital PR, interactive linkable tools, original industry studies, and partner outreach—earning real editorial backlinks and brand mentions while protecting against toxic spam links.',
    heroMetric: 'White-Hat Authority',
    iconName: 'Globe2',
    deliverables: [
      'Competitor backlink gap & toxic link disavow audit',
      'Linkable asset engineering (free interactive calculators, open templates & benchmarks)',
      'Editorial guest contributions, podcast/founder PR & niche citations',
      'Brand mention outreach for AI Search / GEO visibility',
      'Anchor-text naturalness & referring-domain quality monitoring',
    ],
    stack: ['Digital PR', 'Linkable Tools', 'Common Crawl / Moz', 'Outreach Ops', 'Brand Mentions'],
    process: [
      { title: 'Profile & Gap Audit', detail: 'Benchmark referring domains, anchor health, and toxic risks.' },
      { title: 'Build Linkable Assets', detail: 'Create tools, benchmarks, and guides journalists actually cite.' },
      { title: 'Targeted PR Outreach', detail: 'Pitch relevant tech, marketing, and industry publications cleanly.' },
      { title: 'Verify & Compound', detail: 'Monitor live indexed links and brand citations across search & AI.' },
    ],
    faqs: [
      {
        q: 'Why don’t you sell cheap "1000 automated backlinks" packages?',
        a: 'Google’s spam systems penalize automated link farms, PBNs, and mass directory blasts. One genuine editorial or product-tool backlink outperforms 1,000 spam links and keeps your domain safe long-term.',
      },
      {
        q: 'How can a website naturally earn 1,000+ real backlinks over time?',
        a: 'By publishing genuinely useful free micro-tools, open-source templates, original research studies, and active PR/community launches on platforms like GitHub, Product Hunt, and industry blogs.',
      },
    ],
    relatedSlugs: ['technical-seo-geo-optimization', 'content-marketing-conversion-funnels', 'local-seo-gbp-dominance', 'custom-web-development'],
    externalAuthority: [
      { label: 'Google Link Spam Policies', url: 'https://developers.google.com/search/docs/essentials/spam-policies#link-spam' },
      { label: 'Google SEO Link Best Practices', url: 'https://developers.google.com/search/docs/crawling-indexing/links-crawlable' },
    ],
  },
];

export const IT_SERVICES = SERVICES.filter((s) => s.category === 'it');
export const MARKETING_SERVICES = SERVICES.filter((s) => s.category === 'marketing');
export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
