import styles from './timeline.module.css';
import { qs } from '@/utils/dom.js';
import { renderTimeline } from '@/components/timelineItem.js';

export function initTimeline() {
  const section = qs('#timeline');
  if (!section) return;

  section.classList.add(styles.root);

  // Background image layer
  qs('[data-timeline-bg]', section)?.classList.add(styles.bg);
  qs('[data-timeline-overlay]', section)?.classList.add(styles.bgOverlay);
  qs('[data-timeline-content]', section)?.classList.add(styles.content);

  qs('[data-timeline-intro]', section)?.classList.add(styles.intro);
  qs('[data-timeline-eyebrow]', section)?.classList.add(styles.eyebrow);
  qs('[data-timeline-headline]', section)?.classList.add(styles.headline);

  const rail = qs('[data-timeline-rail]', section);
  if (rail) rail.classList.add(styles.rail);

  const track = qs('[data-timeline-track]', section);
  if (track) {
    track.classList.add(styles.track);
    renderTimeline(track);
  }
}
