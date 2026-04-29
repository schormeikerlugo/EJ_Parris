/**
 * scrollAnimations — reveals on-scroll para secciones below-the-fold.
 * Cada sección revela sus elementos al entrar al viewport.
 */
import { gsap, ScrollTrigger } from './registerGsap.js';
import { mm, breakpoints } from './matchMedia.js';
import { qs, qsa } from '@/utils/dom.js';
import { countUp } from '@/utils/countUp.js';

export function initScrollAnimations() {
  mm.add(breakpoints.motionOk, () => {
    // ----- ABOUT -----
    revealOnScroll('#about [data-reveal]', { stagger: 0.1 });

    // ----- RECEIPTS (count-up de los KPIs) -----
    const receiptItems = qsa('#receipts [data-receipts-item]');
    if (receiptItems.length) {
      gsap.set(receiptItems, { y: 40, opacity: 0 });
      ScrollTrigger.create({
        trigger: '#receipts',
        start: 'top 70%',
        once: true,
        onEnter: () => {
          gsap.to(receiptItems, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
          });
          // Disparar count-up por cada valor
          receiptItems.forEach((item, i) => {
            const numEl = qs('[data-stat-value]', item);
            if (!numEl) return;
            const target = numEl.dataset.value;
            const suffix = numEl.dataset.suffix || '';
            countUp(numEl, target, { suffix, duration: 1.6, delay: i * 0.1 });
          });
        },
      });
    }
    revealOnScroll('#receipts [data-reveal]', { stagger: 0.08 });

    // ----- APPROACH -----
    revealOnScroll('#approach [data-reveal]', { stagger: 0.1 });

    // ----- CLIENTS -----
    revealOnScroll('#clients [data-reveal]', { stagger: 0.08 });

    // ----- METHOD: pillars -----
    const pillars = qsa('#method [data-pillar]');
    if (pillars.length) {
      gsap.set(pillars, { y: 60, opacity: 0 });
      ScrollTrigger.create({
        trigger: '#method',
        start: 'top 70%',
        once: true,
        onEnter: () => {
          gsap.to(pillars, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
          });
        },
      });
    }
    revealOnScroll('#method [data-reveal]', { stagger: 0.1 });

    // ----- OFFERS -----
    const offerCards = qsa('#offers [data-offer-card]');
    if (offerCards.length) {
      gsap.set(offerCards, { y: 60, opacity: 0 });
      ScrollTrigger.create({
        trigger: '#offers',
        start: 'top 70%',
        once: true,
        onEnter: () => {
          gsap.to(offerCards, {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.18,
            ease: 'power3.out',
          });
        },
      });
    }
    revealOnScroll('#offers [data-reveal]', { stagger: 0.08 });

    // ----- TIMELINE intro -----
    revealOnScroll('#timeline [data-reveal]', { stagger: 0.08 });

    // ----- CLOSING CTA -----
    revealOnScroll('#cta [data-reveal]', { stagger: 0.1 });

    // ----- FOOTER -----
    revealOnScroll('footer [data-reveal]', { stagger: 0.06 });

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  });

  // Reduced motion: revela todo de una
  mm.add(breakpoints.reducedMotion, () => {
    qsa('[data-reveal], [data-pillar], [data-offer-card]').forEach((el) => {
      gsap.set(el, { opacity: 1, y: 0 });
    });
  });
}

function revealOnScroll(selector, { stagger = 0.1 } = {}) {
  const elements = qsa(selector);
  if (!elements.length) return;

  gsap.set(elements, { y: 24, opacity: 0 });

  // Agrupar por sección padre para staggered reveal por grupo
  const groups = new Map();
  elements.forEach((el) => {
    const section = el.closest('section, footer') || document.body;
    if (!groups.has(section)) groups.set(section, []);
    groups.get(section).push(el);
  });

  groups.forEach((group, section) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(group, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger,
          ease: 'power3.out',
        });
      },
    });
  });
}
