/**
 * Clients — "Trusted by" sección cream con 4 categorías de clientes.
 */
import styles from './clients.module.css';
import clientsData from '@/data/clients.json';
import { qs, create } from '@/utils/dom.js';

export function initClients() {
  const section = qs('#clients');
  if (!section) return;

  section.classList.add(styles.root);

  // Intro
  const intro = qs('[data-clients-intro]', section);
  if (intro) {
    intro.classList.add(styles.intro);

    const eyebrow = create('span', { className: styles.eyebrow });
    eyebrow.textContent = clientsData.eyebrow;
    eyebrow.dataset.reveal = '';

    const headline = create('h2', { className: styles.headline });
    headline.textContent = clientsData.headline;
    headline.dataset.reveal = '';

    const lead = create('p', { className: styles.lead });
    lead.textContent = clientsData.lead;
    lead.dataset.reveal = '';

    intro.appendChild(eyebrow);
    intro.appendChild(headline);
    intro.appendChild(lead);
  }

  // Grid
  const grid = qs('[data-clients-grid]', section);
  if (grid) {
    grid.classList.add(styles.grid);

    clientsData.categories.forEach((cat) => {
      const item = create('article', {
        className: styles.item,
        attrs: { 'data-reveal': '' },
      });

      const tag = create('span', { className: styles.tag });
      tag.textContent = cat.tag;

      const title = create('h3', { className: styles.title });
      title.textContent = cat.title;

      const body = create('p', { className: styles.body });
      body.textContent = cat.body;

      item.appendChild(tag);
      item.appendChild(title);
      item.appendChild(body);
      grid.appendChild(item);
    });
  }
}
