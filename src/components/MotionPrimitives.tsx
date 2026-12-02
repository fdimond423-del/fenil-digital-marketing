import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { canHover, gsap } from '../motion/MotionContext';

export function SplitLineReveal({
  lines,
  className = '',
  style,
  as: Tag = 'h1',
  scroll = false,
}: {
  lines: string[];
  className?: string;
  style?: CSSProperties;
  as?: 'h1' | 'h2' | 'h3' | 'span';
  scroll?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll('.mp-line-inner');
      gsap.from(targets, {
        yPercent: 115,
        rotate: 1.5,
        duration: 0.9,
        stagger: 0.085,
        ease: 'power4.out',
        clearProps: 'transform',
        ...(scroll ? { scrollTrigger: { trigger: el, start: 'top 85%', once: true } } : {}),
      });
    }, el);
    return () => ctx.revert();
  }, [scroll, lines]);

  return (
    <Tag ref={ref} className={className} style={style}>
      {lines.map((line, i) => (
        <span key={i} className="mp-line-mask">
          <span className="mp-line-inner">{line}</span>
        </span>
      ))}
    </Tag>
  );
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/#';
export function ScrambleText({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number>(0);

  const runScramble = () => {
    window.clearInterval(timerRef.current);
    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 0.5;
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < step) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join(''),
      );
      if (step >= text.length) {
        window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 24);
  };

  useEffect(() => () => window.clearInterval(timerRef.current), []);

  return (
    <span onMouseEnter={runScramble} style={{ display: 'inline-block' }}>
      {display}
    </span>
  );
}

export function MagneticAction({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  strength = 8,
}: {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'glass';
  className?: string;
  strength?: number;
}) {
  const outerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = outerRef.current;
    if (!el || !canHover()) return;
    const qx = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const qy = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const nx = (px - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      qx(nx * strength);
      qy(ny * strength);
    };
    const onLeave = () => {
      qx(0);
      qy(0);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [strength]);

  const cls = `btn btn--${variant} ${className}`;

  if (to) {
    return (
      <Link ref={outerRef as React.RefObject<HTMLAnchorElement>} to={to} className={cls}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        ref={outerRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={cls}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      ref={outerRef as React.RefObject<HTMLButtonElement>}
      type="button"
      className={cls}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function MarqueeRow({
  items,
  speed,
  baseDir,
  accent,
}: {
  items: string[];
  speed: number;
  baseDir: 1 | -1;
  accent?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let x = baseDir === 1 ? -track.scrollWidth / 2 : 0;
    let vel = 0;
    let dir = baseDir;
    let lastY = window.scrollY;

    const tick = (_: number, deltaMs: number) => {
      const sy = window.scrollY;
      const ds = sy - lastY;
      lastY = sy;
      if (Math.abs(ds) > 0.6) dir = ds > 0 ? baseDir : ((baseDir * -1) as 1 | -1);
      vel += (Math.min(Math.abs(ds) * 3.5, 240) - vel) * 0.08;
      const half = track.scrollWidth / 2;
      if (half <= 0) return;
      x += dir * ((speed + vel) * (deltaMs / 1000));
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      track.style.transform = '';
    };
  }, [speed, baseDir]);

  return (
    <div style={{ overflow: 'hidden', width: '100%' }}>
      <div
        ref={trackRef}
        style={{
          display: 'flex',
          width: 'max-content',
          gap: '44px',
          willChange: 'transform',
        }}
      >
        {[...items, ...items].map((item, idx) => (
          <span
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '22px',
              fontFamily: 'var(--font-mono)',
              fontSize: accent ? '13px' : '12px',
              fontWeight: 700,
              letterSpacing: '0.15em',
              color: accent ? (idx % 2 === 0 ? '#ffffff' : '#ff9e2c') : 'rgba(255,255,255,0.68)',
              whiteSpace: 'nowrap',
            }}
          >
            {item}
            <span style={{ color: '#ff7a00' }} aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function DualVelocityMarquee({ topItems, bottomItems }: { topItems: string[]; bottomItems: string[] }) {
  return (
    <div
      style={{
        display: 'grid',
        gap: '12px',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'rgba(255, 122, 0, 0.045)',
        paddingBlock: '18px',
      }}
      aria-label="IT and Digital Marketing Capabilities Ticker"
    >
      <MarqueeRow items={topItems} speed={56} baseDir={-1} accent />
      <MarqueeRow items={bottomItems} speed={44} baseDir={1} />
    </div>
  );
}

export function SpringCounter({
  to,
  suffix = '',
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: to,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => {
          el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
        },
      });
    }, el);
    return () => ctx.revert();
  }, [to, suffix, decimals]);

  return (
    <span ref={ref} className="mp-counter">
      0{suffix}
    </span>
  );
}

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}

export function GrainOverlay() {
  return <div className="mp-grain" aria-hidden="true" />;
}
