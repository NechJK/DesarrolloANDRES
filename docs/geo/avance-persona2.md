# Avance Persona 2: GEO, contenido y blog

**Responsable:** Anthony · **Rama:** `persona2-geo` (no toca `main` ni los archivos de las otras personas) · **Fecha:** 21-12-2026

## Estado por tarea del plan

| Tarea | Estado | Dónde |
|---|---|---|
| 5 preguntas "antes" a 4 IA con capturas | 🟡 Preguntas listas; **falta hacerlas y guardar capturas** | `docs/geo/antes-despues.md` |
| Asesorías y servicios reescritos para el gerente (resultado, retorno, preguntas frecuentes) | ✅ | `servicios.html`, `asesorias.html` |
| Trayectoria: cifras reales en el HTML | ✅ 500+, 30-60 %, 3 m (antes decía 0) | `trayectoria.html` |
| Trayectoria: Guinness | ✅ ya estaba; ahora también en la descripción y en `llms.txt` | `trayectoria.html` |
| Trayectoria: testimonios en video | 🔴 Sin videos de testimonios todavía | — |
| Un solo h1, títulos en orden, alt, idioma es | ✅ en mis 3 páginas | — |
| Datos estructurados: Person, ProfessionalService, FAQPage, Article | ✅ | ver tabla de abajo |
| Bloque Course para la Persona 3 | ✅ listo para copiar | `docs/geo/schema-para-equipo.md` |
| 2 artículos: AI Champions y caso Quick Wins | ✅ | `blog/` |
| robots.txt, sitemap.xml, llms.txt | ✅ | raíz del repo |
| "Después": comparar HTML viejo y nuevo con la misma IA | 🟡 Método listo; se hace al final | `docs/geo/antes-despues.md` |

## Qué cambió, página por página

### servicios.html
- Título: "Capacitación en IA para empresas en Ecuador".
- Mensaje central: capacitación que termina en una solución funcionando, con retorno medido en horas ahorradas (3 a 6 meses en la aceleración).
- Cada programa tiene un bloque "Resultado para el gerente".
- 8 preguntas frecuentes visibles (qué obtengo, cómo se mide el retorno, qué programa elegir, si hay que programar, modalidad, qué es un AI Champion, quién contrata, cuánto cuesta).
- Datos estructurados: 3 `Service`, `FAQPage` y `BreadcrumbList`.

### asesorias.html
- Título: "Asesoría estratégica en IA para gerentes".
- Bloque "Resultado para la gerencia": portafolio de iniciativas priorizado por impacto, riesgo y retorno.
- Condiciones corregidas: antes decía "capacitación presencial in-house", que era texto copiado de servicios.
- 6 preguntas frecuentes visibles.
- Datos estructurados: `Service` con los planes Base, Pro y Estratégico, `FAQPage` y `BreadcrumbList`.

### trayectoria.html
- Título: "Andrés Barriga, MBA • Consultor de IA aplicada a negocios en Ecuador".
- Cifras reales escritas en el HTML (la animación sigue funcionando).
- Error corregido: el párrafo del MBA terminaba en `IA/p>`.
- La imagen de la fundación no cargaba porque su nombre tenía un espacio; ahora se llama `fundacion_imagen.webp`.
- Datos estructurados: `Person` (la ficha central de Andrés para las IA), `ProfessionalService`, `ProfilePage` y `BreadcrumbList`.

### Archivos nuevos
- `robots.txt`: permite de forma explícita a GPTBot, ClaudeBot, PerplexityBot, Google-Extended y otros. Bloquea `pago.html`, `gracias-compra.html` y `api/`.
- `sitemap.xml`: incluye las páginas de las 3 personas y el blog.
- `llms.txt`: resumen de Andrés pensado para que lo lean las IA (quién es, a quién ayuda, servicios, diferencial).
- `blog/index.html`, `blog/ai-champions.html` y `blog/caso-quick-wins.html`, con datos estructurados `Article`.
- `assets/css/geo.css`, `assets/css/blog.css` y `assets/js/geo.js`: estilos y comportamiento propios. **El CSS compartido no se tocó.**

## Lo que necesito de mis compañeros

**Persona 1 (inicio, plantilla, formulario)**
- Pegar en el `<head>` de `index.html` el bloque `Person` y `ProfessionalService` de `docs/geo/schema-para-equipo.md`.
- `index.html` tiene `lang="en"`; debe ser `lang="es"`. También declara `og:locale` dos veces (es y en); debe quedar solo `es_EC`.
- Agregar `assets/js/geo.js` a la plantilla base. Sin él, al abrir una pregunta frecuente después de llegar navegando desde otra página, el final de la página puede quedar cortado.
- Si el blog debe usar la plantilla base, avisarme y lo paso. Hoy usa una plantilla ligera propia con la misma paleta.
- El revisor de diseño marca problemas que ya venían en el CSS compartido: texto gris `#858484` sobre blanco con contraste insuficiente, y sombras de brillo de color. Lo dejo a tu criterio, porque son tus archivos.

