import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, Flip, MotionPathPlugin);
gsap.defaults({ overwrite: 'auto' });
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, Flip, MotionPathPlugin };

export const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export const isSmallScreen = () =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;

interface MotionContextValue {
  motionOn: true;
}

const MotionContext = createContext<MotionContextValue>({
  motionOn: true,
});

export const useMotion = () => useContext(MotionContext);

export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.dataset.motion = 'on';
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let active = true;
    const refreshTimer = window.setTimeout(() => {
      if (active) ScrollTrigger.refresh();
    }, 320);
    document.fonts?.ready?.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionContext.Provider value={{ motionOn: true }}>
      {children}
    </MotionContext.Provider>
  );
}
