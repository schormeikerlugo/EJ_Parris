/**
 * Gallery — black section, asymmetric magazine-style grid + lightbox.
 * Source data: src/data/gallery.json
 * Source images: /images/gallery/{slug}{,@2x,@sm}.{webp,jpg}
 */
import styles from './gallery.module.css';
import galleryData from '@/data/gallery.json';
import { qs, qsa, create } from '@/utils/dom.js';

const IMG_BASE = '/images/gallery';

function makePicture(slug, alt, eager = false) {
  const picture = create('picture');

  const sourceWebp = create('source');
  sourceWebp.type = 'image/webp';
  sourceWebp.srcset = `${IMG_BASE}/${slug}@sm.webp 480w, ${IMG_BASE}/${slug}.webp 900w, ${IMG_BASE}/${slug}@2x.webp 1600w`;
  sourceWebp.sizes = '(min-width: 1200px) 50vw, (min-width: 768px) 60vw, 100vw';

  const sourceJpg = create('source');
  sourceJpg.type = 'image/jpeg';
  sourceJpg.srcset = `${IMG_BASE}/${slug}@sm.jpg 480w, ${IMG_BASE}/${slug}.jpg 900w, ${IMG_BASE}/${slug}@2x.jpg 1600w`;
  sourceJpg.sizes = '(min-width: 1200px) 50vw, (min-width: 768px) 60vw, 100vw';

  const img = create('img');
  img.src = `${IMG_BASE}/${slug}.jpg`;
  img.alt = alt;
  img.loading = eager ? 'eager' : 'lazy';
  img.decoding = 'async';

  picture.appendChild(sourceWebp);
  picture.appendChild(sourceJpg);
  picture.appendChild(img);
  return picture;
}

export function initGallery() {
  const section = qs('#gallery');
  if (!section) return;

  section.classList.add(styles.root);

  // Intro
  const intro = qs('[data-gallery-intro]', section);
  if (intro) {
    intro.classList.add(styles.intro);

    const eyebrow = create('span', { className: styles.eyebrow });
    eyebrow.textContent = galleryData.eyebrow;
    eyebrow.dataset.reveal = '';

    const headline = create('h2', {
      className: styles.headline,
      attrs: { id: 'gallery-headline' },
    });
    headline.textContent = galleryData.headline;
    headline.dataset.reveal = '';

    const lead = create('p', { className: styles.lead });
    lead.textContent = galleryData.lead;
    lead.dataset.reveal = '';

    intro.appendChild(eyebrow);
    intro.appendChild(headline);
    intro.appendChild(lead);
  }

  // Grid
  const grid = qs('[data-gallery-grid]', section);
  if (!grid) return;
  grid.classList.add(styles.grid);

  galleryData.items.forEach((item, idx) => {
    const figure = create('figure', {
      className: styles.item,
      attrs: {
        'data-reveal': '',
        role: 'button',
        tabindex: '0',
        'aria-label': `Open image — ${item.title}`,
      },
    });
    figure.dataset.galleryItem = String(idx);

    figure.appendChild(makePicture(item.slug, item.alt, idx === 0));

    // HUD corners
    ['tl', 'tr', 'bl', 'br'].forEach((pos) => {
      const c = create('span', {
        className: styles.corner,
        attrs: { 'aria-hidden': 'true' },
      });
      c.dataset.pos = pos;
      figure.appendChild(c);
    });

    // Caption
    const caption = create('figcaption', { className: styles.caption });

    const tag = create('span', { className: styles.tag });
    tag.textContent = item.tag;
    caption.appendChild(tag);

    const title = create('h3', { className: styles.title });
    title.textContent = item.title;
    caption.appendChild(title);

    figure.appendChild(caption);
    grid.appendChild(figure);
  });

  // ---------- Lightbox ----------
  setupLightbox(section, galleryData.items);
}

function setupLightbox(section, items) {
  // Build lightbox DOM
  const lb = create('div', {
    className: styles.lightbox,
    attrs: {
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': 'Image viewer',
      'aria-hidden': 'true',
    },
  });

  const stage = create('div', { className: styles.lightboxStage });
  const img = create('img', { className: styles.lightboxImage });
  img.alt = '';

  const meta = create('div', { className: styles.lightboxMeta });
  const metaTag = create('span', { className: styles.tag });
  const metaTitle = create('h4');
  meta.appendChild(metaTag);
  meta.appendChild(metaTitle);

  const btnPrev = create('button', {
    className: `${styles.lightboxBtn} ${styles.lightboxPrev}`,
    attrs: { type: 'button', 'aria-label': 'Previous image' },
  });
  btnPrev.innerHTML = '&larr;';

  const btnNext = create('button', {
    className: `${styles.lightboxBtn} ${styles.lightboxNext}`,
    attrs: { type: 'button', 'aria-label': 'Next image' },
  });
  btnNext.innerHTML = '&rarr;';

  const btnClose = create('button', {
    className: styles.lightboxClose,
    attrs: { type: 'button', 'aria-label': 'Close viewer' },
  });
  btnClose.innerHTML = '&times;';

  stage.appendChild(img);
  stage.appendChild(meta);
  lb.appendChild(stage);
  lb.appendChild(btnPrev);
  lb.appendChild(btnNext);
  lb.appendChild(btnClose);
  section.appendChild(lb);

  let currentIndex = 0;

  function setSlide(idx) {
    const total = items.length;
    currentIndex = ((idx % total) + total) % total;
    const it = items[currentIndex];
    img.src = `${IMG_BASE}/${it.slug}@2x.jpg`;
    img.alt = it.alt;
    metaTag.textContent = it.tag;
    metaTitle.textContent = it.title;
  }

  function open(idx) {
    setSlide(idx);
    lb.classList.add(styles.lightboxOpen);
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    btnClose.focus();
  }

  function close() {
    lb.classList.remove(styles.lightboxOpen);
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Wire up tile clicks/keys
  qsa('[data-gallery-item]', section).forEach((tile) => {
    tile.addEventListener('click', () => open(Number(tile.dataset.galleryItem)));
    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(Number(tile.dataset.galleryItem));
      }
    });
  });

  btnPrev.addEventListener('click', () => setSlide(currentIndex - 1));
  btnNext.addEventListener('click', () => setSlide(currentIndex + 1));
  btnClose.addEventListener('click', close);

  lb.addEventListener('click', (e) => {
    if (e.target === lb) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains(styles.lightboxOpen)) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') setSlide(currentIndex - 1);
    else if (e.key === 'ArrowRight') setSlide(currentIndex + 1);
  });
}
