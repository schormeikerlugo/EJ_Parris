/**
 * timelineRail — Sección "The Receipts" con dos comportamientos:
 *  - Desktop: rail horizontal pinned con scrub.
 *  - Mobile/Tablet: stack vertical con reveal individual.
 */
import { gsap, ScrollTrigger } from './registerGsap.js';
import { mm, breakpoints } from './matchMedia.js';
import { qs, qsa } from '@/utils/dom.js';

export function initTimelineRail() {
  const section = qs('#timeline');
  const rail = qs('[data-timeline-rail]');
  const track = qs('[data-timeline-track]');
  const items = qsa('[data-timeline-item]');

  if (!section || !rail || !track || !items.length) return;

  // ---------- Desktop: pin + horizontal scrub ----------
  mm.add(`${breakpoints.desktop} and ${breakpoints.motionOk}`, () => {
    const getScrollDistance = () => track.scrollWidth - rail.clientWidth;

    const tween = gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 0.6,
        end: () => `+=${getScrollDistance()}`,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    // Items reveal individuales sincronizados con scroll horizontal
    items.forEach((item) => {
      gsap.from(item, {
        opacity: 0,
        y: 40,
        duration: 0.5,
        scrollTrigger: {
          trigger: item,
          containerAnimation: tween,
          start: 'left 80%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => {
      tween.kill();
    };
  });

  // ---------- Mobile / Tablet: stack vertical ----------
  mm.add(`(max-width: 1023px) and ${breakpoints.motionOk}`, () => {
    gsap.set(items, { opacity: 0, x: -30 });

    items.forEach((item, idx) => {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(item, {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'power3.out',
            delay: idx * 0.05,
          });
        },
      });
    });
  });

  // ---------- Reduced motion ----------
  mm.add(breakpoints.reducedMotion, () => {
    gsap.set(items, { opacity: 1, x: 0, y: 0 });
    gsap.set(track, { x: 0 });
  });
}
