# Sistema de diseño: andresbarriga.com

Documento de la **línea base** (rama `main`, commit `f19789f`), escrito antes de cambiar nada.
Sirve de referencia para las tres personas del equipo: qué existe, cómo se llama y qué problemas tiene.

- Responsable: Persona 1 (diseño, inicio y formulario seguro).
- Archivos analizados: `assets/css/vendor/styleguide.css`, `assets/css/reference_style_new.css` (10 468 líneas), `assets/css/reference_components.css`, `assets/css/premium_animations.css`, `assets/js/reference_index_new.js`, `assets/js/premium_animations.js` y las cinco páginas HTML.

## 1. Cómo se cargan los estilos

Todas las páginas cargan los CSS en este orden; el último gana:

1. `vendor/normalize.css`
2. `vendor/locomotive-scroll.css`
3. `vendor/styleguide.css`: tipografía base, botones, variables `--color-*`, espaciado.
4. `reference_components.css`
5. `reference_style_new.css`: estilo principal y **paleta de marca** `--brand-*` (al final del archivo, línea ~9765).
6. `premium_animations.css`

> Hay **dos juegos de variables de color**: `--color-*` (styleguide) y `--brand-*` (reference_style_new). Ambos apuntan a la misma paleta. Para trabajo nuevo, usar `--brand-*`.

## 2. Color

### Paleta de marca

| Variable | Valor | Uso principal |
|---|---|---|
| `--brand-black` | `#0A0908` | Texto principal sobre claro; fondo de secciones oscuras |
| `--brand-deep` | `#22333B` | Azul petróleo: secciones `theme-dark`, menú, pie, panel de contacto. Es el color más usado (70 apariciones) |
| `--brand-brown` | `#5E503F` | Texto secundario sobre claro, bordes cálidos |
| `--brand-khaki` | `#C6AC8F` | Acento: hover de botones, pastillas, degradados |
| `--brand-cream` | `#FFFFFF` | Fondo de página (a pesar del nombre, es blanco) |
| `--color-white` / `--color-light` | `#EAE0D5` | Crema real: texto sobre fondos oscuros |
| `--loader-bronze` | `#C98945` | Solo en la pantalla de carga |

Variables de soporte en `styleguide.css`: `--color-border: rgba(94, 80, 63, .24)`, `--color-border-light: rgba(234, 224, 213, .28)`, `--alert-error: #5E503F`, `--alert-success: #C6AC8F`.

Colores sueltos fuera de la paleta (candidatos a limpiar): `#050914`, `#4A5E65`, `#4947C8`, `#10151b`, `#2f4550`, `#d8dde1`, `#cfd9df`, `#b8e0c2` (éxito del formulario), `#ffb4ab`, `#2A1F10`, `#EFDFC7`.

### Contraste (WCAG 2.1; texto normal necesita 4,5:1, texto grande 3:1)

| Texto / fondo | Contraste | Resultado |
|---|---:|---|
| Negro `#0A0908` / blanco | 19,9 | ✅ AAA |
| Azul `#22333B` / blanco | 13,1 | ✅ AAA |
| Blanco / azul `#22333B` | 13,1 | ✅ AAA |
| Crema `#EAE0D5` / azul | 10,1 | ✅ AAA |
| Crema / negro | 15,3 | ✅ AAA |
| Khaki / negro | 9,2 | ✅ AAA |
| Café `#5E503F` / blanco | 7,8 | ✅ AAA |
| Khaki / azul | 6,0 | ✅ AA |
| Café / crema | 6,0 | ✅ AA |
| Etiquetas del formulario (crema 85 %) / panel | 6,8 | ✅ AA |
| Mensaje de estado del formulario (crema 75 %) / panel | 5,7 | ✅ AA |
| Bronce `#C98945` / azul | 4,5 | ⚠️ Justo en el límite |
| **`h5` (negro al 50 % = `#848484`) / blanco** | **3,7** | ❌ Falla en texto normal |
| **`h5` crema al 50 % / azul** | **3,7** | ❌ Falla |
| **Placeholder del formulario (crema 40 %)** | **3,0** | ❌ Falla |
| **Khaki / blanco** | **2,2** | ❌ Solo decorativo, nunca para texto |
| **Bronce / blanco** | **2,9** | ❌ Solo decorativo |
| **Borde de los campos / campo** | **1,8** | ❌ Los componentes necesitan 3:1 |

