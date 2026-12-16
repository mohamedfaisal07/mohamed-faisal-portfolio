import React from 'react';

interface SplitLinesProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  lineAttr?: string;
}

/**
 * Accessible masked line wrapper for deterministic GSAP line-reveal choreography.
 * Keeps full readable string in aria-label / sr-only while animating inner spans cleanly.
 */
export const SplitLines: React.FC<SplitLinesProps> = ({
  lines,
  className = '',
  lineClassName = '',
  as: Tag = 'div',
  lineAttr = 'data-hero-line',
}) => {
  const fullText = lines.join(' ');
  const attrProps = { [lineAttr]: '' };

  return (
    <Tag className={className} aria-label={fullText}>
      <span className="sr-only">{fullText}</span>
      {lines.map((line, idx) => (
        <span key={`${line}-${idx}`} className="mask-line" aria-hidden="true">
          <span className={`mask-line-inner ${lineClassName}`} {...attrProps}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
};

interface ScrubWordsProps {
  text: string;
  className?: string;
  wordAttr?: string;
}

/**
 * Splits editorial prose into individually scrubbable words for ScrollTrigger opacity/ink sweeps.
 */
export const ScrubWords: React.FC<ScrubWordsProps> = ({
  text,
  className = '',
  wordAttr = 'data-scrub-word',
}) => {
  const words = text.split(' ');
  const attrProps = { [wordAttr]: '' };

  return (
    <p className={className} aria-label={text}>
      <span className="sr-only">{text}</span>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="inline-block will-change-[opacity,color]" aria-hidden="true" {...attrProps}>
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </p>
  );
};
