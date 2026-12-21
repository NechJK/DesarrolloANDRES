# Cómo extraemos la información para redactar los artículos

Persona 2 (Anthony) · 21-12-2026

**Regla principal:** cada dato del artículo sale de una fuente que se puede señalar. Lo que no está en una fuente se marca como pendiente y se le pide a Andrés; nunca se inventa.

Esta regla tiene dos razones:
- **El gerente tiene que poder confiar en lo que lee.**
- **Las IA citan más los contenidos con cifras y fuentes** (estudio GEO, 2024). Una cifra inventada destruye esa confianza.

---

## 1. El proceso en 6 pasos

```
1. Pregunta     →  2. Fuentes     →  3. Ficha de      →  4. Huecos      →  5. Redacción   →  6. Verificación
   del gerente      del inventario     extracción          marcados          en 12 partes      y visto bueno
```

| Paso | Qué se hace | Qué sale |
|---|---|---|
| **1. Pregunta** | Se elige la pregunta que hace un gerente real, dentro de uno de los 3 temas | El título del artículo |
| **2. Fuentes** | Se buscan en el inventario las fuentes que responden esa pregunta (tabla 2) | Lista de fuentes con su ubicación |
| **3. Extracción** | Se lee cada fuente y se copian a la ficha solo los datos útiles, con su ubicación exacta y su tipo (tabla 3) | Ficha de extracción |
| **4. Huecos** | Lo que el artículo necesita y ninguna fuente dice se marca `[PENDIENTE: …]` | Lista de preguntas para Andrés |
| **5. Redacción** | Cada dato de la ficha se coloca en su parte de la estructura (resumen, tabla, caso, preguntas frecuentes) | Borrador |
| **6. Verificación** | Cada frase con un dato se revisa contra la ficha; Andrés aprueba; se confirman los permisos de fotos y nombres | Artículo listo para publicar |

---

## 2. Inventario de fuentes

| Fuente | Dónde está | Tipo | Qué tan confiable es |
|---|---|---|---|
| Propuesta ejecutiva de la asesoría | Drive / 06_Información_para_la_Web / Servicios y propuesta de valor | Documento de Andrés | **Verificado**: Andrés lo escribió para la web |
| Convocatoria Quick Wins cohorte II (PDF, 9 páginas) | Drive / 04_Cursos_y_Mentorías / Cursos que ha dictado | Documento institucional UEES | **Verificado** |
| Fotos de la entrega de reconocimientos de Quick Wins | Drive / QuickWins 2 - Entrega de diplomas (30 fotos) | Fotos | Reales, pero **muestran a personas con nombre**: requieren permiso |
| Entrevista con Andrés en el hackathon | Transcripción | Lo que dijo Andrés | **Declarado**: Andrés debe confirmar las cifras |
| Páginas de servicios y asesorías de la web | `servicios.html`, `asesorias.html` | Texto ya validado con las fuentes de arriba | Derivado |
| Resultados medidos de las cohortes | **No existen en el Drive** | — | Pendiente |
| Temarios, materiales de clase, preguntas de clientes | Carpetas del Drive **vacías** | — | Pendiente |

**Cada dato lleva una de estas 4 etiquetas:**

| Etiqueta | Significa | Cómo se escribe en el artículo |
|---|---|---|
| **Verificado** | Está escrito en un documento de Andrés o de la institución | Se afirma tal cual |
| **Declarado** | Andrés lo dijo, pero no hay documento | Se afirma solo después de que Andrés lo confirme |
| **Ilustrativo** | Ejemplo para explicar, no un caso real | Se marca con una nota visible: "ejemplo ilustrativo" |
| **Pendiente** | Hace falta y no está en ninguna fuente | `[PENDIENTE: …]` resaltado; no se publica así |

---

## 3. La ficha de extracción

Hay una ficha por artículo, con una fila por dato:

| # | Dato extraído | Tipo | Etiqueta | Fuente y ubicación exacta | Va en la parte |
|---|---|---|---|---|---|
| 1 | "1+ automatización funcional por participante" | Cifra | Verificado | Convocatoria Quick Wins, pág. 3 | En resumen |

**Tipos de dato:** cifra · proceso · caso · precio · cita · definición.

**Ubicación exacta** significa la página o la sección del documento, para que cualquiera pueda comprobarlo en un minuto.

### Extracción asistida con IA
La extracción se puede hacer con un asistente de IA, siempre con esta instrucción y revisando el resultado:

