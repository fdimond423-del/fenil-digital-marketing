# Fenil Digital Marketing (FDM) — All-In-One IT Engineering & Digital Marketing

Official multi-page website for **Fenil Digital Marketing (FDM)**, led by 18-year-old Founder & CEO **Fenil Limbachiya**.

- **Direct Contact**: `+91 82000 95497` (`8200095497`) · `fdimond423@gmail.com`
- **Live Hosting**: [https://fdimond423-del.github.io/fenil-digital-marketing/](https://fdimond423-del.github.io/fenil-digital-marketing/)

## Architecture & Capabilities

- **21 SEO/GEO-Architected Routes**: Home, About Us (Founder), All Services Hub, Contact Us (connected to `fdimond423@gmail.com`), HTML Sitemap, plus 16 dedicated service blueprint pages (8 IT Engineering + 8 Digital Marketing).
- **Motion & Graphics Stack**: GSAP 3.13 (`ScrollTrigger`, `Flip`, `MotionPathPlugin`), Lenis inertia scroll, WebGL2 solar orbital shader (`HeroShader`), pointer-repelled Canvas 2D embers, custom pure-logo shutter preloader (`CinematicPreloader`), and self-hosted `@fontsource` typography (`DM Sans`, `Inter`, `JetBrains Mono`, `Fraunces`).
- **Security Hardening**:
  - `build.sourcemap: false` & stripped production bundles (`vite.config.ts`).
  - Strict `Content-Security-Policy` (`script-src 'self'`), `X-Frame-Options: DENY` / `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Strict-Transport-Security` (`firebase.json`, `public/_headers`, `index.html`).
  - Runtime frame-busting, clone-domain lock banner, and asset drag/copy/devtools deterrence preserving accessible form input (`src/security/brandGuard.ts`).

## Local Commands

```bash
npm install
npm run dev        # local dev server on http://localhost:5173
npm run build      # root `/` build (localhost / Firebase / Cloudflare / custom domain)
npm run build:gh   # subpath `/fenil-digital-marketing/` build for GitHub Pages
npm run preview    # preview compiled build on http://localhost:4173
```
