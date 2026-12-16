import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData, SkillItem } from '../data/portfolio';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '../motion/gsapRegistry';
import { MOTION_EASE } from '../motion/tokens';
import { useSmoothScroll } from '../motion/useSmoothScroll';

type FilterCategory = 'All' | SkillItem['category'];

const CATEGORIES: FilterCategory[] = [
  'All',
  'Frontend',
  'Backend & APIs',
  'Data & Auth',
  'Cloud & Testing',
];

export const SkillsMatrixSection: React.FC = () => {
  const { reducedMotion } = useSmoothScroll();
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const sectionRef = useRef<HTMLElement>(null);
  const rowsContainerRef = useRef<HTMLDivElement>(null);

  const visibleSkills =
    activeCategory === 'All'
      ? portfolioData.skillsMatrix
      : portfolioData.skillsMatrix.filter((s) => s.category === activeCategory);

  useEffect(() => {
    if (reducedMotion || !rowsContainerRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-skill-row]',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.32,
          stagger: 0.025,
          ease: MOTION_EASE.editorialOut,
          clearProps: 'transform',
        }
      );
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, rowsContainerRef);

    return () => ctx.revert();
  }, [activeCategory, reducedMotion]);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative border-b border-[var(--rule-hairline)] bg-[var(--bg-obsidian)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header & Category Tabs */}
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--rule-hairline)] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-bronze)]">
              05 / VERIFIED TECHNICAL MATRIX
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--ink-bone)] md:text-6xl">
              Full-stack{' '}
              <span className="font-serif-editorial text-[1.12em] italic font-normal text-[var(--accent-bronze)]">
                capabilities.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter capabilities by engineering domain"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`border px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                    isSelected
                      ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze)] text-[var(--accent-contrast)]'
                      : 'border-[var(--rule-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-bronze)] hover:text-[var(--ink-bone)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ledger Table */}
        <div ref={rowsContainerRef} className="divide-y divide-[var(--rule-hairline)]">
          {visibleSkills.map((item, idx) => (
            <div
              key={item.name}
              data-skill-row=""
              className="group grid grid-cols-1 items-baseline gap-3 py-5 transition-colors duration-300 hover:bg-[var(--bg-surface)] md:grid-cols-12 md:gap-6 md:px-3"
            >
              <div className="flex items-center gap-4 md:col-span-4">
                <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-xl font-medium tracking-tight text-[var(--ink-bone)] transition-transform duration-300 group-hover:translate-x-1.5 md:text-2xl">
                  {item.name}
                </h3>
              </div>

              <div className="md:col-span-2">
                <span className="inline-block border border-[var(--rule-hairline)] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  {item.tier}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[var(--ink-muted)] md:col-span-5">
                {item.capability}
              </p>

              <div className="hidden justify-end md:col-span-1 md:flex">
                <ArrowUpRight className="h-4 w-4 text-[var(--ink-dim)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-bronze)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
