# Plantilla base: cómo usarla en tus páginas

Para Anthony (Persona 2) y Jun Kun (Persona 3). Lo mantiene Lolita (Persona 1).
Los estilos están al final de `assets/css/reference_style_new.css`, en la sección **PLANTILLA BASE**.
El detalle del sistema de diseño está en `docs/DESIGN.md`.

## Reglas cortas

1. **No escribas colores sueltos.** Usa las variables de la tabla de abajo.
2. **El khaki (`--brand-accent`) nunca va como texto sobre fondo claro** (2,2:1). Sobre fondo claro usa `--brand-accent-ink`.
3. **El fondo de página ahora es `#FBF8F4`** (crema cálido, igual que el blog), no blanco puro. Las tarjetas sí son blancas.
4. **No cambies las clases del menú ni del pie.** Si necesitas algo distinto, pídelo.
5. **No escribas el correo de Andrés** en el HTML. Todo contacto va a `contacto.html`.

## Variables

| Variable | Valor | Úsala para |
|---|---|---|
| `--brand-black` | `#0A0908` | Texto principal |
| `--brand-deep` | `#22333B` | Secciones oscuras, botón principal |
| `--brand-paper` / `--brand-cream` | `#FBF8F4` | Fondo de página |
| `--brand-surface` | `#FFFFFF` | Fondo de tarjetas |
| `--brand-ivory` | `#EAE0D5` | Texto sobre fondo oscuro |
| `--brand-accent` | `#C6AC8F` | Acento sobre fondo oscuro o como relleno |
| `--brand-accent-ink` | `#5E503F` | Acento como texto sobre fondo claro |
| `--text-muted` | negro al 72 % | Texto secundario sobre claro (8:1) |
| `--text-muted-dark` | crema al 80 % | Texto secundario sobre oscuro (7:1) |
| `--radius-card` / `--radius-inner` / `--radius-pill` | 24 px / 14 px / 999 px | Tarjetas / imágenes dentro de tarjetas / botones |
| `--shadow-card` / `--shadow-card-hover` | sombras neutras | Elevación (sin brillo de color) |

## Tarjeta

```html
<div class="cards-grid">
  <article class="card">
    <div class="card__media"><img src="…" alt="Describe la imagen" loading="lazy"></div>
    <span class="card__eyebrow">Quick Win</span>
    <h3 class="card__title">Reporte automático de ventas</h3>
    <p class="card__text">Qué resuelve, en una o dos frases.</p>
    <div class="card__meta"><span>1.260 h al año</span><span>3 semanas</span></div>
  </article>
</div>
```

- Variantes: `card card--dark` (fondo azul) y `card card--accent` (fondo khaki).
- Si toda la tarjeta es un enlace, usa `<a class="card">` y se eleva al pasar el ratón.
- `.cards-grid` acomoda las tarjetas solas: 1 columna en celular y hasta 3 o 4 en escritorio.
- `.card__meta` usa números de ancho fijo, para que las cifras no salten.

## Botones

**Botón simple** (formularios, tienda, llamadas a la acción dentro del contenido):

```html
<a class="button" href="contacto.html">Pedir una consultoría</a>
<a class="button button--light" href="cursos.html">Ver cursos</a>
```

**Botón magnético** (el del sitio original, para el menú, el pie y los botones grandes). Copia la estructura completa, porque el JS la necesita:

```html
<div class="btn btn-normal">
  <a href="contacto.html" class="btn-click magnetic" data-strength="25" data-strength-text="15">
    <div class="btn-fill"></div>
    <span class="btn-text"><span class="btn-text-inner">Pedir una consultoría</span></span>
  </a>
</div>
```

## Menú

Copia el menú lateral de `index.html` (desde `<div class="btn btn-hamburger">` hasta el cierre de `<div class="fixed-nav theme-dark">`) y marca tu página con `class="btn btn-link active"`.

