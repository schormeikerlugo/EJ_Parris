/**
 * lazyLoad — IntersectionObserver para imágenes con data-src.
 * Marca con clase `is-loaded` cuando termina la carga.
 */

export function lazyLoadImages(scope = document) {
  const images = scope.querySelectorAll('img[data-src]');
  if (!images.length || !('IntersectionObserver' in window)) {
    // Fallback: cargar todo de una
    images.forEach(swapSrc);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          swapSrc(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '200px 0px', threshold: 0.01 }
  );

  images.forEach((img) => observer.observe(img));
}

function swapSrc(img) {
  const src = img.dataset.src;
  const srcset = img.dataset.srcset;
  if (src) img.src = src;
  if (srcset) img.srcset = srcset;
  img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
  img.removeAttribute('data-src');
  img.removeAttribute('data-srcset');
}
