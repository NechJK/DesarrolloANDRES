# Objetivos SMART y medición del impacto

Equipo del hackathon andresbarriga.com · 21-12-2026 · Responsable de la medición: Anthony (Persona 2)

El impacto real se mide **después de publicar**. Hoy solo se deja la línea base y el método. "Día 0" es el día en que Andrés publique la web nueva.

---

## Objetivo 1 (GEO): que las IA recomienden a Andrés

> **A los 90 días de publicar, al menos 12 de las 20 respuestas de control (5 preguntas × 4 asistentes de IA) mencionan a Andrés Barriga con información correcta, y al menos 2 de los 4 asistentes lo nombran cuando se les pide recomendar un consultor de IA para empresas en Ecuador.**

| Criterio SMART | Cómo se cumple |
|---|---|
| Específico | Menciones correctas de Andrés en ChatGPT, Gemini, Perplexity y Copilot ante 5 preguntas fijas. |
| Medible | Cada respuesta se califica: 2 = lo menciona con datos correctos; 1 = lo menciona con datos incompletos o errores; 0 = no lo menciona. Cuenta como "mención correcta" el puntaje 2. Máximo: 20 respuestas, 40 puntos. |
| Alcanzable | Hoy el sitio no tiene `robots.txt`, `sitemap.xml`, `llms.txt` ni datos estructurados (los tres archivos dan error 404 en la web publicada). La web nueva sí los tiene, y las preguntas 1 y 4 son sobre Andrés y su propio sitio. |
| Relevante | El gerente que pregunta a una IA "¿quién me capacita en IA en Ecuador?" es el cliente que Andrés busca. |
| Con plazo | Línea base hoy; controles en los días 30, 60 y 90 después de publicar. |

**Las 5 preguntas y las reglas** están en [`docs/geo/antes-despues.md`](geo/antes-despues.md): chat nuevo, modo incógnito, misma redacción, captura de cada respuesta.

**Línea base (hoy):** pendiente. Hay que hacer las 20 consultas antes de publicar y anotar el puntaje en la tabla de ese documento.

**Impacto esperado en la página:** más visitas que llegan desde asistentes de IA y más búsquedas con el nombre de Andrés. Se confirma con las fuentes de tráfico (ver "Cómo se mide").

---

## Objetivo 2 (gerentes): que el gerente entienda la oferta y pida una conversación

> **A los 90 días de publicar, la web recibe al menos 8 solicitudes de consultoría calificadas al mes (con empresa, área y necesidad), y al menos el 2 % de quienes visitan Servicios o Asesorías envía el formulario.**

La meta de 8 al mes es una propuesta. **Hay que confirmarla con Andrés**, porque no sabemos cuántas solicitudes recibe hoy. Si hoy recibe más de 5, la meta pasa a ser "50 % más que la línea base".

| Criterio SMART | Cómo se cumple |
|---|---|
| Específico | Solicitudes de gerentes desde el formulario nuevo, que pide empresa, área y necesidad. |
| Medible | Tres indicadores, uno por cada frente (tabla de abajo). |
| Alcanzable | Las páginas ahora dicen el resultado, el precio, el retorno y muestran casos reales; el formulario nuevo califica al contacto. |
| Relevante | Es el resultado de negocio: más conversaciones con empresas. |
| Con plazo | Controles en los días 30, 60 y 90 después de publicar. |

| Indicador | Qué mide | Línea base (web publicada hoy) | Web nueva (rama `persona2-geo`) | Meta |
|---|---|---|---|---|
| **SEO técnico** (se comprueba antes de publicar) | Lista de 8 comprobaciones en servicios, asesorías y trayectoria | 1 de 8 | 8 de 8 | 8 de 8 el día 0 |
| **Claridad para el gerente** (se comprueba antes de publicar) | Una IA lee solo las páginas y responde 6 preguntas de un gerente; 2 puntos por respuesta clara | 6 de 12 | 10 de 12 | 11 de 12 o más |
| **Solicitudes calificadas** (después de publicar) | Formularios con empresa, área y necesidad, por mes | Desconocida: pedirla a Andrés | — | 8 al mes en el día 90 |
| **Conversión** (después de publicar) | Envíos del formulario ÷ visitantes de Servicios y Asesorías | Desconocida | — | 2 % en el día 90 |

### Detalle del SEO técnico (medido hoy con un script sobre las 3 páginas)

| Comprobación | Antes (`main`) | Después (`persona2-geo`) |
|---|---|---|
| Un solo h1 por página | 3 de 3 | 3 de 3 |
| Datos estructurados válidos | 0 de 3 | 3 de 3 (Person, ProfessionalService, Service, FAQPage, ProfilePage, BreadcrumbList) |
| Preguntas frecuentes marcadas | 0 de 2 | 2 de 2 (servicios y asesorías) |
| Descripción de 110 caracteres o más | 1 de 3 | 3 de 3 |
| URL canónica | 0 de 3 | 3 de 3 |
| Cifras reales en trayectoria | "0+", "0 - 0%", "0 m" | "500+", "30 - 60%", "3 m" |
| `robots.txt` y `sitemap.xml` | No existen (404) | Existen |
| `llms.txt` | No existe (404) | Existe |

### Detalle de la prueba de claridad

Una IA (Claude Haiku) leyó solo los archivos de cada versión y respondió 6 preguntas de un gerente. Puntaje: 2 = respuesta clara y concreta; 1 = a medias; 0 = la página no lo dice.

