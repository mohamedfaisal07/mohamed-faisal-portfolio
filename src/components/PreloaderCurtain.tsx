import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapRegistered, gsap } from '../motion/gsapRegistry';
import { MOTION_EASE } from '../motion/tokens';

interface PreloaderCurtainProps {
  onRevealReady: () => void;
  reducedMotion: boolean;
}

export const PreloaderCurtain: React.FC<PreloaderCurtainProps> = ({
  onRevealReady,
  reducedMotion,
}) => {
  const [done, setDone] = useState(reducedMotion);
  const overlayRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      onRevealReady();
      setDone(true);
      return;
    }

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const progress = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.fromTo(
        wordmarkRef.current,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.42, ease: MOTION_EASE.editorialOut }
      )
        .to(
          barRef.current,
          {
            scaleX: 1,
            duration: 0.65,
            ease: MOTION_EASE.curtainClip,
          },
          0.08
        )
        .to(
          progress,
          {
            value: 100,
            duration: 0.65,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = String(Math.round(progress.value)).padStart(3, '0');
              }
            },
          },
          0.08
        )
        .call(onRevealReady, [], 0.68)
        .to(
          overlayRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.72,
            ease: MOTION_EASE.curtainClip,
          },
          0.7
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [onRevealReady, reducedMotion]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg-footer)] px-6 py-8 md:px-12 md:py-10"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
        <span>MF / 07 — EDITION 2026</span>
        <span>FULL-STACK ARCHITECTURE</span>
      </div>

      <div className="mx-auto w-full max-w-xl">
        <div className="mb-4 overflow-hidden">
          <div
            ref={wordmarkRef}
            className="font-display text-2xl font-medium tracking-tight text-[var(--ink-bone)] md:text-3xl"
          >
            Mohamed Faisal S.
          </div>
        </div>
        <div className="h-[1px] w-full overflow-hidden bg-[var(--rule-hairline)]">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[var(--accent-bronze)]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        <div className="mt-3 flex items-center justify-between font-mono-tech text-[11px] tracking-[0.2em] text-[var(--ink-muted)]">
          <span>INITIALIZING MOTION SYSTEM</span>
          <span ref={counterRef} className="text-[var(--ink-bone)]">
            000
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--ink-dim)]">
        <span>TIRUCHIRAPPALLI · IN</span>
        <span>GSAP · SCROLLTRIGGER · LENIS</span>
      </div>
    </div>
  );
};
