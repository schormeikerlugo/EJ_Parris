/**
 * matchMedia — crea un contexto gsap.matchMedia compartido para responsive
 * + prefers-reduced-motion en toda la app.
 */
import { gsap } from './registerGsap.js';

export const mm = gsap.matchMedia();

export const breakpoints = {
  mobile: '(max-width: 767px)',
  tablet: '(min-width: 768px) and (max-width: 1023px)',
  desktop: '(min-width: 1024px)',
  motionOk: '(prefers-reduced-motion: no-preference)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
};
