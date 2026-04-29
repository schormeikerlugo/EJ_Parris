/**
 * FAQ — cream section with native <details>/<summary> and accessible disclosure.
 * Source data: src/data/faq.json
 */
import styles from './faq.module.css';
import faqData from '@/data/faq.json';
import { qs, create } from '@/utils/dom.js';

export function initFaq() {
  const section = qs('#faq');
  if (!section) return;

  section.classList.add(styles.root);

  const inner = qs('[data-faq-inner]', section);
  if (inner) inner.classList.add(styles.inner);

  // Intro
  const intro = qs('[data-faq-intro]', section);
  if (intro) {
    intro.classList.add(styles.intro);

    const eyebrow = create('span', { className: styles.eyebrow });
    eyebrow.textContent = faqData.eyebrow;
    eyebrow.dataset.reveal = '';

    const headline = create('h2', {
      className: styles.headline,
      attrs: { id: 'faq-headline' },
    });
    headline.textContent = faqData.headline;
    headline.dataset.reveal = '';

    const lead = create('p', { className: styles.lead });
    lead.textContent = faqData.lead;
    lead.dataset.reveal = '';

    intro.appendChild(eyebrow);
    intro.appendChild(headline);
    intro.appendChild(lead);
  }

  // List
  const list = qs('[data-faq-list]', section);
  if (!list) return;
  list.classList.add(styles.list);

  faqData.items.forEach((item, idx) => {
    const details = create('details', {
      className: styles.item,
      attrs: { 'data-reveal': '' },
    });
    if (idx === 0) details.open = true;

    const summary = create('summary', { className: styles.summary });

    const text = create('span');
    text.textContent = item.q;
    summary.appendChild(text);

    const icon = create('span', {
      className: styles.icon,
      attrs: { 'aria-hidden': 'true' },
    });
    summary.appendChild(icon);

    const panel = create('p', { className: styles.panel });
    panel.textContent = item.a;

    details.appendChild(summary);
    details.appendChild(panel);
    list.appendChild(details);
  });
}
