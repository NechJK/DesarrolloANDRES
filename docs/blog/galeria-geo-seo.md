# ¿Se puede replicar el video en el blog? Cruce con GEO y SEO

**Respuesta corta:** sí, pero solo como **vitrina de casos** en la portada del blog. El cuerpo de los artículos no se esconde en acordeones ni galerías, porque buscadores e IA necesitan leer la respuesta directa sin interacción. El resto de las referencias (el encabezado oscuro con foto, la fila de cifras y el cierre dividido) va a las páginas de la web.

Prototipo: `blog/prototipos/blog-v2.html`.

## 1. Qué se toma de cada referencia y dónde va

| Pieza | Referencia | Blog | Resto de la web | Por qué |
|---|---|---|---|---|
| Galería en acordeón (la activa se ensancha y las demás se desenfocan) | Video | **Sí**, portada del blog: 3 o 4 casos destacados | Inicio: sección de casos | Muestra resultados con foto y cifra. Cada tarjeta enlaza a su artículo |
| Tarjetas de artículo con foto, tema, pregunta y fecha | Navis | **Sí**, listado del blog | — | Son la "preview" de cada artículo |
| Etiquetas en píldora | Navis | **Sí**, tema de cada artículo | Servicios | Muestran el tema sin usar mayúsculas |
| Fila de cifras | Navis | Solo en el encabezado del blog | **Inicio y servicios** | Cada cifra necesita su fuente; con muchas el blog parece una landing |
| Encabezado oscuro con foto | Corporatex | Portada del blog | **Inicio** | En los artículos se usa un encabezado claro, que se lee mejor |
| Acordeón "+" | Corporatex | Navegación por temas y preguntas frecuentes | Servicios y asesorías (preguntas frecuentes) | Ver la regla de GEO abajo |
| Cierre dividido (foto y llamada a la acción) | Corporatex | Al final del blog y de cada artículo | Todas las páginas | Una sola llamada a la acción por página |

## 2. Cruce con GEO y SEO

| Riesgo de la galería o el acordeón | Qué dice la evidencia | Cómo quedó resuelto en blog-v2 |
|---|---|---|
| Texto oculto en el acordeón | Google indexa el contenido de pestañas y acordeones si está en el HTML. Muchos rastreadores de IA no ejecutan JavaScript | Todo el texto (citas, cifras, enlaces) está en el HTML. El JavaScript solo cambia qué tarjeta se ve grande |
| Respuesta escondida | El estudio GEO premia la respuesta directa con cifras y fuentes | El acordeón se usa solo para navegar. La respuesta de cada artículo va visible arriba, en "Respuesta en 30 segundos" |
| Enlaces genéricos ("Leer más") | Un texto de enlace descriptivo ayuda a entender la página de destino | Ahora dicen "Leer el caso Quick Wins", "Leer la guía de capacitación", etc. |
| Imagen principal lenta (LCP) | La imagen del encabezado es el elemento más grande | Se precarga con `fetchpriority="high"`; las de la galería y las tarjetas cargan diferido (`loading="lazy"`) |
| Saltos de diseño (CLS) | El ancho de las fotos cambia al animarse | La galería tiene alto fijo y las imágenes declaran `width` y `height` |
| Solo funciona con mouse | En celular no hay hover | Funciona con toque y teclado; en celular las tarjetas se apilan |
| Datos estructurados | El blog no tenía marcado | Se añadió `Blog` con 3 `BlogPosting` enlazados a `#andres-barriga` y a cada servicio (`about`) |
| Fechas | Las fechas visibles deben coincidir con `datePublished` | Ahora son `<time datetime>` |
| Testimonios inventados | E-E-A-T y la regla de no inventar datos | Las citas actuales son sintéticas y están marcadas. Antes de publicar se reemplazan por citas reales con autorización (`testimonio.md` en Drive) |
| Movimiento | Accesibilidad | Se respeta "reducir movimiento" del sistema |

## 3. Errores de la web que el blog no debe repetir

No encontré en el Drive un documento de errores. La carpeta de Andrés solo tiene la propuesta, la convocatoria, fotos y carpetas vacías. Uso la auditoría del repositorio (`README.md` y `docs/objetivos-smart.md`):

| Error detectado en la web | Regla para el blog |
|---|---|
| El nombre y el cargo de Andrés cambian entre páginas ("Andrés Barriga Gonzaga", "Consultor de IA", etc.) | Firma única en todos los artículos, igual a la del JSON-LD `#andres-barriga` |
| El retorno decía "3 meses" en una página y "3 a 6 meses" en otra | El blog usa solo la cifra aprobada ("3 a 6 meses") hasta que Andrés confirme otra |
| `lang="en"` y `og:locale` duplicado en el inicio | Los artículos usan `lang="es"` y `og:locale` `es_EC` |
| Sin JSON-LD, sitemap, robots ni llms.txt | Cada artículo nuevo entra en el sitemap, en llms.txt y en el `Blog` de la portada |
| Sin casos, testimonios ni preguntas frecuentes | El blog los aporta: casos en la galería y preguntas frecuentes en cada artículo |
| El año del informe GEM no coincide | Fuera del alcance del blog, por indicación del equipo |

## 4. Decisión propuesta

1. Portada del blog = `blog-v2.html`: encabezado oscuro, galería de casos, temas y tarjetas.
2. Página de cada artículo = estructura del diseño C con animaciones, más un encabezado claro con foto que siga la misma línea visual.
3. Inicio y servicios (Lolita y Persona 1): encabezado oscuro con foto, fila de cifras y cierre dividido, con las skills del paquete `para-lolita`.
