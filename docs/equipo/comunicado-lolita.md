# Comunicado para Lolita (Persona 1): cómo se conecta tu trabajo con el resto

De: Anthony (Persona 2) · 21-12-2026, 12:00

Hola, Lolita. Esto no cambia tus tareas. Es la lista de **puntos de conexión** entre tus archivos y los nuestros. Si los respetas, al juntar las tres ramas la web funciona como una sola y podemos medir los objetivos a largo plazo.

**Antes de subir nada,** revisamos tu trabajo juntos y recién ahí juntamos las ramas.

---

## Por qué importa conectarlo aunque sea una demo

La demo no se publica hoy, pero lo que hagamos es lo que Andrés publicaría después, y ya aplicamos cosas pensadas para producción:
- `robots.txt` deja entrar a Google y a los asistentes de IA (ChatGPT, Claude, Perplexity, Gemini) y bloquea las páginas internas.
- `sitemap.xml` lista las páginas que deben aparecer en buscadores.
- `llms.txt` es un resumen de Andrés para que lo lean las IA.
- Las páginas de servicios, asesorías y trayectoria tienen datos estructurados con identificadores fijos.

Además, el equipo tiene **dos objetivos medibles a 90 días de publicar** ([docs/objetivos-smart.md](../objetivos-smart.md)):
1. **GEO:** al menos 12 de 20 respuestas de IA mencionan bien a Andrés.
2. **Gerentes:** al menos 8 solicitudes de consultoría calificadas al mes y 2 % de conversión en Servicios y Asesorías.

**El objetivo 2 depende de tu formulario.** Si el formulario no guarda empresa, área, necesidad y de dónde llegó la persona, no hay forma de medirlo. Y si el inicio no lleva la ficha de Andrés, las IA tienen menos con qué recomendarlo, y se debilita el objetivo 1.

---

## Las direcciones que conectan tu trabajo con el nuestro

### 1. Las rutas de las páginas
No las cambies de nombre: ya están en `sitemap.xml`, `llms.txt`, los menús y los enlaces internos.

| Ruta | De quién | Qué pasa con ella |
|---|---|---|
| `/` (`index.html`) | Tuya | En el sitemap; debe llevar la ficha de Andrés |
| `/contacto.html` | Tuya | En el sitemap; destino de todos los botones de "Solicitar una conversación" |
| `/privacidad.html` | Tuya (nueva) | En el sitemap; el formulario debe enlazarla |
| `/gracias.html` | Tuya (nueva) | **No** va en el sitemap; aquí se cuenta cada solicitud enviada |
| `/api/` | Tuya (nueva) | Bloqueada en `robots.txt` |
| `/servicios.html`, `/asesorias.html`, `/trayectoria.html`, `/blog/` | Anthony | En el sitemap |
| `/desarrollos.html`, `/cursos.html`, `/curso-*.html` | Jin Kun | En el sitemap (los cursos se agregan al juntar) |
| `/pago.html`, `/gracias-compra.html`, `/pedidos.html` | Jin Kun | Bloqueadas en `robots.txt` |

Si creas una página nueva o cambias un nombre, avísame para actualizar `sitemap.xml`, `robots.txt` y `llms.txt`.

### 2. Los identificadores de Andrés para Google y las IA
Todas las páginas apuntan a estas mismas direcciones. Así las IA entienden que se habla de una sola persona y un solo negocio.

| Identificador | Qué es |
|---|---|
| `https://andresbarriga.com/#andres-barriga` | Andrés, la persona |
| `https://andresbarriga.com/#consultoria` | Su consultoría |
| `https://andresbarriga.com/#sitio` | El sitio web |

En `index.html` va el bloque con esos tres. Está en el documento de contexto que te pasé y en `docs/geo/schema-para-equipo.md`. **No cambies los identificadores.**

