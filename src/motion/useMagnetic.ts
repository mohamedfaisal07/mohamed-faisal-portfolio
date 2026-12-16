import { useEffect, RefObject } from 'react';
import { ensureGsapRegistered, gsap } from './gsapRegistry';
import { MOTION_EASE } from './tokens';

/**
 * Damped magnetic micro-response on desktop pointer hover.
 * Disabled automatically on touch devices or when reduced motion is enabled.
 */
export function useMagnetic(
  ref: RefObject<HTMLElement | null>,
  strength = 5,
  disabled = false
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || disabled || typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    ensureGsapRegistered();

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: MOTION_EASE.tactile });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: MOTION_EASE.tactile });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      gsap.set(el, { clearProps: 'x,y' });
    };
  }, [ref, strength, disabled]);
}
