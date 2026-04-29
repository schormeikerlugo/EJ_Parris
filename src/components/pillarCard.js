import styles from './pillarCard.module.css';
import pillarsData from '@/data/pillars.json';
import { create } from '@/utils/dom.js';

export function renderPillars(mountEl) {
  if (!mountEl) return;

  pillarsData.forEach((pillar) => {
    const card = create('article', {
      className: styles.card,
      attrs: { 'data-pillar': '' },
    });

    const number = create('span', { className: styles.number });
    number.textContent = pillar.n;

    const title = create('h3', { className: styles.title });
    title.textContent = pillar.title;

    const body = create('p', { className: styles.body });
    body.textContent = pillar.body;

    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(body);
    mountEl.appendChild(card);
  });
}
