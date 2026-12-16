import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '../motion/gsapRegistry';
import { MOTION_EASE } from '../motion/tokens';
import { useSmoothScroll } from '../motion/useSmoothScroll';

export const PinnedArchitectureSection: React.FC = () => {
  const { scrollTo, reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const svgBusPathRef = useRef<SVGLineElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const jumpSuppressUntilRef = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  const layers = portfolioData.architectureLayers;
  const activeLayer = layers[activeIndex];

  useEffect(() => {
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        if (!pinWrapperRef.current) return;

        const busLength = 240;
        if (svgBusPathRef.current) {
          gsap.set(svgBusPathRef.current, {
            strokeDasharray: busLength,
            strokeDashoffset: busLength,
          });
        }

        const st = ScrollTrigger.create({
          trigger: pinWrapperRef.current,
          start: 'top top',
          end: '+=2200',
          pin: true,
          scrub: true,
          anticipatePin: 1,
          refreshPriority: 10,
          onUpdate: (self) => {
            if (progressLineRef.current) {
              gsap.set(progressLineRef.current, { scaleX: self.progress });
            }
            if (svgBusPathRef.current) {
              gsap.set(svgBusPathRef.current, {
                strokeDashoffset: busLength * (1 - self.progress),
              });
            }
            // Skip updating intermediate activeIndex while jumping directly to a target layer
            if (performance.now() < jumpSuppressUntilRef.current) return;

            const nextIdx = Math.min(
              layers.length - 1,
              Math.floor(self.progress * layers.length * 0.999)
            );
            if (nextIdx !== activeIndexRef.current) {
              activeIndexRef.current = nextIdx;
              setActiveIndex(nextIdx);
            }
          },
        });

        triggerRef.current = st;
      });
    }, sectionRef);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, [layers.length]);

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-arch-animate]',
        { y: 8, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.24,
          stagger: 0.015,
          ease: MOTION_EASE.editorialOut,
          overwrite: 'auto',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex, reducedMotion]);

  const jumpToLayer = (idx: number) => {
    const st = triggerRef.current;
    activeIndexRef.current = idx;
    setActiveIndex(idx);

    if (st) {
      jumpSuppressUntilRef.current = performance.now() + 900;
      const targetProgress = (idx + 0.15) / layers.length;
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      scrollTo(targetScroll, 0);
    }
  };

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative border-b border-[var(--rule-hairline)] bg-[var(--bg-obsidian)] transition-colors duration-300"
    >
      {/* Compact vertical rhythm so 1280x720 laptops fit cleanly with zero bottom clipping */}
      <div
        ref={pinWrapperRef}
        className="mx-auto flex min-h-screen max-w-[1440px] flex-col justify-center px-5 pt-20 pb-8 md:px-10 lg:pt-20 lg:pb-6"
      >
        {/* Top Pinned Header & Scrub Progress */}
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[var(--rule-hairline)] pb-4 md:flex-row md:items-end lg:mb-7">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent-bronze)]">
              03 / SYSTEM ARCHITECTURE STACK
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[var(--ink-bone)] md:text-4xl">
              Four layers of{' '}
              <span className="font-serif-editorial text-[1.12em] italic text-[var(--accent-bronze)]">
                production craft.
              </span>
            </h2>
          </div>

          <div className="w-full max-w-md">
            <div className="grid grid-cols-4 gap-2">
              {layers.map((layer, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => jumpToLayer(idx)}
                    className={`border px-2.5 py-1.5 text-left font-mono-tech text-[11px] transition-colors duration-300 ${
                      isActive
                        ? 'border-[var(--accent-bronze)] bg-[var(--bg-card)] text-[var(--ink-bone)]'
                        : 'border-[var(--rule-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink-bone)]'
                    }`}
                  >
                    <span className="block text-[10px] text-[var(--accent-bronze)]">
                      {layer.index}
                    </span>
                    <span className="mt-0.5 block truncate uppercase">
                      {layer.id === 'data-auth' ? 'DATA' : layer.id}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-2 hidden h-[2px] w-full overflow-hidden bg-[var(--rule-hairline)] lg:block">
              <div
                ref={progressLineRef}
                className="h-full w-full origin-left bg-[var(--accent-bronze)]"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>

        {/* Main Split Stage */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Active Layer Narrative */}
          <div className="lg:col-span-6">
            <div
              data-arch-animate=""
              className="font-mono-tech text-[11px] tracking-[0.2em] text-[var(--accent-bronze)]"
            >
              {activeLayer.eyebrow}
            </div>

            <h3
              data-arch-animate=""
              className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-[var(--ink-bone)] md:text-4xl lg:text-[2.75rem]"
            >
              {activeLayer.title}{' '}
              <span className="font-serif-editorial text-[1.12em] italic text-[var(--accent-bronze)]">
                {activeLayer.headlineEmphasis}
              </span>
            </h3>

            <p
              data-arch-animate=""
              className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)] md:text-base"
            >
              {activeLayer.summary}
            </p>

            {/* Layer Specifications */}
            <div
              data-arch-animate=""
              className="mt-5 grid grid-cols-1 gap-3 border-y border-[var(--rule-hairline)] py-3.5 sm:grid-cols-3"
            >
              {activeLayer.specs.map((spec) => (
                <div key={spec.label}>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                    {spec.label}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[var(--ink-bone)]">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Verified Skills for Active Layer */}
            <div data-arch-animate="" className="mt-4">
              <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                Verified Production Tooling
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeLayer.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-[var(--rule-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-bone)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Progressive Isometric Layer Visualizer + Scrubbed SVG Data-Bus Spine */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl border border-[var(--rule-hairline)] bg-[var(--bg-elevated)] p-4 md:p-5">
              <div className="mb-3.5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                <span>STACK TOPOLOGY // LIVE SCRUB</span>
                <span className="text-[var(--accent-bronze)]">
                  ACTIVE LAYER {activeLayer.index} / 04
                </span>
              </div>

              <div className="relative pl-5">
                {/* Scrubbed Vertical Data-Bus Spine */}
                <svg
                  className="pointer-events-none absolute top-3 bottom-3 left-1 h-[calc(100%-24px)] w-2"
                  viewBox="0 0 8 240"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line
                    x1="4"
                    y1="0"
                    x2="4"
                    y2="240"
                    stroke="currentColor"
                    className="text-[var(--rule-hairline)]"
                    strokeWidth="1.5"
                  />
                  <line
                    ref={svgBusPathRef}
                    x1="4"
                    y1="0"
                    x2="4"
                    y2="240"
                    stroke="currentColor"
                    className="text-[var(--accent-bronze)]"
                    strokeWidth="2"
                  />
                </svg>

                <div className="space-y-2.5">
                  {layers.map((layer, idx) => {
                    const isActive = idx === activeIndex;
                    const distance = idx - activeIndex;

                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => jumpToLayer(idx)}
                        className={`group relative block w-full border p-3 text-left transition-[border-color,background-color,opacity,transform] duration-200 ${
                          isActive
                            ? 'border-[var(--accent-bronze)] bg-[var(--bg-surface)] shadow-lg'
                            : 'border-[var(--rule-hairline)] bg-[var(--bg-card)] opacity-60 hover:opacity-90'
                        }`}
                        style={{
                          transform: reducedMotion
                            ? undefined
                            : `translateY(${isActive ? 0 : distance * 1.5}px) scale(${
                                isActive ? 1.01 : 0.99
                              })`,
                        }}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center border font-mono-tech text-[10px] ${
                                isActive
                                  ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze)] text-[var(--accent-contrast)]'
                                  : 'border-[var(--rule-strong)] text-[var(--ink-muted)]'
                              }`}
                            >
                              {layer.index}
                            </span>
                            <span className="truncate font-display text-sm font-medium text-[var(--ink-bone)]">
                              {layer.title} {layer.headlineEmphasis}
                            </span>
                          </div>
                          <span className="shrink-0 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-bronze)]">
                            {isActive ? 'ACTIVE ●' : 'INSPECT'}
                          </span>
                        </div>

                        <div
                          className={`grid transition-all duration-400 ${
                            isActive
                              ? 'mt-2.5 grid-rows-[1fr] opacity-100'
                              : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="grid grid-cols-1 gap-1.5 border-t border-[var(--rule-hairline)] pt-2.5 sm:grid-cols-3">
                              {layer.diagramNodes.map((node) => (
                                <div
                                  key={node.label}
                                  className="border border-[var(--rule-hairline)] bg-[var(--bg-obsidian)] p-2"
                                >
                                  <span className="block font-mono-tech text-[9px] tracking-[0.16em] text-[var(--accent-bronze)]">
                                    {node.tag}
                                  </span>
                                  <span className="mt-0.5 block text-[11px] font-medium text-[var(--ink-secondary)]">
                                    {node.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-dim)]">
                <span>SCROLL OR CLICK LAYER TO INSPECT</span>
                <span>PINNED STAGE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
