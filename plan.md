# Hackathon andresbarriga.com: plan de la demo (listo antes de las 15:00, 3 personas)

**Meta:** una demo funcional donde un gerente (o una IA) entiende qué hace Andrés, ve pruebas reales y pide una consultoría.
**No se publica en andresbarriga.com.** Corre en la laptop de quien presenta.

## Qué se evalúa (rúbrica, sin pesos publicados)

| Criterio | Cómo lo demostramos |
|---|---|
| Respuesta al reto | Tabla antes/después de los 6 hallazgos del sitio |
| Funcionamiento | Recorrido en vivo: tienda, pedido, curso, pago demo, bot rechazado |
| Viabilidad | Mismo HTML + PHP que ya usa Andrés; guía corta de cómo se usa y se publica |
| Claridad y colaboración | Los tres suben cambios con su propia cuenta y los tres exponen |

**Entregables en GitHub** (repo privado en la organización del hackathon, con el nombre del equipo):
1. `docs/esquema.md`: propuesta, componentes y cómo se construye
2. Código funcionando
3. Presentación final: reto, demo, beneficio, limitaciones y próximos pasos

## Cómo usar la plantilla
1. Ver el sitio: `python3 -m http.server 8080 --directory public_html` y abrir http://localhost:8080 (el formulario necesita PHP).
2. Página nueva: copiar `public_html/_plantilla.html`, cambiar título, descripción, `h1` y el `<section>` del medio.
3. Tarjetas, botones y avisos: clases `ab-` de `assets/css/componentes.css`. Ver ejemplos en `/_plantilla.html`.
4. Cada `<section>` lleva `data-scroll-section`. El JS va en archivos aparte, no dentro del HTML (la política de seguridad lo bloquea).
5. Enlaces a páginas con JS propio: agregar `data-barba-prevent="all"`.
6. Artículos del blog: `public_html/blog-nombre.html`, no en subcarpeta.

## Reparto

Cada persona es dueña de sus archivos. Si necesita un cambio en los de otra, se lo pide.

### Persona 1: Diseño, inicio y formulario seguro
Archivos: `index.html`, `contacto.html`, `privacidad.html`, menú y pie, CSS compartido, `api/`
- [x] Sitio del zip en la carpeta
- [ ] Crear el repo, subir la carpeta, invitar a los otros dos
- [ ] Identidad: conservar animaciones, paleta sobria + un color llamativo, sin aspecto genérico
- [x] Plantilla base (menú, pie, botones, tarjetas) lista a las 12:00 para las otras dos personas
- [ ] Inicio nuevo: "Capacitación que termina en una solución funcionando"
- [ ] Formulario: empresa, área, necesidad; honeypot, token, tiempo mínimo, límite de intentos
- [ ] En la demo el mensaje se guarda en un archivo local, no se envía por correo
- [ ] Correo fuera del texto plano, aviso de privacidad, sin analítica antes del consentimiento
- [ ] Cabeceras de seguridad

### Persona 2: GEO, contenido y blog
Archivos: `servicios.html`, `asesorias.html`, `trayectoria.html`, `blog.html`, `blog-*.html`, `robots.txt`, `sitemap.xml`, `llms.txt`
- [ ] Preguntar a 4 IAs las mismas 5 preguntas y guardar capturas ("antes")
- [ ] Asesorías y servicios reescritos para el gerente: resultado, retorno, preguntas frecuentes
- [ ] Trayectoria: cifras reales en el HTML (hoy dice 0), Guinness, GEM, testimonios en video
- [ ] Un solo h1 por página, títulos en orden, textos alternativos, idioma `es`
- [ ] Datos estructurados: Person, ProfessionalService, FAQPage, Article; pasar el bloque Course a la Persona 3
- [ ] 2 artículos: AI Champions y caso Quick Wins
- [ ] "Después": dar a la misma IA el HTML viejo y el nuevo, y comparar qué responde

