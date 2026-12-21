# El blog de Andrés, de principio a fin

Documento para la presentación · Persona 2 (Anthony) · 21-12-2026

Cuenta el blog en cuatro pasos y en orden: **qué vimos en otros**, **cómo lo vamos a armar**, **cómo se publica** y **qué resultado esperamos**. Cada paso cierra con una frase para la diapositiva. El detalle técnico está en [plan-blog.md](plan-blog.md).

---

## Paso 1. Qué aprendimos del benchmark

**Pregunta:** ¿qué hacen los consultores de IA cuyo blog sí aparece en Google y en las respuestas de las IA?

Revisamos 6 blogs activos en diciembre de 2026: tres en español (Miss Yera en Perú, Javadex en España, Somos Camaleón en México) y tres en inglés (Marketing AI Institute, Section, Lead with AI).

**Lo que tienen en común los mejores:**

| Qué hacen | Ejemplo |
|---|---|
| Responden la pregunta en las primeras 2 líneas | Javadex abre con el precio: "parte de 5.000 € por equipo" |
| Usan títulos en forma de pregunta | "¿Cómo evaluar una propuesta de capacitación en IA?" (Miss Yera) |
| Ponen una tabla para decidir | Comparar dos propuestas lado a lado |
| Muestran cifras y casos propios | Presupuesto de ejemplo, caso con horas ahorradas |
| Firman con un autor real y su trayectoria | Caja de autora con cargo y experiencia |
| Escriben para quien compra, no para técnicos | "Qué debe preguntar un directorio sobre IA" |
| Tienen una sola llamada a la acción | Diagnóstico gratis de 30 minutos |

**Lo que hacen mal y no vamos a copiar:**
- publicar cientos de artículos y cambiar todas las fechas el mismo día;
- poner cifras de clientes sin respaldo;
- anunciar un `llms.txt` que no existe.

**El hueco que encontramos:** ninguno de los tres blogs en español tiene feed RSS, y en Ecuador no encontramos un blog de consultoría de IA dirigido a gerentes.

> **Para la diapositiva:** "Los blogs que las IA citan responden rápido, muestran cifras propias y firman con un experto real. Ese es el modelo."

---

## Paso 2. La estructura que vamos a seguir

### 2.1 Tres temas, uno por cada tipo de gerente

| Tema | A quién le habla | Primeros artículos |
|---|---|---|
| **Decidir con IA** | Gerencia general, tecnología e innovación | ¿Cuánto cuesta una asesoría de IA y qué incluye? · 5 errores al invertir en IA |
| **Formar equipos que construyen** | Recursos humanos y capacitación | ✅ Qué es un AI Champion · Cómo evaluar una propuesta de capacitación en IA |
| **Quick Wins por área** | Contabilidad, nómina, reportes | ✅ La nómina que tomaba dos semanas · 3 casos de la UEES |

✅ = ya publicado en la demo.

### 2.2 La misma estructura en cada artículo

```
1. Tema (etiqueta pequeña)
2. Título en forma de pregunta
3. Entrada de 2 líneas
4. Autor y fechas (publicado / actualizado)
5. "En resumen": la respuesta directa
6. 3 a 5 subtítulos en forma de pregunta, cada uno con la respuesta al inicio
7. Una tabla de decisión o de cifras
8. Un caso o dato propio
9. Preguntas frecuentes (3 a 5)
10. Fuentes
11. Caja de autor
12. Llamada a la acción: servicio relacionado + "Solicite una conversación"
```

Cada parte cumple una función:

| Parte | Para el gerente | Para Google y las IA |
|---|---|---|
| "En resumen" y respuestas al inicio | Entiende en 30 segundos | Es el párrafo que la IA copia en su respuesta |
| Tabla y caso propio | Tiene argumentos para su jefe | Las cifras son lo que más aumenta las citas (paso 4) |
| Fuentes | Confía en lo que lee | Citar fuentes también aumenta las citas (paso 4) |
| Autor y fechas | Sabe quién lo dice y si está vigente | Google pide autor real y fechas honestas |
| Llamada a la acción | Sabe qué hacer después | Se cuenta cuántas solicitudes vienen del blog |