El menú ya incluye **Desarrollos** y **Cursos** (`desarrollos.html` y `cursos.html`), en este orden: Inicio, Trayectoria, Servicios, Asesorías, Desarrollos, Cursos, Contacto.

## Pie

Copia el pie de `index.html` (desde `<div class="footer-rounded-div"` hasta `</footer>`). Cambios respecto del original:

- El botón del correo ahora dice **"Pedir una consultoría"** y va a `contacto.html`. No hay `mailto:`.
- Las etiquetas están en español: "Versión" y "Hora en Ecuador".
- Tiene el enlace **Privacidad y uso de datos** (`.footer-legal`) con `data-barba-prevent="all"`.

## Formulario de contacto desde tu página

- **Jun Kun:** para el botón "Quiero algo así", enlaza a `contacto.html?solucion=<identificador>`, por ejemplo `contacto.html?solucion=reporte-automatico`. El formulario rellena el campo "necesidad" con ese valor. *(Formato por confirmar entre los dos.)*
- No hace falta incluir el script del formulario en tu página: si alguien llega a contacto desde ella, el JS compartido lo carga solo.

## Foco y accesibilidad (ya incluido)

- Todos los enlaces, botones y campos muestran un anillo de foco al navegar con el teclado: azul sobre fondo claro y khaki sobre fondo oscuro. **No lo quites** con `outline: none`.
- Los `h5` (etiquetas pequeñas en mayúsculas) ahora miden al menos 12 px y tienen buen contraste.
- Respeta `prefers-reduced-motion`: si agregas animaciones, desactívalas dentro de `@media (prefers-reduced-motion: reduce)`.

## Seguridad: lo que rompe la CSP

El `.htaccess` trae una política de seguridad (CSP) que, al publicar, **bloquea**:

- scripts de otros dominios (CDN, Google, etc.);
- scripts escritos dentro del HTML (`<script>…</script>`), salvo los que tienen hash autorizado;
- conexiones `fetch` a otros dominios.

Si tu página necesita algo de eso, avísame para autorizarlo. Los bloques `<script type="application/ld+json">` (datos estructurados) **no** se bloquean.

## Páginas de servicio

`servicio-alfabetizacion.html`, `servicio-curso-ejecutivo.html` y `servicio-aceleracion.html` usan las clases `svc-*` del CSS compartido (sección "PÁGINA DE SERVICIO"). Todo su contenido sale de `servicios.html` y `trayectoria.html`; no hay precios ni testimonios porque Andrés no los ha dado. El botón lleva a `contacto.html?solucion=<identificador>` (`alfabetizacion-en-ia`, `curso-ejecutivo-ia`, `aceleracion-por-areas`). El inicio y `servicios.html` ya enlazan a las tres (en `servicios.html`, de Anthony, solo se agregó un botón por tarjeta).

`servicios.html` y las tres páginas de servicio terminan con el formulario de consultoría en el pie (en lugar de "Colaboremos juntos"); los botones "Pedir una consultoría" de las páginas de servicio bajan hasta él (`#consultoria`). El inicio conserva el pie original.

### Contenido de las páginas de servicio: de dónde sale y qué confirmar con Andrés

Secciones: datos, "Es para… si", qué es, contenidos, ejemplos o resultados, quién dirige, cómo se organiza, preguntas frecuentes (con JSON-LD `FAQPage`) y la ruta de los tres programas.

- **Tomado del sitio:** contenidos y datos de cada programa (`servicios.html`); método y tipos de solución (`index.html`); "la empresa pone el espacio y los recursos técnicos" (`asesorias.html`); cifras 500+, 30–60 % y 3 meses, GEM, docencia de MBA, sectores y Guinness (`trayectoria.html`).
- **Redactado a partir de eso, confirmar con Andrés:** las listas "Es para… si"; los ejemplos de tareas por área (Alfabetización); "Al terminar, podrá" (Curso ejecutivo); las respuestas de las preguntas frecuentes, en especial "¿Cuánto cuesta?" (no hay precios publicados) y "Antes de la sesión" (pedir las tareas que más tiempo quitan).
