import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from './MotionContext';

/**
 * Shared GSAP ScrollTrigger choreography for inner studio pages:
 * - `.js-reveal-band` + `.js-reveal-item`: 3D tilt-in scroll reveal cascade
 * - `.js-parallax-frame`: scrubbed 3D frame unlock + inner `img` depth zoom
 * - `.js-snake-band` + `.js-snake-path` + `.js-snake-dot`: SVG path draw + comet tracker
 */
export function useInnerPageMotion(rootRef: RefObject<HTMLElement | null>, depKey = '') {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.js-reveal-band').forEach((band) => {
        const items = band.querySelectorAll('.js-reveal-item');
        if (!items.length) return;
        gsap.from(items, {
          y: 30,
          rotationX: -10,
          transformPerspective: 1050,
          autoAlpha: 0,
          duration: 0.72,
          stagger: 0.075,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: band, start: 'top 85%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('.js-parallax-frame').forEach((frame) => {
        gsap.fromTo(
          frame,
          { rotationX: 12, scale: 0.94, transformPerspective: 1200, transformOrigin: '50% 0%' },
          {
            rotationX: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: frame, start: 'top 90%', end: 'top 35%', scrub: 0.5 },
          },
        );
        const img = frame.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.09, yPercent: -4 },
            {
              scale: 1,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
            },
          );
        }
      });

      gsap.utils.toArray<HTMLElement>('.js-snake-band').forEach((band) => {
        const path = band.querySelector<SVGPathElement>('.js-snake-path');
        const dot = band.querySelector<SVGCircleElement>('.js-snake-dot');
        if (!path) return;
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: band,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.65,
          },
        });
        tl.to(path, { strokeDashoffset: 0, ease: 'none' }, 0);
        if (dot) {
          tl.to(
            dot,
            { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, ease: 'none' },
            0,
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, [rootRef, depKey]);
}
