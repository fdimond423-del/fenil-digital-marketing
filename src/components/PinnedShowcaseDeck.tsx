import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../motion/MotionContext';

const SLIDES = [
  {
    num: '01',
    tag: 'WEBGL & GSAP',
    title: 'Cinema-Grade Interactive Websites',
    desc: 'Custom shaders, ScrollTrigger physics rigs & Lenis momentum scrolling built at 60 FPS with zero template look.',
    slug: '/services/3d-interactive-websites',
    metric: '60 FPS Motion',
  },
  {
    num: '02',
    tag: 'AI & AUTOMATION',
    title: '24/7 AI Agents & Lead Workflows',
    desc: 'Custom RAG chatbots, WhatsApp qualification bots & CRM sync pipelines that turn cold visitors into booked calls.',
    slug: '/services/ai-automation-agents',
    metric: '< 5s Response',
  },
  {
    num: '03',
    tag: 'SEARCH & AI CITABILITY',
    title: 'Technical SEO & GEO Dominance',
    desc: 'Schema.org JSON-LD graphs, internal link architecture & citable answer blocks built for Google, ChatGPT & Perplexity.',
    slug: '/services/technical-seo-geo-optimization',
    metric: 'Search + AI Cited',
  },
  {
    num: '04',
    tag: 'PAID ACQUISITION',
    title: 'Full-Funnel Meta & Google ROAS',
    desc: 'Scroll-stopping motion video ads paired with custom sub-second landing pages and server-side CAPI tracking.',
    slug: '/services/google-meta-performance-ads',
    metric: 'ROAS Engineered',
  },
  {
    num: '05',
    tag: 'PRODUCT ENGINEERING',
    title: 'SaaS, Mobile Apps & Shopify Scale',
    desc: 'From multi-tenant React/Next.js SaaS platforms to headless commerce and cross-platform iOS/Android launches.',
    slug: '/services/saas-mvp-engineering',
    metric: 'End-to-End Code',
  },
];

export function PinnedShowcaseDeck() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getScrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);
      gsap.to(track, {
        x: () => -getScrollDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          start: 'top top',
          end: () => `+=${Math.max(900, getScrollDist())}`,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={wrapRef}
      aria-label="FDM Flagship Capabilities Deck"
      style={{
        position: 'relative',
        minHeight: 'clamp(540px, 92svh, 880px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'radial-gradient(80% 70% at 50% 0%, rgba(255, 122, 0, 0.08), #070609 70%)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBlock: '64px',
      }}
    >
      <div className="container" style={{ marginBottom: '32px' }}>
        <span className="eyebrow">Flagship Systems · Scroll or Swipe</span>
        <h2 className="display" style={{ fontSize: 'clamp(30px, 4vw, 50px)', marginTop: '10px' }}>
          Five Engines. One Studio.
        </h2>
      </div>

      <div
        ref={trackRef}
        className="fdm-deck-track"
        style={{
          display: 'flex',
          gap: '22px',
          paddingLeft: 'var(--gutter)',
          paddingRight: '40px',
          willChange: 'transform',
        }}
      >
        {SLIDES.map((s) => (
          <Link
            key={s.slug}
            to={s.slug}
            className="glass-panel fdm-deck-card"
            style={{
              flex: '0 0 auto',
              width: 'min(420px, 82vw)',
              minHeight: '330px',
              padding: '32px',
              borderRadius: 'var(--radius-l)',
              borderColor: 'var(--accent-border)',
              textDecoration: 'none',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              background:
                'radial-gradient(120% 90% at 100% 0%, rgba(255, 122, 0, 0.12), rgba(14, 12, 16, 0.96) 62%)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent-bright)' }}>
                {s.num} / {s.tag}
              </span>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: 'rgba(255, 122, 0, 0.14)',
                  border: '1px solid var(--accent-border)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#fff',
                  whiteSpace: 'nowrap',
                }}
              >
                {s.metric}
              </span>
            </div>

            <div style={{ display: 'grid', gap: '12px' }}>
              <h3 className="display" style={{ fontSize: 'clamp(22px, 2.3vw, 28px)', lineHeight: 1.12 }}>
                {s.title}
              </h3>
              <p style={{ fontSize: '14.5px', color: 'var(--text-muted)' }}>{s.desc}</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--accent-bright)', fontSize: '14px' }}>
              Inspect Blueprint <ArrowUpRight size={16} />
            </div>
          </Link>
        ))}
      </div>

      <style>{`
        @media (max-width: 767px) {
          .fdm-deck-track {
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            padding-bottom: 12px;
            -webkit-overflow-scrolling: touch;
          }
          .fdm-deck-card {
            scroll-snap-align: center;
          }
        }
        @media (min-width: 768px) {
          .fdm-deck-track {
            width: max-content;
          }
        }
      `}</style>
    </section>
  );
}
