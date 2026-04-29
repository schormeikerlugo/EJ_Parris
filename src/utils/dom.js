/**
 * DOM utilities — wrappers livianos sobre la API nativa.
 */

export const qs = (selector, scope = document) => scope.querySelector(selector);

export const qsa = (selector, scope = document) =>
  Array.from(scope.querySelectorAll(selector));

export const on = (target, event, handler, options) => {
  target.addEventListener(event, handler, options);
  return () => target.removeEventListener(event, handler, options);
};

export const ready = (callback) => {
  if (document.readyState !== 'loading') {
    callback();
  } else {
    document.addEventListener('DOMContentLoaded', callback);
  }
};

/**
 * Aplica clases del módulo CSS al elemento.
 * @param {Element} el
 * @param {Object} stylesObj
 * @param {string|string[]} keys
 */
export const applyStyles = (el, stylesObj, keys) => {
  if (!el) return;
  const list = Array.isArray(keys) ? keys : [keys];
  list.forEach((key) => {
    if (stylesObj[key]) el.classList.add(stylesObj[key]);
  });
};

/** Crea un elemento con atributos y clases scoped. */
export const create = (tag, { className = '', attrs = {}, children = [] } = {}) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  children.forEach((child) => {
    if (typeof child === 'string') {
      el.appendChild(document.createTextNode(child));
    } else if (child instanceof Node) {
      el.appendChild(child);
    }
  });
  return el;
};
