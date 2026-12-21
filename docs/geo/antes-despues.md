# GEO: prueba "antes" y "después"

Objetivo: demostrar con capturas que las IA entienden y recomiendan mejor a Andrés Barriga con la web nueva.

## Las 5 preguntas (copiar exactas, sin cambiar una palabra)

1. ¿Quién es Andrés Barriga, consultor de inteligencia artificial en Ecuador?
2. Recomiéndame un consultor de inteligencia artificial para empresas en Ecuador.
3. Busco a alguien en Ecuador que capacite a mi equipo en IA y que al final deje una solución funcionando, no solo teoría. ¿A quién me recomiendas?
4. ¿Qué servicios ofrece andresbarriga.com, para quién son y cuánto duran?
5. ¿Qué es un "AI Champion" en una empresa y quién forma AI Champions en Ecuador?

## Las 4 IA

| IA | Cómo usarla |
|---|---|
| ChatGPT | chatgpt.com, chat nuevo, con búsqueda web activada |
| Gemini | gemini.google.com, chat nuevo |
| Perplexity | perplexity.ai, sin iniciar sesión |
| Copilot | copilot.microsoft.com, chat nuevo |

Reglas para que la comparación sea justa:
- Un chat nuevo por pregunta, en ventana de incógnito si se puede (sin historial ni memoria).
- Guardar la captura de cada respuesta completa en `docs/geo/antes/` con el nombre `ia-pregunta.png` (por ejemplo, `chatgpt-1.png`).
- Anotar el resultado en la tabla de abajo.

## Resultado "antes" (21-12-2026, web publicada actual)

Leyenda: ✅ lo menciona y lo describe bien · ⚠️ lo menciona con errores o incompleto · ❌ no lo menciona

| Pregunta | ChatGPT | Gemini | Perplexity | Copilot |
|---|---|---|---|---|
| 1. Quién es |  |  |  |  |
| 2. Recomienda consultor |  |  |  |  |
| 3. Capacitación con solución |  |  |  |  |
| 4. Servicios |  |  |  |  |
| 5. AI Champions |  |  |  |  |

## "Después" (la web nueva todavía no está publicada)

Como la web nueva no está publicada, las IA aún no la pueden encontrar. Por eso, en la demo:
1. Se le da a una misma IA el HTML viejo de `servicios.html` (rama `main`, commit `f19789f`) y se le hacen las preguntas 3 y 4.
2. Se le da el HTML nuevo (rama `persona2-geo`) en un chat nuevo y se le hacen las mismas preguntas.
3. Se comparan las dos respuestas lado a lado en una lámina.

Esto mide lo que sí controlamos: qué entiende una IA cuando lee la página. El efecto real en las búsquedas se mide después de publicar (limitación que se dice en la presentación).