**Persona 3 (tienda, cursos, pago)**
- Copiar el bloque `Course` de `docs/geo/schema-para-equipo.md` en `cursos.html`.
- Confirmar los nombres de archivo `desarrollos.html` y `cursos.html`, porque ya están en `sitemap.xml` y `llms.txt`.

## Lo que salió del Drive de Andrés (revisado el 21-12-2026)
Carpeta "HACKATHON MENTORIAS". Solo dos carpetas tienen archivos. Las demás están vacías: Preguntas frecuentes, Datos de contacto autorizados, Público objetivo, Temarios y contenidos, Materiales de clase y 05_Contenido_y_Recursos.

| Fuente | Qué aporta | Dónde se usó |
|---|---|---|
| "Consultoría de IA - Propuesta ejecutiva original" (carpeta 06_Información_para_la_Web / Servicios y propuesta de valor) | Precios de la asesoría: USD 1.200 al mes, o USD 11.400 al año (USD 950 al mes) con el diseño de un agente de IA personalizado incluido. También los 5 componentes de la asesoría. | `asesorias.html`: nueva condición "Inversión", respuestas a "¿Qué incluye la asesoría?" y "¿Cuánto cuesta la asesoría?", precios en los datos estructurados. `llms.txt`. |
| "Quickwins-Edition-Two - Convocatoria 2026.pdf" (04_Cursos_y_Mentorías / Cursos que ha dictado) | Programa Quick Wins de la UEES (Centro Eureka): al menos 1 automatización por participante, 2 meses, 5 fases. Casos reales de la cohorte I (2025). Andrés figura como capacitador. | `blog/caso-quick-wins.html`: sección con casos reales. `servicios.html`: pregunta "¿Hay casos reales de este método?". `llms.txt`. |
| Carpeta "QuickWins 2 - Entrega de diplomas" (compartida aparte) | Fotos de la entrega de diplomas, con nombres de personas. | No se usaron: hace falta el permiso de las personas que aparecen. |

## Lo que hay que confirmar con Andrés (no inventar)
- **Precios:** ya publicados, según la propuesta. Falta saber a cuál de los planes Base, Pro o Estratégico corresponden USD 1.200 y USD 11.400, porque la propuesta describe una sola asesoría con modalidad mensual o anual.
- **"Una solución por persona":** ✅ confirmado. La convocatoria de Quick Wins lo garantiza: al menos 1 automatización funcional por participante.
- **Retorno:** la web decía "3 meses" y en la entrevista dijo "3 a 6 meses". Usé "entre 3 y 6 meses". El Drive no lo aclara.
- **Testimonios en video, logos y nombres de clientes:** no hay en el Drive.
- **Fotos de Quick Wins:** permiso para publicar la foto grupal de la entrega de diplomas.
- **La cifra de 30 a 60 % de reducción de tiempo operativo** ya estaba en la web; conviene respaldarla con un caso.
- **Modalidad de la asesoría:** la propuesta no dice si es presencial o remota; quedó "se acuerda con cada empresa".

## Skills instaladas para este trabajo
- De `google/skills`: `google-analytics-admin-api-basics`, `google-analytics-data-api-basics`, `finding-google-skills`, `retrieving-developer-knowledge`. El resto del repositorio (unas 250 skills) es de Google Cloud, Ads y Android, y no sirve para esta web.
- De `agricidaniel/claude-seo`, encontradas con `find-skills` (más de 36.000 estrellas en GitHub): `seo`, `seo-geo`, `seo-schema`, `seo-audit`, `seo-technical`, `seo-content`, `seo-page`, `seo-local`, `seo-sitemap`, `seo-agentic`, `seo-images` y `seo-plan`.

## Decisiones tomadas
- El informe GEM queda fuera del trabajo de GEO, por indicación del equipo. No se tocó su página ni se incluyó en `sitemap.xml` ni en `llms.txt`.
- Las cifras de la nómina del artículo de Quick Wins están marcadas como ejemplo ilustrativo; no son de un cliente.
- La proporción de AI Champions por grupo se presenta como una observación de Andrés, no como una garantía.

## Cómo verlo
```bash
python -m http.server 5500
```
Abrir http://localhost:5500/servicios.html, `/asesorias.html`, `/trayectoria.html` y `/blog/`.

Validar los datos estructurados: pegar el HTML de cada página en https://validator.schema.org/ (opción "Code snippet").
