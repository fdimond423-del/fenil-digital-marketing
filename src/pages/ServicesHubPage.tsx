import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, Search } from 'lucide-react';
import { IT_SERVICES, MARKETING_SERVICES, SERVICES, type ServiceCategory } from '../data/servicesData';
import { Flip, gsap } from '../motion/MotionContext';
import { useInnerPageMotion } from '../motion/useInnerPageMotion';
import { ScrambleText, SplitLineReveal, SpringCounter } from '../components/MotionPrimitives';
import { TiltServiceCard } from '../components/TiltServiceCard';
import { InnerHeroBackdrop, TiltGlassCard } from '../components/StudioMotionElements';
import { PageSeo } from '../components/PageSeo';
import { ServiceIcon } from '../components/ServiceIcon';

export function ServicesHubPage() {
  const [tab, setTab] = useState<'all' | ServiceCategory>('all');
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<Flip.FlipState | null>(null);

  useInnerPageMotion(rootRef);

  const filtered = SERVICES.filter((s) => {
    const matchTab = tab === 'all' || s.category === tab;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.tagline.toLowerCase().includes(q) ||
      s.stack.some((t) => t.toLowerCase().includes(q));
    return matchTab && matchQ;
  });

  useLayoutEffect(() => {
    const state = flipRef.current;
    if (!state || !gridRef.current) return;
    flipRef.current = null;
    Flip.from(state, {
      duration: 0.5,
      ease: 'power3.out',
      stagger: 0.025,
      scale: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.35 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.92, duration: 0.25 }),
    });
  }, [tab, query]);

  const switchTab = (next: 'all' | ServiceCategory) => {
    if (next === tab) return;
    if (gridRef.current) {
      flipRef.current = Flip.getState(gridRef.current.querySelectorAll('.js-flip-card'));
    }
    setTab(next);
  };

  const resetFilters = () => {
    if (gridRef.current) {
      flipRef.current = Flip.getState(gridRef.current.querySelectorAll('.js-flip-card'));
    }
    setTab('all');
    setQuery('');
  };

  return (
    <div ref={rootRef} style={{ position: 'relative', overflowX: 'clip', paddingTop: 'calc(var(--nav-h) + 48px)', paddingBottom: '96px' }}>
      <InnerHeroBackdrop />

      <PageSeo
        title="All IT & Digital Marketing Services (16 Pages) | Fenil Digital Marketing"
        description="Browse all 16 specialized IT engineering and digital marketing services offered by Fenil Digital Marketing: Web, 3D GSAP/WebGL, Mobile, SaaS, AI Agents, SEO/GEO, Ads & PR."
        path="/services"
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'grid', gap: '40px' }}>
        <div style={{ display: 'grid', gap: '16px', maxWidth: '820px' }}>
          <span className="eyebrow"><ScrambleText text="SERVICES DIRECTORY · 16 DEDICATED PAGES" /></span>
          <SplitLineReveal
            lines={['Every IT & Growth', 'Service You Need.']}
            className="display"
            style={{ fontSize: 'clamp(34px, 4.8vw, 60px)' }}
          />
          <p style={{ color: 'var(--text-muted)', fontSize: '16.5px' }}>
            Every IT service and every Digital Marketing discipline has its own dedicated page with full deliverables,
            tech stack, execution workflow, and SEO/GEO architecture.
          </p>
        </div>

        {/* Live Telemetry Summary Strip */}
        <div className="js-reveal-band" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '16px' }}>
          <TiltGlassCard className="js-reveal-item" style={{ padding: '20px 24px', borderRadius: 'var(--radius-m)' }}>
            <div className="display" style={{ fontSize: '34px', color: 'var(--accent-bright)' }}>
              <SpringCounter to={SERVICES.length} />
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Total Service Blueprints</div>
          </TiltGlassCard>
          <TiltGlassCard className="js-reveal-item" style={{ padding: '20px 24px', borderRadius: 'var(--radius-m)' }}>
            <div className="display" style={{ fontSize: '34px', color: 'var(--text-pure)' }}>
              <SpringCounter to={IT_SERVICES.length} />
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>IT &amp; Motion Engineering</div>
          </TiltGlassCard>
          <TiltGlassCard className="js-reveal-item" style={{ padding: '20px 24px', borderRadius: 'var(--radius-m)' }}>
            <div className="display" style={{ fontSize: '34px', color: 'var(--text-pure)' }}>
              <SpringCounter to={MARKETING_SERVICES.length} />
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Digital Marketing &amp; SEO</div>
          </TiltGlassCard>
        </div>

        {/* Filter + Search Bar (>=44px touch targets) */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(['all', 'it', 'marketing'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => switchTab(t)}
                className={`btn ${tab === t ? 'btn--primary' : 'btn--glass'}`}
                style={{ minHeight: '44px', padding: '0 20px', fontSize: '13px' }}
              >
                {t === 'all' ? 'All Services (16)' : t === 'it' ? 'IT Engineering (8)' : 'Digital Marketing (8)'}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', width: 'min(340px, 100%)' }}>
            <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                if (gridRef.current) {
                  flipRef.current = Flip.getState(gridRef.current.querySelectorAll('.js-flip-card'));
                }
                setQuery(e.target.value);
              }}
              placeholder="Search React, SEO, AI, Ads, Shopify..."
              aria-label="Search services"
              style={{
                width: '100%',
                minHeight: '44px',
                padding: '0 16px 0 40px',
                borderRadius: '999px',
                border: '1px solid var(--border-medium)',
                background: 'var(--bg-elevated)',
                color: 'var(--text-pure)',
                fontSize: '14px',
              }}
            />
          </div>
        </div>

        {/* 3D Tilt + GSAP Flip Service Cards */}
        {filtered.length > 0 ? (
          <div ref={gridRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 295px), 1fr))', gap: '18px' }}>
            {filtered.map((s) => (
              <TiltServiceCard key={s.slug} to={`/services/${s.slug}`}>
                <div style={{ position: 'relative', zIndex: 1, display: 'grid', gap: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="service-card__icon">
                      <ServiceIcon name={s.iconName} size={24} />
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-bright)' }}>
                      {s.categoryLabel}
                    </span>
                  </div>
                  <h2 style={{ fontSize: '20px', fontWeight: 700 }}>{s.title}</h2>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>{s.tagline}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {s.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        style={{
                          padding: '3px 9px',
                          borderRadius: '999px',
                          fontSize: '11px',
                          fontFamily: 'var(--font-mono)',
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '20px', paddingTop: '14px', borderTop: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent-bright)' }}>
                    Open Service Blueprint
                  </span>
                  <ArrowUpRight size={17} className="service-card__arrow" />
                </div>
              </TiltServiceCard>
            ))}
          </div>
        ) : (
          <div ref={gridRef}>
            <TiltGlassCard style={{ padding: '40px', textAlign: 'center' }}>
              <div style={{ display: 'grid', gap: '14px', placeItems: 'center' }}>
                <p style={{ fontSize: '16px', color: 'var(--text-muted)' }}>
                  No services matched &ldquo;{query}&rdquo;. Reset filters to explore all 16 FDM blueprints.
                </p>
                <button type="button" onClick={resetFilters} className="btn btn--primary">
                  <RotateCcw size={15} /> Show All 16 Services
                </button>
              </div>
            </TiltGlassCard>
          </div>
        )}
      </div>
    </div>
  );
}
