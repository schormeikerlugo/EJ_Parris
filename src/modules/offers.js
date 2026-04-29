import styles from './offers.module.css';
import { qs } from '@/utils/dom.js';
import { renderOffers } from '@/components/offerCard.js';

export function initOffers() {
  const section = qs('#offers');
  if (!section) return;

  section.classList.add(styles.root);
  qs('[data-offers-intro]', section)?.classList.add(styles.intro);
  qs('[data-offers-eyebrow]', section)?.classList.add(styles.eyebrow);
  qs('[data-offers-headline]', section)?.classList.add(styles.headline);
  qs('[data-offers-lead]', section)?.classList.add(styles.lead);

  const grid = qs('[data-offers-grid]', section);
  if (grid) {
    grid.classList.add(styles.grid);
    renderOffers(grid);
  }
}
