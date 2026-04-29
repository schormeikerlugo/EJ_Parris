import styles from './offerCard.module.css';
import offersData from '@/data/offers.json';
import { create } from '@/utils/dom.js';

export function renderOffers(mountEl) {
  if (!mountEl) return;

  offersData.forEach((offer) => {
    const card = create('article', {
      className: styles.card,
      attrs: { 'data-offer-card': '', 'data-offer-id': offer.id },
    });

    const tag = create('span', { className: styles.tag });
    tag.textContent = offer.tag;

    const title = create('h3', { className: styles.title });
    title.textContent = offer.title;

    const body = create('p', { className: styles.body });
    body.textContent = offer.body;

    const details = create('p', { className: styles.details });
    details.textContent = offer.details;

    const cta = create('p', { className: styles.cta });
    cta.textContent = `→ ${offer.cta}`;

    // Action button
    const actionWrapper = create('div', { className: styles.action });
    let action;
    if (offer.ctaType === 'form') {
      action = create('button', {
        attrs: {
          type: 'button',
          'data-btn': 'primary',
          'data-btn-arrow': 'true',
          'data-open-application': '',
        },
      });
      action.textContent = offer.ctaLabel;
    } else {
      action = create('a', {
        attrs: {
          href: offer.ctaHref,
          'data-btn': 'secondary',
          'data-btn-arrow': 'true',
        },
      });
      action.textContent = offer.ctaLabel;
    }
    actionWrapper.appendChild(action);

    card.appendChild(tag);
    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(details);
    card.appendChild(cta);
    card.appendChild(actionWrapper);

    mountEl.appendChild(card);
  });
}
