import styles from './offerCard.module.css';
import offersData from '@/data/offers.json';
import { create } from '@/utils/dom.js';

const IMG_BASE = '/images/offers';

function buildPicture(slug, alt) {
  const picture = create('picture');

  const sourceWebp = create('source');
  sourceWebp.type = 'image/webp';
  sourceWebp.srcset = `${IMG_BASE}/${slug}@sm.webp 480w, ${IMG_BASE}/${slug}.webp 800w, ${IMG_BASE}/${slug}@2x.webp 1400w`;
  sourceWebp.sizes = '(min-width: 1200px) 33vw, (min-width: 768px) 50vw, 100vw';

  const sourceJpg = create('source');
  sourceJpg.type = 'image/jpeg';
  sourceJpg.srcset = `${IMG_BASE}/${slug}@sm.jpg 480w, ${IMG_BASE}/${slug}.jpg 800w, ${IMG_BASE}/${slug}@2x.jpg 1400w`;
  sourceJpg.sizes = '(min-width: 1200px) 33vw, (min-width: 768px) 50vw, 100vw';

  const img = create('img');
  img.src = `${IMG_BASE}/${slug}.jpg`;
  img.alt = alt;
  img.loading = 'lazy';
  img.decoding = 'async';

  picture.appendChild(sourceWebp);
  picture.appendChild(sourceJpg);
  picture.appendChild(img);
  return picture;
}

export function renderOffers(mountEl) {
  if (!mountEl) return;

  offersData.forEach((offer) => {
    const card = create('article', {
      className: styles.card,
      attrs: { 'data-offer-card': '', 'data-offer-id': offer.id },
    });

    // Media (figure with corners)
    if (offer.image) {
      const media = create('figure', { className: styles.media });
      media.appendChild(buildPicture(offer.image, offer.imageAlt || offer.title));

      ['tl', 'tr', 'bl', 'br'].forEach((pos) => {
        const c = create('span', {
          className: styles.corner,
          attrs: { 'aria-hidden': 'true' },
        });
        c.dataset.pos = pos;
        media.appendChild(c);
      });

      card.appendChild(media);
    }

    // Content wrapper
    const content = create('div', { className: styles.content });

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

    content.appendChild(tag);
    content.appendChild(title);
    content.appendChild(body);
    content.appendChild(details);
    content.appendChild(cta);
    content.appendChild(actionWrapper);

    card.appendChild(content);
    mountEl.appendChild(card);
  });
}
