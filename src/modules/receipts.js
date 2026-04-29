/**
 * Receipts — sección con KPIs numéricos sobre fondo black.
 */
import styles from './receipts.module.css';
import receiptsData from '@/data/receipts.json';
import { qs, create } from '@/utils/dom.js';

export function initReceipts() {
  const section = qs('#receipts');
  if (!section) return;

  section.classList.add(styles.root);

  // Background image layer (video preserved in /public/videos for future use)
  qs('[data-receipts-bg]', section)?.classList.add(styles.bg);
  qs('[data-receipts-overlay]', section)?.classList.add(styles.bgOverlay);
  qs('[data-receipts-content]', section)?.classList.add(styles.content);

  qs('[data-receipts-intro]', section)?.classList.add(styles.intro);
  qs('[data-receipts-eyebrow]', section)?.classList.add(styles.eyebrow);
  qs('[data-receipts-headline]', section)?.classList.add(styles.headline);

  const grid = qs('[data-receipts-grid]', section);
  if (!grid) return;

  grid.classList.add(styles.grid);

  receiptsData.forEach((item) => {
    const itemEl = create('div', {
      className: styles.item,
      attrs: { 'data-receipts-item': '', 'data-reveal': '' },
    });

    const valueEl = create('span', {
      className: styles.value,
      attrs: {
        'data-stat-value': '',
        'data-value': String(item.value),
        'data-suffix': item.suffix || '',
      },
    });
    valueEl.textContent = '0';

    const labelEl = create('span', { className: styles.label });
    labelEl.textContent = item.label;

    const sublabelEl = create('span', { className: styles.sublabel });
    sublabelEl.textContent = item.sublabel;

    itemEl.appendChild(valueEl);
    itemEl.appendChild(labelEl);
    itemEl.appendChild(sublabelEl);
    grid.appendChild(itemEl);
  });
}
