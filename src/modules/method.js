import styles from './method.module.css';
import { qs } from '@/utils/dom.js';
import { renderPillars } from '@/components/pillarCard.js';

export function initMethod() {
  const section = qs('#method');
  if (!section) return;

  section.classList.add(styles.root);
  qs('[data-method-intro]', section)?.classList.add(styles.intro);
  qs('[data-method-eyebrow]', section)?.classList.add(styles.eyebrow);
  qs('[data-method-headline]', section)?.classList.add(styles.headline);
  qs('[data-method-lead]', section)?.classList.add(styles.lead);

  const grid = qs('[data-method-grid]', section);
  if (grid) {
    grid.classList.add(styles.grid);
    renderPillars(grid);
  }
}
