import { gsap } from 'gsap';

/**
 * countUp — anima un número desde 0 hasta el valor target usando GSAP.
 * @param {HTMLElement} el
 * @param {number|string} target - número o string especial (ej. "∞")
 * @param {Object} options
 * @param {number} options.duration
 * @param {string} options.suffix
 * @param {string} options.prefix
 * @param {boolean} options.formatThousands
 */
export function countUp(el, target, options = {}) {
  if (!el) return;

  const {
    duration = 1.6,
    suffix = '',
    prefix = '',
    formatThousands = false,
    delay = 0,
    ease = 'power2.out',
  } = options;

  // Si el target no es numérico (ej. "∞"), solo lo escribimos directo con un fade.
  if (typeof target === 'string' && Number.isNaN(Number(target))) {
    el.textContent = `${prefix}${target}${suffix}`;
    return;
  }

  const numericTarget = Number(target);
  const counter = { val: 0 };

  gsap.to(counter, {
    val: numericTarget,
    duration,
    delay,
    ease,
    onUpdate: () => {
      const current = Math.round(counter.val);
      const formatted = formatThousands
        ? current.toLocaleString('en-US')
        : String(current);
      el.textContent = `${prefix}${formatted}${suffix}`;
    },
  });
}
