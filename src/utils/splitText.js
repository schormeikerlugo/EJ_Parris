/**
 * splitText — Reemplazo vanilla del plugin SplitText (premium) de GSAP.
 * Envuelve cada carácter o palabra en un <span> para animar individualmente.
 */

/**
 * Divide el texto del elemento en chars envueltos en <span>.
 * @param {HTMLElement} el
 * @param {Object} options
 * @param {string} options.charClass - clase aplicada a cada char
 * @param {boolean} options.preserveWords - si true, agrupa chars dentro de wrappers de palabra
 * @returns {HTMLSpanElement[]} array de spans creados
 */
export function splitChars(el, { charClass = '', preserveWords = true } = {}) {
  if (!el) return [];
  const text = el.textContent;
  el.innerHTML = '';
  el.setAttribute('aria-label', text);

  const chars = [];
  const words = text.split(/(\s+)/);

  words.forEach((word) => {
    if (/^\s+$/.test(word)) {
      el.appendChild(document.createTextNode(' '));
      return;
    }

    let wrapper = el;
    if (preserveWords) {
      wrapper = document.createElement('span');
      wrapper.style.display = 'inline-block';
      wrapper.style.whiteSpace = 'nowrap';
      wrapper.setAttribute('aria-hidden', 'true');
      el.appendChild(wrapper);
    }

    [...word].forEach((char) => {
      const span = document.createElement('span');
      span.textContent = char;
      span.style.display = 'inline-block';
      span.setAttribute('aria-hidden', 'true');
      if (charClass) span.classList.add(charClass);
      wrapper.appendChild(span);
      chars.push(span);
    });
  });

  return chars;
}

/**
 * Divide el texto en palabras envueltas en <span>.
 */
export function splitWords(el, { wordClass = '' } = {}) {
  if (!el) return [];
  const text = el.textContent;
  const words = text.split(/(\s+)/);
  el.innerHTML = '';
  el.setAttribute('aria-label', text);

  const wordSpans = [];
  words.forEach((word) => {
    if (/^\s+$/.test(word)) {
      el.appendChild(document.createTextNode(' '));
      return;
    }
    const span = document.createElement('span');
    span.textContent = word;
    span.style.display = 'inline-block';
    span.setAttribute('aria-hidden', 'true');
    if (wordClass) span.classList.add(wordClass);
    el.appendChild(span);
    wordSpans.push(span);
  });

  return wordSpans;
}

/**
 * Divide el texto en líneas (requiere el elemento ya renderizado).
 * Útil cuando combinado con splitWords previo.
 */
export function splitLines(el, { lineClass = '' } = {}) {
  if (!el) return [];
  const wordSpans = splitWords(el);
  const lines = [];
  let currentLine = [];
  let lastTop = null;

  wordSpans.forEach((span) => {
    const top = span.getBoundingClientRect().top;
    if (lastTop === null || Math.abs(top - lastTop) < 2) {
      currentLine.push(span);
    } else {
      lines.push(currentLine);
      currentLine = [span];
    }
    lastTop = top;
  });
  if (currentLine.length) lines.push(currentLine);

  // Re-wrap por línea
  el.innerHTML = '';
  const lineSpans = [];
  lines.forEach((wordsInLine) => {
    const lineSpan = document.createElement('span');
    lineSpan.style.display = 'block';
    lineSpan.style.overflow = 'hidden';
    if (lineClass) lineSpan.classList.add(lineClass);

    const inner = document.createElement('span');
    inner.style.display = 'inline-block';
    wordsInLine.forEach((w, i) => {
      inner.appendChild(w);
      if (i < wordsInLine.length - 1) inner.appendChild(document.createTextNode(' '));
    });
    lineSpan.appendChild(inner);
    el.appendChild(lineSpan);
    lineSpans.push(inner);
  });

  return lineSpans;
}
