import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { canHover, gsap } from '../motion/MotionContext';
import { SITE } from '../data/siteData';
import { SERVICES, type ServiceItem } from '../data/servicesData';
import { ServiceIcon } from './ServiceIcon';

/* -------------------------------------------------------------------------- */
/* 1. Cycling Kinetic Word (Accessible SR + Clean Vertical Swap)              */
/* -------------------------------------------------------------------------- */
export function CyclingWord({ words, everyMs = 2400 }: { words: string[]; everyMs?: number }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % words.length);
    }, everyMs);
    return () => window.clearInterval(id);
  }, [words.length, everyMs]);

  return (
    <span style={{ display: 'inline-grid', overflow: 'hidden', verticalAlign: 'bottom' }}>
      <span className="sr-only">{words.join(', ')}</span>
      {words.map((word, i) => {
        const active = i === idx;
        return (
          <span
            key={word}
            aria-hidden="true"
            style={{
              gridArea: '1 / 1',
              color: 'var(--accent-bright)',
              opacity: active ? 1 : 0,
              transform: active ? 'translateY(0)' : 'translateY(65%)',
              transition: 'opacity 0.45s cubic-bezier(.2,.7,.1,1), transform 0.6s cubic-bezier(.2,.7,.1,1)',
              whiteSpace: 'nowrap',
            }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Expand Story Band (Bespoke Studio Visual + Responsive MatchMedia)       */
/* -------------------------------------------------------------------------- */
export function ExpandStoryBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const leftWordRef = useRef<HTMLSpanElement>(null);
  const rightWordRef = useRef<HTMLSpanElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const sec = sectionRef.current;
    const media = mediaRef.current;
    const leftW = leftWordRef.current;
    const rightW = rightWordRef.current;
    const cap = captionRef.current;
    if (!sec || !media || !leftW || !rightW || !cap) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sec,
          pin: true,
          scrub: 0.65,
          start: 'top top',
          end: '+=1100',
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        media,
        { clipPath: 'inset(16% 24% round 28px)', scale: 0.92 },
        { clipPath: 'inset(0% 0% round 0px)', scale: 1, ease: 'none' },
        0,
      )
        .fromTo(leftW, { x: 0 }, { x: '-22vw', ease: 'none' }, 0)
        .fromTo(rightW, { x: 0 }, { x: '22vw', ease: 'none' }, 0)
        .fromTo(cap, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, ease: 'power2.out' }, 0.42);
    });

    mm.add('(max-width: 767px)', () => {
      gsap.fromTo(
        media,
        { clipPath: 'inset(10% 6% round 22px)' },
        {
          clipPath: 'inset(0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top 80%', end: 'top 20%', scrub: 0.5 },
        },
      );
      gsap.fromTo(
        leftW,
        { x: '4vw', scale: 0.92 },
        {
          x: '-3vw',
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top 78%', end: 'bottom 35%', scrub: 0.5 },
        },
      );
      gsap.fromTo(
        rightW,
        { x: '-4vw', scale: 0.92 },
        {
          x: '3vw',
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top 78%', end: 'bottom 35%', scrub: 0.5 },
        },
      );
      gsap.fromTo(
        cap,
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: { trigger: sec, start: 'top 55%', once: true },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="FDM Unified Code and Growth Architecture"
      style={{
        position: 'relative',
        minHeight: 'clamp(520px, 92svh, 900px)',
        overflow: 'hidden',
        display: 'grid',
        placeItems: 'center',
        background: 'var(--bg-pitch)',
      }}
    >
      <div
        ref={mediaRef}
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(80% 80% at 50% 42%, rgba(255, 122, 0, 0.24), rgba(14, 12, 16, 0.96) 66%)',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <img
          src={SITE.founder.logo}
          alt=""
          aria-hidden="true"
          style={{
            width: 'min(420px, 65vw)',
            opacity: 0.14,
            borderRadius: '50%',
            filter: 'saturate(0.85)',
          }}
        />
      </div>

      <div
        aria-hidden="true"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'center',
          gap: 'clamp(10px, 3vw, 48px)',
          fontSize: 'clamp(28px, 7.8vw, 108px)',
          lineHeight: 0.98,
          color: 'var(--text-pure)',
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
          maxWidth: '100%',
        }}
      >
        <span
          ref={leftWordRef}
          style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 700,
            letterSpacing: '-0.05em',
            fontSize: '0.88em',
            background: 'linear-gradient(180deg, #ffffff 15%, #c8c0b8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 10px 28px rgba(0, 0, 0, 0.85))',
          }}
        >
          CODE
        </span>
        <span
          ref={rightWordRef}
          style={{
            fontFamily: 'var(--font-editorial)',
            fontStyle: 'italic',
            fontWeight: 700,
            letterSpacing: '-0.025em',
            fontSize: '1.12em',
            background: 'linear-gradient(135deg, #fff1d6 0%, #ff9e2c 48%, #ff6a00 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 12px 32px rgba(255, 122, 0, 0.28))',
            paddingInline: '0.06em',
          }}
        >
          Revenue
        </span>
      </div>

      <div
        ref={captionRef}
        style={{
          position: 'absolute',
          bottom: 'clamp(36px, 8vh, 84px)',
          zIndex: 3,
          textAlign: 'center',
          paddingInline: '24px',
          maxWidth: '58ch',
        }}
      >
        <p style={{ fontSize: 'clamp(16px, 1.7vw, 21px)', fontWeight: 600, color: 'var(--text-pure)' }}>
          Most agencies hand off code to freelancers and run ads on slow templates. Fenil Digital Marketing engineers
          software, motion, SEO, and paid funnels as one unified system.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Ambient Flowing Bezier SVG Paths                                        */