> El gris `#858484` que señaló el revisor no aparece escrito en el CSS: es el efecto de `h5 { opacity: .5 }` sobre blanco, que da `#848484`. Se corrige en la regla `h5` de `styleguide.css`.

## 3. Tipografía

| Familia | Archivo | Dónde se carga | Estado |
|---|---|---|---|
| `Dennis Sans` (alias) | `assets/fonts/NeueMontreal-Regular.otf` | `@font-face` en `vendor/styleguide.css`, con `font-weight: 300 800` y `font-display: swap`; además precarga en el `<head>` de cada página | ✅ Sí se carga. **Corrección al documento de contexto:** "Dennis Sans" no es una fuente rota, es el nombre interno de NeueMontreal. Solo existe el peso Regular: el navegador simula las negritas |
| `Montserrat` 300 | Google Fonts | **Solo en `index.html`** | ⚠️ Se usa en reglas de `servicios`, `asesorias` y del inicio. Si alguien abre `servicios.html` directamente, cae a `sans-serif` |
| `Impact`, `Arial Black` | Sistema | — | Un solo uso decorativo |

Pendiente: revisar la **licencia de NeueMontreal** (Pangram Pangram), porque el repositorio es público.

### Escala (base: `body` a `clamp(16px, 1.2vw, 19px)`, `line-height: 1.6`, peso 450)

| Nivel | Tamaño | Interlineado | Nota |
|---|---|---|---|
| `h1` | `clamp(3.25em, 7vw, 8em) × .875` | 1.065 | Titulares grandes |
| `h2` | `clamp(3.25em, 5vw, 4.5em) × .75` | 1.065 | |
| `h3` | `clamp(2.66em, 4.65vw, 5.32em)` | 1.065 | Más grande que `h2` en escritorio: la jerarquía está invertida |
| `h4` | `clamp(1.55em, 2.3vw, 2.5em)` | 1.45 | |
| `h5` | `.6em` (≈ 9,6–11,4 px), mayúsculas, `opacity: .5` | 1.065 | ❌ Pequeño y con poco contraste |
| `p` | `1em` | 1.66 | ✅ |
| `p.small` | `.8em` | 1.75 | |
| `p.big` | `1.2em` | — | |

Interlineados frecuentes en el CSS principal: `1` (33 veces), `1.35`, `1.25`, `1.5`, `.95`, `.92`, `.88`. Varios bloques de texto de más de una línea usan valores menores que 1.2.

Espaciado entre letras: titulares con `-.035em` a `-.075em`; pastillas en mayúsculas con `.18em` a `.32em`.

## 4. Espaciado, rejilla, radios y sombras

**Espaciado** (variables en `styleguide.css`):

| Variable | Escritorio | ≤ 1200 px | ≤ 720 px | ≤ 540 px |
|---|---|---|---|---|
| `--section-padding` | `clamp(5em, 21vh, 12em)` | = | `12vh` | `max(2.5em, 12vh)` |
| `--container-padding` | `clamp(2.5em, 8vw, 8em)` | `6vw` | = | `clamp(1.25em, 4vw, 2.5em)` |
| `--gap-padding` | `clamp(1.5em, 4vw, 2.5em)` | = | = | = |

**Rejilla:** `.container` (variantes `.medium`, `.no-padding`) → `.row` → `.flex-col`. Grid de CSS solo dentro de componentes (`.contact-panel`, galerías).

**Puntos de corte más usados:** 1024, 720 y 540 px. También aparecen 1000, 980, 900, 840, 820, 768, 767, 620 y 560 px: demasiados para un sitio de este tamaño.

**Radios:** `50%` (círculos, botones redondos), `999px` (pastillas y botón del formulario), `14px` (campos), `18–28px` (paneles), `1em`.

**Sombras:**
- Neutras de elevación: `0 1.35em 3.6em rgba(34, 51, 59, .12)` y `0 2em 5em rgba(5, 9, 20, .35)` (panel de contacto).
- Bordes como sombra interna: `inset 0 0 0 1px var(--color-border)`.
- ⚠️ **Con brillo de color:** bronce en la pantalla de carga (`0 0 20px rgba(201, 137, 69, .16)`, `0 0 18px rgba(201, 137, 69, .24)`) y khaki en pastillas (`0 .6em 1.6em rgba(198, 172, 143, .32)`). También hay varios `text-shadow` difusos de hasta `2rem`.

