/**
 * StatBar — renderiza los 4 KPIs del hero usando data/stats.json.
 */
import styles from './statBar.module.css';
import statsData from '@/data/stats.json';
import { create } from '@/utils/dom.js';

export function renderStatBar(mountEl) {
  if (!mountEl) return;
  mountEl.classList.add(styles.root);
  mountEl.setAttribute('role', 'list');

  statsData.forEach((stat) => {
    const item = create('div', {
      className: styles.item,
      attrs: { 'data-stat': '', role: 'listitem' },
    });

    const valueEl = create('span', {
      className: styles.value,
      attrs: {
        'data-stat-value': '',
        'data-value': String(stat.value),
        'data-suffix': stat.suffix || '',
      },
    });
    valueEl.textContent = '0';

    const labelEl = create('span', { className: styles.label });
    labelEl.textContent = stat.label;

    item.appendChild(valueEl);
    item.appendChild(labelEl);
    mountEl.appendChild(item);
  });
}