/* -------------------------------------------------------------------------- */
export function AmbientFlowLines({ count = 14 }: { count?: number }) {
  const curves = useMemo(() => {
    let seed = 17;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: count }, (_, i) => {
      const y0 = (600 * (i + 0.5)) / count;
      const a = 50 + rnd() * 120;
      const b = 40 + rnd() * 110;
      const off = rnd() * 180 - 90;
      return {
        d: `M-50 ${y0} C 260 ${y0 - a + off}, 460 ${y0 + b}, 720 ${y0 - b / 2} S 1010 ${y0 + a / 3}, 1060 ${y0 + off / 3}`,
        dur: `${14 + rnd() * 14}s`,
        delay: `${-rnd() * 18}s`,
        op: (0.07 + 0.22 * (i / count)).toFixed(2),
      };
    });
  }, [count]);

  return (
    <svg
      className="fdm-paths"
      viewBox="0 0 1000 600"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ color: '#ff7a00' }}
    >
      {curves.map((c, idx) => (
        <path
          key={idx}
          d={c.d}
          pathLength={1}
          style={
            {
              '--fdm-d': c.dur,
              animationDelay: c.delay,
              opacity: c.op,
            } as React.CSSProperties
          }
        />
      ))}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Pointer-Tracked Hover Reveal Index                                      */
