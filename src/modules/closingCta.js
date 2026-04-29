import styles from './closingCta.module.css';
import { qs } from '@/utils/dom.js';

export function initClosingCta() {
  const section = qs('#cta');
  if (!section) return;

  section.classList.add(styles.root);
  qs('[data-cta-inner]', section)?.classList.add(styles.inner);
  qs('[data-cta-headline]', section)?.classList.add(styles.headline);
  qs('[data-cta-body]', section)?.classList.add(styles.body);
  qs('[data-cta-actions]', section)?.classList.add(styles.actions);
}