### Persona 3: Tienda, cápsulas y pago demo
Archivos: `desarrollos.html`, `cursos.html`, `curso.html`, `pago.html`, `gracias-compra.html`, sus datos en JSON y su JS
- [ ] Tienda de los mentores: 7 casos de Quick Wins + nómina, contabilidad y reportes a pedido
- [ ] Botón "Quiero algo así" que abre el contacto con la solución ya elegida
- [ ] Horas como **potencial al año**: 1.260, 980, 850, 448, 188, 150 y 29
- [ ] Catálogo de cápsulas (tabla de abajo) y vista del curso: reproductor, lecciones y progreso
- [ ] Usar un video del Drive como ejemplo; no producir videos
- [ ] Pago demo: resumen, tarjeta ficticia ya escrita, "procesando", aprobado o rechazado, acceso al curso
- [ ] Letrero visible "Demo: no se cobra nada"; campos de tarjeta bloqueados para que nadie escriba una real

| Cápsula | Duración | Precio ficticio |
|---|---|---|
| Estructura un prompt efectivo | 30 min | $5 |
| Lleva tu contabilidad con IA | 45 min | $8 |
| Crea una app sencilla con IA | 60 min | $10 |

## Cronograma (todo subido a las 14:40; límite 15:00)

| Hora | Persona 1 | Persona 2 | Persona 3 |
|---|---|---|---|
| 11:10-11:30 | Repo, zip y PHP | 5 preguntas "antes" con capturas | Datos de tienda y cursos en JSON |
| 11:30-12:00 | Plantilla base | Textos de asesorías y servicios; esquema | Flujo de pago sin estilos |
| **12:00** | **Plantilla lista y subida** | | |
| 12:00-13:00 | Inicio y formulario | Asesorías, servicios, trayectoria | Tienda y catálogo de cursos |
| **13:00** | **Control: juntar y recorrer (10 min)** | | |
| 13:10-13:45 | Antibots, privacidad, cabeceras | 2 artículos, datos estructurados, llms.txt | Vista de un curso y pago demo |
| **13:45** | **No se agregan más funciones** | | |
| 13:45-14:15 | Errores, celular, consola | Láminas y comparación "después" | Recorrido completo como cliente |
| 14:15-14:40 | Dos ensayos completos entre los tres | | |
| **14:40** | **Subida final a GitHub** | | |
| 14:40-15:00 | Margen para imprevistos | | |

**Recortado por tiempo:** tercer artículo, filtro de la tienda, segunda y tercera vista de curso, código QR, actualización de jQuery (se menciona como próximo paso), 5 preguntas a las IAs en vez de 10.
**Si a las 13:00 van tarde, se recorta también:** segundo artículo y pago rechazado.

## Presentación (la lámina marca 10 min; confirmar)
1. Persona 2 (3 min): el reto, los 6 hallazgos, GEO antes y después
2. Persona 3 (3 min): un gerente pide un desarrollo; un alumno compra una cápsula
3. Persona 1 (3 min): formulario real frente a un bot, privacidad, cómo se publicaría
4. Cierre (1 min): beneficio, limitaciones y próximos pasos

**Limitaciones que conviene decir:** pago simulado, un solo video de ejemplo, y el GEO real se mide después de publicar.

---

# Cierre: qué se cumplió y qué cambió

Lo de arriba es el plan de la mañana, sin modificar. Las casillas no se fueron marcando durante el día; este es el resultado.

**Se cumplió**
- Plantilla compartida, formulario seguro (token, honeypot, tiempo mínimo y límite de intentos) y aviso de privacidad.
- Servicios, Asesorías y Trayectoria con cifras reales, preguntas frecuentes y datos estructurados; `robots.txt`, `sitemap.xml` y `llms.txt`.
- Dos artículos: AI Champions y caso Quick Wins.
- Tienda con 7 casos, tres cápsulas y pago demo.

**Cambió en el camino**
- El sitio quedó en la raíz del repositorio, no en `public_html/`, y el blog en `blog/`.
- Las cápsulas son interactivas en lugar de usar un video de ejemplo, y cada una tiene su página.
- Se agregaron el pase mensual, la calculadora, el puntaje de cada solicitud, la bandeja de pedidos y una página por servicio.
- La presentación pasó a 3 minutos.

**Quedó pendiente**
- Las preguntas a 4 asistentes de IA con captura: son la línea base y deben hacerse antes de publicar.
- Reemplazar los datos y testimonios de ejemplo por información aprobada por Andrés.
