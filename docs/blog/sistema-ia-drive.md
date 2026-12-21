# Sistema de publicación del blog con IA y una carpeta de Drive

Los artículos los redacta una IA a partir de lo que el equipo sube a una carpeta de Drive. La planificación empieza **un mes antes** de publicar. La IA nunca inventa cifras: solo usa lo que está en la carpeta (regla de `extraccion-informacion.md`).

## 1. Estructura de la carpeta de Drive

```
Blog Andrés Barriga/
├── 00-sistema/            ← no se toca cada mes
│   ├── plantilla-articulo.html     (diseño aprobado: blog-v2 + artículo C)
│   ├── guia-de-estilo.md           (tono, estructura de 12 partes, palabras prohibidas)
│   ├── prompt-redaccion.md         (instrucciones para la IA)
│   └── preguntas-gerentes.md       (banco de preguntas por tema)
├── 2027-02/               ← un mes por carpeta, se abre el 1 del mes anterior
│   ├── calendario.md               (4 artículos: fecha, tema, pregunta, servicio)
│   ├── 01-quick-wins-contabilidad/
│   │   ├── brief.md                (pregunta, público, servicio al que lleva)
│   │   ├── fuentes/                (PDF, actas, encuestas, capturas de resultados)
│   │   ├── datos.csv               (cifras con etiqueta: verificado / declarado / pendiente)
│   │   ├── fotos/                  (con permiso firmado; nombre = descripción)
│   │   ├── testimonio.md           (texto literal + autorización)
│   │   ├── borrador.md             (lo escribe la IA)
│   │   └── estado.md               (borrador → revisión → aprobado → publicado)
│   └── 02-…/
└── publicados/            ← copia final de cada artículo y su fecha
```

## 2. Línea de tiempo de cada mes

| Cuándo | Qué pasa | Quién |
|---|---|---|
| Día −30 | Se abre la carpeta del mes y se llena `calendario.md` con 4 preguntas | Andrés y el equipo |
| Día −30 a −20 | Se suben fuentes, cifras, fotos con permiso y testimonios | Equipo |
| Día −20 | La IA revisa cada carpeta y lista qué falta (dato, foto, permiso) | IA |
| Día −15 | La IA escribe los 4 borradores con la plantilla y marca lo pendiente | IA |
| Día −10 | Andrés revisa los datos y el tono, y aprueba o pide cambios | Andrés |
| Día −5 | La IA genera el HTML, el esquema JSON-LD, la entrada del sitemap y la tarjeta para la portada | IA |
| Semanas 1 a 4 | Se publica un artículo por semana, siempre el mismo día | Automático |
| Día +30 | Se miden las preguntas a las IA y las visitas, y se actualiza un artículo viejo | IA y Anthony |

## 3. ¿Cada cuánto publicar?

**Recomendación: 1 artículo nuevo por semana (4 al mes) y 1 actualización real de un artículo anterior al mes.**

Por qué:

| Evidencia | Qué dice | Cómo la usamos |
|---|---|---|
| HubSpot, estudio con unos 13.500 clientes (circa 2012) | Las empresas B2B que publican 11 o más artículos al mes reciben cerca de 3 veces más tráfico que las que publican 1 o menos | Más volumen ayuda, pero 11 al mes no es realista para un consultor que publica con datos propios |
| HubSpot, experimento interno | El 92 % de sus leads del mes vino de artículos publicados en meses anteriores | Los artículos se acumulan: lo importante es no parar |
| Ahrefs, 17 millones de citas (jul-2025) | Los asistentes de IA citan contenido cerca de 25,7 % más reciente que los resultados de Google | Actualizar artículos con datos nuevos ayuda en GEO. Solo se cambia la fecha cuando hay un cambio real |
| Aggarwal et al., GEO (KDD 2024) | Cifras, citas y fuentes aumentan entre 30 y 40 % la visibilidad en respuestas de IA | Calidad por artículo antes que cantidad |

Con este ritmo hay 12 artículos y 3 actualizaciones al día 90, que es el corte del objetivo SMART 1 (12 de 20 respuestas de IA mencionan a Andrés). Con menos de 2 al mes no hay suficientes páginas para cubrir las 5 preguntas de la medición.

## 4. Qué hace la IA en cada artículo

1. Lee `brief.md`, `datos.csv`, `fuentes/` y `testimonio.md`.
2. Escribe con la estructura de 12 partes y el diseño aprobado. Cada cifra lleva su fuente; lo que no tiene fuente queda marcado como pendiente.
3. Genera tres salidas: el HTML del artículo, la tarjeta para la portada (foto, tema, pregunta, cifra principal) y una copia en `.md` para `llms.txt`.
4. Deja en `estado.md` la lista de lo que necesita revisar Andrés.

## Fuentes

- [HubSpot: blog strategy, quality vs. quantity](https://blog.hubspot.com/marketing/blog-strategy-quality-quantity)
- [MarketingProfs: blogging drives leads and traffic](https://marketingprofs.com/charts/2012/9218/blogging-drives-leads-website-traffic)
- [Ahrefs: Do AI assistants prefer to cite fresh content?](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/)
- Aggarwal et al., "GEO: Generative Engine Optimization", KDD 2024 (arXiv 2311.09735)
