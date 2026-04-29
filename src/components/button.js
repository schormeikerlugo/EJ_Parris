/**
 * Button component — aplica clases scoped a <button> o <a> existentes.
 * Variantes: primary, secondary, ghost, outlineGold, dark.
 */
import styles from './button.module.css';
import { qsa } from '@/utils/dom.js';

export function initButtons() {
  qsa('[data-btn]').forEach((el) => applyVariant(el));
}

function applyVariant(el) {
  el.classList.add(styles.btn);

  const variant = el.dataset.btn || 'primary';
  if (styles[variant]) el.classList.add(styles[variant]);

  const size = el.dataset.btnSize;
  if (size === 'sm') el.classList.add(styles.sizeSm);
  if (size === 'lg') el.classList.add(styles.sizeLg);

  // Add arrow span if data-btn-arrow="true" and not already present
  if (el.dataset.btnArrow === 'true' && !el.querySelector(`.${styles.arrow}`)) {
    const arrow = document.createElement('span');
    arrow.className = styles.arrow;
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    el.appendChild(arrow);
  }
}

export { styles as buttonStyles };