### 2.3 De dónde sale el contenido
No inventamos datos. Cada artículo sale de un material real de Andrés:

| Material | Dónde está | Qué artículos permite |
|---|---|---|
| Entrevista del hackathon | Transcripción | AI Champions, Quick Wins, retorno de 3 a 6 meses |
| Propuesta ejecutiva de la asesoría | Drive | Precios, 5 componentes, errores al invertir |
| Convocatoria Quick Wins UEES | Drive | Casos por área |
| Resultados medidos de las cohortes | **Pedir a Andrés** | Informe "Quick Wins en cifras" |
| Grabaciones de clases | **Pedir a Andrés** | Preguntas reales de gerentes |

### 2.4 El diseño
Es el mismo sistema de diseño de la web: paleta de la marca (`#0A0908`, `#22333B`, `#5E503F`, `#C6AC8F`), tipografía Neue Montreal, recuadro "En resumen" y llamada a la acción en azul oscuro. No se inventa un estilo nuevo.

> **Para la diapositiva:** "Tres temas, uno por gerente. Cada artículo tiene la misma estructura de 12 partes, pensada para que lo entienda un gerente en 30 segundos y una IA lo pueda citar."

---

## Paso 3. Cómo se publica

### 3.1 El recorrido de un artículo

```
Material de Andrés (clase, caso o documento)
   → Borrador en Google Docs
   → Andrés revisa datos y voz
   → Se descarga como Markdown (Archivo → Descargar → Markdown)
   → Se completa la ficha (título, fechas, tema, preguntas frecuentes, fuentes)
   → El script genera la página con el diseño de la web
   → Revisión final
   → Se publica en Hostinger
```

**Lo que el script actualiza solo con cada artículo:**
- la página HTML del artículo, con sus datos estructurados;
- el índice del blog;
- `sitemap.xml`, para Google;
- `llms.txt` y una copia en texto del artículo, para las IA;
- el feed RSS, para lectores y un futuro boletín.

### 3.2 Por etapas

| Etapa | Cómo se hace | Por qué |
|---|---|---|
| **Hoy (demo)** | Los 2 artículos en HTML, ya validados | No hace falta más para mostrarlo |
| **Primer mes después de publicar** | Markdown + un script en Python | Sin costo ni programas nuevos en el servidor; elimina errores de copia |
| **Con más de unos 15 artículos** | Eleventy + un editor en el navegador | Andrés escribe solo, sin tocar código |

**Descartado: WordPress.** Habría que rehacer el diseño, suma actualizaciones y seguridad, y no mejora el SEO.

### 3.3 El día de la publicación
1. Andrés publica la web nueva (el equipo no publica en andresbarriga.com).
2. Se comprueba que `robots.txt`, `sitemap.xml` y `llms.txt` respondan bien.
3. Se envía el `sitemap.xml` a Google Search Console.
4. Se anota la fecha: es el **día 0** para medir.

### 3.4 El ritmo
2 artículos al mes, que salen de las clases y los casos de Andrés. Un informe anual propio ("IA en empresas de Ecuador"). Las fechas solo se cambian cuando el contenido cambia de verdad.

> **Para la diapositiva:** "Andrés escribe como ya escribe, en Google Docs. Un script lo convierte en página con el diseño de la web y avisa a Google y a las IA. Hoy sin costo; cuando crezca, un editor en el navegador."

---

## Paso 4. Qué resultado esperamos y por qué

