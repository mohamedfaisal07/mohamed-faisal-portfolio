/* Centralized Motion Design Tokens for GSAP, ScrollTrigger & Lenis */

export const MOTION_EASE = {
  /** Decisive departure with long architectural deceleration (no overshoot) */
  editorialOut: 'editorialOut',
  editorialOutPath: 'M0,0 C0.16,1 0.3,1 1,1',

  /** Symmetrical wipe for clip-path masks and transition curtains */
  curtainClip: 'curtainClip',
  curtainClipPath: 'M0,0 C0.76,0 0.24,1 1,1',

  /** Crisp tactile response for micro-interactions and buttons */
  tactile: 'tactile',
  tactilePath: 'M0,0 C0.22,1 0.36,1 1,1',
} as const;

export const MOTION_DURATION = {
  micro: 0.28,
  lineReveal: 0.85,
  imageCurtain: 1.15,
  sectionTransition: 0.95,
  modalDrawer: 0.52,
} as const;

export const MOTION_STAGGER = {
  lines: 0.085,
  words: 0.032,
  rows: 0.045,
  chips: 0.028,
} as const;
