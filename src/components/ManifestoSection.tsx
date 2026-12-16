import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolio';
import { ensureGsapRegistered, gsap } from '../motion/gsapRegistry';
import { MOTION_EASE } from '../motion/tokens';
import { useSmoothScroll } from '../motion/useSmoothScroll';
import { useTheme } from '../theme/ThemeContext';
import { ScrubWords } from './SplitText';

export const ManifestoSection: React.FC = () => {
  const { reducedMotion } = useSmoothScroll();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const sectionRef = useRef<HTMLElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('[data-scrub-word]');
      gsap.fromTo(
        words,
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-manifesto-copy]',
            start: 'top 78%',
            end: 'bottom 58%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ruleRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: MOTION_EASE.curtainClip,
          scrollTrigger: {
            trigger: ruleRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-metric-line]',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.75,
          stagger: 0.07,
          ease: MOTION_EASE.editorialOut,
          scrollTrigger: {
            trigger: '[data-metrics-grid]',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        topTrackRef.current,
        { xPercent: 0 },
        {
          xPercent: -18,
          force3D: true,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        bottomTrackRef.current,
        { xPercent: -18 },
        {
          xPercent: 0,
          force3D: true,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, isLight]);

  return (
    <section
      id="thesis"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[var(--rule-hairline)] bg-[var(--bg-elevated)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-bronze)]">
                {portfolioData.thesis.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-[var(--ink-bone)] md:text-3xl">
                Business clarity meets{' '}
                <span className="font-serif-editorial text-[1.15em] italic text-[var(--accent-bronze)]">
                  systems craft.
                </span>
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--ink-muted)]">
                Real-world accountability paired with full-stack craft.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div data-manifesto-copy="">
              <ScrubWords
                text={portfolioData.thesis.statement}
                className="font-display text-[clamp(1.65rem,3.3vw,3rem)] font-medium leading-[1.22] tracking-[-0.025em] text-[var(--ink-bone)]"
              />
            </div>

            <div
              ref={ruleRef}
              className="mt-12 h-[1px] w-full origin-left bg-[var(--rule-strong)]"
            />

            <div
              data-metrics-grid=""
              className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6"
            >
              {portfolioData.thesis.metrics.map((metric) => (
                <div key={metric.index} className="border-l border-[var(--rule-hairline)] pl-5">
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--accent-bronze)]">
                    {metric.index}
                  </span>
                  <div className="mt-2 mask-line">
                    <div
                      data-metric-line=""
                      className="mask-line-inner font-display text-3xl font-bold tracking-tight text-[var(--ink-bone)] md:text-4xl"
                    >
                      {metric.value}
                    </div>
                  </div>
                  <div className="mt-1.5 font-display text-sm font-medium text-[var(--ink-secondary)]">
                    {metric.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-Coupled Kinetic Typographic Ribbons */}
      <div className="mt-20 space-y-3 border-y border-[var(--rule-hairline)] bg-[var(--bg-obsidian)] py-6 select-none">
        <div
          ref={topTrackRef}
          className="flex w-max items-center gap-8 whitespace-nowrap font-display text-2xl font-medium uppercase tracking-[0.06em] text-[var(--ink-bone)] opacity-25 md:text-4xl"
        >
          <span>FULL-STACK ARCHITECTURE</span>
          <span className="text-[var(--accent-bronze)]">◆</span>
          <span>REACT · NEXT.JS · TYPESCRIPT</span>
          <span className="text-[var(--accent-bronze)]">◆</span>
          <span>NODE.JS · PYTHON · FASTAPI</span>
          <span className="text-[var(--accent-bronze)]">◆</span>
          <span>APPLIED AI ENGINEERING</span>
          <span className="text-[var(--accent-bronze)]">◆</span>
          <span>POSTGRESQL · PRISMA · REDIS</span>
        </div>
        <div
          ref={bottomTrackRef}
          className="flex w-max items-center gap-8 whitespace-nowrap font-serif-editorial text-2xl italic tracking-wide text-[var(--accent-bronze)] opacity-65 md:text-4xl"
        >
          <span>Zero-Trust Auth &amp; RBAC</span>
          <span>·</span>
          <span>Docker &amp; Kubernetes Orchestration</span>
          <span>·</span>
          <span>End-to-End Playwright Verification</span>
          <span>·</span>
          <span>Edge Delivery on Vercel &amp; Cloudflare</span>
          <span>·</span>
          <span>Editorial Motion Craft</span>
        </div>
      </div>
    </section>
  );
};
