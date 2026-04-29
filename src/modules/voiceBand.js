/**
 * VoiceBand — black interlude poster.
 * Brand declaration extracted from §7 Voice Rules of content.md.
 * Animated reveal handled by global [data-reveal] / scrollAnimations pipeline.
 */
import styles from './voiceBand.module.css';
import { qs, qsa } from '@/utils/dom.js';

export function initVoiceBand() {
  const section = qs('#voice');
  if (!section) return;

  section.classList.add(styles.root);

  qs('[data-voice-bgword]', section)?.classList.add(styles.bgWord);
  qs('[data-voice-inner]', section)?.classList.add(styles.inner);
  qs('[data-voice-eyebrow]', section)?.classList.add(styles.eyebrow);
  qs('[data-voice-caption]', section)?.classList.add(styles.caption);

  qsa('[data-voice-line]', section).forEach((el) => {
    el.classList.add(styles.line);
    const variant = el.dataset.voiceLine;
    if (variant === 'strike') el.classList.add(styles.lineStrike);
    else if (variant === 'active') el.classList.add(styles.lineActive);
  });
}
