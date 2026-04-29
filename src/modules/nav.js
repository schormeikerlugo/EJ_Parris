/**
 * Nav module — añade smooth scroll y scroll-margin a las secciones target.
 * (El header tiene su propia lógica en components/header.js)
 */
import styles from './nav.module.css';
import { qsa, on } from '@/utils/dom.js';

export function initNav() {
  // Aplicar scroll-margin-top a todas las secciones con id
  qsa('section[id], main[id], div[id^="hero"]').forEach((sec) => {
    sec.classList.add(styles.smoothScrollTarget);
  });

  // Smooth scroll para todos los links #anchor (extra robusto vs scroll-behavior CSS)
  qsa('a[href^="#"]').forEach((link) => {
    on(link, 'click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
      // Update URL hash sin saltar
      history.pushState(null, '', href);
    });
  });
}
