# Kaisen · andresbarriga.com, mejora de web, SEO y GEO

Demo del hackathon de mentorías de IA (21-12-2026). Mejora la web de Andrés Barriga, consultor de IA en Ecuador, para que los gerentes y las IA lo encuentren, lo entiendan y le pidan una consultoría.

**Es una demo local.** No está publicada en andresbarriga.com. Los precios de los cursos, el pago y los testimonios son de ejemplo.

## El problema

Un gerente ya le pregunta a ChatGPT quién puede capacitar a su empresa en IA. La web publicada no se lo ponía fácil a una IA: no tenía `robots.txt`, `sitemap.xml` ni datos estructurados, y las cifras de Trayectoria estaban en "0" en el código.

## Qué hicimos

| Componente | Para qué sirve | Dónde está |
|---|---|---|
| GEO y SEO | Que buscadores e IA puedan leer, entender y citar a Andrés | `robots.txt`, `sitemap.xml`, `llms.txt`, datos estructurados en las páginas |
| Servicios, Asesorías y Trayectoria | Resultado, precio, plazo y preguntas frecuentes escritos en la página | `servicios.html`, `servicio-*.html`, `asesorias.html`, `trayectoria.html` |
| Blog | Artículos con respuestas directas que se pueden citar | `blog/` |
| Desarrollos | Casos y calculadora de lo que cuesta una tarea repetitiva | `desarrollos.html` |
| Cursos | Cápsulas interactivas de 30, 45 y 60 minutos, con la primera lección gratis | `cursos.html`, `curso-*.html`, `pago.html` |
| Formulario seguro | Tres pasos, protección contra bots y puntaje de 0 a 100 | `contacto.html`, `api/`, `private/contact/` |
| Bandeja de pedidos | Ver a quién llamar primero | `pedidos.html` |

## Antes y después

| Qué se midió | Web publicada | Esta versión |
|---|---|---|
| SEO técnico (8 comprobaciones en 3 páginas) | 1 de 8 | 8 de 8 |
| Claridad para un gerente (6 preguntas, 12 puntos) | 6 de 12 | 10 de 12 |
| Archivos para buscadores e IA | No existían | Existen |
| Cifras de Trayectoria en el código | "0+" | "500+" |

La claridad se midió con una sola IA y una prueba por versión: es un indicador, no una garantía. El detalle está en [docs/objetivos-smart.md](docs/objetivos-smart.md).

## Cómo ver la demo

Necesita PHP para que funcione el formulario.

```bash
sh demo/iniciar-demo.sh
```

Abrir http://localhost:8000. Con la demo encendida, `demo/probar-bot.sh` simula ataques de bots y `demo/ver-consultas.sh` muestra las consultas recibidas.

## Equipo

- **Lolita:** diseño, inicio, páginas de servicio y formulario seguro.
- **Anthony:** GEO, SEO, contenido, blog y medición.
- **Jin Kun:** desarrollos, cursos, pago demo y bandeja de pedidos.

## Limitaciones y próximos pasos

- Reemplazar los testimonios, los precios de cursos y las cifras de ejemplo por datos aprobados por Andrés.
- Confirmar con cada empresa el uso de su logo.
- Hacer las 20 consultas iniciales a asistentes de IA antes de publicar y repetirlas a los 30, 60 y 90 días. No prometemos que una IA recomiende a Andrés: proponemos medirlo.
- Conectar un pago real y una bandeja con acceso protegido.
- Pasar el diseño del blog, hoy en `blog/prototipos/`, a su dirección definitiva.

## Documentación

- [Esquema: propuesta, componentes y cómo se construye](docs/esquema.md)
- [Argumento de GEO y SEO](docs/argumento-geo-seo.md)
- [Avances de la tienda y los cursos](docs/avances.md)
- [Arquitectura](docs/ARQUITECTURA.md) y [formulario de contacto](docs/CONTACTO-API.md)
- [Guion de la presentación](docs/presentacion/guion.md)
