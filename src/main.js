/**
 * EJ Parris — Coach POW
 * Entry point: imports CSS globales, registra GSAP, monta secciones, dispara animaciones.
 */

// 1. Globales — orden importa para la cascada
import './styles/tokens.css';
import './styles/reset.css';
import './styles/typography.css';
import './styles/base.css';
import './styles/globals.css';
import './styles/mobile-overrides.css';

// 2. GSAP setup
import './animations/registerGsap.js';

// 3. Components & Modules
import { initHeader } from './components/header.js';
import { initFooter } from './components/footer.js';
import { initButtons } from './components/button.js';
import { initApplicationForm } from './components/applicationForm.js';

import { initNav } from './modules/nav.js';
import { initHero } from './modules/hero.js';
import { initAbout } from './modules/about.js';
import { initMethod } from './modules/method.js';
import { initReceipts } from './modules/receipts.js';
import { initApproach } from './modules/approach.js';
import { initClients } from './modules/clients.js';
import { initGallery } from './modules/gallery.js';
import { initVoiceBand } from './modules/voiceBand.js';
import { initOffers } from './modules/offers.js';
import { initTimeline } from './modules/timeline.js';
import { initFaq } from './modules/faq.js';
import { initClosingCta } from './modules/closingCta.js';

// 4. Animations
import { initHeroAnimations } from './animations/heroAnimations.js';
import { initScrollAnimations } from './animations/scrollAnimations.js';
import { initTimelineRail } from './animations/timelineRail.js';

import { ready } from './utils/dom.js';

ready(() => {
  // ---------- Mount sections (DOM transformations) ----------
  initHeader();
  initNav();

  initHero();
  initAbout();
  initReceipts();
  initApproach();
  initClients();
  initGallery();
  initVoiceBand();
  initOffers();
  initTimeline();
  initMethod();
  initFaq();
  initClosingCta();
  initFooter();

  // ---------- Apply button styles after sections render their CTAs ----------
  initButtons();

  // ---------- Application form modal (1-on-1 EmailJS) ----------
  initApplicationForm();

  // ---------- Animations ----------
  initHeroAnimations();
  initScrollAnimations();
  initTimelineRail();

  // Marca cuerpo como listo (útil para CSS que necesite delay post-mount)
  document.body.classList.add('is-ready');
});