```
Lee el documento adjunto y llena una tabla con estas columnas:
Dato | Tipo (cifra, proceso, caso, precio, cita, definición) | Página o sección.

Reglas:
- Copia solo lo que el documento dice de forma explícita. No deduzcas ni completes.
- Copia las cifras exactamente como aparecen.
- Si un dato aparece incompleto (por ejemplo "USD X,XXX"), escríbelo como PENDIENTE.
- Al final, lista las preguntas que este documento NO responde sobre: [pregunta del artículo].
```

La IA ayuda a leer más rápido; **la responsabilidad del dato es del equipo y la aprobación es de Andrés.**

---

## 4. Las fotos

| Regla | Por qué |
|---|---|
| Solo fotos reales de los programas de Andrés, nunca de bancos de imágenes | Es evidencia de experiencia propia, lo que Google pide |
| **Permiso escrito** de las personas que aparecen antes de publicar | Las fotos muestran a participantes con nombre y los diplomas tienen sus nombres legibles |
| El texto alternativo describe la escena sin nombrar a nadie | Accesibilidad sin exponer datos personales |
| En la demo, las fotos se quedan en la computadora y **no se suben al repositorio público** | El repositorio es público; subirlas sería publicarlas |
| Al publicar, recortar o desenfocar los nombres de los diplomas | Proteger datos personales aunque haya permiso para la imagen |

En la demo, las fotos están en `assets/images/blog/drive/`, una carpeta que Git ignora.

---

## 5. Fichas de los 3 prototipos

### Prototipo 1 · Tema: Quick Wins por área
**Pregunta:** ¿Qué automatizaciones construyen los colaboradores de un programa Quick Wins?
**Archivo:** `blog/prototipos/quick-wins-automatizaciones.html` · **Foto:** grupo de la entrega de reconocimientos

| # | Dato extraído | Tipo | Etiqueta | Fuente y ubicación | Va en |
|---|---|---|---|---|---|
| 1 | Programa de aceleración de adopción de IA para colaboradores de la UEES | Definición | Verificado | Convocatoria, pág. 3 | Entrada |
| 2 | Cada participante identifica un problema real de su área y construye una automatización con IA, durante 2 meses con acompañamiento | Proceso | Verificado | Convocatoria, pág. 3 | En resumen |
| 3 | "1+ automatización funcional por participante", resultado garantizado al finalizar | Cifra | Verificado | Convocatoria, pág. 3 | En resumen |
| 4 | Cohorte I (2025): RPA para registros de medicina; Apps Script para envío masivo de correos; Apps Script para reportes de encuestas, cada uno con su beneficio | Caso | Verificado | Convocatoria, pág. 4 | Tabla de casos |
| 5 | 5 fases: convocatoria (2 semanas), capacitación (3 semanas), construcción (2 meses), presentación, reconocimiento | Proceso | Verificado | Convocatoria, pág. 6 | Sección de fases |
| 6 | Capacitación en prompt engineering, vibe coding, uso responsable de la IA e identificación de puntos de dolor | Proceso | Verificado | Convocatoria, pág. 6 | Sección de fases |
| 7 | Mentoría semanal (cada viernes) con Consultores Junior: estudiantes con 3 o más meses de formación intensiva en IA | Proceso | Verificado | Convocatoria, págs. 5 y 7 | Sección de fases |
| 8 | Reconocimientos: Mejor Solución de IA y Mejor Adoptante del Área | Caso | Verificado | Convocatoria, pág. 6 | Sección de fases |
| 9 | El Reporte Nacional del GEM señala alta intención emprendedora pero baja adopción tecnológica en organizaciones ecuatorianas | Cita | Verificado (como mención) | Convocatoria, pág. 2 | Contexto y fuentes |
| 10 | Capacitador: Ing. Andrés Barriga, MBA | Definición | Verificado | Convocatoria, pág. 5 | Autor |
| — | Horas ahorradas por cada solución | Cifra | **Pendiente** | No está en ninguna fuente | Tabla de casos |
| — | Número de participantes y de soluciones de la cohorte II | Cifra | **Pendiente** | No está en ninguna fuente | En resumen |
| — | Cifra exacta y año del Reporte GEM | Cita | **Pendiente** | La convocatoria lo menciona sin cifra | Fuentes |

### Prototipo 2 · Tema: Formar equipos que construyen
**Pregunta:** ¿Cómo evaluar una propuesta de capacitación en IA para su empresa?
**Archivo:** `blog/prototipos/evaluar-capacitacion-ia.html` · **Foto:** grupo de mentorías de IA

