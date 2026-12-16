import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ensureGsapRegistered, gsap, ScrollTrigger } from './gsapRegistry';

interface SmoothScrollContextValue {
  scrollTo: (target: string | HTMLElement | number, offset?: number) => void;
  setScrollLocked: (locked: boolean) => void;
  reducedMotion: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  setScrollLocked: () => {},
  reducedMotion: false,
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const lockedRef = useRef(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    ensureGsapRegistered();

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMqChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', handleMqChange);

    if (mq.matches) {
      ScrollTrigger.refresh();
      return () => {
        mq.removeEventListener('change', handleMqChange);
      };
    }

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      touchMultiplier: 1.35,
      wheelMultiplier: 1.0,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const updateTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTick);
    gsap.ticker.lagSmoothing(0);

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      cancelled = true;
      mq.removeEventListener('change', handleMqChange);
      gsap.ticker.remove(updateTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Global wheel/touchmove guard when a modal/drawer locks page scroll
  useEffect(() => {
    const preventBackgroundScroll = (e: Event) => {
      if (!lockedRef.current) return;
      const target = e.target as HTMLElement | null;
      const scrollable = target?.closest('[data-lenis-prevent]') as HTMLElement | null;
      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 2) {
        return;
      }
      e.preventDefault();
    };

    window.addEventListener('wheel', preventBackgroundScroll, { passive: false });
    window.addEventListener('touchmove', preventBackgroundScroll, { passive: false });

    return () => {
      window.removeEventListener('wheel', preventBackgroundScroll);
      window.removeEventListener('touchmove', preventBackgroundScroll);
    };
  }, []);

  const setScrollLocked = useCallback((locked: boolean) => {
    if (typeof document === 'undefined') return;
    lockedRef.current = locked;
    if (locked) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
  }, []);

  const scrollTo = useCallback(
    (target: string | HTMLElement | number, offset = -64) => {
      if (reducedMotion || !lenisRef.current) {
        if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: 'auto' });
        } else if (typeof target === 'string') {
          const el = document.querySelector(target);
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY + offset;
            window.scrollTo({ top, behavior: 'auto' });
          }
        } else {
          const top = target.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior: 'auto' });
        }
        return;
      }

      lenisRef.current.scrollTo(target, {
        offset,
        duration: 0.85,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    },
    [reducedMotion]
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, setScrollLocked, reducedMotion }}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
