import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
  const [activeIdx, setActiveIdx] = useState(0);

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

    mm.add('(max-width: 767px)', () => {
      const cards = track.querySelectorAll('.fdm-deck-card');
      gsap.from(cards, {
        y: 28,
        rotationY: -8,
        scale: 0.94,
        transformPerspective: 900,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: wrap, start: 'top 82%', once: true },
      });
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
      const ratio = track.scrollLeft / maxScroll;
      setActiveIdx(Math.min(SLIDES.length - 1, Math.max(0, Math.round(ratio * (SLIDES.length - 1)))));
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSlide = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll<HTMLElement>('.fdm-deck-card');
    cards[idx]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setActiveIdx(idx);
  };

  return (
    <section
      ref={wrapRef}
      aria-label="FDM Flagship Capabilities Deck"
      style={{
        position: 'relative',
        minHeight: 'clamp(500px, 84svh, 880px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'radial-gradient(80% 70% at 50% 0%, rgba(255, 122, 0, 0.08), #070609 70%)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBlock: 'clamp(48px, 8vw, 64px)',
      }}
    >
      <div className="container" style={{ marginBottom: '28px' }}>
        <span className="eyebrow">Flagship Systems · Scroll or Swipe</span>
        <h2 className="display" style={{ fontSize: 'clamp(28px, 4vw, 50px)', marginTop: '10px' }}>
          Five Engines. One Studio.
        </h2>
      </div>

      <div
        ref={trackRef}
        className="fdm-deck-track"
        style={{
          display: 'flex',
          gap: '18px',
          paddingLeft: 'var(--gutter)',
          paddingRight: 'var(--gutter)',
          willChange: 'transform',
        }}
      >
        {SLIDES.map((s) => (
          <Link
            key={s.slug}
            to={s.slug}
            className="glass-panel spotlight-panel fdm-deck-card"
            style={{
              flex: '0 0 auto',
              width: 'min(420px, calc(100vw - 44px))',
              minHeight: '320px',
              padding: 'clamp(22px, 4vw, 32px)',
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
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
              <h3 className="display" style={{ fontSize: 'clamp(20px, 2.3vw, 28px)', lineHeight: 1.12 }}>
                {s.title}
              </h3>
              <p style={{ fontSize: '14.5px', color: 'var(--text-muted)' }}>{s.desc}</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--accent-bright)', fontSize: '14px', minHeight: '44px' }}>
              Inspect Blueprint <ArrowUpRight size={16} />
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile Swipe Dots Navigation */}
      <div className="fdm-deck-dots container" role="tablist" aria-label="Select flagship card">
        {SLIDES.map((s, idx) => (
          <button
            key={s.num}
            type="button"
            role="tab"
            aria-selected={activeIdx === idx}
            aria-label={`View ${s.title}`}
            onClick={() => scrollToSlide(idx)}
            className={`fdm-deck-dot${activeIdx === idx ? ' is-active' : ''}`}
          >
            <span>{s.num}</span>
          </button>
        ))}
      </div>

      <style>{`
        .fdm-deck-dots {
          display: none;
          align-items: center;
          gap: 8px;
          margin-top: 18px;
        }
        .fdm-deck-dot {
          min-width: 44px;
          min-height: 44px;
          border-radius: 999px;
          border: 1px solid var(--border-subtle);
          background: rgba(255, 255, 255, 0.04);
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
          cursor: pointer;
          transition: background-color 0.25s, border-color 0.25s, color 0.25s;
        }
        .fdm-deck-dot.is-active {
          border-color: var(--accent-border);
          background: rgba(255, 122, 0, 0.16);
          color: var(--accent-bright);
        }
        @media (max-width: 767px) {
          .fdm-deck-track {
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            padding-bottom: 12px;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .fdm-deck-track::-webkit-scrollbar {
            display: none;
          }
          .fdm-deck-card {
            scroll-snap-align: center;
          }
          .fdm-deck-dots {
            display: flex;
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
