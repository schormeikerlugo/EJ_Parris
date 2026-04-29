/**
 * ApplicationForm — modal con formulario de aplicación 1-on-1.
 * Envío vía EmailJS (variables en .env).
 */
import emailjs from '@emailjs/browser';
import styles from './applicationForm.module.css';
import { initButtons } from './button.js';
import { qs, qsa, on, create } from '@/utils/dom.js';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

let overlay = null;
let modal = null;
let form = null;
let messageEl = null;

export function initApplicationForm() {
  // Inicializar EmailJS si tenemos clave pública
  if (PUBLIC_KEY) {
    emailjs.init({ publicKey: PUBLIC_KEY });
  }

  buildModal();

  // Bindings: cualquier botón con [data-open-application] abre el modal
  qsa('[data-open-application]').forEach((btn) => {
    on(btn, 'click', openModal);
  });

  // Tecla ESC cierra
  on(document, 'keydown', (e) => {
    if (e.key === 'Escape' && overlay?.classList.contains(styles.overlayOpen)) {
      closeModal();
    }
  });
}

function buildModal() {
  overlay = create('div', {
    className: styles.overlay,
    attrs: { 'data-application-overlay': '', role: 'dialog', 'aria-modal': 'true', 'aria-hidden': 'true' },
  });

  modal = create('div', { className: styles.modal });

  const closeBtn = create('button', {
    className: styles.close,
    attrs: { type: 'button', 'aria-label': 'Close form' },
  });
  closeBtn.innerHTML = '×';
  on(closeBtn, 'click', closeModal);

  const eyebrow = create('p', { className: styles.eyebrow });
  eyebrow.textContent = 'Offer 03 · 1-on-1 Coaching';

  const title = create('h2', { className: styles.title });
  title.textContent = 'Apply for 1-on-1 Coaching';

  const subtitle = create('p', { className: styles.subtitle });
  subtitle.textContent =
    'Limited spots, by application only. Tell Coach POW about your goals and a member of the team will be in touch.';

  form = create('form', {
    className: styles.form,
    attrs: { 'data-application-form': '', novalidate: '' },
  });
  form.innerHTML = formMarkup();

  messageEl = create('div', { className: styles.message });

  modal.appendChild(closeBtn);
  modal.appendChild(eyebrow);
  modal.appendChild(title);
  modal.appendChild(subtitle);
  modal.appendChild(form);
  modal.appendChild(messageEl);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Cerrar al hacer click fuera del modal
  on(overlay, 'click', (e) => {
    if (e.target === overlay) closeModal();
  });

  on(form, 'submit', handleSubmit);
}

function formMarkup() {
  return `
    <div class="${styles.row}">
      <div class="${styles.field}">
        <label class="${styles.label}" for="app-name">Full Name *</label>
        <input class="${styles.input}" type="text" id="app-name" name="name" required autocomplete="name" />
      </div>
      <div class="${styles.field}">
        <label class="${styles.label}" for="app-email">Email *</label>
        <input class="${styles.input}" type="email" id="app-email" name="email" required autocomplete="email" />
      </div>
    </div>

    <div class="${styles.row}">
      <div class="${styles.field}">
        <label class="${styles.label}" for="app-sport">Sport / Discipline</label>
        <input class="${styles.input}" type="text" id="app-sport" name="sport" placeholder="e.g. Hockey, Bodybuilding, General Fitness" />
      </div>
      <div class="${styles.field}">
        <label class="${styles.label}" for="app-level">Current Level</label>
        <select class="${styles.select}" id="app-level" name="level">
          <option value="Beginner">Beginner</option>
          <option value="Intermediate" selected>Intermediate</option>
          <option value="Advanced">Advanced</option>
          <option value="Pro Athlete">Pro Athlete</option>
        </select>
      </div>
    </div>

    <div class="${styles.field}">
      <label class="${styles.label}" for="app-format">Training Format</label>
      <select class="${styles.select}" id="app-format" name="format">
        <option value="Remote">Remote</option>
        <option value="In-person">In-person</option>
        <option value="Either">Either</option>
      </select>
    </div>

    <div class="${styles.field}">
      <label class="${styles.label}" for="app-goal">Your Goal *</label>
      <textarea class="${styles.textarea}" id="app-goal" name="goal" required placeholder="What do you want to achieve in the next 12 months?"></textarea>
    </div>

    <div class="${styles.field}">
      <label class="${styles.label}" for="app-message">Anything else?</label>
      <textarea class="${styles.textarea}" id="app-message" name="message" placeholder="Optional. Injuries, schedule, location, anything Coach POW should know."></textarea>
    </div>

    <div class="${styles.actions}">
      <button type="submit" data-btn="primary" data-btn-arrow="true" data-submit-btn>Submit Application</button>
      <button type="button" data-btn="ghost" data-cancel-btn>Cancel</button>
    </div>
  `;
}

function openModal() {
  if (!overlay) return;
  overlay.classList.add(styles.overlayOpen);
  overlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  // Apply button styles to dynamically inserted form buttons (run after render)
  initButtons();

  // Cancel button binding
  const cancel = qs('[data-cancel-btn]', form);
  if (cancel) on(cancel, 'click', closeModal);

  // Focus on first input
  setTimeout(() => qs('input', form)?.focus(), 100);
}

function closeModal() {
  if (!overlay) return;
  overlay.classList.remove(styles.overlayOpen);
  overlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  resetMessage();
}

async function handleSubmit(e) {
  e.preventDefault();
  resetMessage();

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    showMessage(
      'EmailJS no está configurado. Revisa las variables de entorno (.env) — VITE_EMAILJS_SERVICE_ID / TEMPLATE_ID / PUBLIC_KEY.',
      'error'
    );
    return;
  }

  const submitBtn = qs('[data-submit-btn]', form);
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
  }

  try {
    await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form);
    showMessage("Application sent. Coach POW's team will reach out soon.", 'success');
    form.reset();
  } catch (err) {
    console.error('EmailJS error:', err);
    showMessage('Something went wrong. Please try again or email hello@coachpow.com.', 'error');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Application';
    }
  }
}

function showMessage(text, type) {
  if (!messageEl) return;
  messageEl.textContent = text;
  messageEl.classList.remove(styles.messageSuccess, styles.messageError);
  messageEl.classList.add(type === 'success' ? styles.messageSuccess : styles.messageError);
}

function resetMessage() {
  if (!messageEl) return;
  messageEl.textContent = '';
  messageEl.classList.remove(styles.messageSuccess, styles.messageError);
}
