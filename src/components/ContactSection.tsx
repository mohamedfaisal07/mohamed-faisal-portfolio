import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { ensureGsapRegistered, gsap } from '../motion/gsapRegistry';
import { MOTION_EASE } from '../motion/tokens';
import { useSmoothScroll } from '../motion/useSmoothScroll';

async function copyTextReliable(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea fallback
  }

  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export const ContactSection: React.FC = () => {
  const { scrollTo, reducedMotion } = useSmoothScroll();
  const footerRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [composerFeedback, setComposerFeedback] = useState<string | null>(null);
  const [topic, setTopic] = useState<'Full-Stack Role' | 'Product Build' | 'Collaboration'>(
    'Full-Stack Role'
  );
  const [senderName, setSenderName] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-contact-line]',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: MOTION_EASE.editorialOut,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: -4 },
          {
            xPercent: 4,
            force3D: true,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopyEmail = async () => {
    const ok = await copyTextReliable(portfolioData.identity.email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const buildBriefText = () => {
    const subject = `[${topic}] Reaching out to Mohamed Faisal S${
      senderName ? ` — ${senderName}` : ''
    }`;
    const body =
      note.trim() ||
      `Hi Mohamed,\n\nI reviewed your full-stack portfolio and would love to connect regarding a ${topic.toLowerCase()}.`;
    return { subject, body };
  };

  const handleMailLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = buildBriefText();
    const mailtoUrl = `mailto:${portfolioData.identity.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    // Open via synthetic anchor + provide inline feedback so users without a mail app aren't stranded
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.click();

    setComposerFeedback(
      `Mail draft ready for ${portfolioData.identity.email} — or click "Copy Brief" to paste in Gmail.`
    );
    window.setTimeout(() => setComposerFeedback(null), 5000);
  };

  const handleCopyBrief = async () => {
    const { subject, body } = buildBriefText();
    const full = `To: ${portfolioData.identity.email}\nSubject: ${subject}\n\n${body}`;
    const ok = await copyTextReliable(full);
    if (ok) {
      setComposerFeedback('Copied brief & email address to clipboard.');
      window.setTimeout(() => setComposerFeedback(null), 3500);
    }
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative overflow-hidden bg-[var(--bg-footer)] pt-24 pb-10 transition-colors duration-300 md:pt-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-14 border-b border-[var(--rule-hairline)] pb-16 lg:grid-cols-12">
          {/* Left Monumental CTA */}
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-bronze)]">
              07 / INITIATE CONVERSATION
            </p>

            <h2 className="mt-5 font-display text-[clamp(2.6rem,6vw,5.2rem)] font-bold leading-[0.95] tracking-[-0.035em] text-[var(--ink-bone)]">
              <span className="mask-line">
                <span data-contact-line="" className="mask-line-inner">
                  Let&apos;s engineer
                </span>
              </span>
              <span className="mask-line">
                <span data-contact-line="" className="mask-line-inner">
                  something{' '}
                  <span className="font-serif-editorial text-[1.12em] italic font-normal text-[var(--accent-bronze)]">
                    enduring.
                  </span>
                </span>
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
              Open to full-stack roles across React, TypeScript, Node.js, Python, and cloud delivery.
            </p>

            {/* Primary Email + Copy Micro-Interaction */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${portfolioData.identity.email}`}
                className="inline-flex items-center gap-2.5 bg-[var(--btn-primary-bg)] px-6 py-3.5 font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-[var(--btn-primary-ink)] transition-colors duration-300 hover:bg-[var(--accent-bronze)] hover:text-[var(--accent-contrast)]"
              >
                <Mail className="h-4 w-4" />
                <span>{portfolioData.identity.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-surface)] px-5 py-3.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink-bone)] transition-colors duration-300 hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent-bronze)]" />
                    <span className="text-[var(--accent-bronze)]">Copied Address</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* External Profiles */}
            <div className="mt-8 flex flex-wrap gap-5 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              <a
                href={portfolioData.identity.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-transparent pb-1 transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--ink-bone)]"
              >
                <span>GitHub / mohamedfaisal07</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={portfolioData.identity.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-transparent pb-1 transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--ink-bone)]"
              >
                <span>LinkedIn / mohamed-faisal-s-007url</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Pure-Frontend Quick Mail Composer with Copy Fallback */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleMailLaunch}
              className="border border-[var(--rule-hairline)] bg-[var(--bg-surface)] p-6 shadow-sm md:p-8"
            >
              <div className="flex items-center justify-between border-b border-[var(--rule-hairline)] pb-3 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                <span>DIRECT MAIL BRIEF</span>
                <span className="text-[var(--accent-bronze)]">CLIENT-SIDE ONLY</span>
              </div>

              <div className="mt-5">
                <label className="mb-2 block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  Topic
                </label>
                <div className="flex flex-wrap gap-2">
                  {(['Full-Stack Role', 'Product Build', 'Collaboration'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`border px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider transition-colors ${
                        topic === t
                          ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze)] text-[var(--accent-contrast)]'
                          : 'border-[var(--rule-strong)] text-[var(--ink-secondary)] hover:border-[var(--accent-bronze)]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="composer-name"
                  className="mb-1.5 block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]"
                >
                  Your Name / Company
                </label>
                <input
                  id="composer-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Hiring Manager / Engineering Lead"
                  className="w-full border border-[var(--rule-strong)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--ink-bone)] placeholder:text-[var(--ink-dim)] focus:border-[var(--accent-bronze)] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="composer-note"
                  className="mb-1.5 block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]"
                >
                  Note
                </label>
                <textarea
                  id="composer-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Tell me about the role, team, or product challenge..."
                  className="w-full resize-none border border-[var(--rule-strong)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--ink-bone)] placeholder:text-[var(--ink-dim)] focus:border-[var(--accent-bronze)] focus:outline-none"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 border border-[var(--accent-bronze)] bg-[var(--accent-bronze)] px-4 py-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-contrast)] transition-opacity duration-300 hover:opacity-90"
                >
                  <span>Open Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="flex items-center justify-center gap-2 border border-[var(--rule-strong)] bg-[var(--bg-card)] px-4 py-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-bone)] transition-colors duration-300 hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Brief</span>
                </button>
              </div>

              {composerFeedback && (
                <p
                  role="status"
                  className="mt-3 border border-[var(--accent-bronze)] bg-[var(--bg-card)] px-3 py-2 font-mono-tech text-[11px] text-[var(--accent-bronze)]"
                >
                  {composerFeedback}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Monumental Parallax Watermark */}
        <div className="overflow-hidden py-10 select-none">
          <div
            ref={watermarkRef}
            className="whitespace-nowrap font-display text-[clamp(3.2rem,11vw,9.5rem)] font-bold uppercase leading-none tracking-[-0.045em]"
            style={{ color: 'var(--watermark-ink)' }}
          >
            MOHAMED FAISAL S · FULL-STACK
          </div>
        </div>

        {/* Colophon */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--rule-hairline)] pt-6 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-dim)] sm:flex-row sm:items-center">
          <span>© 2026 MOHAMED FAISAL S · TIRUCHIRAPPALLI, IN</span>
          <span>REACT · TYPESCRIPT · GSAP · SCROLLTRIGGER · LENIS</span>
          <button
            type="button"
            onClick={() => scrollTo(0, 0)}
            className="text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-bronze)]"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};