**Capas (`z-index`):** casi todo en 0–5. El menú y las superposiciones usan 90–900.

## 5. Componentes

### Menú
- Botón flotante `.btn-hamburger` con `.btn-click.magnetic`, `.btn-fill` (relleno animado) y `.btn-bars`.
- Panel `.fixed-nav.theme-dark` con borde curvo (`.fixed-nav-rounded-div`), fondo `.overlay.fixed-nav-back`, lista `.links-wrap > li.btn.btn-link` y redes en `.social-row`.
- Barra superior `.nav-bar` dentro del `header`: crédito a la izquierda (`.btn-left-top`) y enlaces.
- El enlace de la página actual lleva `.active`.
- ⚠️ El botón de menú es un `<div>`, no un `<button>`: no se alcanza con el teclado ni lo anuncia un lector de pantalla.
- ⚠️ El HTML del menú está **copiado a mano en cada página**. Si se cambia una clase, hay que cambiarla en todas, incluidas las páginas de Anthony y Jin Kun.

### Pie
- `.footer-rounded-div` (curva de transición) → `.footer-wrap.theme-dark` → `footer.section.footer` con parallax de Locomotive (`data-scroll-speed="-4"`).
- Contiene: título "Colaboremos juntos", botón redondo `.btn-round` hacia `contacto.html`, botón `.btn-normal` con `mailto:` y **el correo en texto plano**, y `.bottom-footer` con versión, hora local y redes.
- Los títulos del pie usan `h5` en inglés: "Version" y "Local time".

### Botones
| Clase | Forma | Uso |
|---|---|---|
| `.btn.btn-link` | Texto | Enlaces de menú y barra superior |
| `.btn.btn-round` | Círculo grande | Llamada principal del pie |
| `.btn.btn-normal` | Pastilla | Acciones secundarias |
| `.btn-hamburger` | Círculo flotante | Abrir el menú |
| `.contact-form button` | Pastilla crema | Enviar formulario (no usa el efecto magnético) |

Estructura común: `.btn > .btn-click.magnetic[data-strength][data-strength-text] > .btn-fill + .btn-text > .btn-text-inner`.

**Efecto magnético** (`reference_index_new.js`, línea ~1861): solo en pantallas de más de 540 px. El botón sigue al ratón según `data-strength` y el texto según `data-strength-text`, con GSAP `Power4.easeOut` (1,5 s). Al salir vuelve con `Elastic.easeOut`. El relleno `.btn-fill` sube del 76 % al 0 % en 0,6 s.

### Tarjetas
No hay un componente de tarjeta único: cada sección define la suya (`.service-card`, `.advisory-plan`, `.focus-accordion-item`, tarjetas en órbita con `--orbit-card-width`, línea de tiempo `.about-timeline-item`). Comparten radios de 18–28 px y bordes de 1 px con transparencia. **Hace falta una tarjeta base** para que el equipo no invente una nueva en cada página.

### Formulario (`contacto.html`)
- `.contact-panel` (grid de 2 columnas, degradado negro → azul con halo khaki) → `.contact-panel__content` (pastilla `__eyebrow`, título, texto y `.contact-method` con el correo) + `form.contact-form`.
- Campos actuales: nombre, email y mensaje, más un honeypot `_honey` oculto con `.contact-form__honey`.
- Estado: `.contact-form__status` (`role="status"`, `aria-live="polite"`) con variante `.is-success`.
- Envío: `reference_index_new.js` (línea ~670) intercepta el `submit` y hace `fetch` a `formsubmit.co/ajax/<correo>`, que lee de `data-recipient`. **Si el formulario no tiene `data-recipient`, ese código no hace nada**: así se puede conectar `api/` sin tocar el JS compartido.
- ⚠️ `:focus` quita el `outline` y no pone nada en su lugar: con teclado no se sabe qué campo está activo.
- ⚠️ Los campos usan `spellcheck="false"` incluso en el mensaje.

### Pantalla de carga
- Inicio: `.loading-container > .loading-screen` con `.premium-loader` (halo, partículas, rotor, órbita, puntos) en azul, blanco y bronce. Tamaño `--loader-size: clamp(280px, 42vw, 620px)`, que en celular baja a `clamp(176px, 70vw, 292px)`.
- Demás páginas: versión simple con `.loading-words` (el nombre de la página y un punto) entre dos `.rounded-div-wrap`.

