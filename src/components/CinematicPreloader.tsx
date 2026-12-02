import { useEffect, useRef, useState } from 'react';
import { SITE } from '../data/siteData';
import { gsap } from '../motion/MotionContext';

export function CinematicPreloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const sparkLineRef = useRef<HTMLDivElement>(null);
  const shockwaveRef = useRef<HTMLDivElement>(null);
  const ringOuterRef = useRef<SVGCircleElement>(null);
  const ringInnerRef = useRef<SVGCircleElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const botCurtainRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const skipIntro = () => {
    tlRef.current?.progress(1);
  };

  useEffect(() => {
    if (done) return;

    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });
    tlRef.current = tl;

    const outer = ringOuterRef.current;
    const inner = ringInnerRef.current;
    const outerLen = outer ? outer.getTotalLength() : 628;
    const innerLen = inner ? inner.getTotalLength() : 540;

    if (outer) gsap.set(outer, { strokeDasharray: outerLen, strokeDashoffset: outerLen, rotation: -90, transformOrigin: '50% 50%' });
    if (inner) gsap.set(inner, { strokeDasharray: innerLen, strokeDashoffset: innerLen, rotation: 90, transformOrigin: '50% 50%' });

    gsap.set(sparkLineRef.current, { scaleX: 0, autoAlpha: 1 });
    gsap.set(shockwaveRef.current, { scale: 0.25, autoAlpha: 0 });
    gsap.set(logoWrapRef.current, { scale: 0.42, autoAlpha: 0, rotation: -16 });
    gsap.set(sheenRef.current, { xPercent: -140, autoAlpha: 0.9 });

    // Beat 1: Solar horizon laser spark expands & converges into core
    tl.to(sparkLineRef.current, { scaleX: 1, duration: 0.36, ease: 'power3.out' })
      .to(sparkLineRef.current, { scaleX: 0.04, autoAlpha: 0, duration: 0.24, ease: 'power3.in' })

      // Beat 2: Dual SVG orbital rings draw in opposite directions + shockwave ripple
      .to(
        outer,
        { strokeDashoffset: 0, rotation: 90, duration: 0.85, ease: 'power3.inOut' },
        '-=0.14',
      )
      .to(
        inner,
        { strokeDashoffset: 0, rotation: -110, duration: 0.85, ease: 'power3.inOut' },
        '<0.06',
      )
      .fromTo(
        shockwaveRef.current,
        { scale: 0.35, autoAlpha: 0.9 },
        { scale: 2.35, autoAlpha: 0, duration: 0.85, ease: 'power2.out' },
        '<0.08',
      )

      // Beat 3: FDM Logo 3D stamp reveal + specular light sheen sweep
      .to(
        logoWrapRef.current,
        { scale: 1, autoAlpha: 1, rotation: 0, duration: 0.68, ease: 'back.out(1.65)' },
        '<0.1',
      )
      .to(
        sheenRef.current,
        { xPercent: 160, duration: 0.62, ease: 'power2.inOut' },
        '-=0.25',
      )

      // Beat 4: Subtle breathing hold + energetic zoom-out split shutter wipe
      .to(logoWrapRef.current, { scale: 1.12, autoAlpha: 0, duration: 0.34, ease: 'power2.in' }, '+=0.22')
      .to([outer, inner], { scale: 1.25, autoAlpha: 0, duration: 0.34, ease: 'power2.in', transformOrigin: '50% 50%' }, '<')
      .to(topCurtainRef.current, { yPercent: -102, duration: 0.58, ease: 'power4.inOut' }, '-=0.12')
      .to(botCurtainRef.current, { yPercent: 102, duration: 0.58, ease: 'power4.inOut' }, '<');

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') skipIntro();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      tl.kill();
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      role="presentation"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 600,
        pointerEvents: 'auto',
      }}
    >
      {/* Top & Bottom Obsidian Split Shutters */}
      <div
        ref={topCurtainRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '50.5%',
          backgroundColor: '#070609',
          backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(255, 122, 0, 0.16), transparent 62%)',
          borderBottom: '1px solid rgba(255, 122, 0, 0.18)',
        }}
      />
      <div
        ref={botCurtainRef}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50.5%',
          backgroundColor: '#070609',
          backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(255, 122, 0, 0.16), transparent 62%)',
          borderTop: '1px solid rgba(255, 122, 0, 0.18)',
        }}
      />

      {/* Center Stage: Pure Animated Logo Choreography */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 'min(270px, 66vw)',
            height: 'min(270px, 66vw)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          {/* Beat 1 Horizontal Solar Spark */}
          <div
            ref={sparkLineRef}
            style={{
              position: 'absolute',
              width: '125%',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, #ff7a00, #ffd494, #ff7a00, transparent)',
              boxShadow: '0 0 24px #ff7a00',
            }}
          />

          {/* Beat 2 Shockwave Ripple */}
          <div
            ref={shockwaveRef}
            style={{
              position: 'absolute',
              inset: '14%',
              borderRadius: '50%',
              border: '2px solid rgba(255, 140, 26, 0.8)',
              boxShadow: '0 0 40px rgba(255, 122, 0, 0.5)',
            }}
          />

          {/* Beat 2 Dual SVG Orbital Rings */}
          <svg
            viewBox="0 0 240 240"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
          >
            <circle
              ref={ringOuterRef}
              cx="120"
              cy="120"
              r="112"
              fill="none"
              stroke="#ff7a00"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle
              ref={ringInnerRef}
              cx="120"
              cy="120"
              r="100"
              fill="none"
              stroke="rgba(255, 180, 92, 0.65)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>

          {/* Beat 3 Official FDM Logo Emblem + Specular Gloss Sheen */}
          <div
            ref={logoWrapRef}
            style={{
              position: 'relative',
              width: '74%',
              height: '74%',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '2px solid rgba(255, 122, 0, 0.65)',
              boxShadow: '0 0 70px rgba(255, 122, 0, 0.42), inset 0 0 24px rgba(255, 122, 0, 0.25)',
            }}
          >
            <img
              src={SITE.founder.logo}
              alt="Fenil Digital Marketing Logo"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              ref={sheenRef}
              style={{
                position: 'absolute',
                inset: '-20%',
                background:
                  'linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.5) 50%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </div>
      </div>

      {/* Discreet Skip Trigger (>=44px Accessible Target) */}
      <button
        type="button"
        onClick={skipIntro}
        style={{
          position: 'absolute',
          bottom: '24px',
          right: '24px',
          minHeight: '44px',
          padding: '0 18px',
          borderRadius: '999px',
          border: '1px solid rgba(247, 244, 240, 0.2)',
          background: 'rgba(14, 12, 16, 0.78)',
          color: '#aba39c',
          fontFamily: 'var(--font-mono)',
          fontSize: '11.5px',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          cursor: 'pointer',
        }}
      >
        Skip Intro
      </button>
    </div>
  );
}
