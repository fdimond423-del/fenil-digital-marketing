import { useEffect, useRef, useState } from 'react';
import { canHover, gsap } from '../motion/MotionContext';

export function SolarCursorRig() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!canHover()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.42, ease: 'power3.out' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.42, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest('a, button, .service-card, input, select, textarea')));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="fdm-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className={`fdm-cursor-ring${hovering ? ' is-hover' : ''}`} aria-hidden="true" />
    </>
  );
}