## 6. Movimiento

| Capa | Qué hace | Configuración |
|---|---|---|
| **Barba.js** | Transiciones entre páginas sin recargar | `sync: true`, `timeout: 7000`. Transición `default`: entra la pantalla de carga, espera 495 ms, cambia el contenido y sale la pantalla. Transición `to-home`: usa el loader premium. Con `file://` se desactiva (por CORS) y la navegación es normal |
| **Locomotive Scroll** | Desplazamiento suave por secciones `data-scroll-section`; parallax con `data-scroll-speed` | `smooth: true`, sin `lerp` propio. Se destruye y se crea de nuevo en cada cambio de página |
| **GSAP + ScrollTrigger** | Animaciones al hacer scroll, enlazadas a Locomotive con `scrollerProxy` | `pinType: transform` con scroll suave y `fixed` en celular. `ScrollTrigger.refresh()` tras cada cambio de contenido |

**Curvas** (CSS): la principal es `cubic-bezier(.16, 1, .3, 1)` (salida rápida, 51 usos). Las variables de styleguide usan `cubic-bezier(.7, 0, .3, 1)`:
- `--animation-fast`: 0,3 s
- `--animation-primary`: 0,5 s
- `--animation-smooth`: 0,7 s
- `--animation-slow`: 0,9 s

**Curvas** (GSAP): `power3.out` y `none` (scroll) son las más comunes; luego `Power4`, `expo.out` y `elastic.out(1, .55)`. Duraciones típicas: 0,3–1,5 s.

**Movimiento reducido:** el JS respeta `prefers-reduced-motion` en el cursor, en algunos reveals y en `premium_animations.js`. El CSS solo lo aplica en 4 bloques (partículas del inicio y cabeceras). Locomotive Scroll y Barba **no** lo respetan.

## 7. Problemas detectados

Por prioridad para la demo:

| # | Problema | Dónde | Gravedad |
|---|---|---|---|
| 1 | Correo en texto plano (`mailto:` y `<small>`) y formulario hacia `formsubmit.co` | Pie de todas las páginas, `contacto.html`, JS | Alta: seguridad y reto del hackathon |
| 2 | Google Analytics se carga antes de pedir consentimiento | `index.html` | Alta: privacidad |
| 3 | El foco del teclado es invisible en los campos del formulario | `.contact-form input:focus` | Alta: accesibilidad |
| 4 | `h5` a 0,6 em y al 50 % de opacidad: contraste de 3,7:1, unos 10 px de alto | `styleguide.css` | Media |
| 5 | Placeholder (3,0:1) y bordes de campo (1,8:1) con poco contraste | `.contact-form` | Media |
| 6 | Textos funcionales de menos de 11 px: `.68rem`, `.72rem`, `.6em`, `.7em` | `premium_animations.css` (líneas 232 y 373), `h5`, `.count-nr` | Media |
| 7 | Interlineado de 0,88 a 1 en bloques de más de una línea | `reference_style_new.css` | Media |
| 8 | Sombras con brillo de color (bronce y khaki) y `text-shadow` difusos | Loader y pastillas | Baja: estética |
| 9 | `h3` es más grande que `h2` | `styleguide.css` | Baja |
| 10 | Montserrat solo se carga en `index.html` | `<head>` del resto de páginas | Baja |
| 11 | Botón de menú hecho con `<div>`: no funciona con teclado | Todas las páginas | Media |
| 12 | Dos juegos de variables de color, más 11 colores sueltos | CSS | Baja: deuda técnica |
| 13 | Más de 15 puntos de corte distintos | CSS | Baja: deuda técnica |
| 14 | `index.html` tiene `lang="en"`, dos `og:locale` (`es` y `en`), `og:image` con ruta relativa y no hay `favicon` | `index.html` | Media: SEO, la sección GEO de Anthony |
| 15 | Licencia de NeueMontreal sin verificar en un repositorio público | `assets/fonts/` | Pendiente de revisar |
| 16 | La carpeta `gem-hostinger-20260722T224451Z-1-001/` (3,5 MB, con logos de universidades) está en el repositorio sin uso aparente | Raíz | Preguntar al equipo |

### Corrección al documento de contexto
- "Dennis Sans" **sí se carga**: es el alias de NeueMontreal en `styleguide.css`.
- El gris `#858484` no está escrito en el CSS: viene de `h5 { opacity: .5 }`.
