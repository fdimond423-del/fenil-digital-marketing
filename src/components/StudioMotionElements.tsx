import { useEffect, useId, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { canHover, gsap } from '../motion/MotionContext';
import { EmberParticlesCanvas } from './EmberParticlesCanvas';
import { AmbientFlowLines } from './FxSections';

/**
 * Attaches GSAP quickTo 3D rotation + `--mx`/`--my` specular gradient coordinates on hover.
 */
export function usePointerTilt(
  ref: RefObject<HTMLElement | null>,
  { maxRx = 7, maxRy = 8, lift = -3, enabled = true }: { maxRx?: number; maxRy?: number; lift?: number; enabled?: boolean } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Touch / mobile ambient ScrollTrigger rim-glow sweep so mobile cards look dynamic too
    if (!canHover()) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { '--mx': '18%', '--my': '14%' },
          {
            '--mx': '82%',
            '--my': '28%',
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 92%', end: 'bottom 15%', scrub: 0.6 },
          },
        );
      }, el);
      return () => ctx.revert();
    }

    if (enabled) gsap.set(el, { transformPerspective: 960 });
    const rx = enabled ? gsap.quickTo(el, 'rotationX', { duration: 0.45, ease: 'power3.out' }) : null;
    const ry = enabled ? gsap.quickTo(el, 'rotationY', { duration: 0.45, ease: 'power3.out' }) : null;
    const ty = enabled ? gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' }) : null;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      rx?.((0.5 - py) * maxRx);
      ry?.((px - 0.5) * maxRy);
      ty?.(lift);
    };

    const onLeave = () => {
      rx?.(0);
      ry?.(0);
      ty?.(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [ref, maxRx, maxRy, lift, enabled]);
}

/**
 * Interactive 3D tilt spotlight glass container for inner studio pages.
 */
export function TiltGlassCard({
  children,
  className = '',
  style,
  disableTilt = false,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  disableTilt?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  usePointerTilt(ref, { maxRx: 6, maxRy: 7, lift: -3, enabled: !disableTilt });

  return (
    <div
      ref={ref}
      className={`glass-panel spotlight-panel ${className}`}
      style={{ transformStyle: 'preserve-3d', ...style }}
    >
      <div className="spotlight-panel__glow" />
      <div style={{ position: 'relative', zIndex: 1, height: '100%' }}>{children}</div>
    </div>
  );
}

/**
 * Living 60 FPS atmospheric canvas + flowing SVG backdrop for all inner pages.
 */
export function InnerHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 'min(540px, 72vh)',
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(75% 65% at 72% 18%, rgba(255, 122, 0, 0.16), rgba(7, 6, 9, 0) 68%)',
        }}
      />
      <EmberParticlesCanvas count={28} opacity={0.7} />
      <AmbientFlowLines count={10} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, transparent 58%, var(--bg-pitch) 100%)',
        }}
      />
    </div>
  );
}

/**
 * Minimal geometric orbital vector emblem replacing repeated raster logo thumbnails.
 */
export function SolarOrbCrest({ label = 'FDM', size = 44 }: { label?: string; size?: number }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <circle cx="24" cy="24" r="22" stroke={`url(#orb-${uid})`} strokeWidth="1.2" strokeDasharray="6 4" />
      <circle cx="24" cy="24" r="15" stroke="rgba(255, 158, 44, 0.5)" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="12" fill="rgba(255, 122, 0, 0.14)" />
      <text
        x="24"
        y="27"
        textAnchor="middle"
        fill="#ff9e2c"
        fontSize="10"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="0.06em"
      >
        {label}
      </text>
      <defs>
        <linearGradient id={`orb-${uid}`} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffd28a" />
          <stop offset="1" stopColor="#ff6a00" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Reusable scrubbed SVG bezier execution path + MotionPathPlugin glowing comet dot.
 */
export function ExecutionSnakeSvg() {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 1200 120"
      fill="none"
      aria-hidden="true"
      style={{ width: '100%', height: '64px', marginBottom: '12px', overflow: 'visible' }}
    >
      <path
        d="M 20 60 C 200 10, 320 110, 500 60 C 680 10, 820 110, 1000 60 C 1090 35, 1140 50, 1180 60"
        stroke="rgba(255,122,0,0.16)"
        strokeWidth="2"
      />
      <path
        className="js-snake-path"
        d="M 20 60 C 200 10, 320 110, 500 60 C 680 10, 820 110, 1000 60 C 1090 35, 1140 50, 1180 60"
        stroke={`url(#snake-${uid})`}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle
        className="js-snake-dot"
        r="7"
        fill="#ffb35c"
        style={{ filter: 'drop-shadow(0 0 10px #ff7a00)' }}
      />
      <defs>
        <linearGradient id={`snake-${uid}`} x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c94700" />
          <stop offset="0.5" stopColor="#ff7a00" />
          <stop offset="1" stopColor="#ffb35c" />
        </linearGradient>
      </defs>
    </svg>
  );
}
