# Documentación de la Persona 2: GEO, SEO, blog y preguntas frecuentes

Anthony Asanza · Hackathon andresbarriga.com · 21-12-2026
Rama: `persona2-geo` (separada de `main`; nada se ha subido ni publicado)

> **Todo lo que hay en esta rama es una prueba.** Las cifras marcadas con `*`, las citas de la galería y las fechas de los artículos son de ejemplo. Este documento explica qué se construyó, con qué objetivo, cómo se va a ejecutar de verdad y en qué plazo.

---

## 1. Qué me tocó

Que las IA y los buscadores encuentren, entiendan y recomienden a Andrés Barriga como consultor de IA en Ecuador. Mis archivos son `servicios.html`, `asesorias.html`, `trayectoria.html`, `blog/`, `robots.txt`, `sitemap.xml`, `llms.txt`, `geo.css` y `blog.css`.

```mermaid
flowchart LR
  A[Sitio actual<br>sin datos estructurados<br>ni robots, sitemap o llms] --> B[Base técnica<br>SEO + GEO]
  B --> C[Páginas de servicio<br>con respuestas claras]
  C --> D[Blog con casos<br>y preguntas frecuentes]
  D --> E[Las IA citan a Andrés<br>y el gerente pide una conversación]
```

---

## 2. Objetivos, metas y plazos

El detalle completo está en [`objetivos-smart.md`](objetivos-smart.md). "Día 0" es el día en que Andrés publique la web nueva.

| Objetivo | Meta | Plazo | Cómo se mide |
|---|---|---|---|
| **1. GEO**: que las IA recomienden a Andrés | 12 de 20 respuestas de control lo mencionan con datos correctos, y 2 de 4 asistentes lo nombran como consultor de IA en Ecuador | Día 90 | 5 preguntas fijas en ChatGPT, Gemini, Perplexity y Copilot ([`geo/antes-despues.md`](geo/antes-despues.md)) |
| **2. Gerentes**: que entiendan la oferta y escriban | 8 solicitudes calificadas al mes y 2 % de conversión en Servicios y Asesorías (meta por confirmar con Andrés) | Día 90 | Conteo del formulario y visitas por página |
| **3. Blog**: tener contenido que las IA puedan citar | 12 artículos publicados, uno por semana, más 1 actualización real al mes | Día 90 | Sitemap, Search Console y las mismas 20 consultas |
| **SEO técnico** | 8 de 8 comprobaciones en las páginas de servicio (hoy en `main`: 1 de 8) | Día 0 | Script de comprobación antes de publicar |

---

## 3. Cómo hice el GEO

GEO es lograr que un asistente de IA (ChatGPT, Gemini, Perplexity, Copilot) use el sitio como fuente al responder. Google lo resume así: optimizar para la búsqueda con IA sigue siendo SEO bien hecho. Por eso el GEO se apoya en la base del punto 4.

