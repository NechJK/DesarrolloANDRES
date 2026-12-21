# Blog de Andrés Barriga: benchmark y plan

Persona 2 (Anthony) · 21-12-2026. Es un documento de **planeación**: todavía no se construye nada nuevo.

---

## 1. Benchmark: seis blogs de consultoría de IA

Revisión del 21-12-2026. Todos los blogs revisados tienen artículos de noviembre o diciembre de 2026. Las señales técnicas salen de descargar el HTML de cada sitio y de leer sus archivos `robots.txt`, `llms.txt` y `sitemap.xml`.

| Referente | Qué publica | Cómo arma el artículo | SEO y GEO comprobados | Cómo convierte |
|---|---|---|---|---|
| **Miss Yera** (Lima) · [blog](https://missyera.com/blog/) | Guías para gerencia y comités, compra de herramientas, normativa, glosario, un estudio propio. Unos 200 artículos | Respuesta corta arriba, títulos en forma de pregunta, tabla de decisión, preguntas frecuentes, caja de autora, fecha de publicación y de actualización | Datos estructurados completos (BlogPosting, FAQPage, HowTo, Person), `llms.txt` muy completo y versión `.md` de cada página. No tiene RSS | Diagnóstico gratis de 30 minutos, descargable para el comité, calculadora de retorno |
| **Javadex** (España) · [blog](https://www.javadex.es/blog) | "¿Cuánto cuesta…?", comparativas, casos, ejercicios descargables. Unos 700 artículos | La primera frase responde con un precio; tablas de costos propios, un caso y preguntas frecuentes | Datos estructurados completos; `robots.txt` y `llms.txt` abiertos a las IA. No tiene RSS | "Quiero formar a mi equipo" arriba y abajo |
| **Somos Camaleón** (Ciudad de México) · [blog](https://somoscamaleon.com/blog) | Guías "cómo elegir", comparativas, adopción en pymes. Unos 12 artículos | Resumen arriba, tablas, preguntas frecuentes, sección "Fuentes" (con una sola fuente) | Datos estructurados y `llms.txt` | Llamada estratégica gratis |
| **Marketing AI Institute** (EE. UU.) · [blog](https://www.marketingaiinstitute.com/blog) | 2 o 3 artículos por semana a partir de charlas, del podcast y de un informe anual propio | "Puntos clave" al final y video | BlogPosting, VideoObject y RSS. No tiene `llms.txt` | Boletín, cursos y evento |
| **Section** (EE. UU.) · [blog](https://www.sectionai.com/blog) | Opinión firmada por el director general, informe propio | Tesis numeradas, lectura corta | **Débil:** no se encontró canonical ni datos estructurados en el HTML | Boletín con más de 200.000 suscriptores |
| **Lead with AI** · [guía de AI Champions](https://www.leadwithai.co/guides/ai-champion-programs) | Guías por entregas; una trata justo sobre programas de **AI Champions** | Empieza con una cifra; 5 pasos, cada uno con "lo que obtienes"; ejemplos con fuente; lista de verificación; plan de 90 días; preguntas frecuentes | Article y Person; su `llms.txt` está anunciado pero **da error 404** | Boletín y formación para equipos |

**Los más parecidos a Andrés son Miss Yera y Lead with AI.** Miss Yera es una consultora individual en Latinoamérica, con capacitación, Quick Wins y un público gerencial. Lead with AI publica la mejor guía sobre AI Champions del grupo.

**Errores que no hay que copiar:**
- volumen masivo y fechas actualizadas todas el mismo día (Javadex);
- clientes y cifras sin respaldo (Camaleón);
- `llms.txt` anunciado que no existe (Lead with AI);
- preguntas frecuentes visibles que no están marcadas como datos estructurados (Lead with AI).

**Ventaja fácil:** ninguno de los tres referentes en español tiene feed RSS.

### Qué hace que una IA cite un artículo

1. **Estudio "GEO: Generative Engine Optimization"** (Princeton e IIT Delhi, conferencia KDD 2024, [arXiv 2311.09735](https://arxiv.org/abs/2311.09735)).
   - Lo que más aumentó la visibilidad en respuestas de IA fue **agregar estadísticas, citas textuales y fuentes citadas**: entre 30 y 40 %.
   - En sitios poco posicionados, como el de Andrés hoy, la ganancia fue aún mayor: cerca de +100 %.
   - Repetir palabras clave empeoró los resultados.
2. **Google, ["AI features and your website"](https://developers.google.com/search/docs/appearance/ai-features).**
   - Para aparecer en las respuestas de IA de Google basta estar indexado.
   - Pide contenido original con experiencia propia.
   - **No usa `llms.txt` ni ningún dato estructurado especial**, y desaconseja producir páginas en masa.
3. **Google, ["Helpful content"](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).**
   - Autor real con trayectoria verificable.
   - Fechas que solo cambian cuando el contenido cambia de verdad.
   - Declarar cuando se usó IA de forma importante para escribir.
4. **Cambio en Google:** dejó de mostrar las preguntas frecuentes destacadas en sus resultados desde el 7-5-2026 ([documentación](https://developers.google.com/search/docs/appearance/structured-data/faqpage)). El marcado FAQPage se mantiene porque ordena preguntas y respuestas para las IA, pero **no hay que prometer** un resultado visible en Google.

---

## 2. Cómo el blog ayuda a la web y al gerente

| Para quién | Qué gana | Cómo se ve en el blog |
|---|---|---|
| **Gerente de tecnología o innovación** | Argumentos y cifras para defender ante la dirección una inversión en IA | Artículos de decisión: hoja de ruta, cómo priorizar, cuánto cuesta, política de uso |
| **Recursos humanos y capacitación** | Criterios para elegir una capacitación que deje resultados | "Cómo evaluar una propuesta de capacitación en IA", "Programa de AI Champions en 90 días" |
| **Gerente de área operativa** (contabilidad, nómina, reportes) | Ejemplos de su propio proceso, con horas ahorradas | Casos Quick Win por área, con la tabla de antes y después |
| **Objetivo 1 (GEO)** | Más páginas con respuestas directas, cifras y fuentes que las IA puedan citar | Cada artículo responde una de las preguntas de control (por ejemplo "¿qué es un AI Champion?") |
| **Objetivo 2 (solicitudes)** | Una puerta de entrada desde Google y las IA hacia los servicios | Enlaces internos a servicios y asesorías, y la llamada a contacto con `?origen=blog-<artículo>` |

---

## 3. De dónde sale la información

Regla: **no se inventan datos.** Cada artículo indica su fuente interna en la ficha de datos (ver sección 5) y cita las fuentes externas en el texto.

| Fuente | Dónde está | Qué aporta | Artículos que permite |
|---|---|---|---|
| Entrevista con Andrés (transcripción del hackathon) | La tiene Anthony | Su voz, ejemplos (la nómina de 150 personas), el método AI Champion, el retorno de 3 a 6 meses | AI Champions, Quick Wins, por qué la capacitación debe terminar en una solución |
| Propuesta ejecutiva de la asesoría | Drive / 06_Información_para_la_Web / Servicios y propuesta de valor | Los 5 componentes, los riesgos estratégicos y los precios | "Cuánto cuesta una asesoría de IA", "5 errores al invertir en IA" |
| Convocatoria Quick Wins cohorte II (PDF) | Drive / 04_Cursos_y_Mentorías / Cursos que ha dictado | El programa de la UEES, sus 5 fases y los casos de la cohorte I | Casos por área, "Cómo arma un programa de adopción una universidad" |
| Resultados medidos de las cohortes I y II | **Pedírselos a Andrés** (no están en el Drive) | Horas antes y después, número de soluciones | Informe "Quick Wins en cifras", es decir, datos propios: la táctica que más ayuda a que una IA cite |
| Temarios y materiales de clase | Drive / 04 / "Temarios y contenidos" y "Materiales de clase" (**hoy vacías**) | Contenido de los 3 programas | Guías prácticas (prompts, extraer datos de documentos, macros y RPA) |
| Grabaciones o transcripciones de clases | **Pedírselas a Andrés** | Preguntas reales de los alumnos | Preguntas frecuentes reales, columnas de "lo que preguntan los gerentes" |
| Preguntas de clientes | Drive / 06 / "Preguntas frecuentes" (**hoy vacía**) | Dudas antes de comprar | Artículos "¿cuánto cuesta…?" y "¿cómo elijo…?" |
| Trayectoria: Guinness, docencia en la UEES y Eureka | `trayectoria.html` y Drive / 02_Trayectoria_y_Logros (**hoy vacía**) | Autoridad del autor | Caja de autor y página "Sobre Andrés" |
| Fuentes externas | Estudios públicos, normativa de Ecuador, informes | Cifras y citas con enlace | Todos los artículos (sección "Fuentes") |

**Del material al artículo:**
1. El material fuente (una transcripción, un documento o un caso) pasa a un borrador en Google Docs.
2. Andrés revisa los datos y la voz.
3. Se exporta a Markdown desde Docs (Archivo → Descargar → Markdown).
4. Se completa la ficha de datos del artículo.
5. Se genera el HTML.
6. Revisión final y publicación.

---

## 4. Plan editorial

**Tres pilares**, uno por público:

| Pilar | Público | Primeros artículos |
|---|---|---|
| **Decidir con IA** | Gerencia general, tecnología e innovación | ¿Cuánto cuesta una asesoría de IA y qué incluye? · 5 errores al invertir en IA (salen de la propuesta) · Qué debe preguntar un directorio antes de aprobar un proyecto de IA |
| **Formar equipos que construyen** | Recursos humanos y capacitación | ✅ Qué es un AI Champion · Cómo evaluar una propuesta de capacitación en IA (comparar entregables, no horas) · Programa de AI Champions en 90 días, con una lista de verificación descargable |
| **Quick Wins por área** | Áreas operativas | ✅ La nómina que tomaba dos semanas · Quick Wins en la UEES: 3 casos de la primera cohorte · IA para conciliaciones y reportes contables |

**Ritmo:** 2 artículos al mes que salen de cada capacitación o charla, más un informe anual propio ("IA en empresas de Ecuador 2027", con una encuesta a los gerentes que pasan por sus programas). No se publica en masa ni se cambian fechas sin un cambio real.

---

## 5. Formato y cómo se conecta con la web

Investigación de seis opciones (HTML a mano, Markdown con script propio, Eleventy, Astro o Hugo, un editor web sobre Git, WordPress y Google Docs). Las fuentes son la documentación oficial de Google Search Central, Eleventy, Hostinger, Decap y llmstxt.org.

| Momento | Formato | Por qué |
|---|---|---|
| **Demo de hoy** | Los 2 artículos se quedan en HTML a mano, como están | Ya están hechos y validados; hoy no hace falta más |
| **Primer mes después de publicar** | **Markdown con ficha de datos + un script en Python (`build.py`)** que genera el HTML con la plantilla actual, el índice del blog, `sitemap.xml`, `feed.xml` (RSS), `llms.txt` y una copia `.md` de cada artículo | Sin dependencias nuevas en el servidor; todos los datos estructurados salen iguales y sin errores de copia; Hostinger publica los archivos tal cual con su integración Git |
| **Cuando haya más de unos 15 artículos** | **Eleventy + un editor en el navegador (Sveltia o Decap)** + GitHub Actions para publicar en Hostinger | Andrés escribe sin tocar código; Eleventy convive con el HTML actual y no agrega JavaScript a la página |

**Descartado:** WordPress, porque duplica el diseño y suma mantenimiento sin mejorar SEO ni GEO.

**Requisito técnico:** el texto, los datos estructurados y el canonical deben estar en el HTML que entrega el servidor. Los rastreadores de IA medidos no ejecutan JavaScript (estudio de Vercel de 2024).

**Ficha de datos de cada artículo (front matter):**
```yaml
---
title: "¿Qué es un AI Champion y cómo se forma en su empresa?"
slug: ai-champions
description: "Resumen de 150 a 160 caracteres."
date: 2026-12-21T10:00:00-05:00      # se publica
updated: 2026-12-21T10:00:00-05:00   # se cambia solo si cambia el contenido
author: andres-barriga               # → https://andresbarriga.com/#andres-barriga
pilar: formar-equipos
servicio: servicios.html#servicio-aceleracion   # enlace interno y llamada a la acción
resumen: "Respuesta directa en 2 o 3 frases (recuadro 'En resumen' y línea de llms.txt)."
faq:
  - q: "¿Cuántos AI Champions salen de un grupo?"
    a: "..."
fuentes:
  - "Nombre del estudio — https://..."
fuente_interna: "entrevista-2026-12-21"   # no se publica
---
```

**Cómo se conecta cada artículo con el resto de la web:**

| Conexión | Dónde |
|---|---|
| Autor | `author` apunta al identificador fijo `#andres-barriga`, el mismo de trayectoria y del inicio |
| Buscadores | Entrada en `sitemap.xml` con `lastmod` = `updated` |
| IA | Línea en `llms.txt` y una copia `/blog/<slug>.md` enlazada desde el `<head>` |
| Lectores frecuentes | `feed.xml` (RSS), que puede alimentar un boletín más adelante |
| Servicios | Enlace en el texto y llamada a la acción hacia la página del servicio del campo `servicio` |
| Formulario | Llamada a la acción a `contacto.html?origen=blog-<slug>` (comunicado a Lolita) |
| Medición | El objetivo 2 cuenta las solicitudes con `origen=blog-*` |

---

## 6. Diseño: el sistema que ya usamos

No se crea un estilo nuevo. El blog usa `assets/css/blog.css`, con la paleta y la tipografía de la marca. Cuando esté lista la plantilla base de Lolita, se toman su menú y su pie.

| Elemento del sistema | Dónde se usa en el artículo |
|---|---|
| Paleta `--ink #0A0908`, `--deep #22333B`, `--brown #5E503F`, `--khaki #C6AC8F`, `--cream #EAE0D5`, fondo `--paper #FBF8F4` | Texto, enlaces, recuadros y llamada a la acción |
| Neue Montreal, cuerpo de 18 px, interlineado 1,65, línea de lectura de unos 70 caracteres | Todo el texto |
| Etiqueta superior (`.blog-eyebrow`) | Nombre del pilar |
| Recuadro "En resumen" (`.blog-summary`) | Respuesta directa: lo primero que leen el gerente y la IA |
| Línea de autor y fecha (`.blog-meta`) | "Por Andrés Barriga, MBA · Publicado · Actualizado" |
| Tablas | Tabla de decisión o de horas antes y después (una por artículo) |
| Nota (`.blog-note`) | Aclarar cuando una cifra es un ejemplo ilustrativo |
| Llamada a la acción oscura (`.blog-cta`) | Servicio relacionado + "O solicite una conversación" |
| **Por agregar al sistema** | Caja de autor con foto y credenciales · sección "Fuentes" · preguntas frecuentes desplegables (las mismas `.geo-faq` de servicios) · botón de descarga de la lista de verificación |

**Estructura fija de cada artículo**, tomada del benchmark:
1. Etiqueta del pilar.
2. Título en forma de pregunta.
3. Entrada de 2 líneas.
4. Autor y fechas.
5. Recuadro "En resumen", con la respuesta directa.
6. 3 a 5 subtítulos en forma de pregunta, cada uno con una respuesta corta al inicio.
7. Una tabla de decisión o de cifras.
8. Un caso o dato propio.
9. Preguntas frecuentes (3 a 5).
10. Fuentes.
11. Caja de autor.
12. Llamada a la acción.

---

## 7. Qué hay que pedirle a Andrés para arrancar

- Resultados medidos de las cohortes I y II de Quick Wins (horas antes y después).
- Grabaciones o transcripciones de 2 o 3 clases recientes.
- Las 10 preguntas que más le hacen los gerentes antes de comprar.
- Permiso para nombrar clientes o casos, y fotos de talleres con autorización de las personas.
- Su visto bueno a los tres pilares y a un ritmo de 2 artículos al mes.