| # | Dato extraído | Tipo | Etiqueta | Fuente y ubicación | Va en |
|---|---|---|---|---|---|
| 1 | Cada programa termina con al menos una solución con IA funcionando sobre un proceso real del área; el resultado se mide en horas ahorradas | Definición | Derivado de la entrevista | `servicios.html`, preguntas frecuentes | En resumen |
| 2 | Alfabetización: 6 horas, hasta 15 personas, cada persona se lleva al menos un caso aplicado | Cifra | Verificado en la web | `servicios.html`, programa 01 | Tabla comparativa |
| 3 | Curso ejecutivo: 9 horas, hasta 15 personas, primera solución sobre un problema real del área | Cifra | Verificado en la web | `servicios.html`, programa 02 | Tabla comparativa |
| 4 | Aceleración por áreas: 3 meses, hasta 10 personas, 2 horas semanales de seguimiento, entregable de retorno de la inversión | Cifra | Verificado en la web | `servicios.html`, programa 03 | Tabla comparativa |
| 5 | Retorno estimado entre 3 y 6 meses en la aceleración | Cifra | Declarado | Entrevista; `servicios.html` | Pregunta del retorno |
| 6 | Un programa que funciona: problema real, construcción acompañada, presentación con resultados | Proceso | Verificado | Convocatoria Quick Wins, págs. 3 y 6 | Lista de verificación |
| 7 | Uso responsable y protección de datos como contenido de la capacitación | Proceso | Verificado | `servicios.html` programa 01; convocatoria pág. 6 | Lista de verificación |
| — | Fuente externa sobre por qué fallan las capacitaciones que no aplican lo aprendido | Cita | **Pendiente** | Por investigar | Fuentes |
| — | Testimonio de un gerente que contrató el programa | Cita | **Pendiente** | Pedir a Andrés | Caso |

### Prototipo 3 · Tema: Decidir con IA
**Pregunta:** ¿Cuánto cuesta una asesoría estratégica en IA y qué incluye?
**Archivo:** `blog/prototipos/costo-asesoria-ia.html` · **Foto:** programa de adopción en la UEES

| # | Dato extraído | Tipo | Etiqueta | Fuente y ubicación | Va en |
|---|---|---|---|---|---|
| 1 | Plan mensual: USD 1.200 al mes, con flexibilidad total | Precio | Verificado | Propuesta ejecutiva, "Modalidades de vinculación" | En resumen y tabla |
| 2 | Programa anual: USD 11.400 al año, equivalente a USD 950 al mes | Precio | Verificado | Propuesta, "Modalidades de vinculación" | En resumen y tabla |
| 3 | El programa anual incluye el diseño y la creación de 1 agente de IA personalizado (objetivo, diseño funcional, configuración inicial, validación), sujeto a alcance y viabilidad técnica | Proceso | Verificado | Propuesta, "Beneficio exclusivo" | Tabla |
| 4 | 5 componentes: sesión ejecutiva mensual, aceleración estratégica, modelos actuales de implementación, reducción de riesgo e incertidumbre, radar estratégico de IA, cada uno con su resultado | Proceso | Verificado | Propuesta, "Componentes del programa" | Sección de componentes |
| 5 | Problemas frecuentes: incertidumbre sobre por dónde empezar, exceso de herramientas, iniciativas sin impacto claro, inversiones mal dirigidas, expectativas infladas | Definición | Verificado | Propuesta, "Contexto empresarial" | Entrada |
| 6 | "Los mayores riesgos en IA no son técnicos. Son estratégicos" | Cita | Verificado | Propuesta, "Reducción de riesgo" | Cita destacada |
| 7 | Capacitaciones y talleres se cotizan aparte | Precio | Verificado | Propuesta, "Servicios complementarios" | Preguntas frecuentes |
| — | Valor referencial del agente de IA ("USD X,XXX" en el documento) | Precio | **Pendiente** | Propuesta, incompleto | Tabla |
| — | Cuál de los planes Base, Pro o Estratégico de la web corresponde a estos precios | Precio | **Pendiente** | Pedir a Andrés | Preguntas frecuentes |

---

## 6. Preguntas para Andrés que salen de estas fichas

1. ¿Cuántas horas al mes ahorra cada solución de la cohorte I (medicina, correos, encuestas)?
2. ¿Cuántos participantes y soluciones tuvo la cohorte II?
3. ¿Cuál es el valor referencial del agente de IA del programa anual?
4. ¿Los precios de la asesoría corresponden a un plan (Base, Pro o Estratégico) o a todos?
5. ¿Puede conseguir el permiso de las personas de las fotos de la entrega de reconocimientos?
6. ¿Hay un gerente que pueda dar un testimonio de dos o tres frases?
7. ¿Confirma el retorno de 3 a 6 meses y en qué casos se midió?
