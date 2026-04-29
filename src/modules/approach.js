/**
 * Approach — sección cream con quote + 3 principios.
 */
import styles from './approach.module.css';
import approachData from '@/data/approach.json';
import { qs, create } from '@/utils/dom.js';

export function initApproach() {
  const section = qs('#approach');
  if (!section) return;

  section.classList.add(styles.root);
  qs('[data-approach-inner]', section)?.classList.add(styles.inner);

  // ----- Left column -----
  const left = qs('[data-approach-left]', section);
  if (left) {
    left.classList.add(styles.left);

    const eyebrow = create('span', { className: styles.eyebrow });
    eyebrow.textContent = approachData.eyebrow;
    eyebrow.dataset.reveal = '';

    const headline = create('h2', { className: styles.headline });
    headline.textContent = approachData.headline;
    headline.dataset.reveal = '';

    const quoteWrap = create('div', { className: styles.quoteWrap });
    quoteWrap.dataset.reveal = '';

    const quote = create('p', { className: styles.quote });
    quote.textContent = `"${approachData.quote}"`;

    const attribution = create('span', { className: styles.attribution });
    attribution.textContent = `— ${approachData.attribution}`;

    quoteWrap.appendChild(quote);
    quoteWrap.appendChild(attribution);

    left.appendChild(eyebrow);
    left.appendChild(headline);
    left.appendChild(quoteWrap);
  }

  // ----- Right column (principles) -----
  const right = qs('[data-approach-right]', section);
  if (right) {
    right.classList.add(styles.right);

    approachData.principles.forEach((principle) => {
      const item = create('div', {
        className: styles.principle,
        attrs: { 'data-reveal': '' },
      });

      const title = create('h3', { className: styles.principleTitle });
      title.textContent = principle.title;

      const body = create('p', { className: styles.principleBody });
      body.textContent = principle.body;

      item.appendChild(title);
      item.appendChild(body);
      right.appendChild(item);
    });
  }
}
