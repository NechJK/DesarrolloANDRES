# Bitácora de Anthony (Persona 2: GEO, contenido y blog)

Registro de todo lo hecho, en orden, para armar la presentación. **Se actualiza con cada avance.**

Hackathon de mentorías · 21-12-2026 · Demo antes de las 15:00

---

## Línea de tiempo

| Hora | Qué hice | Por qué | Evidencia |
|---|---|---|---|
| 11:04 | Subí al repositorio una copia exacta de la web publicada | Tener un "antes" contra el cual comparar | Commit `f19789f`, rama `main` |
| 11:10 | Creé mi propia rama `persona2-geo` | No pisar el trabajo de Lolita y Jin Kun | Rama local |
| 11:18 | Reescribí servicios, asesorías y trayectoria para el gerente: resultado concreto, preguntas frecuentes y datos estructurados | El gerente y las IA tienen que entender qué vende Andrés y para quién | Commit `b15abb6` |
| 11:18 | Arreglé las cifras de trayectoria, que en el HTML decían "0+", "0 - 0%" y "0 m" | Las IA leían ceros; las cifras reales solo aparecían con la animación | `trayectoria.html` |
| 11:21 | Creé `robots.txt`, `sitemap.xml` y `llms.txt` (los tres daban error 404 en la web publicada) y los 2 primeros artículos del blog | Que Google y las IA puedan encontrar y leer el sitio | Commit `b1e42fe` |
| 11:28 | Revisé el Drive de Andrés y apliqué los datos reales: precios de la asesoría (USD 1.200 al mes; USD 11.400 al año) y casos de Quick Wins en la UEES | No inventar datos; dar respuestas que las IA puedan citar | Commit `513f668` |
| 11:28 | Quité los bordes laterales de color de mis recuadros | Seguir el sistema de diseño y evitar un patrón genérico | Commit `7650621` |
| — | Instalé skills de SEO y GEO (12 de `claude-seo` y 4 de `google/skills`) | Trabajar con guías especializadas | Ver `docs/geo/avance-persona2.md` |
| — | Preparé el contexto para Lolita y su agente: primero extraer el sistema de diseño, después mejorar página por página | Que las tres partes se vean como una sola web | Archivo fuera del repositorio (tiene enlaces del Drive) |
| 11:43 | Definí 2 objetivos SMART y medí la línea base | Poder demostrar el impacto con números | Commit `1f5f798` · `docs/objetivos-smart.md` |
| 11:43 | Analicé la rúbrica frente a lo hecho | Saber qué falta para cada criterio | `docs/objetivos-smart.md` |
| 11:59 | Escribí el comunicado para Lolita con los puntos de conexión: rutas, identificadores, parámetros y campos del formulario | Que al juntar las ramas todo funcione y se pueda medir | Commit `5f6ad05` · `docs/equipo/comunicado-lolita.md` |
| 11:59 | Agregué `?servicio=` y `?origen=` a mis enlaces de contacto | Saber qué página o artículo trajo cada solicitud | Commit `5f6ad05` |
| 12:09 | Benchmark de 6 blogs de consultoría de IA y plan del blog (temas, fuentes, formato, diseño) | Planear el blog a partir de lo que funciona en otros | Commit `f5e2878` · `docs/blog/plan-blog.md` |
| 12:12 | Documento del blog para la presentación: benchmark, estructura, publicación y resultado esperado | Contar el blog en orden en la presentación | Commit `d56b2c3` · `docs/blog/blog-para-presentacion.md` |
| 12:25 | Flujo visual del blog (4 fases, recorrido de un artículo, medición y evidencia) | Explicar el proceso en una sola imagen | `docs/blog/flujo-blog.html` |
| 12:45 | Método para extraer la información: 6 pasos, inventario de fuentes, 4 etiquetas (verificado, declarado, ilustrativo, pendiente) y ficha por artículo | Que ningún dato del blog sea inventado y que cada uno se pueda comprobar | `docs/blog/extraccion-informacion.md` |
| 12:45 | 3 prototipos de artículo, uno por tema, con fotos reales del Drive y datos de la propuesta y de la convocatoria Quick Wins | Mostrar el blog funcionando con la estructura de 12 partes | `blog/prototipos/` |
| 12:45 | Las fotos de participantes quedan solo en la computadora (carpeta ignorada por Git) y `robots.txt` bloquea los prototipos | El repositorio es público y las fotos muestran a personas con nombre | `assets/images/blog/drive/.gitignore` |
| 13:30 | 3 direcciones de diseño del artículo (A editorial, B informe de datos, C guía) y benchmark de diseño de 6 páginas con datos (Linear, Pew, Anthropic, Lead with AI, Miss Yera, Ramp) | El diseño era lo más débil; se elige uno con evidencia | `blog/prototipos/disenos.html`, `docs/blog/benchmark-diseno.md` |
| 14:00 | Portada del blog v2 según 2 referencias y el video (galería de casos en acordeón, hero oscuro con foto, temas en acordeón, tarjetas). Sistema de publicación con IA y Drive (planificación 30 días antes, 1 artículo por semana). Paquete de 10 skills de diseño para Lolita | Rediseño pedido por Anthony; el ritmo de publicación se apoya en HubSpot, Ahrefs y el estudio GEO | `blog/prototipos/blog-v2.html`, `docs/blog/sistema-ia-drive.md` |
| 14:15 | Análisis: la galería del video se replica solo como vitrina de casos del blog; cruce con GEO/SEO (texto en HTML, enlaces descriptivos, LCP, CLS, JSON-LD Blog). En el Drive no hay documento de errores; se usó la auditoría del repo | Que el diseño nuevo no perjudique a buscadores ni a las IA | `docs/blog/galeria-geo-seo.md` |
| 14:25 | Acordeón con animación al abrir y cerrar; sección de preguntas frecuentes al final con marcado FAQPage (respuestas tomadas de servicios y asesorías); 6 fotos nuevas del Drive para que ninguna se repita en la portada | Respuestas citables por IA y más variedad visual | `blog/prototipos/blog-v2.html` |
| 14:35 | Documentación completa de la Persona 2: objetivos y plazos, cómo se hizo el GEO y el SEO, qué se conseguirá con el blog, impacto de las preguntas frecuentes, código aplicado, qué es de prueba y plan de ejecución | Explicar el trabajo y cómo se ejecutará de verdad | `docs/documentacion-persona2.md` |
| 14:50 | El blog usa el sistema de diseño del sitio: mismo menú (con "Blog" añadido), portada oscura de asesorías con el título "Blog", pantalla de carga y pie de página. El contenido del blog va debajo, con clases renombradas para no chocar con el CSS compartido | Que el blog se sienta parte de la web | `blog/prototipos/blog-v2.html` |
| 15:00 | "Blog" en el menú de servicios, asesorías y trayectoria (carga completa, sin la transición del sitio, para que el blog conserve sus estilos); se quitó el aviso amarillo de prototipo (queda la nota con asterisco al final) | Que el blog sea parte de la navegación del sitio | `servicios.html`, `asesorias.html`, `trayectoria.html`, `blog-v2.html` |
| 15:10 | Metadatos completos en la portada del blog y en `blog/index.html` (canónica, Open Graph y tarjeta grande); documentación de medición (Search Console, GA4, mapas de calor con Clarity, píxel de Meta solo con anuncios, eventos y regla de consentimiento) y la dirección para ejecutar SEO y GEO en 4 etapas | Poder demostrar el impacto y saber qué hacer después | `docs/documentacion-persona2.md` |
| 15:25 | Archivo de medición con aviso de cookies (Aceptar y Rechazar del mismo tamaño), apagado hasta tener las cuentas de Andrés; registra visita desde IA, lectura del 75 %, apertura de preguntas y clic a contacto; modo demo con `?medicion=demo` | Medir el impacto respetando la ley de datos | `assets/js/medicion.js` |
| 15:40 | Página de estrategia de GEO y SEO para presentar: la dirección, SEO frente a GEO, de dónde partimos, 4 pilares (ser encontrado, entendido, citado y confiable), cadena acción → señal → resultado → métrica, estado de implementación, ruta en el tiempo, indicadores, evidencia y límites | Explicar la estrategia y su impacto | `docs/estrategia-geo-seo.html` |
| 15:50 | Argumento de por qué la estrategia de SEO y GEO cumple cada objetivo, apoyado en estudios (GEO KDD 2024, Ahrefs, SE Ranking, HubSpot, Google) y en la skill seo-geo | Defender la estrategia en la presentación | `docs/argumento-geo-seo.md` |
| 16:00 | Pie del blog ("Colaboremos juntos") conectado con los 4 servicios: tarjetas que llevan a cada programa en servicios.html y a asesorías, y el botón de contacto con origen `blog-pie` | Que el lector avance del artículo al servicio | `blog/prototipos/blog-v2.html` |
| 16:15 | Pie del blog rediseñado como carrusel de servicios (panel claro con título, 4 tarjetas con foto, dato en píldora, "Ver todos los servicios" y flechas). Sin foto de fondo ni botón de contacto; pie sin efecto de desplazamiento para que no se tape | Pedido de Anthony con referencia visual | `blog/prototipos/blog-v2.html` |
| 16:25 | Panel de servicios del pie más ancho (hasta 82rem, casi todo el ancho de pantalla): en escritorio las 4 tarjetas en una fila completa y sin flechas; en tablet y celular sigue como carrusel con flechas | Que se aprecien todos los servicios | `blog/prototipos/blog-v2.html` |
| 16:40 | Botón "Ver beneficios" en cada tarjeta de servicio: siempre visible (sirve en celular), círculo khaki con flecha que al pasar el mouse crece hasta llenar el botón. Patrón tomado de referencias de Framer y CodePen, adaptado a la paleta | Invitar a ver la información de cada servicio | `blog/prototipos/blog-v2.html` |
| 16:55 | Video del récord Guinness (Largest AI Assistant Workshop, UEES) en el blog, entre los temas y los artículos: se reproduce sin sonido al aparecer, botón de pausa y reproducción, texto de autoridad y enlace a la trayectoria. En el Drive de Andrés no había videos de IA; se reutilizó el que ya está publicado en trayectoria.html | Sumar autoridad con evidencia real | `blog/prototipos/blog-v2.html` |
| 17:10 | Integración con Lolita (Persona 1) en la rama nueva `integracion-p1-p2`: su rama completa sin cambios (formulario seguro, privacidad, 3 páginas de servicio, formulario en el pie). Único conflicto en `servicios.html`: se conserva su formulario del pie y sus botones, más mi SEO, el menú Blog y la medición. El blog ahora enlaza a cada página de servicio, que termina en el formulario con el servicio ya elegido | Recorrido blog → servicio → formulario | `blog/`, `servicios.html` |
| 17:40 | Propuesta de rediseño de las secciones de las páginas de servicio, en un prototipo aparte (`prototipos/servicio-secciones.html`) sin tocar los archivos de Lolita: autodiagnóstico "Es para… si" que se marca y lleva al formulario, índice compacto de contenidos y selector de ejemplos por área. Sirve para los 3 servicios con su mismo texto | Rediseño para revisar con Lolita | `prototipos/` |
| 18:00 | Rediseño aplicado a las 3 páginas de servicio (con el visto bueno de Anthony): autodiagnóstico, índice de contenidos y selector de ejemplos. El texto sigue escrito en cada página (lo leen Google y las IA); estilos e interacción en archivos propios: `assets/css/servicio-secciones.css` y `assets/js/servicio-secciones.js`. Probado en escritorio y celular, con el formulario funcionando | Páginas de servicio más útiles para el gerente | `servicio-*.html`, `assets/` |
| 18:15 | Galería de casos del blog: se trababa al pasar el cursor. Dos causas: la CSP del sitio (de Lolita) bloqueaba el código escrito dentro del blog, y al crecer una tarjeta se activaba la vecina en bucle. El código pasó a `assets/js/blog-v2.js`, `blog-guia.js` y `js-class.js`, y la galería espera a que termine la animación | Blog funcionando con las reglas de seguridad del sitio | `blog/`, `assets/js/` |
| 18:35 | Integrado lo último de Jin Kun (`integracion-demo`, 22 commits) en `integracion-p1-p2`. Conflictos en 5 archivos resueltos conservando ambos lados: menús con Desarrollos, Cursos y Blog; las dos partes del CSS; inicio sin Google Analytics. Pendiente: el formulario del pie de las páginas de servicio es de 1 paso y el servidor nuevo lo rechaza (422) | Sitio de los 3 integrado | 5 archivos con conflicto |
| 19:10 | Formulario de 3 pasos de Jin Kun en el pie de `servicios.html` y de las 3 páginas de servicio (el servidor rechazaba el de 1 paso). Tres auditorías con subagentes: adversarial, SEO/GEO y seguridad. Presentación animada con los colores de la web: diagnóstico, problema, solución, plan, reparto y resultados | Presentación lista y lista de errores por corregir | `docs/presentacion/presentacion.html` (16 láminas) |
| 19:30 | Corregidos los errores de la auditoría que rompían la demo: los enlaces a Desarrollos, Cursos, Servicios, Asesorías, Trayectoria y a cada servicio cargan la página completa (antes llegaban sin su CSS ni su JS); `robots.txt` con un solo grupo de reglas para todos los bots; las 3 páginas de servicio en `sitemap.xml`; el autodiagnóstico ya recalcula el scroll | Navegación probada en 5 rutas, sin errores | 123 enlaces en 16 páginas |