### 3. La entrada al formulario
| Dirección | Quién la usa | Qué debe hacer tu formulario |
|---|---|---|
| `contacto.html?servicio=alfabetizacion` · `curso-ejecutivo` · `aceleracion` · `asesoria` | Anthony, en los botones de servicios y asesorías | Preseleccionar el servicio en el campo "necesidad" |
| `contacto.html?solucion=<nombre>` | Jin Kun, si su botón "Quiero algo así" pasa al contacto | Preseleccionar la solución |
| `contacto.html?origen=blog-ai-champions` (u otro artículo) | Anthony, en los botones del blog | Guardar de qué artículo vino la persona |

Hoy la tienda de Jin Kun usa su propio formulario de pedidos, que se guarda en el navegador. Acuerden entre ustedes si queda así o si pasa a tu contacto.

### 4. Los campos que necesita la medición
Para contar **solicitudes calificadas**, cada envío debe guardar:

| Campo | Para qué |
|---|---|
| `empresa`, `area`, `necesidad` | Saber si es un gerente con una necesidad real |
| `servicio` o `solucion` | Saber qué página o producto generó el interés |
| `origen` | Saber si vino del blog, de una página de servicio o de otra web |
| `referente` (el `document.referrer` que recibe el servidor) | Saber si llegó desde chatgpt.com, perplexity.ai, gemini.google.com o copilot.microsoft.com. Así se mide el objetivo de GEO |
| Fecha y hora | Contar solicitudes por mes |

La página `gracias.html` cuenta como conversión. Si no hay analítica, basta con que `api/` sume los envíos por mes en el archivo local.

### 5. Los archivos compartidos
| Archivo | De quién | Qué te pido |
|---|---|---|
| `assets/js/geo.js` | Anthony | Incluirlo en la plantilla base (arregla las preguntas desplegables dentro de Locomotive Scroll) |
| `assets/css/geo.css` y `assets/css/blog.css` | Anthony | No tocarlos; si cambias variables `--brand-*`, avísame |
| Menú y pie | Tuyos | Agregar "Blog" al menú y "Privacidad" al pie |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Anthony | Si los necesitas cambiar, pídemelo |
| `.htaccess` (cabeceras de seguridad) | Tuyo | No bloquear `robots.txt`, `sitemap.xml` ni `llms.txt`, y dejar que se descarguen como texto |

### 6. Privacidad y analítica
- La auditoría de privacidad del Drive dice que la versión nueva del sitio ya no carga Google Analytics. Si vuelves a activarlo, que sea **solo después de que la persona acepte**, y avísame para actualizar el plan de medición.
- Si no hay analítica, la medición se hace con el conteo del formulario (punto 4).

### 7. El zip del Drive
En la carpeta del hackathon hay un `pagina-andres-barriga.zip` subido hoy. Según la auditoría, ya trae:
- `privacidad.html` y `gracias.html`;
- la carpeta `api/`, con token, honeypot y límite de intentos;
- `.htaccess` con cabeceras de seguridad.

Revísalo antes de rehacer el formulario: puede ahorrarte la mitad del trabajo.

---

## Cómo lo juntamos
1. Trabajas en tu rama `persona1-diseno` y haces commits locales.
2. Antes de subir, revisamos juntos tu trabajo con esta lista (ver abajo).
3. Si todo cuadra, cada uno sube su rama y juntamos en `main`: primero la tuya, porque tiene la plantilla; después la de Jin Kun y la mía.
4. Recorremos la web completa en local y repetimos la prueba de claridad.

### Lista de revisión de tu rama
- [ ] `index.html` con `lang="es"`, un solo `og:locale` `es_EC`, `og:image` con URL completa y la ficha de Andrés.
- [ ] Menú con Blog; pie con Privacidad.
- [ ] `geo.js` incluido en la plantilla.
- [ ] El formulario lee `?servicio=`, `?solucion=` y `?origen=`.
- [ ] El formulario guarda empresa, área, necesidad, origen, referente y fecha.
- [ ] Existen `gracias.html` y `privacidad.html`.
- [ ] Ninguna ruta cambió de nombre.
- [ ] `robots.txt`, `sitemap.xml` y `llms.txt` siguen respondiendo.
