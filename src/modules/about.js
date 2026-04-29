import styles from './about.module.css';
import { qs, qsa } from '@/utils/dom.js';

export function initAbout() {
  const section = qs('#about');
  if (!section) return;

  section.classList.add(styles.root);

  qs('[data-about-inner]', section)?.classList.add(styles.inner);

  const media = qs('[data-about-media]', section);
  if (media) {
    media.classList.add(styles.media);
    qs('[data-about-image]', media)?.classList.add(styles.image);
    qs('[data-about-caption]', media)?.classList.add(styles.mediaCaption);
    qsa('[data-about-corner]', media).forEach((el) => el.classList.add(styles.cornerTick));
  }

  const card = qs('[data-about-card]', section);
  if (card) {
    card.classList.add(styles.card);
    qs('[data-about-eyebrow]', card)?.classList.add(styles.eyebrow);
    qs('[data-about-headline]', card)?.classList.add(styles.headline);
    qs('[data-about-divider]', card)?.classList.add(styles.divider);
    qs('[data-about-lead]', card)?.classList.add(styles.lead);
    qs('[data-about-body]', card)?.classList.add(styles.body);

    const highlights = qs('[data-about-highlights]', card);
    if (highlights) {
      highlights.classList.add(styles.highlights);
      qsa('[data-about-highlight]', highlights).forEach((el) =>
        el.classList.add(styles.highlight),
      );
    }
  }
}
