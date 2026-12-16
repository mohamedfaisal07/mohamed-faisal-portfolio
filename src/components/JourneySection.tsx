import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolio';
import { ensureGsapRegistered, gsap } from '../motion/gsapRegistry';
import { MOTION_EASE } from '../motion/tokens';
import { useSmoothScroll } from '../motion/useSmoothScroll';

export const JourneySection: React.FC = () => {
  const { reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-journey-list]',
              start: 'top 72%',
              end: 'bottom 70%',
              scrub: true,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('[data-journey-item]').forEach((item) => {
        gsap.fromTo(
          item,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: MOTION_EASE.editorialOut,
            scrollTrigger: {
              trigger: item,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative border-b border-[var(--rule-hairline)] bg-[var(--bg-elevated)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-bronze)]">
                06 / TRAJECTORY &amp; CREDENTIALS
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--ink-bone)] md:text-5xl">
                Executive roots.{' '}
                <span className="font-serif-editorial text-[1.12em] italic font-normal text-[var(--accent-bronze)]">
                  Engineering depth.
                </span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
                From commercial P&amp;L ownership to honours Computer Science &amp; Applied AI.
              </p>
            </div>
          </div>

          <div data-journey-list="" className="relative pl-7 md:pl-12 lg:col-span-8">
            <div className="absolute top-2 bottom-2 left-0 w-[1px] bg-[var(--rule-hairline)]" />
            <div
              ref={spineRef}
              className="absolute top-2 bottom-2 left-0 w-[1.5px] origin-top bg-[var(--accent-bronze)]"
              style={{ transform: reducedMotion ? 'scaleY(1)' : 'scaleY(0)' }}
            />

            <div className="space-y-10">
              {portfolioData.journey.map((item) => (
                <article
                  key={item.id}
                  data-journey-item=""
                  className="relative border border-[var(--rule-hairline)] bg-[var(--bg-surface)] p-6 shadow-sm md:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-8 -left-[33px] h-2.5 w-2.5 rotate-45 border border-[var(--accent-bronze)] bg-[var(--bg-elevated)] md:-left-[53px]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs tracking-[0.18em] text-[var(--accent-bronze)]">
                      {item.period}
                    </span>
                    <span className="border border-[var(--accent-bronze)] bg-[var(--bg-card)] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-bronze)]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--ink-bone)] md:text-3xl">
                    {item.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--ink-secondary)]">
                    <span className="font-medium">{item.organization}</span>
                    <span className="text-[var(--rule-strong)]">·</span>
                    <span className="text-xs text-[var(--ink-muted)]">{item.location}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[var(--rule-hairline)] pt-4">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-xs text-[var(--ink-secondary)] md:text-sm"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-[var(--accent-bronze)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[var(--rule-hairline)] bg-[var(--bg-card)] px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
