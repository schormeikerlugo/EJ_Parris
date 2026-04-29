import styles from './timelineItem.module.css';
import timelineData from '@/data/timeline.json';
import { create } from '@/utils/dom.js';

export function renderTimeline(mountEl) {
  if (!mountEl) return;

  timelineData.forEach((entry) => {
    const item = create('article', {
      className: styles.item,
      attrs: { 'data-timeline-item': '' },
    });

    const dot = create('span', {
      className: styles.dot,
      attrs: { 'aria-hidden': 'true' },
    });

    const year = create('span', { className: styles.year });
    year.textContent = entry.year;

    const milestone = create('p', { className: styles.milestone });
    milestone.textContent = entry.milestone;

    item.appendChild(dot);
    item.appendChild(year);
    item.appendChild(milestone);
    mountEl.appendChild(item);
  });
}