---

## Resultados medidos hasta ahora

| Indicador | Antes (web publicada) | Después (mi rama) |
|---|---|---|
| SEO técnico (8 comprobaciones en 3 páginas) | 1 de 8 | 8 de 8 |
| Claridad para el gerente (6 preguntas respondidas por una IA leyendo solo las páginas) | 6 de 12 | 10 de 12 |
| `robots.txt`, `sitemap.xml`, `llms.txt` | No existen (404) | Existen |
| Datos estructurados válidos | 0 de 3 páginas | 3 de 3 |
| Cifras de trayectoria en el HTML | "0+", "0 - 0%", "0 m" | "500+", "30 - 60%", "3 m" |
| Artículos de blog | 0 | 2 |
| Respuestas de IA que mencionan bien a Andrés | **Pendiente:** hacer las 20 consultas antes de publicar | Se mide a los 30, 60 y 90 días de publicar |

---

## Hallazgos para contar

- La web publicada no tenía `robots.txt`, `sitemap.xml` ni `llms.txt`, y sus cifras de trayectoria aparecían en cero para quien leía el HTML.
- Antes, una IA leyendo la web no podía responder cuánto cuesta la asesoría ni qué es un AI Champion. Ahora sí.
- El estudio GEO de Princeton e IIT Delhi (2024): agregar cifras, citas y fuentes aumenta entre 30 y 40 % la visibilidad en respuestas de IA, y los sitios poco visibles son los que más ganan.
- Google dejó de mostrar las preguntas frecuentes destacadas desde mayo de 2026 y no usa `llms.txt`. Por eso no lo prometemos como resultado.
- En el Drive hay una versión más nueva del sitio (zip) y una auditoría de privacidad. Se lo avisé a Lolita.

