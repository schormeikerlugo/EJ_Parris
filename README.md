# EJ Parris — Coach POW

> Olympian · Pro Drug-Free Bodybuilder · Coach to the Pros.

One-page landing site for **EJ Parris (Coach POW)**. Built with Vite vanilla, CSS Modules nativos, GSAP 3 (gratis), y EmailJS para el formulario de aplicación 1-on-1.

---

## Stack

- **Bundler:** Vite (vanilla JS template)
- **Lenguaje:** JavaScript ES6+
- **Estilos:** CSS puro modular (CSS Modules nativos de Vite, `*.module.css`)
- **Tokens globales:** variables CSS en `src/styles/tokens.css`
- **Animaciones:** GSAP 3 + ScrollTrigger + Flip (todos gratuitos)
- **Email:** [EmailJS](https://www.emailjs.com/) para el form de aplicación 1-on-1
- **Tipografías:**
  - **Shuttle-X** (local, `public/fonts/SHUTTLE-X.ttf`) — display
  - **Montserrat** (Google Fonts) — heading + body
- **Optimización de imágenes:** `sharp` (script local)
- **Deploy:** Vercel (estático, sin backend)

---

## Setup

```bash
npm install
cp .env.example .env   # rellenar con tus claves de EmailJS
npm run dev
```

El servidor se levanta en `http://localhost:3000`.

---

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo (Vite) |
| `npm run build` | Build de producción a `dist/` |
| `npm run preview` | Preview local del build |
| `npm run format` | Formatear código con Prettier |
| `npm run format:check` | Verificar formato sin cambiar archivos |
| `npm run optimize:images` | Comprimir imágenes de `referencia/` → `public/images/optimized/` (3 tamaños WebP) |

---

## Variables de entorno

Crear un archivo `.env` en la raíz copiando `.env.example`:

```
VITE_EMAILJS_SERVICE_ID=service_xxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxx
```

### EmailJS — configuración

1. Crear cuenta en [emailjs.com](https://www.emailjs.com/).
2. Crear un **Service** (Gmail, Outlook, etc.) y copiar el `service_id`.
3. Crear un **Template** con campos: `name`, `email`, `sport`, `level`, `format`, `goal`, `message`.
4. Copiar el `template_id` y el `public_key` (Account → API Keys).
5. **Importante:** en el dashboard, configurar **Allowed Origins** con `localhost` y tu dominio de producción para evitar abuso.

---

## Estructura del proyecto

```
EJ Parris/
├── public/
│   ├── fonts/SHUTTLE-X.ttf       # display
│   ├── images/hero/hero.jpg      # placeholder (usar optimize:images antes de prod)
│   └── icons/
├── scripts/
│   └── optimize-images.js        # sharp pipeline
├── src/
│   ├── main.js                   # entry point
│   ├── styles/                   # tokens, reset, typography, base, globals
│   ├── modules/                  # nav, hero, about, method, offers, timeline, closingCta (.js + .module.css)
│   ├── components/               # header, footer, statBar, button, pillarCard, offerCard, timelineItem, applicationForm
│   ├── animations/               # registerGsap, heroAnimations, scrollAnimations, timelineRail, matchMedia
│   ├── utils/                    # dom, splitText, countUp, lazyLoad, debounce
│   └── data/                     # nav, stats, pillars, offers, timeline (JSON)
├── content/
│   └── content.md                # copy fuente del sitio
├── referencia/                   # assets sin optimizar (NO commiteado a git)
├── index.html                    # HTML semántico + hero maquetado
├── vite.config.js
├── .env.example
└── package.json
```

---

## Filosofía CSS

Cada componente o sección tiene su propio archivo `*.module.css` colocado **junto al `.js`** que lo usa. Vite hashea las clases automáticamente (sin colisiones), permitiendo escribir clases simples como `.root`, `.headline`, `.title` sin preocuparse por el scope.

**Tokens globales** viven en `src/styles/tokens.css` como variables CSS en `:root`. Toda la app referencia colores, tipos, espacios y motion vía `var(--token-name)`.

**Cascada de imports:** `tokens → reset → typography → base → globals` (controlada en `main.js`).

---

## Animaciones

- **Hero timeline:** carga inicial con split chars, eyebrow, sub-headline, CTA, portrait, HUD corners, stat bar count-up.
- **ScrollTrigger reveals:** about, method, offers, timeline intro, closing CTA, footer.
- **Timeline Rail:**
  - Desktop (≥1024px): pin + scrub horizontal.
  - Mobile/Tablet: stack vertical con reveal individual.
- **`prefers-reduced-motion: reduce`:** todas las animaciones se reducen o desactivan.

Todo orquestado vía `gsap.matchMedia()` en `src/animations/matchMedia.js`.

---

## Optimización de imágenes

La imagen del hero (`public/images/hero/hero.jpg`) está sin optimizar (~13 MB). **Antes de desplegar a producción**, ejecutar:

```bash
npm run optimize:images
```

Esto procesa todas las imágenes en `referencia/` y genera versiones WebP en 3 tamaños (640 / 1024 / 1920) en `public/images/optimized/`.

Luego actualizar `index.html` para usar `<picture>` con `srcset` apuntando a las versiones optimizadas.

---

## Deploy a Vercel

```bash
npm i -g vercel
vercel
```

Vercel detecta Vite automáticamente. Recordar agregar las variables `VITE_EMAILJS_*` en el dashboard del proyecto antes del primer deploy.

---

## Voz de marca

> Confident, plainspoken, lightly competitive. Short sentences. No bro-speak. The work speaks. The copy points at it.

---

*Coach POW · EJ Parris · Olympian, Pro Drug-Free Bodybuilder, Coach to the Pros*
