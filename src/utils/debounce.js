/**
 * debounce — retrasa la ejecución de fn hasta que pase `wait` ms sin llamadas.
 */
export function debounce(fn, wait = 200) {
  let timer;
  return function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

/**
 * throttle — limita la frecuencia de fn a una vez cada `limit` ms.
 */
export function throttle(fn, limit = 100) {
  let inThrottle = false;
  return function throttled(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}
