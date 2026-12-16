import React, { useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '../motion/gsapRegistry';
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from '../motion/tokens';
import { useSmoothScroll } from '../motion/useSmoothScroll';
import { useMagnetic } from '../motion/useMagnetic';
import { useTheme } from '../theme/ThemeContext';
import { SplitLines } from './SplitText';

interface HeroSectionProps {
  revealReady: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ revealReady }) => {
  const { scrollTo, reducedMotion } = useSmoothScroll();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const portraitClipRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const voidPromptRef = useRef<HTMLDivElement>(null);
  const lightRingRef = useRef<HTMLDivElement>(null);
  const badgeLayerRef = useRef<HTMLDivElement>(null);
  const metaGroupRef = useRef<HTMLDivElement>(null);
  const frameBorderRef = useRef<HTMLDivElement>(null);
  const frameTopCaptionRef = useRef<HTMLDivElement>(null);
  const frameCaptionRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const workBtnRef = useRef<HTMLButtonElement>(null);

  useMagnetic(workBtnRef, 5, reducedMotion);

  // Pre-seed masked typography lines once on initial mount (never re-hide on theme switch)
  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.set('[data-hero-eyebrow]', { y: 18, opacity: 0 });
      gsap.set('[data-hero-line]', { yPercent: 112 });
      gsap.set('[data-hero-subline]', { yPercent: 110 });
      gsap.set(metaGroupRef.current, { y: 20, opacity: 0 });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Configure unified void/paper-reveal initial portrait state for BOTH Dark and Light modes
  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.set(portraitClipRef.current, { clipPath: 'circle(0% at 50% 42%)' });
      gsap.set(portraitImgRef.current, {
        opacity: 0,
        scale: 1.12,
        force3D: true,
      });
      gsap.set(voidPromptRef.current, { opacity: 1, scale: 1 });
      gsap.set(lightRingRef.current, { opacity: 0, scale: 0.6 });
      gsap.set(frameBorderRef.current, {
        borderColor: isLight ? 'rgba(17,17,17,0)' : 'rgba(255,255,255,0)',
      });
      gsap.set([badgeLayerRef.current, frameTopCaptionRef.current, frameCaptionRef.current], {
        y: 16,
        opacity: 0,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, isLight]);

  // Initial load choreography for Hero typography
  useEffect(() => {
    if (!revealReady || reducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.editorialOut } });

      tl.to('[data-hero-eyebrow]', { y: 0, opacity: 1, duration: 0.6 }, 0)
        .to(
          '[data-hero-line]',
          {
            yPercent: 0,
            duration: MOTION_DURATION.lineReveal,
            stagger: MOTION_STAGGER.lines,
          },
          0.05
        )
        .to(
          '[data-hero-subline]',
          {
            yPercent: 0,
            duration: 0.78,
            stagger: 0.065,
          },
          0.18
        )
        .to(metaGroupRef.current, { y: 0, opacity: 1, duration: 0.68 }, 0.3);
    }, sectionRef);

    return () => ctx.revert();
  }, [revealReady, reducedMotion]);

  // Unified scroll-triggered portrait reveal in BOTH Dark Mode & Light Mode
  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const targetBorder = isLight ? 'rgba(17, 17, 17, 0.22)' : 'rgba(255, 255, 255, 0.14)';

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinStageRef.current,
            start: 'top top',
            end: '+=680',
            pin: true,
            scrub: true,
            anticipatePin: 1,
            refreshPriority: 20,
          },
        });

        tl.to(
          voidPromptRef.current,
          { opacity: 0, scale: 0.92, duration: 0.22, ease: 'power2.out' },
          0
        )
          .fromTo(
            lightRingRef.current,
            { opacity: 0.85, scale: 0.55 },
            { opacity: 0, scale: 1.25, duration: 0.55, ease: 'power2.out' },
            0.04
          )
          .to(
            portraitClipRef.current,
            {
              clipPath: 'circle(85% at 50% 42%)',
              duration: 0.72,
              ease: 'power2.inOut',
            },
            0.06
          )
          .to(
            portraitImgRef.current,
            {
              opacity: 1,
              scale: 1,
              force3D: true,
              duration: 0.78,
              ease: 'power2.out',
            },
            0.06
          )
          .to(
            frameBorderRef.current,
            {
              borderColor: targetBorder,
              duration: 0.45,
              ease: 'power2.out',
            },
            0.35
          )
          .to(
            [frameTopCaptionRef.current, frameCaptionRef.current, badgeLayerRef.current],
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              stagger: 0.08,
              ease: 'power2.out',
            },
            0.46
          );
      });

      mm.add('(max-width: 1023px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: portraitClipRef.current,
            start: 'top 86%',
            end: 'top 30%',
            scrub: true,
          },
        });

        tl.to(voidPromptRef.current, { opacity: 0, duration: 0.25 }, 0)
          .to(
            portraitClipRef.current,
            { clipPath: 'circle(85% at 50% 42%)', duration: 0.85 },
            0.05
          )
          .to(
            portraitImgRef.current,
            {
              opacity: 1,
              scale: 1,
              force3D: true,
              duration: 0.85,
            },
            0.05
          )
          .to(
            frameBorderRef.current,
            { borderColor: targetBorder, duration: 0.45 },
            0.35
          )
          .to(
            [frameTopCaptionRef.current, frameCaptionRef.current, badgeLayerRef.current],
            { y: 0, opacity: 1, duration: 0.4 },
            0.5
          );
      });

      if (scrollCueRef.current) {
        gsap.to(scrollCueRef.current, {
          yPercent: 180,
          duration: 1.4,
          repeat: -1,
          ease: 'power2.inOut',
        });
      }
    }, sectionRef);

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, [reducedMotion, isLight]);

  return (
    <section
      id="overview"
      ref={sectionRef}
      style={{ backgroundColor: isLight ? 'var(--bg-obsidian)' : '#000000' }}
      className={`relative overflow-hidden border-b border-[var(--rule-hairline)] ${
        isLight ? 'architectural-grid' : ''
      }`}
    >
      <div
        ref={pinStageRef}
        className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-5 pt-24 pb-12 md:px-10 md:pt-28 md:pb-16"
      >
        {/* Top Metadata Bar */}
        <div
          data-hero-eyebrow=""
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule-hairline)] pb-4 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[var(--accent-bronze)]" />
            <span className="text-[var(--ink-bone)]">{portfolioData.identity.availability}</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline">{portfolioData.identity.coordinates}</span>
            <span>{portfolioData.identity.location}</span>
          </div>
        </div>

        {/* Asymmetric Split Stage */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Spine */}
          <div className="lg:col-span-7">
            <p
              data-hero-eyebrow=""
              className="mb-4 font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-bronze)]"
            >
              01 / FULL-STACK DEVELOPER &amp; APPLIED AI
            </p>

            <SplitLines
              as="h1"
              lines={[portfolioData.identity.displayFirst, portfolioData.identity.displayLast]}
              className="font-display text-[clamp(3.2rem,8.4vw,7.4rem)] font-bold uppercase leading-[0.89] tracking-[-0.04em] text-[var(--ink-bone)]"
            />

            <div className="mt-7 max-w-xl space-y-1 text-xl leading-[1.35] text-[var(--ink-secondary)] md:text-[1.7rem]">
              <span className="mask-line">
                <span data-hero-subline="" className="mask-line-inner">
                  Engineering{' '}
                  <span className="font-serif-editorial text-[1.15em] italic text-[var(--ink-bone)]">
                    resilient systems
                  </span>{' '}
                  &amp;
                </span>
              </span>
              <span className="mask-line">
                <span data-hero-subline="" className="mask-line-inner">
                  <span className="font-serif-editorial text-[1.15em] italic text-[var(--accent-bronze)]">
                    kinetic interfaces
                  </span>{' '}
                  from API to edge.
                </span>
              </span>
            </div>

            {/* Action Bar */}
            <div ref={metaGroupRef} className="mt-10 flex flex-wrap items-center gap-4">
              <button
                ref={workBtnRef}
                type="button"
                onClick={() => scrollTo('#work', 0)}
                className="group inline-flex items-center gap-3 bg-[var(--btn-primary-bg)] px-6 py-3.5 font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--btn-primary-ink)] transition-colors duration-300 hover:bg-[var(--accent-bronze)] hover:text-[var(--accent-contrast)]"
              >
                <span>Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#architecture', 0)}
                className="inline-flex items-center gap-2.5 border border-[var(--rule-strong)] px-5 py-3.5 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink-bone)] transition-colors duration-300 hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
              >
                <span>Stack Blueprint</span>
              </button>

              <div className="flex items-center gap-4 pl-1 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                <a
                  href={portfolioData.identity.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink-bone)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <span className="text-[var(--rule-strong)]">/</span>
                <a
                  href={portfolioData.identity.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink-bone)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Void/Canvas -> Scroll-Triggered Portrait Frame */}
          <div className="relative mx-auto w-full max-w-[430px] lg:col-span-5 lg:ml-auto lg:mr-0">
            <div
              ref={frameBorderRef}
              style={{ backgroundColor: isLight ? 'var(--bg-obsidian)' : '#000000' }}
              className="relative border p-3 md:p-4 transition-colors duration-300"
            >
              <div
                ref={frameTopCaptionRef}
                className="mb-2.5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-dim)]"
              >
                <span>SUBJECT // MFS-07</span>
                <span className="text-[var(--accent-bronze)]">LPU × KALVIUM</span>
              </div>

              {/* Portrait Container */}
              <div
                style={{ backgroundColor: isLight ? 'var(--bg-obsidian)' : '#000000' }}
                className="relative aspect-[4/5] w-full overflow-hidden"
              >
                {!reducedMotion && (
                  <>
                    <div
                      ref={voidPromptRef}
                      aria-hidden="true"
                      style={{ backgroundColor: isLight ? 'var(--bg-obsidian)' : '#000000' }}
                      className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center text-center"
                    >
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--rule-strong)]">
                        <span className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-bronze)]" />
                      </div>
                      <span className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[var(--ink-muted)]">
                        Scroll to illuminate
                      </span>
                    </div>

                    {/* Expanding Aperture Light-Ring */}
                    <div
                      ref={lightRingRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                    >
                      <div className="h-56 w-56 rounded-full border border-[var(--accent-bronze)] opacity-60" />
                    </div>
                  </>
                )}

                <div
                  ref={portraitClipRef}
                  style={{ backgroundColor: isLight ? 'var(--bg-obsidian)' : '#000000' }}
                  className="relative h-full w-full will-change-[clip-path]"
                >
                  <img
                    ref={portraitImgRef}
                    src={portfolioData.identity.portrait}
                    alt="Studio portrait of Mohamed Faisal S in dark tailored suit"
                    className="h-full w-full object-cover object-top will-change-transform"
                  />
                  {!isLight && (
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/75 via-transparent to-[#000000]/20" />
                  )}
                </div>
              </div>

              <div
                ref={frameCaptionRef}
                className="mt-3 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]"
              >
                <span>B.TECH CSE (APPLIED AI)</span>
                <span>FULL-STACK ENGINEER</span>
              </div>
            </div>

            {/* Telemetry Plate */}
            <div
              ref={badgeLayerRef}
              className="mt-4 border border-[var(--accent-bronze)] bg-[var(--bg-surface)] px-4 py-3.5 shadow-lg sm:absolute sm:-bottom-5 sm:-left-10 sm:mt-0 sm:w-[260px]"
            >
              <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent-bronze)]">
                <span>EXPERIENCE</span>
                <span>2022—2025</span>
              </div>
              <p className="mt-1.5 font-display text-sm font-medium text-[var(--ink-bone)]">
                Former CEO · Niyaz Opticals
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                +15% Y1 revenue · Operations &amp; sales
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="mt-10 flex items-end justify-between border-t border-[var(--rule-hairline)] pt-5">
          <div className="flex items-center gap-4">
            <div className="relative h-8 w-[1px] overflow-hidden bg-[var(--rule-strong)]">
              <div
                ref={scrollCueRef}
                className="h-3 w-full bg-[var(--accent-bronze)]"
                style={{ transform: 'translateY(-100%)' }}
              />
            </div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[var(--ink-muted)]">
              Scroll to reveal portrait &amp; explore
            </span>
          </div>
          <div className="hidden font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--ink-dim)] sm:block">
            REACT · TYPESCRIPT · NODE · PYTHON · DOCKER
          </div>
        </div>
      </div>
    </section>
  );
};