---

## Mi parte de la presentación (3 minutos)

| Tiempo | Qué digo | Qué muestro |
|---|---|---|
| 30 s | **El reto:** un gerente pregunta a una IA quién lo capacita en IA en Ecuador, y la web de Andrés no le da con qué responder | La web publicada: `robots.txt` con error 404, cifras en cero |
| 60 s | **Antes y después:** de 1 a 8 de 8 en SEO técnico y de 6 a 10 de 12 en claridad | Tabla de resultados (arriba) |
| 45 s | **El blog:** benchmark → estructura → publicación → medición | `docs/blog/flujo-blog.html` |
| 45 s | **Objetivos:** 12 de 20 respuestas de IA y 8 solicitudes al mes a los 90 días. Limitación: el GEO real se mide después de publicar | Línea de medición del flujo |

---

## Documentos de apoyo

| Documento | Para qué sirve |
|---|---|
| [objetivos-smart.md](../objetivos-smart.md) | Objetivos, línea base, rúbrica y guion |
| [blog-para-presentacion.md](../blog/blog-para-presentacion.md) | El blog en 4 pasos, con frases para las diapositivas |
| [flujo-blog.html](../blog/flujo-blog.html) | El flujo visual (abrir en el navegador) |
| [plan-blog.md](../blog/plan-blog.md) | Detalle del benchmark, fuentes y formato |
| [extraccion-informacion.md](../blog/extraccion-informacion.md) | Cómo se extrae cada dato y fichas de los 3 prototipos |
| `blog/prototipos/index.html` | Los 3 prototipos (abrir en el navegador) |
| [comunicado-lolita.md](../equipo/comunicado-lolita.md) | Cómo se conectan las tres partes |
| [antes-despues.md](../geo/antes-despues.md) | Las 5 preguntas a las IA y cómo medirlas |
| [avance-persona2.md](../geo/avance-persona2.md) | Estado de cada tarea y qué falta confirmar con Andrés |

---

## Pendientes

- [ ] Hacer las 20 consultas "antes" a las IA y guardar las capturas en `docs/geo/antes/`.
- [ ] Revisar el trabajo de Lolita antes de juntar las ramas.
- [ ] Subir la rama `persona2-geo` (cuando lo decidas).
- [ ] Ayudar con `docs/esquema.md` y la presentación final del equipo.
- [ ] Pedirle a Andrés los resultados medidos de Quick Wins, las grabaciones de clases y las preguntas frecuentes de sus clientes.
- [ ] Pedirle a Andrés el permiso de las personas de las fotos y las 7 respuestas de `docs/blog/extraccion-informacion.md`.
