/**
 * registerGsap — registra plugins de GSAP gratuitos.
 * Importar este archivo UNA vez al arranque desde main.js.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, Flip);

// Defaults globales
gsap.defaults({
  ease: 'power2.out',
  duration: 0.8,
});

// Refrescar ScrollTrigger cuando carga la fuente custom (evita cálculos desfasados)
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    ScrollTrigger.refresh();
  });
}

export { gsap, ScrollTrigger, Flip };
