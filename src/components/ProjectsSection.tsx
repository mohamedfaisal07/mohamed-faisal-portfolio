import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { portfolioData, ProjectCaseStudy } from '../data/portfolio';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '../motion/gsapRegistry';
import { MOTION_DURATION, MOTION_EASE } from '../motion/tokens';
import { useSmoothScroll } from '../motion/useSmoothScroll';
import { BorrowIoPreview, NiyazOpticalPreview, StayStrongePreview } from './ProjectPreviews';

export const ProjectsSection: React.FC = () => {
  const { setScrollLocked, reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const galleryFrameRef = useRef<HTMLDivElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      // 1. Seamless Portal Entry Transition
      if (galleryFrameRef.current) {
        gsap.fromTo(
          galleryFrameRef.current,
          { clipPath: 'inset(0% 3.5% 0% 3.5% round 22px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 92%',
              end: 'top 25%',
              scrub: true,
            },
          }
        );
      }

      // 4. Masked Typography Reveal
      gsap.utils.toArray<HTMLElement>('[data-project-title]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.85,
            ease: MOTION_EASE.editorialOut,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // 2 & 3. Desktop Pinned Horizontal Slide Track + Container-Driven Parallax (>= 1024px)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const stage = pinStageRef.current;
        if (!track || !stage) return;

        const getScrollDistance = () => Math.max(track.scrollWidth - window.innerWidth, 0);

        const hTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          force3D: true,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: () => `+=${Math.max(getScrollDistance(), 600)}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 5,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                gsap.set(progressBarRef.current, { scaleX: self.progress });
              }
            },
          },
        });

        // Container-driven vertical parallax on preview card frames
        gsap.utils.toArray<HTMLElement>('[data-h-parallax]').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 18 },
            {
              y: -18,
              force3D: true,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                containerAnimation: hTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });

        // Container-driven horizontal pan on inner images inside overflow-hidden boxes
        gsap.utils.toArray<HTMLElement>('[data-h-img]').forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -6 },
            {
              xPercent: 6,
              force3D: true,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                containerAnimation: hTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    // Refresh ScrollTrigger once all gallery images finish loading
    const imgs = Array.from(sectionRef.current?.querySelectorAll('img') ?? []);
    const onLoad = () => ScrollTrigger.refresh();
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener('load', onLoad, { once: true });
    });

    return () => {
      imgs.forEach((img) => img.removeEventListener('load', onLoad));
      ctx.revert();
    };
  }, [reducedMotion]);

  // Lock background scroll whenever Specs drawer opens
  useEffect(() => {
    setScrollLocked(Boolean(selectedProject));
    if (!selectedProject) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    if (!reducedMotion && drawerRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          drawerRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: MOTION_DURATION.modalDrawer, ease: MOTION_EASE.editorialOut }
        );
      }, drawerRef);
      return () => {
        window.removeEventListener('keydown', onKeyDown);
        ctx.revert();
        setScrollLocked(false);
      };
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      setScrollLocked(false);
    };
  }, [selectedProject, reducedMotion, setScrollLocked]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[var(--bg-obsidian)] transition-colors duration-300"
    >
      <div
        ref={galleryFrameRef}
        className="overflow-x-clip border-y border-[var(--work-rule)] bg-[var(--work-bg)] text-[var(--work-ink)] transition-colors duration-300"
      >
        <div
          ref={pinStageRef}
          className="relative flex flex-col justify-center py-20 lg:min-h-screen lg:overflow-hidden lg:pt-20 lg:pb-8"
        >
          {/* Top Gallery Chrome + Hairline Horizontal Scrub Progress */}
          <div className="mx-auto mb-6 w-full max-w-[1440px] px-5 md:px-10 lg:mb-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 font-mono-tech text-[11px] uppercase tracking-[0.22em]">
              <span className="text-[var(--work-accent)]">
                ■ 04 / SELECTED PRODUCTION WORK
              </span>
              <span className="hidden items-center gap-2 text-[var(--work-muted)] lg:inline-flex">
                <span>SCROLL TO TRAVERSE GALLERY</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-[var(--work-rule)]">
              <div
                ref={progressBarRef}
                className="hidden h-full w-full origin-left bg-[var(--work-accent)] lg:block"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>

          {/* Horizontal Flex Rail on Desktop (>= 1024px) / Vertical Stack on Mobile (< 1024px) */}
          <div
            ref={trackRef}
            className="flex flex-col gap-10 px-5 will-change-transform md:px-10 lg:w-max lg:flex-row lg:items-stretch lg:gap-10 lg:px-10"
          >
            {/* Slide 0: Editorial Lead Card */}
            <div className="flex shrink-0 flex-col justify-between py-2 lg:w-[30vw] lg:min-w-[340px] lg:max-w-[430px] lg:pr-4">
              <div>
                <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tight text-[var(--work-ink)] md:text-5xl lg:text-6xl">
                  <span className="mask-line">
                    <span data-project-title="" className="mask-line-inner">
                      Shipped
                    </span>
                  </span>
                  <span className="mask-line">
                    <span
                      data-project-title=""
                      className="mask-line-inner font-serif-editorial text-[1.12em] italic font-normal text-[var(--work-accent)]"
                    >
                      Systems.
                    </span>
                  </span>
                </h2>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--work-muted)]">
                  Live commercial and personal platforms built end-to-end with real product flows.
                </p>
              </div>

              <div className="mt-8 space-y-2 border-t border-[var(--work-rule)] pt-4 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--work-muted)]">
                <div className="flex justify-between">
                  <span>01 · NIYAZ OPTICALS</span>
                  <span className="text-[var(--work-accent)]">E-COMMERCE</span>
                </div>
                <div className="flex justify-between">
                  <span>02 · BORROW.IO</span>
                  <span className="text-[var(--work-accent)]">LEDGER</span>
                </div>
                <div className="flex justify-between">
                  <span>03 · STAYSTRONGE</span>
                  <span className="text-[var(--work-accent)]">FITNESS AI</span>
                </div>
                <div className="flex justify-between">
                  <span>04 · SYSTEM BLUEPRINTS</span>
                  <span className="text-[var(--work-accent)]">3 PATTERNS</span>
                </div>
              </div>
            </div>

            {/* Slides 1 & 2: Project Spreads (Uniform desktop height for crisp alignment) */}
            {portfolioData.projects.map((project) => (
              <article
                key={project.id}
                className="flex w-full shrink-0 items-center border border-[var(--work-rule)] bg-[var(--work-card)] p-5 shadow-sm transition-colors duration-300 md:p-7 lg:h-[536px] lg:w-[72vw] lg:max-w-[980px]"
              >
                <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
                  {/* Parallax Media Frame */}
                  <div className="lg:col-span-7">
                    <div data-h-parallax="" className="will-change-transform">
                      {project.previewVariant === 'niyaz' ? (
                        <NiyazOpticalPreview />
                      ) : project.previewVariant === 'borrow' ? (
                        <BorrowIoPreview />
                      ) : (
                        <StayStrongePreview />
                      )}
                    </div>
                  </div>

                  {/* Specs & Live Links */}
                  <div className="lg:col-span-5">
                    <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--work-accent)]">
                      <span>{project.index}</span>
                      <span className="truncate">{project.category}</span>
                    </div>

                    <h3 className="mt-3 mask-line">
                      <span
                        data-project-title=""
                        className="mask-line-inner font-display text-3xl font-bold tracking-tight text-[var(--work-ink)] md:text-4xl"
                      >
                        {project.title}
                      </span>
                    </h3>

                    <p className="mt-1 font-serif-editorial text-xl italic text-[var(--work-secondary)]">
                      “{project.tagline}”
                    </p>

                    <p className="mt-3.5 text-sm leading-relaxed text-[var(--work-muted)]">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[var(--work-rule)] pt-3.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[var(--work-secondary)]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--work-accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--work-rule)] bg-black/[0.03] px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--work-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[var(--work-ink)] px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--work-card)] transition-colors duration-300 hover:bg-[var(--work-accent)] hover:text-white"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 border border-[var(--work-rule)] px-3.5 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--work-ink)] transition-colors duration-300 hover:border-[var(--work-ink)]"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>Specs</span>
                      </button>
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 border border-[var(--work-rule)] px-3.5 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--work-muted)] transition-colors duration-300 hover:border-[var(--work-ink)] hover:text-[var(--work-ink)]"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* Slide 4: Core System Blueprints Spread (Same height as project cards) */}
            <div className="flex w-full shrink-0 flex-col justify-between border border-[var(--work-rule)] bg-[var(--work-card)] p-6 md:p-7 lg:h-[536px] lg:w-[44vw] lg:min-w-[440px] lg:max-w-[540px]">
              <div>
                <div className="border-b border-[var(--work-rule)] pb-3 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--work-accent)]">
                  04 / CORE SYSTEM BLUEPRINTS
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--work-ink)]">
                  Reusable Architecture Patterns
                </h3>
              </div>
              <div className="mt-4 flex flex-1 flex-col justify-between gap-2.5">
                {portfolioData.blueprints.map((bp) => (
                  <div
                    key={bp.index}
                    className="border border-[var(--work-rule)] bg-black/[0.02] p-3.5"
                  >
                    <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-[var(--work-accent)]">
                      <span>{bp.index}</span>
                      <span>PRODUCTION READY</span>
                    </div>
                    <h4 className="mt-1 font-display text-base font-semibold text-[var(--work-ink)]">
                      {bp.title}
                    </h4>
                    <p className="mt-1 font-mono-tech text-[10px] text-[var(--work-secondary)]">
                      {bp.stack}
                    </p>
                    <p className="mt-1.5 text-xs text-[var(--work-muted)]">{bp.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Architecture Drawer */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/75"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} architecture breakdown`}
          onClick={() => setSelectedProject(null)}
        >
          <div
            ref={drawerRef}
            data-lenis-prevent=""
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-[var(--rule-hairline)] bg-[var(--bg-elevated)] p-7 text-[var(--ink-bone)] md:p-10"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--rule-hairline)] pb-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-bronze)]">
                  CASE BRIEF · {selectedProject.index}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-1.5 border border-[var(--rule-strong)] px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-bone)] hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <h3 className="mt-7 font-display text-3xl font-bold tracking-tight md:text-4xl">
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-serif-editorial text-xl italic text-[var(--accent-bronze)]">
                {selectedProject.tagline}
              </p>

              <div className="mt-7 space-y-6">
                <div>
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                    Role &amp; Scope
                  </h4>
                  <p className="mt-1.5 text-sm text-[var(--ink-bone)]">{selectedProject.role}</p>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                    Product Overview
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {selectedProject.summary}
                  </p>
                </div>

                <div className="border border-[var(--rule-hairline)] bg-[var(--bg-surface)] p-4">
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent-bronze)]">
                    Architectural Approach
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {selectedProject.architectureNote}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                    Verified Capabilities
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {selectedProject.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-xs text-[var(--ink-secondary)]">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-[var(--accent-bronze)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div
              className={`mt-10 grid grid-cols-1 gap-3 border-t border-[var(--rule-hairline)] pt-5 ${
                selectedProject.repoUrl ? 'sm:grid-cols-2' : ''
              }`}
            >
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-[var(--accent-bronze)] px-5 py-3.5 font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-contrast)] transition-colors hover:opacity-90"
              >
                <span>Open Live Site</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 border border-[var(--rule-strong)] px-5 py-3.5 font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--ink-bone)] transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
