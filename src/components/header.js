/**
 * Header — aplica estilos scoped al header pre-renderizado en index.html.
 * Maneja: scroll-state, mobile menu toggle, active link en scroll.
 */
import styles from './header.module.css';
import { qs, qsa, on } from '@/utils/dom.js';

export function initHeader() {
  const header = qs('[data-header]');
  if (!header) return;

  const inner = qs('[data-header-inner]', header);
  const logo = qs('[data-logo]', header);
  const nav = qs('[data-nav]', header);
  const links = qsa('[data-nav-link]', header);
  const actions = qs('[data-header-actions]', header);
  const menuToggle = qs('[data-menu-toggle]', header);

  // Apply scoped classes
  header.classList.add(styles.root);
  if (inner) inner.classList.add(styles.inner);
  if (logo) logo.classList.add(styles.logo);
  if (nav) nav.classList.add(styles.nav);
  links.forEach((l) => l.classList.add(styles.link));
  if (actions) actions.classList.add(styles.actions);
  if (menuToggle) menuToggle.classList.add(styles.menuToggle);

  // ----- Scroll state -----
  let lastScroll = 0;
  on(window, 'scroll', () => {
    const y = window.scrollY;
    if (y > 50) header.classList.add(styles.scrolled);
    else header.classList.remove(styles.scrolled);
    lastScroll = y;
  });

  // ----- Mobile menu toggle -----
  if (menuToggle && nav) {
    on(menuToggle, 'click', () => {
      const isOpen = nav.classList.toggle(styles.navOpen);
      menuToggle.classList.toggle(styles.menuOpen, isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.classList.toggle('no-scroll', isOpen);
    });

    // Cerrar al hacer click en un link
    links.forEach((link) => {
      on(link, 'click', () => {
        nav.classList.remove(styles.navOpen);
        menuToggle.classList.remove(styles.menuOpen);
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  // ----- Active link on scroll (IntersectionObserver) -----
  const sections = links
    .map((l) => {
      const id = l.getAttribute('href');
      return id?.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const setActive = (id) => {
      links.forEach((l) => {
        const isActive = l.getAttribute('href') === `#${id}`;
        l.classList.toggle(styles.linkActive, isActive);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
  }
}

export { styles as headerStyles };