| Pregunta del gerente | Antes | Después | Qué cambió |
|---|---|---|---|
| ¿Qué resultado concreto obtengo con una capacitación? | 1 | 2 | Ahora dice que cada programa termina con una solución funcionando, medida en horas ahorradas. |
| ¿Cuánto cuesta la asesoría? | 0 | 2 | Precios publicados: USD 1.200 al mes o USD 11.400 al año. |
| ¿En cuánto tiempo recupero la inversión? | 2 | 1 | Bajó porque quedaban dos cifras distintas ("3 meses" y "entre 3 y 6 meses"). Ya se unificó en servicios; en trayectoria sigue "3 m" hasta que Andrés confirme. |
| ¿Hay casos reales? | 1 | 1 | Ya aparecen los casos de Quick Wins en la UEES, pero sin resultados medidos. Faltan horas ahorradas reales y testimonios. |
| ¿Qué cifras respaldan la trayectoria? | 2 | 2 | Antes el HTML decía "0+" y la cifra solo aparecía al ejecutarse la animación; ahora está escrita. |
| ¿Qué es un AI Champion y cómo se forma? | 0 | 2 | Definición y método de 6 pasos en servicios y en el blog. |
| **Total** | **6 de 12** | **10 de 12** | |

**Para llegar a 11 o 12:** que Andrés confirme un solo plazo de retorno y entregue al menos un caso con horas medidas antes y después.

Límite de esta prueba: es una sola IA y una sola corrida por versión. Sirve como indicador de claridad, no como medición de GEO.

---

## Cómo se mide después de publicar

| Qué | Con qué | Quién | Cuándo |
|---|---|---|---|
| Menciones en las IA | Las 20 consultas, con capturas y la tabla de puntaje | Equipo o Andrés | Días 0, 30, 60 y 90 |
| Visitas que llegan desde IA | Fuentes de tráfico: chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com | Andrés | Mensual |
| Búsquedas y páginas indexadas | Google Search Console: enviar el sitemap el día 0; revisar consultas con "Andrés Barriga", "consultor IA Ecuador" y "capacitación IA empresas" | Andrés | Mensual |
| Solicitudes calificadas | Conteo de envíos del formulario (correo o registro del servidor) | Andrés | Mensual |
| Conversión | Envíos ÷ visitantes de Servicios y Asesorías | Andrés | Mensual |

**Condición para medir visitas y conversión:** la auditoría de privacidad del Drive indica que la versión nueva del sitio ya no carga Google Analytics. Para medir hay dos caminos, y la decisión es de Andrés y de la Persona 1:
1. Volver a activar la analítica solo después de que el visitante acepte.
2. Contar en el servidor los envíos del formulario y las visitas por página, sin cookies.

Sin una de las dos, el objetivo 2 solo se puede medir por el número de solicitudes.

---

## La rúbrica frente a lo que tenemos

No hay un archivo de rúbrica en el Drive ni en el correo. Se usa la del plan del equipo, que no publica pesos.

| Criterio | Cómo lo demostramos | Estado al mediodía | Qué falta |
|---|---|---|---|
| Respuesta al reto | Tabla antes/después de los hallazgos del sitio | 🟢 Tabla de SEO técnico y prueba de claridad listas en este documento | Las 20 consultas "antes" a las IA |
| Funcionamiento | Recorrido en vivo: tienda, pedido, curso, pago demo y bot rechazado | 🟡 La tienda, los cursos y el pago están en `persona3-tienda-cursos`; GEO en `persona2-geo` | Rama de la Persona 1 (inicio y formulario); juntar las tres ramas y recorrerlas |
| Viabilidad | Mismo HTML y PHP que usa Andrés; guía de cómo se usa y se publica | 🟡 Todo es HTML estático, sin dependencias nuevas | La guía corta de publicación |
| Claridad y colaboración | Los tres suben cambios con su cuenta y los tres exponen | 🟡 Jin Kun ya subió; Anthony tiene 4 commits locales | Subir `persona2-geo`; primer commit de la Persona 1 |

**Entregables:**

| Entregable | Estado |
|---|---|
| `docs/esquema.md` (propuesta, componentes y cómo se construye) | 🔴 No existe todavía. Debe unir las tres partes. |
| Código funcionando | 🟡 En tres ramas separadas; falta integrarlas en `main`. |
| Presentación final (reto, demo, beneficio, limitaciones y próximos pasos) | 🔴 No existe todavía. |

**Riesgo detectado:** el plan pide partir del sitio del archivo `pagina-andres-barriga.zip` del Drive. Esa versión ya trae `privacidad.html`, `gracias.html`, la carpeta `api/` y el formulario seguro, según la auditoría del Drive. La línea base del repositorio es la copia de la web publicada, que no los tiene. La Persona 1 debe decidir si trae esos archivos del zip en vez de rehacerlos.

---

## Guion de la parte de la Persona 2 en la presentación (3 minutos)

1. **El reto (30 s):** un gerente le pregunta a una IA quién lo capacita en IA en Ecuador. Hoy la web de Andrés no le da a la IA con qué responder: sin datos estructurados, sin `robots.txt`, sin `llms.txt`, y con las cifras de trayectoria en 0.
2. **Los hallazgos, antes y después (60 s):** la tabla de SEO técnico (de 1 a 8 de 8) y la prueba de claridad (de 6 a 10 de 12).
3. **Lo que cambió para el gerente (45 s):** resultado, precio, retorno y casos reales de Quick Wins en la UEES, visibles en servicios, asesorías y el blog.
4. **Los dos objetivos y cómo se medirán (45 s):** 12 de 20 respuestas de IA y 8 solicitudes calificadas al mes, a 90 días de publicar. Limitación que hay que decir: el GEO real solo se mide después de publicar.
