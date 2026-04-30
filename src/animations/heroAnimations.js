/**
 * heroAnimations — timeline cinematográfica del hero (versión referencia UI).
 */
import { gsap } from './registerGsap.js';
import { mm, breakpoints } from './matchMedia.js';
import { splitChars } from '@/utils/splitText.js';
import { qs, qsa } from '@/utils/dom.js';

export function initHeroAnimations() {
  const heroSection = qs('#hero');
  if (!heroSection) return;

  mm.add(breakpoints.motionOk, () => {
    const headlineLines = qsa('[data-hero-headline]');
    const tagline = qs('[data-hero-tagline]');
    const subheadline = qs('[data-hero-sub]');
    const cta = qs('[data-hero-cta-wrap]');
    const portrait = qs('[data-hero-portrait]');
    const circles = qs('[data-hero-circles]');
    const hudCorners = qsa('#hero [data-hud]');
    const hudDots = qsa('#hero [data-hud-dots]');
    const estLabel = qs('#hero [data-hero-est]');
    const pillars = qsa('[data-hero-pillar]');
    const navLinks = qsa('[data-nav-link]');
    const logo = qs('[data-logo]');
    const headerCta = qs('[data-header-cta]');

    // Estados iniciales
    gsap.set(headlineLines, { y: '110%', opacity: 0 });
    gsap.set([tagline, subheadline, cta], { y: 24, opacity: 0 });
    // xPercent: -50 sustituye al transform: translateX(-50%) del CSS, que
    // GSAP sobreescribe al manipular `scale`. Sin esto el portrait queda
    // descentrado a la derecha (left:50% sin counter-translate).
    gsap.set(portrait, { xPercent: -50, scale: 1.05, opacity: 0 });
    gsap.set(circles, { scale: 0.85, opacity: 0 });
    gsap.set(hudCorners, { opacity: 0 });
    gsap.set(hudDots, { opacity: 0 });
    gsap.set(estLabel, { x: 20, opacity: 0 });
    gsap.set(pillars, { y: 30, opacity: 0 });
    gsap.set([logo, navLinks, headerCta].filter(Boolean), { y: -16, opacity: 0 });

    // Split chars on each headline line span (inner span)
    const charsByLine = headlineLines.map((line) => {
      const inner = qs('span', line);
      return inner ? splitChars(inner, { preserveWords: true }) : [];
    });

    const tl = gsap.timeline({ delay: 0.2 });

    // 1. Header
    tl.to([logo, ...navLinks, headerCta].filter(Boolean), {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.04,
      ease: 'power3.out',
    });

    // 2. HUD corners + dots
    tl.to(
      hudCorners,
      {
        opacity: 0.5,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
      },
      '-=0.4'
    );
    tl.to(
      hudDots,
      {
        opacity: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
      },
      '<'
    );

    // 3. Headline lines reveal
    tl.to(
      headlineLines,
      {
        y: '0%',
        opacity: 1,
        duration: 1,
        stagger: 0.12,
        ease: 'expo.out',
      },
      '-=0.3'
    );

    // 4. Char-level subtle reveal per line
    charsByLine.forEach((chars, idx) => {
      if (!chars.length) return;
      tl.from(
        chars,
        {
          opacity: 0,
          y: 16,
          duration: 0.4,
          stagger: 0.015,
          ease: 'power2.out',
        },
        `-=${idx === 0 ? 0.95 : 0.8}`
      );
    });

    // 5. Tagline + sub-headline + CTAs
    tl.to(
      [tagline, subheadline, cta],
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
      },
      '-=0.5'
    );

    // 6. Concentric circles (entran a la vez que el portrait)
    tl.to(
      circles,
      {
        scale: 1,
        opacity: 1,
        duration: 1.4,
        ease: 'power2.out',
      },
      '<-0.6'
    );

    // 7. Portrait
    tl.to(
      portrait,
      {
        scale: 1,
        opacity: 1,
        duration: 1.4,
        ease: 'power2.out',
      },
      '<+0.1'
    );

    // 8. EST 2016 vertical
    tl.to(
      estLabel,
      {
        x: 0,
        opacity: 0.55,
        duration: 0.7,
        ease: 'power2.out',
      },
      '-=0.8'
    );

    // 9. Pillars row
    tl.to(
      pillars,
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      },
      '-=0.5'
    );
  });

  // Reduced motion: estados finales sin animación
  mm.add(breakpoints.reducedMotion, () => {
    gsap.set(
      [
        '[data-hero-headline]',
        '[data-hero-tagline]',
        '[data-hero-sub]',
        '[data-hero-cta-wrap]',
        '[data-hero-circles]',
        '#hero [data-hud]',
        '#hero [data-hud-dots]',
        '#hero [data-hero-est]',
        '[data-hero-pillar]',
        '[data-logo]',
        '[data-nav-link]',
        '[data-header-cta]',
      ],
      { opacity: 1, y: 0, x: 0, scale: 1 }
    );
    // Portrait debe mantener xPercent: -50 para el centrado horizontal
    gsap.set('[data-hero-portrait]', {
      opacity: 1,
      xPercent: -50,
      scale: 1,
    });
  });
}
