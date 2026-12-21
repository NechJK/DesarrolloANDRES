# Síntesis: benchmark de diseño de artículos con datos

**Método:** análisis del HTML de 6 páginas de artículo, más los 3 prototipos propios. **Páginas:** 6 de 7 previstas.
**Fecha:** 21-dic-2026. **Responsable:** Anthony (Persona 2), con apoyo de Claude.

## Resumen ejecutivo

Las 6 páginas abren con un resumen de cifras o conclusiones antes del cuerpo. 5 de 6 ponen bajo cada gráfico un pie que dice la conclusión, no solo el título. Ninguna usa tarjetas de cifra grande ni líneas de tiempo, que es justo lo que proponen los diseños A y B: sirven para diferenciarse, pero con moderación. El modelo más útil para un sitio estático es el gráfico de barras en HTML/CSS de Lead with AI, porque se indexa, es accesible y no necesita imágenes.

## Páginas analizadas

| # | Página | Lo más útil para nosotros |
|---|---|---|
| 1 | McKinsey / BCG | No se pudo analizar (bloqueo 403 o tiempo de espera) |
| 2 | Linear, artículo sobre CI | Un gráfico por sección y un pie que explica la cifra |
| 3 | Pew Research, IA pública vs. expertos | Gráficos al lado del texto, "Key findings" y caja de metodología |
| 4 | Anthropic Economic Index, sep. 2025 | Índice numerado por capítulos y figuras numeradas |
| 5 | Lead with AI, AI Champion programs | Barras en HTML/CSS y pasos con "Your output" |
| 6 | Miss Yera, evaluar capacitación IA | Índice lateral, fecha de actualización, tabla, FAQ y "Cómo citar" |
| 7 | Ramp, heavy AI adopters | "Key Takeaways" con la cifra en negrita y gráficos interactivos |

## Temas clave

### 1. Resumen primero
**Frecuencia:** 6 de 6.
**Qué se observó:** las páginas usan "Key findings", "We find:", "Key Takeaways" o "RESUMEN" antes del cuerpo.
**Implicación:** el bloque "En 30 segundos" de C o la banda de cifras de A y B está alineado con el mercado. Se mantiene.

### 2. El gráfico dice la conclusión
**Frecuencia:** 5 de 6 con pie explicativo.
**Implicación:** cada figura del blog lleva un pie con la conclusión en negrita y la fuente. Además, esto le da a las IA una frase lista para citar (GEO).

### 3. Gráficos casi nunca en HTML
**Frecuencia:** PNG en 3 de 6, HTML/CSS en 1, iframe en 1 y sin gráficos en 1.
**Implicación:** usar barras en HTML/CSS, como el diseño A, es mejor que imágenes. Así el dato queda en el texto de la página y las IA lo pueden leer.

### 4. Índice y estructura navegable
**Frecuencia:** 2 confirmados y 2 probables.
**Implicación:** un índice lateral fijo, como en el diseño A, es estándar en los artículos largos. En móvil se vuelve un bloque normal.

### 5. Pasos con entregable
**Frecuencia:** 3 de 6 con pasos o secuencia.
**Implicación:** el "Lo que obtiene" del diseño C sigue el patrón de Lead with AI. Sirve para las guías.

### 6. Tarjetas de cifra grande y líneas de tiempo: ausentes
**Frecuencia:** 0 de 6.
**Implicación:** son un diferenciador, pero si se abusa el blog parece una landing. Máximo 3 o 4 cifras, solo arriba y cada una con su fuente.

## Hallazgos y oportunidades

| Hallazgo | Oportunidad | Impacto | Esfuerzo |
|---|---|---|---|
| Todas resumen arriba | Banda de cifras o "En 30 segundos" en cada artículo | Alto | Bajo |
| El pie dice la conclusión | Pie con conclusión en negrita y fuente | Alto (GEO) | Bajo |
| Barras en HTML, no imagen | Componente `.bars` reutilizable en blog.css | Medio | Bajo |
| Miss Yera tiene fecha de actualización, FAQ y "Cómo citar" | Añadir "Cómo citar" y fecha de actualización visible | Medio (GEO) | Bajo |
| Nadie usa líneas de tiempo | Línea de tiempo de B para los programas | Medio | Bajo |
| La llamada a la acción comercial es rara en los artículos de datos | Una sola llamada a la acción por artículo, al final o en la ficha lateral | Medio | Bajo |

## Recomendaciones

1. **Alta:** tomar como base el diseño elegido (A, B o C) y sumar siempre el resumen arriba, el pie con la conclusión y las barras en HTML.
2. **Media:** combinar formatos por tipo de artículo: B para casos y resultados, C para guías prácticas y A para opinión o análisis.
3. **Media:** añadir "Cómo citar" y la fecha de actualización visible, como Miss Yera.
4. **Baja:** caja plegable "Cómo medimos esto" cuando haya cifras propias.

## Preguntas pendientes

- Cómo maquetan McKinsey y BCG (no se pudo acceder).
- Anchos y tamaños de letra reales: hay que medirlos en un navegador.
- Miss Yera: la página tiene fecha del 9-nov-2026 y autora "Gera Flores". Confirmar que es un competidor independiente.

## Notas de método

Se analizó el HTML descargado, no la página renderizada. Stripe se descartó porque arma el texto con JavaScript. Las conclusiones de diseño son interpretación sobre esas observaciones.
