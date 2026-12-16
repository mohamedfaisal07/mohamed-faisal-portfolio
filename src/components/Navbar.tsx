import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '../motion/gsapRegistry';
import { MOTION_EASE } from '../motion/tokens';
import { useSmoothScroll } from '../motion/useSmoothScroll';
import { useMagnetic } from '../motion/useMagnetic';
import { useTheme } from '../theme/ThemeContext';

export interface ChapterMeta {
  id: string;
  index: string;
  label: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: '#overview', index: '01', label: 'Overview' },
  { id: '#thesis', index: '02', label: 'Thesis' },
  { id: '#architecture', index: '03', label: 'Architecture' },
  { id: '#work', index: '04', label: 'Selected Work' },
  { id: '#capabilities', index: '05', label: 'Capabilities' },
  { id: '#journey', index: '06', label: 'Trajectory' },
  { id: '#contact', index: '07', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const { scrollTo, setScrollLocked, reducedMotion } = useSmoothScroll();
  const { theme, toggleTheme } = useTheme();
  const [activeChapter, setActiveChapter] = useState<ChapterMeta>(CHAPTERS[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState('');

  const progressBarRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const logoBtnRef = useRef<HTMLButtonElement>(null);
  const talkBtnRef = useRef<HTMLButtonElement>(null);

  useMagnetic(logoBtnRef, 4, reducedMotion);
  useMagnetic(talkBtnRef, 4, reducedMotion);

  useEffect(() => {
    const formatIst = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setIstTime(`IST ${formatted}`);
      } catch {
        setIstTime('IST +05:30');
      }
    };
    formatIst();
    const timer = window.setInterval(formatIst, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    ensureGsapRegistered();

    const syncActiveChapter = () => {
      const probeY = window.innerHeight * 0.38;
      let matched: ChapterMeta | null = null;

      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const chapter = CHAPTERS[i];
        const el = document.querySelector(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          matched = chapter;
          break;
        }
      }

      if (!matched) {
        if (window.scrollY < 40) {
          matched = CHAPTERS[0];
        } else {
          for (let i = CHAPTERS.length - 1; i >= 0; i--) {
            const el = document.querySelector(CHAPTERS[i].id);
            if (el && el.getBoundingClientRect().top <= probeY) {
              matched = CHAPTERS[i];
              break;
            }
          }
        }
      }

      if (matched) {
        setActiveChapter((prev) => (prev.id === matched.id ? prev : matched));
      }
    };

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: reducedMotion ? false : 0.15,
            refreshPriority: -10,
            invalidateOnRefresh: true,
          },
        });
      }
    });

    syncActiveChapter();
    window.addEventListener('scroll', syncActiveChapter, { passive: true });
    window.addEventListener('resize', syncActiveChapter, { passive: true });
    ScrollTrigger.addEventListener('refresh', syncActiveChapter);

    return () => {
      window.removeEventListener('scroll', syncActiveChapter);
      window.removeEventListener('resize', syncActiveChapter);
      ScrollTrigger.removeEventListener('refresh', syncActiveChapter);
      ctx.revert();
    };
  }, [reducedMotion]);

  // Lock background Lenis + page scroll whenever Index drawer opens
  useEffect(() => {
    setScrollLocked(menuOpen);
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    closeBtnRef.current?.focus();

    if (!reducedMotion && drawerRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          drawerRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.62,
            ease: MOTION_EASE.curtainClip,
          }
        );
        gsap.fromTo(
          '[data-drawer-link]',
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.68,
            stagger: 0.05,
            delay: 0.15,
            ease: MOTION_EASE.editorialOut,
          }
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
  }, [menuOpen, reducedMotion, setScrollLocked]);

  const handleNavigate = (id: string) => {
    setMenuOpen(false);
    setScrollLocked(false);
    requestAnimationFrame(() => {
      if (id === '#overview') {
        scrollTo(0, 0);
      } else if (id === '#architecture' || id === '#work') {
        scrollTo(id, 0);
      } else {
        scrollTo(id, -48);
      }
    });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--rule-hairline)] bg-[var(--bg-chrome)] transition-colors duration-200">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-10">
          {/* Left Identity */}
          <button
            ref={logoBtnRef}
            type="button"
            onClick={() => handleNavigate('#overview')}
            className="group flex items-center gap-3 text-left transition-opacity hover:opacity-85"
            aria-label="Scroll to top"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-[var(--accent-bronze)] font-mono-tech text-[11px] font-medium tracking-wider text-[var(--accent-bronze)] transition-colors group-hover:bg-[var(--accent-bronze)] group-hover:text-[var(--accent-contrast)]">
              MF
            </span>
            <span className="font-display text-sm font-medium tracking-tight text-[var(--ink-bone)]">
              {portfolioData.identity.name}
            </span>
          </button>

          {/* Center Dynamic Chapter Indicator */}
          <div className="hidden items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)] lg:flex">
            <span className="text-[var(--accent-bronze)]">{activeChapter.index}</span>
            <span className="h-[1px] w-5 bg-[var(--rule-strong)]" />
            <span className="min-w-[118px] text-[var(--ink-bone)]">{activeChapter.label}</span>
          </div>

          {/* Right Utilities, Theme Toggle & Index Trigger */}
          <div className="flex items-center gap-2 md:gap-3.5">
            <span className="hidden font-mono-tech text-[11px] tracking-[0.16em] text-[var(--ink-muted)] xl:inline-block">
              {istTime}
            </span>

            {/* Dark / Light Mode Toggle (Dark Primary) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
              className="inline-flex items-center gap-1.5 border border-[var(--rule-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-bone)] transition-colors duration-300 hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              ref={talkBtnRef}
              type="button"
              onClick={() => handleNavigate('#contact')}
              className="hidden items-center gap-1.5 border border-[var(--rule-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-bone)] transition-colors duration-300 hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)] md:inline-flex"
            >
              <span>Initiate Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="editorial-index-drawer"
              className="inline-flex items-center gap-2 border border-[var(--rule-strong)] px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-bone)] transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
            >
              <Menu className="h-3.5 w-3.5" />
              <span>Index</span>
            </button>
          </div>
        </div>

        {/* Hairline Scrubbed Scroll Progress */}
        <div className="h-[1.5px] w-full bg-transparent">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[var(--accent-bronze)]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </header>

      {/* Full-Screen Architectural Index Drawer */}
      {menuOpen && (
        <div
          id="editorial-index-drawer"
          ref={drawerRef}
          data-lenis-prevent=""
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation index"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-obsidian)] px-6 py-8 md:px-14 md:py-12"
        >
          <div className="flex items-center justify-between border-b border-[var(--rule-hairline)] pb-5">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              SITE INDEX · {portfolioData.identity.monogram}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 border border-[var(--rule-strong)] px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-bone)] transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 gap-12 py-8 lg:grid-cols-12 lg:items-end">
            <nav className="lg:col-span-8" aria-label="Chapter links">
              <ul className="divide-y divide-[var(--rule-hairline)]">
                {CHAPTERS.map((chapter) => (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(chapter.id)}
                      className="group flex w-full items-baseline justify-between py-3.5 text-left transition-colors md:py-4"
                    >
                      <span className="mask-line">
                        <span
                          data-drawer-link=""
                          className="mask-line-inner flex items-baseline gap-5"
                        >
                          <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent-bronze)]">
                            {chapter.index}
                          </span>
                          <span className="font-display text-3xl font-medium tracking-tight text-[var(--ink-bone)] transition-transform duration-300 group-hover:translate-x-3 group-hover:text-[var(--accent-bronze)] md:text-5xl">
                            {chapter.label}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-[var(--ink-muted)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--accent-bronze)]" />
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-6 border-t border-[var(--rule-hairline)] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                  Direct Channels
                </p>
                <a
                  href={`mailto:${portfolioData.identity.email}`}
                  className="mt-2 block font-display text-lg text-[var(--ink-bone)] transition-colors hover:text-[var(--accent-bronze)]"
                >
                  {portfolioData.identity.email}
                </a>
              </div>
              <div className="flex flex-wrap gap-3 font-mono-tech text-xs uppercase tracking-[0.16em]">
                <a
                  href={portfolioData.identity.github}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[var(--rule-strong)] px-3.5 py-2 text-[var(--ink-bone)] transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
                >
                  GitHub ↗
                </a>
                <a
                  href={portfolioData.identity.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[var(--rule-strong)] px-3.5 py-2 text-[var(--ink-bone)] transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
                >
                  LinkedIn ↗
                </a>
              </div>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                {portfolioData.identity.location}
                <br />
                {portfolioData.identity.availability}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-dim)]">
            <span>{portfolioData.identity.coordinates}</span>
            <span>ESC TO CLOSE</span>
          </div>
        </div>
      )}
    </>
  );
};
