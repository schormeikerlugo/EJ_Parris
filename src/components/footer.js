import styles from './footer.module.css';
import { qs, qsa } from '@/utils/dom.js';

export function initFooter() {
  const footer = qs('[data-footer]');
  if (!footer) return;

  footer.classList.add(styles.root);
  qs('[data-footer-inner]', footer)?.classList.add(styles.inner);
  qs('[data-footer-brand]', footer)?.classList.add(styles.brand);
  qs('[data-footer-logo]', footer)?.classList.add(styles.logo);
  qs('[data-footer-tagline]', footer)?.classList.add(styles.tagline);
  qs('[data-footer-description]', footer)?.classList.add(styles.description);
  qs('[data-footer-links]', footer)?.classList.add(styles.links);
  qsa('[data-footer-link]', footer).forEach((l) => l.classList.add(styles.link));

  // Social block
  qs('[data-footer-social]', footer)?.classList.add(styles.social);
  qs('[data-footer-social-label]', footer)?.classList.add(styles.socialLabel);
  qsa('[data-footer-social-link]', footer).forEach((l) =>
    l.classList.add(styles.socialLink),
  );

  qs('[data-footer-bottom]', footer)?.classList.add(styles.bottom);
  qs('[data-footer-copy]', footer)?.classList.add(styles.copy);

  // Año dinámico
  const yearEl = qs('[data-footer-year]', footer);
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}
