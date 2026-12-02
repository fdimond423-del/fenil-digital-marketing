import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail, Phone, Sparkles, X } from 'lucide-react';
import { SITE } from '../data/siteData';
import { IT_SERVICES, MARKETING_SERVICES, SERVICES, type ServiceCategory, type ServiceItem } from '../data/servicesData';
import { canHover, Flip, gsap } from '../motion/MotionContext';
import { useInnerPageMotion } from '../motion/useInnerPageMotion';
import { HeroShader } from '../components/HeroShader';
import { EmberParticlesCanvas } from '../components/EmberParticlesCanvas';
import { PinnedShowcaseDeck } from '../components/PinnedShowcaseDeck';
import { TiltServiceCard } from '../components/TiltServiceCard';
import { AmbientFlowLines, CyclingWord, DriftingStandardsColumns, ExpandStoryBand, HoverRevealCapabilities } from '../components/FxSections';
import {
  DualVelocityMarquee,
  MagneticAction,
  ScrambleText,
  SplitLineReveal,
  SpringCounter,
} from '../components/MotionPrimitives';
import { PageSeo } from '../components/PageSeo';
import { ServiceIcon } from '../components/ServiceIcon';
import { ExecutionSnakeSvg, SolarOrbCrest } from '../components/StudioMotionElements';

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroSecRef = useRef<HTMLElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  useInnerPageMotion(rootRef);

  const [deckMode, setDeckMode] = useState<ServiceCategory>('it');
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');
  const [previewService, setPreviewService] = useState<ServiceItem | null>(null);

  // 3D Gyroscope mouse tilt + depth parallax on Hero right showcase
  useEffect(() => {
    const stage = heroStageRef.current;
    if (!stage || !canHover()) return;
    const qx = gsap.quickTo(stage, 'x', { duration: 0.9, ease: 'power3.out' });
    const qy = gsap.quickTo(stage, 'y', { duration: 0.9, ease: 'power3.out' });
    const rx = gsap.quickTo(stage, 'rotationX', { duration: 0.85, ease: 'power3.out' });
    const ry = gsap.quickTo(stage, 'rotationY', { duration: 0.85, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      qx(nx * 14);
      qy(ny * 10);
      rx(-ny * 7);
      ry(nx * 9);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      gsap.set(stage, { clearProps: 'transform' });
    };
  }, []);

  // Hero multi-plane scroll depth parallax
  useLayoutEffect(() => {
    const hero = heroSecRef.current;
    const copy = heroCopyRef.current;
    const stage = heroStageRef.current;
    if (!hero || !copy || !stage) return;
    const ctx = gsap.context(() => {
      gsap.to(copy, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.45 },
      });
      gsap.to(stage, {
        yPercent: -14,
        scale: 0.96,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.45 },
      });
    }, hero);
    return () => ctx.revert();
  }, []);

  // GSAP Flip layout animation when filter changes
  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state || !gridRef.current) return;
    flipStateRef.current = null;
    Flip.from(state, {
      duration: 0.55,
      ease: 'power3.out',
      stagger: 0.025,
      scale: true,
      absolute: false,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.4 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.92, duration: 0.25 }),
    });
  }, [filter]);

  const changeFilter = (next: 'all' | ServiceCategory) => {
    if (next === filter) return;
    if (gridRef.current) {
      flipStateRef.current = Flip.getState(gridRef.current.querySelectorAll('.js-flip-card'));
    }
    setFilter(next);
  };

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (previewService && !dlg.open) dlg.showModal();
    else if (!previewService && dlg.open) dlg.close();
  }, [previewService]);

  const spotlightList = deckMode === 'it' ? IT_SERVICES : MARKETING_SERVICES;
  const visibleServices = filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <div ref={rootRef}>
      <PageSeo
        title="Fenil Digital Marketing (FDM) — All-In-One IT Engineering & Performance Digital Marketing"
        description="Founded by 18-year-old Founder & CEO Fenil Limbachiya. Custom React/Next.js web engineering, 3D GSAP/WebGL motion sites, AI automation, Technical SEO/GEO & ROI-driven ads."
        path="/"
      />

      {/* 1. HERO — Dual-Layer WebGL + Canvas 2D Repelled Embers + 3D Gyroscope Logo Stage */}
      <section
        ref={heroSecRef}
        style={{
          position: 'relative',
          minHeight: '100svh',
          paddingTop: 'calc(var(--nav-h) + 32px)',
          paddingBottom: '72px',
          display: 'flex',
          alignItems: 'center',
          overflow: 'clip',
        }}
      >
        <HeroShader />
        <EmberParticlesCanvas />

        <div
          className="container"
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          <div ref={heroCopyRef} style={{ display: 'grid', gap: '22px', justifyItems: 'start' }}>
            <span className="eyebrow">
              <ScrambleText text="FDM · 18YO FOUNDER & CEO · IT + GROWTH" />
            </span>

            <h1 className="display" style={{ fontSize: 'clamp(36px, 5.1vw, 70px)' }}>
              <SplitLineReveal lines={['Code & Revenue', 'Engineered To']} as="span" />
              <span style={{ display: 'block', marginTop: '4px' }}>
                <CyclingWord words={['Convert.', 'Rank #1.', 'Scale.']} />
              </span>
            </h1>

            <p style={{ maxWidth: '50ch', fontSize: 'clamp(16px, 1.3vw, 18px)', color: 'rgba(247, 244, 240, 0.84)' }}>
              <strong style={{ color: 'var(--text-pure)' }}>Fenil Digital Marketing (FDM)</strong> builds custom
              software, 60 FPS GSAP &amp; WebGL motion websites, AI lead agents, and Technical SEO/GEO + paid ads
              under one roof.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '4px' }}>
              <MagneticAction to="/contact" variant="primary">
                Start Your Project <ArrowUpRight size={17} />
              </MagneticAction>
              <MagneticAction to="/services" variant="glass">
                Explore All 16 Services
              </MagneticAction>
              <MagneticAction href={SITE.phoneHref} variant="glass">
                <Phone size={15} /> {SITE.phoneRaw}
              </MagneticAction>
            </div>
          </div>

          {/* Right 3D Gyroscope Perspective Showcase */}
          <div style={{ position: 'relative', display: 'grid', placeItems: 'center', perspective: '1200px' }}>
            <div
              ref={heroStageRef}
              className="glass-panel"
              style={{
                position: 'relative',
                width: 'min(460px, 100%)',
                padding: '28px',
                borderColor: 'var(--accent-border)',
                boxShadow: '0 36px 100px rgba(0,0,0,0.88), 0 0 70px rgba(255,122,0,0.2)',
                display: 'grid',
                gap: '20px',
                transformStyle: 'preserve-3d',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.14em', color: 'var(--accent-bright)' }}>
                  ALL-IN-ONE DIGITAL SOLUTIONS
                </span>
              </div>

              <div style={{ position: 'relative', display: 'grid', placeItems: 'center', paddingBlock: '10px' }}>
                <div style={{ position: 'relative', width: 'min(230px, 64%)', aspectRatio: '1/1' }}>
                  <div className="fdm-orbit-ring fdm-orbit-ring--outer" />
                  <div className="fdm-orbit-ring fdm-orbit-ring--inner" />
                  <img
                    src={SITE.founder.logo}
                    alt="Fenil Digital Marketing Official Emblem"
                    width={230}
                    height={230}
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      border: '2px solid rgba(255, 122, 0, 0.55)',
                      boxShadow: '0 0 60px rgba(255, 122, 0, 0.34)',
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '14px',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.035)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <img
                  src={SITE.founder.photo}
                  alt="Fenil Limbachiya — Founder & CEO of Fenil Digital Marketing"
                  width={54}
                  height={54}
                  style={{ width: '54px', height: '54px', borderRadius: '12px', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '15px' }}>{SITE.founder.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    Founder &amp; CEO · Age {SITE.founder.age} · Full-Stack &amp; SEO
                  </div>
                </div>
                <Link
                  to="/about"
                  aria-label="Read about Founder Fenil Limbachiya"
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                    color: 'var(--accent-bright)',
                  }}
                >
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DUAL COUNTER-SCROLLING VELOCITY MARQUEE */}
      <DualVelocityMarquee
        topItems={SITE.marqueeItems.slice(0, 5)}
        bottomItems={SITE.marqueeItems.slice(5)}
      />

      {/* 3. ASYMMETRIC DUAL-ENGINE FEATURE STAGE (Replaces repetitive card grid for distinct pacing) */}
      <section className="js-reveal-band" style={{ paddingBlock: 'clamp(72px, 10vw, 120px)' }}>
        <div className="container">
          <div className="js-reveal-item" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '20px', marginBottom: '40px' }}>
            <div>
              <span className="eyebrow"><ScrambleText text="DUAL-ENGINE ARCHITECTURE" /></span>
              <h2 className="display" style={{ fontSize: 'clamp(30px, 4vw, 48px)', marginTop: '12px' }}>
                One Studio. Zero Handoff Friction.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Switch Capability Pillar"
              style={{
                display: 'inline-flex',
                padding: '5px',
                borderRadius: '999px',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                gap: '4px',
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={deckMode === 'it'}
                onClick={() => setDeckMode('it')}
                className={`btn ${deckMode === 'it' ? 'btn--primary' : 'btn--glass'}`}
                style={{ minHeight: '44px', padding: '0 20px', fontSize: '13px', border: 'none' }}
              >
                IT Engineering (8)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={deckMode === 'marketing'}
                onClick={() => setDeckMode('marketing')}
                className={`btn ${deckMode === 'marketing' ? 'btn--primary' : 'btn--glass'}`}
                style={{ minHeight: '44px', padding: '0 20px', fontSize: '13px', border: 'none' }}
              >
                Digital Marketing (8)
              </button>
            </div>
          </div>

          <div
            className="js-reveal-item"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
              gap: '32px',
              alignItems: 'center',
            }}
          >
            {/* Left Pillar Overview Card (3D Tilt Arrival + Clean Architectural Glass) */}
            <div
              className="glass-panel js-parallax-frame"
              style={{
                padding: 'clamp(28px, 4vw, 40px)',
                borderRadius: 'var(--radius-l)',
                borderColor: 'var(--accent-border)',
                background:
                  deckMode === 'it'
                    ? 'radial-gradient(90% 90% at 10% 10%, rgba(255, 122, 0, 0.16), rgba(14, 12, 16, 0.96) 65%)'
                    : 'radial-gradient(90% 90% at 90% 10%, rgba(255, 122, 0, 0.16), rgba(14, 12, 16, 0.96) 65%)',
                boxShadow: 'var(--shadow-solar)',
                display: 'grid',
                gap: '22px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <span className="eyebrow">
                  {deckMode === 'it' ? 'ENGINEERING PILLAR' : 'GROWTH PILLAR'}
                </span>
                <SolarOrbCrest label={deckMode === 'it' ? 'CODE' : 'ROI'} size={44} />
              </div>

              <h3 className="display" style={{ fontSize: 'clamp(24px, 3vw, 34px)' }}>
                {deckMode === 'it'
                  ? 'Software, 3D Motion & AI Systems Built From Scratch.'
                  : 'Technical SEO, GEO & Performance Ads Built to Compound.'}
              </h3>

              <p style={{ color: 'var(--text-muted)', fontSize: '15.5px' }}>
                {deckMode === 'it'
                  ? 'Every platform, web application, Shopify storefront, and automation agent is written in clean, fast code—never sluggish bloated themes.'
                  : 'Every campaign pairs server-side GA4/CAPI attribution with fast conversion pages and search-engine + AI-citation architecture.'}
              </p>

              <div style={{ display: 'grid', gap: '10px', paddingTop: '6px' }}>
                {(deckMode === 'it'
                  ? ['Zero pre-made templates or bloated scripts', 'Locked 60 FPS GSAP, WebGL & Canvas animations', 'Direct full-stack architecture by Founder Fenil']
                  : ['Active Schema.org JSON-LD + Google & AI GEO', 'Creative motion video ads + landing CRO', 'Clean white-hat authority & attribution']
                ).map((pt) => (
                  <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14.5px' }}>
                    <CheckCircle2 size={16} color="#ff7a00" style={{ flexShrink: 0 }} />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div style={{ paddingTop: '6px' }}>
                <MagneticAction to="/services" variant="primary">
                  Compare All 16 Services <ArrowUpRight size={16} />
                </MagneticAction>
              </div>
            </div>

            {/* Right Interactive Service List with Quick Spec Modal Trigger */}
            <div style={{ display: 'grid', gap: '8px' }}>
              {spotlightList.map((item) => (
                <div
                  key={item.slug}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '14px',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.025)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <Link
                    to={`/services/${item.slug}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      minHeight: '46px',
                      textDecoration: 'none',
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <ServiceIcon name={item.iconName} size={20} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text-pure)' }}>{item.title}</div>
                      <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.heroMetric} · {item.stack.slice(0, 3).join(', ')}
                      </div>
                    </div>
                  </Link>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                    <button
                      type="button"
                      onClick={() => setPreviewService(item)}
                      style={{
                        minHeight: '44px',
                        padding: '0 14px',
                        borderRadius: '999px',
                        background: 'transparent',
                        border: '1px solid var(--border-medium)',
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                      }}
                    >
                      Quick Spec
                    </button>
                    <Link
                      to={`/services/${item.slug}`}
                      aria-label={`Open ${item.title} page`}
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        display: 'grid',
                        placeItems: 'center',
                        background: 'var(--accent-soft)',
                        color: 'var(--accent-bright)',
                      }}
                    >
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 10K-STYLE EXPAND STORY STAGE */}
      <ExpandStoryBand />

      {/* 5. PINNED HORIZONTAL PRESENTATION DECK (With Custom Bespoke Visuals) */}
      <PinnedShowcaseDeck />

      {/* 6. HOVER-REVEAL CAPABILITIES INDEX */}
      <HoverRevealCapabilities />

      {/* 6B. 10K-STYLE 3-COLUMN DRIFTING STANDARDS WALL */}
      <DriftingStandardsColumns />

      {/* 7. PROCESS SNAKE SVG PATH + MOTIONPATH COMET + 3D CARD DROPS */}
      <section className="js-process-band js-reveal-band js-snake-band" style={{ paddingBlock: 'clamp(72px, 10vw, 112px)', background: 'var(--bg-surface)', position: 'relative' }}>
        <div className="container">
          <div className="js-reveal-item" style={{ maxWidth: '680px', marginBottom: '48px' }}>
            <span className="eyebrow"><ScrambleText text="EXECUTION SYSTEM" /></span>
            <h2 className="display" style={{ fontSize: 'clamp(30px, 4vw, 48px)', marginTop: '12px' }}>
              From Blueprint to Compounding ROI.
            </h2>
          </div>

          <div style={{ position: 'relative' }}>
            <ExecutionSnakeSvg />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '18px' }}>
              {SITE.processSteps.map((st) => (
                <div key={st.step} className="js-reveal-item glass-panel" style={{ padding: '26px', borderRadius: 'var(--radius-m)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--accent-bright)', marginBottom: '10px' }}>
                    PHASE {st.step}
                  </div>
                  <h3 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '8px' }}>{st.title}</h3>
                  <p style={{ fontSize: '14.5px', color: 'var(--text-muted)' }}>{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. GROWTH METRICS (SPRING COUNTERS) */}
      <section className="js-reveal-band" style={{ paddingBlock: '72px', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '28px' }}>
          {SITE.stats.map((s) => (
            <div key={s.label} className="js-reveal-item" style={{ display: 'grid', gap: '6px' }}>
              <div className="display" style={{ fontSize: 'clamp(36px, 4.5vw, 56px)', color: 'var(--accent-bright)' }}>
                <SpringCounter to={s.value} suffix={s.suffix} decimals={s.decimals} />
              </div>
              <div style={{ fontSize: '14.5px', color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. COMPLETE 16 SERVICES DIRECTORY (GSAP FLIP + 3D TILT SPOTLIGHT CARDS) */}
      <section id="services-grid" className="js-reveal-band" style={{ paddingBlock: 'clamp(72px, 10vw, 112px)' }}>
        <div className="container">
          <div className="js-reveal-item" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '20px', marginBottom: '36px' }}>
            <div>
              <span className="eyebrow"><ScrambleText text="ALL-IN-ONE DIRECTORY" /></span>
              <h2 className="display" style={{ fontSize: 'clamp(30px, 4vw, 48px)', marginTop: '12px' }}>
                All IT &amp; Marketing Services
              </h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {(['all', 'it', 'marketing'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => changeFilter(tab)}
                  className={`btn ${filter === tab ? 'btn--primary' : 'btn--glass'}`}
                  style={{ minHeight: '44px', padding: '0 18px', fontSize: '13px' }}
                >
                  {tab === 'all' ? 'All 16 Services' : tab === 'it' ? 'IT Services (8)' : 'Digital Marketing (8)'}
                </button>
              ))}
            </div>
          </div>

          <div ref={gridRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(285px, 1fr))', gap: '18px' }}>
            {visibleServices.map((service) => (
              <TiltServiceCard key={service.slug} to={`/services/${service.slug}`}>
                <div style={{ position: 'relative', zIndex: 1, display: 'grid', gap: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="service-card__icon">
                      <ServiceIcon name={service.iconName} size={24} />
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                      {service.categoryLabel}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '19px', fontWeight: 700, color: 'var(--text-pure)' }}>{service.title}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{service.tagline}</p>
                </div>

                <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '22px', paddingTop: '14px', borderTop: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent-bright)' }}>
                    View Dedicated Page
                  </span>
                  <ArrowUpRight size={17} className="service-card__arrow" />
                </div>
              </TiltServiceCard>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FOUNDER SPOTLIGHT (SCRUB-PARALLAX PORTRAIT) */}
      <section className="js-reveal-band" style={{ paddingBlock: 'clamp(72px, 10vw, 112px)', background: 'var(--bg-surface)' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          <div className="js-reveal-item" style={{ position: 'relative' }}>
            <div
              className="js-parallax-frame"
              style={{
                borderRadius: 'var(--radius-l)',
                overflow: 'hidden',
                border: '1px solid var(--accent-border)',
                boxShadow: 'var(--shadow-solar)',
                aspectRatio: '4 / 5',
                maxWidth: '440px',
              }}
            >
              <img
                src={SITE.founder.photo}
                alt="Fenil Limbachiya — 18-Year-Old Founder & CEO of Fenil Digital Marketing"
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover', willChange: 'transform' }}
              />
            </div>
          </div>

          <div className="js-reveal-item" style={{ display: 'grid', gap: '20px', justifyItems: 'start' }}>
            <span className="eyebrow"><ScrambleText text={`FOUNDER & CEO · AGE ${SITE.founder.age}`} /></span>
            <h2 className="display" style={{ fontSize: 'clamp(30px, 3.8vw, 48px)' }}>
              {SITE.founder.name}: Full-Stack Builder &amp; Growth Strategist.
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '16.5px', maxWidth: '52ch' }}>{SITE.founder.bio}</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', width: '100%' }}>
              {['React / Next.js / Three.js', 'GSAP & WebGL VFX', 'AI Agents & Automation', 'Technical SEO, GEO & Ads'].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14.5px' }}>
                  <CheckCircle2 size={16} color="#ff7a00" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '6px' }}>
              <MagneticAction to="/about" variant="primary">
                Meet the Founder <ArrowUpRight size={16} />
              </MagneticAction>
              <MagneticAction to="/sitemap" variant="glass">
                SEO &amp; Link Architecture
              </MagneticAction>
            </div>
          </div>
        </div>
      </section>

      {/* 11. CONVERSION FUNNEL CTA WITH FLOWING SVG PATHS */}
      <section className="js-reveal-band" style={{ paddingBlock: 'clamp(80px, 11vw, 128px)', position: 'relative', overflow: 'hidden' }}>
        <AmbientFlowLines count={14} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            className="js-reveal-item glass-panel"
            style={{
              padding: 'clamp(32px, 5vw, 64px)',
              borderColor: 'var(--accent-border)',
              background: 'radial-gradient(90% 100% at 85% 15%, rgba(255,122,0,0.18), rgba(14,12,16,0.94) 65%)',
              display: 'grid',
              gap: '24px',
            }}
          >
            <span className="eyebrow"><ScrambleText text="READY TO LAUNCH?" /></span>
            <h2 className="display" style={{ fontSize: 'clamp(32px, 4.4vw, 56px)', maxWidth: '18ch' }}>
              Build Fast. Rank High. Convert Consistently.
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '56ch', fontSize: '16.5px' }}>
              Talk directly with {SITE.founder.name} ({SITE.founder.role}). Call or WhatsApp{' '}
              <strong style={{ color: '#fff' }}>{SITE.phoneDisplay}</strong> or email{' '}
              <strong style={{ color: '#fff' }}>{SITE.email}</strong>.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <MagneticAction to="/contact" variant="primary">
                Start Your Project <Sparkles size={16} />
              </MagneticAction>
              <MagneticAction href={SITE.whatsappHref} variant="glass">
                WhatsApp {SITE.phoneRaw}
              </MagneticAction>
              <MagneticAction href={SITE.emailHref} variant="glass">
                <Mail size={16} /> {SITE.email}
              </MagneticAction>
            </div>
          </div>
        </div>
      </section>

      {/* NATIVE ANIMATED QUICK-SPEC DIALOG */}
      <dialog
        ref={dialogRef}
        className="fdm-dialog"
        aria-labelledby="dlg-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) setPreviewService(null);
        }}
        onClose={() => setPreviewService(null)}
      >
        {previewService && (
          <div style={{ padding: '32px', display: 'grid', gap: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="eyebrow">{previewService.categoryLabel}</span>
              <button
                type="button"
                aria-label="Close service preview"
                onClick={() => setPreviewService(null)}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  border: '1px solid var(--border-medium)',
                  background: 'rgba(255,255,255,0.06)',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>
            <h3 id="dlg-title" className="display" style={{ fontSize: '28px' }}>
              {previewService.title}
            </h3>
            <p style={{ color: 'var(--text-muted)' }}>{previewService.citableSummary}</p>
            <ul style={{ margin: 0, paddingLeft: '18px', display: 'grid', gap: '8px', fontSize: '14.5px' }}>
              {previewService.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', paddingTop: '8px' }}>
              <Link
                to={`/services/${previewService.slug}`}
                className="btn btn--primary"
                onClick={() => setPreviewService(null)}
              >
                Open Full Service Page <ArrowUpRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn--glass" onClick={() => setPreviewService(null)}>
                Start Your Project
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
