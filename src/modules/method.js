/**
 * Method (deep) — editorial zigzag of 3 pillars.
 * Reuses gallery-optimized images for media columns.
 */
import styles from './method.module.css';
import pillarsData from '@/data/pillars.json';
import { qs, create } from '@/utils/dom.js';

const IMG_BASE = '/images/gallery';

function buildPicture(slug, alt) {
  const picture = create('picture');

  const sourceWebp = create('source');
  sourceWebp.type = 'image/webp';
  sourceWebp.srcset = `${IMG_BASE}/${slug}@sm.webp 480w, ${IMG_BASE}/${slug}.webp 900w, ${IMG_BASE}/${slug}@2x.webp 1600w`;
  sourceWebp.sizes = '(min-width: 1200px) 50vw, (min-width: 900px) 50vw, 100vw';

  const sourceJpg = create('source');
  sourceJpg.type = 'image/jpeg';
  sourceJpg.srcset = `${IMG_BASE}/${slug}@sm.jpg 480w, ${IMG_BASE}/${slug}.jpg 900w, ${IMG_BASE}/${slug}@2x.jpg 1600w`;
  sourceJpg.sizes = '(min-width: 1200px) 50vw, (min-width: 900px) 50vw, 100vw';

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

export function initMethod() {
  const section = qs('#method');
  if (!section) return;

  section.classList.add(styles.root);
  qs('[data-method-intro]', section)?.classList.add(styles.intro);
  qs('[data-method-eyebrow]', section)?.classList.add(styles.eyebrow);
  qs('[data-method-headline]', section)?.classList.add(styles.headline);
  qs('[data-method-lead]', section)?.classList.add(styles.lead);

  const grid = qs('[data-method-grid]', section);
  if (!grid) return;
  grid.classList.add(styles.grid);

  pillarsData.forEach((pillar, idx) => {
    const side = idx % 2 === 0 ? 'left' : 'right';

    const block = create('article', {
      className: styles.pillar,
      attrs: { 'data-reveal': '', 'data-side': side },
    });

    // Text column
    const text = create('div', { className: styles.pillarText });

    const num = create('span', { className: styles.number });
    num.textContent = pillar.n;
    text.appendChild(num);

    const title = create('h3', { className: styles.title });
    title.textContent = pillar.title;
    text.appendChild(title);

    const body = create('p', { className: styles.body });
    body.textContent = pillar.body;
    text.appendChild(body);

    if (Array.isArray(pillar.bullets) && pillar.bullets.length) {
      const ul = create('ul', { className: styles.bullets });
      pillar.bullets.forEach((b) => {
        const li = create('li');
        li.textContent = b;
        ul.appendChild(li);
      });
      text.appendChild(ul);
    }

    // Media column
    const media = create('figure', { className: styles.media });
    if (pillar.objectPosition) {
      media.style.setProperty('--method-object-position', pillar.objectPosition);
    }
    media.appendChild(buildPicture(pillar.image, pillar.imageAlt || pillar.title));
    ['tl', 'tr', 'bl', 'br'].forEach((pos) => {
      const c = create('span', {
        className: styles.corner,
        attrs: { 'aria-hidden': 'true' },
      });
      c.dataset.pos = pos;
      media.appendChild(c);
    });

    block.appendChild(text);
    block.appendChild(media);
    grid.appendChild(block);
  });
}