/* -------------------------------------------------------------------------- */
export function HoverRevealCapabilities() {
  const [hovered, setHovered] = useState<ServiceItem | null>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = floatRef.current;
    if (!el || !canHover()) return;
    const qx = gsap.quickTo(el, 'x', { duration: 0.32, ease: 'power3.out' });
    const qy = gsap.quickTo(el, 'y', { duration: 0.32, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      qx(e.clientX + 26);
      qy(e.clientY - 75);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const spotlightItems = SERVICES.slice(0, 8);

  return (
    <section className="js-reveal-band" style={{ paddingBlock: 'clamp(64px, 9vw, 108px)', position: 'relative' }}>
      <div className="container">
        <div
          className="js-reveal-item"
          style={{
            marginBottom: '28px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '16px',
          }}
        >
          <div>
            <span className="eyebrow">Quick Index · Preview &amp; Launch</span>
            <h2 className="display" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', marginTop: '10px' }}>
              Specialized Disciplines at a Glance
            </h2>
          </div>
          <Link
            to="/services"
            style={{
              color: 'var(--accent-bright)',
              fontWeight: 700,
              textDecoration: 'none',
              fontSize: '14px',
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: '44px',
            }}
          >
            Explore All 16 Services →
          </Link>
        </div>

        <div style={{ borderTop: '1px solid var(--border-subtle)' }} onMouseLeave={() => setHovered(null)}>
          {spotlightItems.map((item) => (
            <Link
              key={item.slug}
              to={`/services/${item.slug}`}
              className="fdm-reveal-row js-reveal-item"
              onMouseEnter={() => setHovered(item)}
              onFocus={() => setHovered(item)}
            >
              <ServiceIcon name={item.iconName} size={20} />
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '8px 18px', minWidth: 0 }}>
                <span style={{ fontSize: 'clamp(16px, 1.9vw, 21px)', fontWeight: 700, color: 'var(--text-pure)' }}>
                  {item.title}
                </span>
                <span style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>{item.heroMetric}</span>
              </div>
              <ArrowUpRight size={18} color="#ff9e2c" />
            </Link>
          ))}
        </div>
      </div>

      {/* Floating Cursor Preview Card (Desktop Fine Pointer) */}
      <div
        ref={floatRef}
        aria-hidden="true"
        className="glass-panel"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 85,
          width: '290px',
          padding: '20px',
          borderRadius: '18px',
          borderColor: 'var(--accent-border)',
          pointerEvents: 'none',
          opacity: hovered ? 1 : 0,
          scale: hovered ? '1' : '0.92',
          transition: 'opacity 0.25s, scale 0.35s cubic-bezier(.2,.7,.1,1)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 0 32px rgba(255,122,0,0.2)',
        }}
      >
        {hovered && (
          <div style={{ display: 'grid', gap: '10px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)' }}>
              {hovered.categoryLabel} · {hovered.heroMetric}
            </div>
            <div style={{ fontWeight: 700, fontSize: '16px' }}>{hovered.shortTitle}</div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.45 }}>{hovered.tagline}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {hovered.stack.slice(0, 3).map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    padding: '3px 8px',
                    borderRadius: '999px',
                    background: 'rgba(255,122,0,0.12)',
                    color: '#ff9e2c',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. 10K-Style 3-Column Drifting Standards Wall (Real Capabilities Only)     */
/* -------------------------------------------------------------------------- */
const DRIFT_COLS = [
  [
    { k: 'CORE WEB VITALS', v: 'LCP < 2.0s & INP < 120ms', d: 'Code-split React, AVIF/WebP pipelines & edge caching.' },
    { k: 'GSAP 3.13 RIGS', v: 'ScrollTrigger, Flip & MotionPath', d: '60 FPS GPU-composited animations with zero jank.' },
    { k: 'WEBGL2 SHADERS', v: 'Custom GLSL & Three.js', d: 'Pointer-reactive solar shaders & DPR-capped canvases.' },
    { k: 'MOBILE FIRST', v: '320px–390px Safe Reflow', d: '44px touch targets & swipeable rails on phones.' },
  ],
  [
    { k: 'TECHNICAL SEO', v: 'Schema.org JSON-LD Graph', d: 'Organization, Service, Person & BreadcrumbList rich entities.' },
    { k: 'AI SEARCH / GEO', v: 'ChatGPT, Perplexity & AI Mode', d: 'Citable answer blocks & verified AI crawler policy.' },
    { k: 'SERVER TRACKING', v: 'Meta CAPI & Enhanced GA4', d: 'Accurate first-party attribution across browsers & iOS.' },
    { k: 'LINK ARCHITECTURE', v: '21-Route Semantic Mesh', d: 'Deep internal cluster linking + authoritative references.' },
  ],
  [
    { k: 'AI AUTOMATION', v: '24/7 RAG & WhatsApp Agents', d: 'Instant lead qualification synced straight to your CRM.' },
    { k: 'COMMERCE & SAAS', v: 'Shopify, Stripe & Razorpay', d: 'Multi-tenant dashboards & fast headless checkouts.' },
    { k: 'CLOUD SECURITY', v: 'Cloudflare WAF, CSP & HSTS', d: 'Zero-downtime CI/CD & strict header hardening.' },
    { k: 'DIRECT ACCESS', v: '18yo Founder & Full-Stack CEO', d: 'One unified team from first commit to scaled ROAS.' },
  ],
];

function SpecDriftCard({ k, v, d }: { k: string; v: string; d: string }) {
  return (
    <div
      className="glass-panel"
      style={{
        padding: '24px',
        borderRadius: 'var(--radius-m)',
        display: 'grid',
        gap: '8px',
      }}
    >
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)' }}>
        {k}
      </span>
      <div style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-pure)' }}>{v}</div>
      <p style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>{d}</p>
    </div>
  );
}

export function DriftingStandardsColumns() {
  const mobileExtra = [...DRIFT_COLS[1], ...DRIFT_COLS[2]];

  return (
    <section className="js-reveal-band" style={{ paddingBlock: 'clamp(72px, 10vw, 112px)', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container" style={{ display: 'grid', gap: '36px' }}>
        <div className="js-reveal-item" style={{ maxWidth: '680px' }}>
          <span className="eyebrow">Engineering &amp; Growth Standards</span>
          <h2 className="display" style={{ fontSize: 'clamp(28px, 3.8vw, 46px)', marginTop: '12px' }}>
            Every Layer Built to Studio Specification.
          </h2>
        </div>

        <div className="fdm-drift-cols" aria-label="FDM Technical and Growth Specifications">
          {DRIFT_COLS.map((cards, ci) => (
            <div key={ci} className="fdm-drift-col">
              <div
                className="fdm-drift-track"
                style={{ '--col-dur': `${26 + ci * 7}s` } as React.CSSProperties}
              >
                {[0, 1].map((dup) => (
                  <div key={dup} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {cards.map((c) => (
                      <SpecDriftCard key={`${dup}-${c.k}`} {...c} />
                    ))}
                    {ci === 0 && (
                      <div className="fdm-drift-mobile-only">
                        {mobileExtra.map((c) => (
                          <SpecDriftCard key={`${dup}-mob-${c.k}`} {...c} />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