### 4.1 Lo que dice el estudio
**"GEO: Generative Engine Optimization"**, de Aggarwal y otros, Princeton e IIT Delhi, publicado en la conferencia KDD 2024 ([arXiv 2311.09735](https://arxiv.org/abs/2311.09735)).

Los autores cambiaron páginas web de distintas formas y midieron cuánto de cada página aparecía en las respuestas de un buscador con IA.

| Qué se le agregó a la página | Efecto en la visibilidad dentro de la respuesta de la IA |
|---|---|
| Estadísticas y cifras | Entre +30 y +40 % |
| Citas textuales de expertos | Entre +30 y +40 % |
| Fuentes citadas | Entre +30 y +40 % |
| Texto más claro y fácil de leer | Entre +15 y +30 % |
| Repetir palabras clave | **No ayuda** (en Perplexity, unos 10 % peor) |

**El dato más importante para Andrés:** las páginas que estaban más abajo en los resultados fueron las que más ganaron. En la quinta posición, citar fuentes aumentó la visibilidad en **+115 %**. Las que ya estaban primeras ganaron poco o perdieron. El sitio de Andrés hoy es un sitio poco visible, así que está en el grupo que más gana.

### 4.2 Lo que dice Google
- Para aparecer en las respuestas de IA de Google basta con que la página esté indexada y sea útil. No hace falta ningún truco especial ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)).
- Pide contenido original, con experiencia propia y autor real.
- No usa `llms.txt`. Lo mantenemos porque cuesta casi nada y otras IA pueden leerlo, pero no es lo que mueve el resultado.

### 4.3 De la táctica al resultado

```
Lo que hacemos             →  Lo que cambia                   →  Cómo lo medimos
───────────────────────────────────────────────────────────────────────────────────
robots.txt + sitemap       →  Google y las IA encuentran       →  Páginas indexadas
                              las páginas                         (Search Console)
Cifras, casos y fuentes    →  Las IA citan a Andrés en sus     →  Objetivo 1:
en cada artículo              respuestas                          12 de 20 respuestas
"En resumen" + llamada     →  El gerente entiende y pide       →  Objetivo 2:
a la acción con ?origen=      una conversación                    8 solicitudes al mes
```

### 4.4 Lo que esperamos, con fechas

| Cuándo | Qué debería verse | Indicador |
|---|---|---|
| Día 0 | Web publicada, sitemap enviado | Línea base de las 20 consultas a las IA |
| Día 30 | Páginas indexadas; primeras visitas desde IA | Search Console y origen de las solicitudes |
| Día 60 | Andrés aparece en las preguntas sobre él y su web (preguntas 1 y 4) | Respuestas correctas de 20 |
| Día 90 | Andrés aparece en recomendaciones de consultor en Ecuador | **12 de 20** respuestas y **8 solicitudes al mes** |

### 4.5 Lo que hay que decir con honestidad
- **El +30 a +40 % es del estudio, no una promesa.** Se midió en un experimento con muchas búsquedas, no en la web de Andrés. Nos dice qué tácticas funcionan, no cuánto va a crecer esta web.
- **El estudio mide si la IA usa la página cuando ya la encontró.** Primero hay que estar indexado: por eso van antes el `robots.txt` y el `sitemap.xml`.
- **El resultado real solo se mide después de publicar.** Hoy tenemos la línea base técnica (de 1 a 8 de 8) y la de claridad (de 6 a 10 de 12). La de las IA se toma antes de publicar.
- **Depende de los datos de Andrés.** Sin cifras propias de sus casos, perdemos la táctica que más funciona.

> **Para la diapositiva:** "Un estudio de Princeton muestra que agregar cifras, citas y fuentes aumenta entre 30 y 40 % la visibilidad en respuestas de IA, y que los sitios poco visibles son los que más ganan. Nuestra meta: que a los 90 días Andrés aparezca en 12 de 20 respuestas de IA y reciba 8 solicitudes calificadas al mes."

---

## Resumen en una sola diapositiva

| Paso | En una línea |
|---|---|
| Benchmark | Los blogs que las IA citan responden rápido, muestran cifras propias y firman con un experto real |
| Estructura | 3 temas por tipo de gerente; 12 partes fijas por artículo; contenido solo de material real de Andrés |
| Publicación | Google Docs → Markdown → script → Hostinger; 2 artículos al mes |
| Resultado | Cifras, citas y fuentes: +30 a +40 % de visibilidad según el estudio; meta de 12 de 20 respuestas de IA y 8 solicitudes al mes a los 90 días |
