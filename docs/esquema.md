# Esquema: propuesta, componentes y cómo se construye

Equipo Kaisen (Lolita, Anthony y Jin Kun) · Hackathon de mentorías de IA · 21-12-2026

## 1. Propuesta

**Reto:** que los gerentes y los asistentes de IA encuentren a Andrés Barriga, entiendan qué ofrece y le pidan una consultoría.

**Propuesta:** pasar de una web que la IA casi no podía leer a una que puede citar, y convertir esas visitas en solicitudes ordenadas por prioridad.

| Paso | Qué necesita | Cómo se resuelve |
|---|---|---|
| 1. Leer | Que los buscadores y las IA puedan entrar | `robots.txt`, `sitemap.xml`, `llms.txt` y cifras escritas en el HTML |
| 2. Entender | Saber quién es Andrés y qué ofrece | Datos estructurados conectados a una sola identidad |
| 3. Citar | Respuestas concretas | Precio, plazo y retorno en la página; preguntas frecuentes y blog |
| 4. Convertir | Que el gerente dé el paso | Calculadora, formulario de 3 pasos y puntaje de 0 a 100 |
| 5. No perder a quien no puede pagar una consultoría | Una opción de entrada | Cápsulas interactivas y pase mensual |

## 2. Recorrido del cliente

```text
Google o un asistente de IA
        │
        ▼
Servicios · Asesorías · Blog · Trayectoria
        │
        ├──► Desarrollos ──► calculadora ──► pedido ──────┐
        │                                                 ▼
        ├──► Contacto (3 pasos) ──► servidor PHP ──► puntaje 0-100 ──► Pedidos
        │                          (frena bots)
        └──► Cursos ──► primera lección gratis ──► pago demo ──► cápsula completa
```

## 3. Componentes

| Componente | Archivos | Responsable |
|---|---|---|
| Diseño, inicio y páginas de servicio | `index.html`, `servicio-*.html`, `assets/css/` | Lolita |
| Formulario seguro y privacidad | `contacto.html`, `gracias.html`, `privacidad.html`, `api/`, `private/contact/` | Lolita; tres pasos y puntaje, Jin Kun |
| GEO, SEO y contenido | `servicios.html`, `asesorias.html`, `trayectoria.html`, `robots.txt`, `sitemap.xml`, `llms.txt` | Anthony |
| Blog | `blog/` | Anthony |
| Desarrollos y calculadora | `desarrollos.html` | Jin Kun |
| Cápsulas y pago demo | `cursos.html`, `curso-*.html`, `pago.html`, `assets/js/curso*.js` | Jin Kun |
| Bandeja de pedidos | `pedidos.html` | Jin Kun |

## 4. Cómo se construye

- **Páginas:** HTML, CSS y JavaScript, sin compilar. Se conservaron el diseño y las animaciones de la web original.
- **Servidor:** PHP 8.2 o superior, solo para el formulario. No hay base de datos.
- **Demo:** los pedidos, compras y avances de cursos se guardan en el navegador; las consultas de contacto, en un archivo local. No se envían correos ni se cobra nada.

**Seguridad del formulario:** token por sesión, campo trampa para bots, tiempo mínimo de llenado, límite de 5 intentos cada 15 minutos y validación de cada campo en el servidor.

Para verla:

```bash
sh demo/iniciar-demo.sh
```

Abrir http://localhost:8000.

Cómo trabajamos: una rama por persona, cada quien dueño de sus archivos, y una rama final donde se juntó y probó todo. El reparto está en [plan.md](../plan.md).

## 5. Cómo se mide

| Indicador | Antes | Ahora | Meta |
|---|---|---|---|
| SEO técnico | 1 de 8 | 8 de 8 | 8 de 8 al publicar |
| Claridad para un gerente | 6 de 12 | 10 de 12 | 11 de 12 |
| Respuestas de IA que mencionan bien a Andrés | Sin medir | Sin medir | 12 de 20 a los 90 días |
| Solicitudes calificadas al mes | Dato de Andrés | Se mide al publicar | 8 (por confirmar con Andrés) |

La claridad se midió con una sola IA y una prueba por versión. Detalle en [objetivos-smart.md](objetivos-smart.md).

## 6. Para pasar a producción

1. Reemplazar testimonios, precios de cursos y cifras de ejemplo por datos aprobados por Andrés.
2. Hacer las 20 consultas iniciales a asistentes de IA.
3. Configurar el correo del formulario y HTTPS en el hosting.
4. Conectar una pasarela de pago real y proteger la bandeja con acceso.
5. Mover el diseño del blog a su dirección definitiva.
