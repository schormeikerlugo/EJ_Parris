/**
 * Hero — replica de la referencia UI.
 * Aplica clases scoped a estructura HTML pre-renderizada.
 */
import styles from './hero.module.css';
import { qs, qsa } from '@/utils/dom.js';

export function initHero() {
  const hero = qs('#hero');
  if (!hero) return;

  hero.classList.add(styles.root);

  qs('[data-hero-inner]', hero)?.classList.add(styles.inner);
  qs('[data-hero-content]', hero)?.classList.add(styles.content);

  qs('[data-hero-headline-block]', hero)?.classList.add(styles.headline);
  qsa('[data-hero-headline]', hero).forEach((line) => {
    line.classList.add(styles.headlineLine);
    if (line.dataset.heroLine === 'ej') line.classList.add(styles.lineEj);
    if (line.dataset.heroLine === 'parris') line.classList.add(styles.lineParris);
  });

  qs('[data-hero-tagline]', hero)?.classList.add(styles.tagline);
  qs('[data-hero-sub]', hero)?.classList.add(styles.subheadline);
  qs('[data-hero-cta-wrap]', hero)?.classList.add(styles.ctaWrap);

  qs('[data-hero-portrait-wrap]', hero)?.classList.add(styles.portraitWrap);
  qs('[data-hero-circles]', hero)?.classList.add(styles.circles);
  qs('[data-hero-portrait]', hero)?.classList.add(styles.portrait);

  qs('[data-hero-est]', hero)?.classList.add(styles.estLabel);

  // HUD corners
  const tl = qs('[data-hud="tl"]', hero);
  const tr = qs('[data-hud="tr"]', hero);
  const bl = qs('[data-hud="bl"]', hero);
  const br = qs('[data-hud="br"]', hero);
  [tl, tr, bl, br].forEach((el) => el?.classList.add(styles.hudCorner));
  tl?.classList.add(styles.hudCornerTopLeft);
  tr?.classList.add(styles.hudCornerTopRight);
  bl?.classList.add(styles.hudCornerBottomLeft);
  br?.classList.add(styles.hudCornerBottomRight);

  // HUD side dots
  const dotsLeft = qs('[data-hud-dots="left"]', hero);
  const dotsRight = qs('[data-hud-dots="right"]', hero);
  dotsLeft?.classList.add(styles.hudDots, styles.hudDotsLeft);
  dotsRight?.classList.add(styles.hudDots, styles.hudDotsRight);

  // Pillars
  qs('[data-hero-pillars]', hero)?.classList.add(styles.pillars);
  qs('[data-pillars-grid]', hero)?.classList.add(styles.pillarsGrid);
  qsa('[data-hero-pillar]', hero).forEach((p) => p.classList.add(styles.pillar));
  qsa('[data-hero-pillar-icon]', hero).forEach((p) => p.classList.add(styles.pillarIcon));
  qsa('[data-hero-pillar-text]', hero).forEach((p) => p.classList.add(styles.pillarText));
}
