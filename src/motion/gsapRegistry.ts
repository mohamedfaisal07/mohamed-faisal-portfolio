import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { MOTION_EASE } from './tokens';

let registered = false;

export function ensureGsapRegistered(): void {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger, CustomEase);

  CustomEase.create(MOTION_EASE.editorialOut, MOTION_EASE.editorialOutPath);
  CustomEase.create(MOTION_EASE.curtainClip, MOTION_EASE.curtainClipPath);
  CustomEase.create(MOTION_EASE.tactile, MOTION_EASE.tactilePath);

  ScrollTrigger.config({
    ignoreMobileResize: true,
  });

  registered = true;
}

export { gsap, ScrollTrigger };