| Qué hice | Para qué | Dónde |
|---|---|---|
| **Una sola identidad de Andrés** en datos estructurados (`Person` con `@id` fijo `#andres-barriga`, `ProfessionalService` `#consultoria`, cada servicio con su propio `@id`) | Que todas las páginas digan que se trata de la misma persona y del mismo negocio. Las IA confían más en una entidad coherente | `servicios.html`, `asesorias.html`, `trayectoria.html`, blog |
| **`llms.txt`** con quién es Andrés, a quién ayuda, servicios con precio y duración, y su diferencial | Darle a las IA que lo lean un resumen limpio. Google dice que no lo usa; otras IA pueden usarlo. No cuesta nada | `/llms.txt` |
| **`robots.txt` que permite a los bots de búsqueda de IA** (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`) | Sin permiso de lectura no hay cita posible. Las páginas de pago y los prototipos quedan bloqueados | `/robots.txt` |
| **Respuestas directas arriba de cada página**: qué se obtiene, cuánto cuesta y en cuánto se recupera | Las IA citan sobre todo el primer tercio de la página y las frases con cifras concretas | Servicios, asesorías, artículos |
| **Cifras escritas en el HTML** (antes decía "0+" hasta que corría una animación) | Muchos bots de IA no ejecutan JavaScript y leían "0" | `trayectoria.html` |
| **Datos con fuente** y la regla "nunca inventar cifras" (Verificado / Declarado / Ilustrativo / Pendiente) | El estudio GEO (Aggarwal et al., KDD 2024) encontró que añadir cifras, citas y fuentes sube la visibilidad entre 30 % y 40 % | Plantilla de artículos |
| **Preguntas frecuentes** con respuestas cortas que se entienden solas | Ver punto 6 | Servicios, asesorías y blog |

---

## 4. Cómo hice el SEO

| Comprobación | Antes (`main`) | Ahora (`persona2-geo`) |
|---|---|---|
| Un solo `h1` por página | 3 de 3 | 3 de 3 |
| Datos estructurados válidos | 0 de 3 | 3 de 3 |
| Preguntas frecuentes marcadas | 0 de 2 | 2 de 2 |
| Meta descripción de 110 caracteres o más | 1 de 3 | 3 de 3 |
| URL canónica | 0 de 3 | 3 de 3 |
| Cifras reales escritas en trayectoria | No | Sí |
| `robots.txt` y `sitemap.xml` (11 URL) | No existen | Existen |
| `llms.txt` | No existe | Existe |

**En la portada del blog** (`blog/prototipos/blog-v2.html`) se aplicó además:
- Meta descripción y datos estructurados `Blog` con 3 `BlogPosting`, cada uno enlazado al autor y al servicio del que habla.
- Velocidad (LCP): la foto del encabezado se precarga con `fetchpriority="high"` y el resto carga diferido.
- Estabilidad (CLS): todas las fotos declaran ancho y alto, y la galería tiene altura fija.
- Enlaces descriptivos ("Leer el caso Quick Wins" en vez de "Leer más").
- Fechas legibles por máquina con `<time datetime>`.
- Texto alternativo en las fotos que aportan contenido.
- Accesibilidad: funciona con teclado y toque, y respeta "reducir movimiento".

El análisis de la galería frente a GEO y SEO está en [`blog/galeria-geo-seo.md`](blog/galeria-geo-seo.md).

---

## 5. Qué vamos a conseguir con el blog

**Por qué un blog:** las páginas de servicio responden "qué vende Andrés". El blog responde las preguntas que un gerente le hace a una IA antes de contratar ("¿cuánto cuesta una asesoría en IA en Ecuador?", "¿cómo evalúo una capacitación?"). Cada artículo es una respuesta que la IA puede citar con el nombre de Andrés.

**Tres temas:**
1. **Decidir con IA**, para gerentes generales: costos, retorno, dónde empezar.
2. **Formar equipos que construyen**, para talento humano: cómo elegir y medir una capacitación.
3. **Quick Wins por área**, para jefes de área: automatizaciones reales con horas ahorradas.

**Cada artículo tiene la misma estructura:**
- Respuesta en 30 segundos.
- Cifras con fuente.
- Caso real.
- Tabla antes y después.
- Preguntas frecuentes.
- Llamada a conversación.
- Firma de Andrés y fecha de actualización.

**Diseño:** la portada usa una galería de casos (la tarjeta activa se agranda y las demás se desenfocan), tarjetas de artículos y un cierre con llamada a la acción. Los artículos usan el diseño C (guía por pasos con animaciones). Ver [`blog/benchmark-diseno.md`](blog/benchmark-diseno.md).

**Frecuencia:** 1 artículo por semana más 1 actualización real al mes, lo que da 12 artículos en el día 90.
- HubSpot: las empresas B2B que publican más tienen hasta 3 veces más tráfico, y la mayoría de los contactos llegan desde artículos antiguos.
- Ahrefs (2025): las IA citan contenido más reciente que los buscadores clásicos.
- Por eso la regla es actualizar con datos nuevos, nunca cambiar la fecha sin cambiar el contenido.

**Cómo se produce** (detalle en [`blog/sistema-ia-drive.md`](blog/sistema-ia-drive.md)): una carpeta en Drive donde se planifica cada artículo un mes antes de publicarlo.

```mermaid
flowchart LR
  A["Día −30<br>calendario"] --> B["Días −30 a −20<br>Andrés sube fotos,<br>datos y testimonio"]
  B --> C["Día −20<br>la IA lista<br>lo que falta"]
  C --> D["Día −15<br>la IA redacta"]
  D --> E["Día −10<br>Andrés aprueba"]
  E --> F["Día −5<br>HTML, datos<br>estructurados y sitemap"]
  F --> G["Publicación<br>semanal"]
  G --> H["Día +30<br>medir y actualizar"]
```

---

## 6. Qué impacto tienen las preguntas frecuentes

Están en servicios, asesorías y al final de la portada del blog (6 preguntas: quién es Andrés, cuánto cuesta la asesoría, en cuánto se recupera la inversión, qué es Quick Wins, si hace falta saber programar y cómo empezar).

| Impacto | Por qué |
|---|---|
| **Las IA pueden citarlas tal cual** | Cada respuesta tiene 2 o 3 frases, se entiende sola y trae una cifra. Es el formato que un asistente copia cuando le preguntan lo mismo |
| **Coinciden con cómo pregunta la gente** | Los gerentes escriben preguntas completas en ChatGPT o Google. Una pregunta igual en la página facilita que se encuentren |
| **Marcado `FAQPage`** | Le dice a los buscadores y a las IA cuál es la pregunta y cuál la respuesta. Ojo: desde 2023 Google solo muestra el desplegable de preguntas en el resultado para sitios de gobierno y salud. Aquí el valor es que se entienda y se cite, no el desplegable |
| **El texto está en la página, aunque el acordeón esté cerrado** | Los bots que no ejecutan JavaScript igual lo leen |
| **Responden objeciones antes del contacto** | Precio, plazo y requisitos. El gerente llega a la conversación con menos dudas, lo que apoya el objetivo 2 |
| **Una sola versión de cada dato** | Las respuestas usan las mismas cifras de servicios y asesorías (USD 1.200 al mes y retorno de 3 a 6 meses). Si dos páginas dicen cosas distintas, la IA duda o repite el error |

**Cómo se comprueba:** en las consultas de control (días 30, 60 y 90) se revisa si la IA responde con estas mismas cifras y si cita andresbarriga.com como fuente.

---

## 7. Código aplicado

| Archivo | Qué hace |
|---|---|
| `robots.txt` | Permite el sitio a buscadores y bots de IA; bloquea pago, pedidos, confirmaciones, `api/` y prototipos |
| `sitemap.xml` | 11 URL con fecha de modificación, para que Google las descubra |
| `llms.txt` | Resumen del sitio para asistentes de IA |
| `servicios.html` | Servicios con duración, cupo y resultado; `Service` y `FAQPage`; canónica y meta descripción |
| `asesorias.html` | Planes y precios; `Service` y `FAQPage` |
| `trayectoria.html` | `ProfilePage` y `Person`; cifras escritas en el HTML |
| `geo.css`, `blog.css` | Estilos propios, sin tocar el CSS compartido del equipo |
| `blog/index.html`, `blog/ai-champions.html`, `blog/caso-quick-wins.html` | Índice del blog (`Blog`) y primeros artículos con `Article`, autor (`Person`) y `BreadcrumbList` |
| `blog/prototipos/blog-v2.html` | Portada nueva: galería de casos, temas, artículos, preguntas frecuentes y cierre; `Blog` y `FAQPage` |
| `blog/prototipos/diseno-*.html`, `disenos.html` | Las 3 propuestas de diseño de artículo (A editorial, B informe, C guía) |
| `blog/prototipos/*-ia.html`, `quick-wins-automatizaciones.html` | Prototipos de los 3 primeros artículos |
| `assets/js/medicion.js` | Aviso de cookies y medición con consentimiento (GA4, Clarity, píxel de Meta). Apagado hasta tener las cuentas de Andrés |
| `.impeccable/config.json` | Excepciones de diseño revisadas, cada una con su motivo |
| `docs/` | Plan, benchmark, sistema de Drive, objetivos, bitácora y este documento |

**Detalle técnico del acordeón:** la animación es suave e interrumpible. Altura y contenido se animan por separado, queda un solo tema abierto a la vez y se desactiva con "reducir movimiento". El contenido está siempre en el HTML.

---

## 8. Qué es de prueba y cómo se vuelve real

| Elemento de prueba | Cómo se reemplaza | Responsable | Antes de |
|---|---|---|---|
| Cifras con `*` (74 h, 32 h, 24 participantes) | Horas medidas antes y después de cada solución, en `datos.csv` del Drive | Andrés | Publicar cada artículo |
| Citas de la galería | Testimonios reales con nombre, cargo y autorización escrita (`testimonio.md`) | Andrés | Publicar la portada |
| Fotos de los participantes | Autorización de las personas que aparecen; mientras tanto no se suben al repositorio | Andrés | Publicar |
| Fechas de los artículos (todas 21-12-2026) | La fecha real de publicación de cada uno | Equipo | Publicar cada artículo |
| Prototipos en `blog/prototipos/` | Pasar el diseño elegido a `blog/` con los artículos reales. La carpeta está bloqueada en `robots.txt` para que no se indexe | Anthony | Día 0 |
| Plazo de retorno en trayectoria ("3 m") | Una sola cifra confirmada por Andrés | Andrés | Día 0 |
| Meta de 8 solicitudes al mes | Confirmarla con la cifra actual de Andrés | Andrés | Día 0 |

---

## 9. Plan de ejecución

| Cuándo | Qué | Quién |
|---|---|---|
| Hoy (hackathon) | Demo local; revisar el trabajo de Lolita; juntar ramas | Equipo |
| Antes del día 0 | Hacer las 20 consultas "antes" a las IA; reemplazar los datos de prueba; validar los datos estructurados con la prueba de resultados enriquecidos de Google | Anthony y Andrés |
| Día 0 | Publicar; enviar el sitemap a Google Search Console y Bing Webmaster Tools | Andrés |
| Semanas 1 a 12 | 1 artículo por semana con el sistema de Drive | IA redacta, Andrés aprueba |
| Días 30, 60 y 90 | Repetir las 20 consultas; revisar Search Console y solicitudes; actualizar un artículo con datos nuevos | Equipo o Andrés |
| Día 90 | Comparar con la meta y decidir el siguiente trimestre | Andrés |

---

## 10. Límites y decisiones pendientes

- El impacto real solo se mide después de publicar. Hoy solo hay línea base y método.
- Ningún cambio garantiza que una IA cite a Andrés. Lo que se controla es que el sitio sea legible, coherente y citable.
- **Para medir visitas** hay que decidir entre volver a activar la analítica con consentimiento o contar visitas en el servidor. La decisión es de Andrés y de la Persona 1.
- **No hay en el Drive un documento con los errores de la web.** Se usó la auditoría propia del repositorio (`README.md`).
- **Fuera del alcance:** la página del informe GEM, por decisión del equipo.

---

## 11. Medición: píxel, mapas de calor y metadatos

Sin medición no se puede demostrar el objetivo 2. Hoy pasa esto:

| Herramienta | Estado actual | Dónde |
|---|---|---|
| Google Analytics 4 (`G-SGWQQRQ15Y`) | Solo en el inicio, sin consentimiento y con una línea antigua (`send pageview`) que GA4 no usa | `index.html` (Persona 1) |
| Píxel de Meta (Facebook e Instagram) | No existe | — |
| Mapas de calor y grabaciones de sesión | No existen | — |
| Search Console y Bing Webmaster Tools | No consta que estén configurados | Cuenta de Andrés |
| Metadatos para compartir (Open Graph y tarjeta grande) | En servicios, asesorías, trayectoria y artículos. **Hoy se completaron** en la portada del blog y en `blog/index.html` | Mis páginas |
| Ícono del sitio (favicon) | No existe en ninguna página | Persona 1 |

### Qué mide cada herramienta y para qué sirve

| Herramienta | Qué responde | Decisión que permite |
|---|---|---|
| **Search Console** (Google) y **Bing Webmaster Tools** | ¿Con qué búsquedas aparece Andrés, en qué posición y cuántos hacen clic? ¿Qué páginas están indexadas? Bing alimenta a Copilot y a parte de ChatGPT | Qué artículos actualizar y qué preguntas faltan. Es la herramienta más importante y no usa cookies |
| **GA4** | ¿Cuántas visitas llegan, desde dónde (incluidas `chatgpt.com`, `perplexity.ai`, `gemini.google.com` y `copilot.microsoft.com`) y cuántas terminan en el formulario? | Mide el GEO como tráfico real y la conversión del objetivo 2 |
| **Mapas de calor** (Microsoft Clarity, gratis) | ¿Hasta dónde baja la gente, dónde hace clic, qué ignora? ¿Abren la galería y las preguntas frecuentes? | Si la llamada a conversación está demasiado abajo, si la galería se usa, qué preguntas se abren más |
| **Píxel de Meta** | ¿Quién visitó servicios o el blog y no escribió? | Volver a mostrarle un anuncio en Instagram o LinkedIn (este último con su propia etiqueta). **Solo si Andrés invierte en anuncios.** Sin anuncios no aporta y suma riesgo de privacidad |

### Eventos que se deben medir

| Evento | Cuándo ocurre | Para qué objetivo |
|---|---|---|
| `clic_agendar` | Clic en "Agendar conversación" o "Contacto" (cada enlace ya lleva `?origen=` para saber desde qué página vino) | Objetivo 2 |
| `envio_formulario` | Envío correcto del formulario de contacto | Objetivo 2 |
| `lectura_articulo` | La persona llega al 75 % de un artículo | Objetivo 3 |
| `abre_pregunta` | Abre una pregunta frecuente | Saber qué dudas pesan más |
| `visita_desde_ia` | La visita llega desde un asistente de IA | Objetivo 1 |

### Regla de privacidad

Ecuador tiene la Ley Orgánica de Protección de Datos Personales (2021). GA4, Clarity y el píxel de Meta guardan cookies y datos del visitante, así que **se cargan solo después de que la persona acepta** en un aviso de cookies. La auditoría del Drive ya marcaba que la versión nueva del sitio quitó la analítica por esta razón.

**Cómo se implementa:**
1. Un archivo de medición cargado en todas las páginas.
2. Un aviso de cookies con "Aceptar" y "Rechazar" del mismo tamaño.
3. Al aceptar, el archivo carga GA4 y Clarity (y el píxel solo si hay anuncios), y desde ahí registra los eventos de arriba.
4. Search Console y Bing no necesitan aviso, porque no ponen nada en el sitio.

**Ya está preparado y apagado:** `assets/js/medicion.js`.
- Se carga en servicios, asesorías, trayectoria y las páginas del blog.
- Mientras no tenga identificadores, no muestra el aviso ni carga nada.

| Para | Qué hacer |
|---|---|
| Activarlo | Andrés llena en `CONFIG` los identificadores de GA4, Clarity y, si hay anuncios, del píxel de Meta |
| Demostrarlo | Añadir `?medicion=demo` a cualquier URL. Aparece el aviso y los eventos se escriben en la consola del navegador, sin cargar nada externo |
| Medir el formulario | La Persona 1 llama a `window.abMedicion.evento('envio_formulario')` cuando el envío sale bien |
| Cambiar la decisión | Un enlace "Preferencias de cookies" en el pie que llame a `window.abMedicion.preferencias()` |

Probado en el blog en modo demo:
- Sin identificadores, no carga nada.
- Con "Aceptar" se registran `visita_desde_ia` (con `utm_source=chatgpt.com`), `lectura_articulo`, `abre_pregunta` y `clic_agendar` (con su `origen`).
- Con "Rechazar" no se carga nada.

Falta la página de política de privacidad, que viene en el zip del sitio (Persona 1).

### Metadatos: qué se cuida en cada página

| Metadato | Para qué | Estado |
|---|---|---|
| `title` y `meta description` | Lo que se ve en Google y lo que leen las IA primero | En todas mis páginas |
| `link rel="canonical"` | Evita duplicados (con o sin `?origen=`) | En todas mis páginas; el blog apunta a `/blog/` |
| Open Graph y `twitter:card` | Cómo se ve el enlace compartido en WhatsApp, LinkedIn y X | Completo en mis páginas |
| `lang="es"` y `og:locale` `es_EC` | Idioma y país correctos | En mis páginas; el inicio sigue con `lang="en"` y `og:locale` duplicado (Persona 1) |
| Datos estructurados (JSON-LD) | Quién es Andrés, qué vende, preguntas y artículos | En todas mis páginas |
| Fechas `datePublished` y `dateModified` | Señal de actualidad que pesan las IA | En los artículos; se actualizan solo con cambios reales |

---

## 12. Dirección para ejecutar SEO y GEO

**La dirección en una frase:** hacer que Andrés sea la respuesta más clara, coherente y comprobable a las preguntas que un gerente ecuatoriano le hace a Google o a una IA sobre adopción de IA, y medir cada paso.

Se avanza en 4 etapas, en este orden, porque cada una depende de la anterior.

```mermaid
flowchart LR
  A["1. Base técnica<br>día 0"] --> B["2. Contenido citable<br>semanas 1 a 12"]
  B --> C["3. Autoridad fuera del sitio<br>desde el mes 1"]
  C --> D["4. Medir y ajustar<br>cada 30 días"]
  D -->|lo que funciona| B
```

| Etapa | Qué se hace | Señal de que funciona |
|---|---|---|
| **1. Base técnica** (día 0) | Publicar con robots, sitemap, metadatos y datos estructurados. Dar de alta Search Console y Bing Webmaster Tools y enviar el sitemap. Corregir lo de la Persona 1: `lang="es"`, favicon y nombre único de Andrés en todas las páginas. Validar el marcado con la prueba de resultados enriquecidos de Google. Aviso de cookies y medición | Search Console muestra las páginas indexadas y sin errores |
| **2. Contenido citable** (semanas 1 a 12) | 1 artículo por semana con el sistema de Drive. Cada uno responde una pregunta real con respuesta arriba, cifras con fuente, caso y preguntas frecuentes. Actualizar con datos nuevos cada mes | Aparecen consultas nuevas en Search Console; crecen las lecturas al 75 % |
| **3. Autoridad fuera del sitio** (desde el mes 1) | Que todos los perfiles digan lo mismo y enlacen al sitio: LinkedIn, Google Business Profile, UEES y Eureka, Instagram. Publicar en LinkedIn un resumen de cada artículo con el enlace. Conseguir menciones en medios, eventos y aliados. Ahrefs encontró que las menciones de marca pesan unas 3 veces más que los enlaces para salir en respuestas de IA | Las IA describen a Andrés con los mismos datos del sitio |
| **4. Medir y ajustar** (días 30, 60 y 90) | Repetir las 20 consultas a las IA; revisar Search Console, GA4 y los mapas de calor. Reescribir lo que no se lee y ampliar lo que trae visitas o contactos | Se acerca a las metas: 12 de 20 respuestas correctas y 8 solicitudes al mes |

**Qué no se hace:**
- Texto oculto, instrucciones escondidas para las IA o páginas casi iguales para "atrapar" búsquedas. Google y las IA lo castigan.
- Cambiar fechas sin cambiar el contenido.
- Inventar cifras o testimonios.
- Instalar el píxel de Meta sin una campaña que lo justifique.

**Responsables:**

| Rol | Tareas |
|---|---|
| Andrés | Cuentas (Search Console, Bing, GA4, Clarity), datos reales y aprobación de artículos |
| Persona 1 | Inicio, contacto, aviso de cookies y medición |
| Persona 2 | Contenido, datos estructurados, blog y el informe de los días 30, 60 y 90 |
