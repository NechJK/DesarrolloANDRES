# andresbarriga.com — mejora de web, SEO y GEO

Repositorio del hackathon de mentorías para mejorar la web de consultoría de IA de
Andrés Barriga. Objetivo principal: **GEO** (que ChatGPT y otras IA lo recomienden como
consultor de IA en Ecuador), además de SEO y rediseño.

## Estado de este commit

Línea base: copia fiel de la web publicada en https://andresbarriga.com/ (21-12-2026),
descargada del sitio en vivo porque no había código fuente en el repo. No tiene cambios.

- HTML estático: `index.html`, `trayectoria.html`, `servicios.html`, `asesorias.html`, `contacto.html`.
- Librerías: jQuery, GSAP + ScrollTrigger, Locomotive Scroll, Barba (en `assets/js/vendor`).
- Landing del informe GEM: `gem-hostinger-20260722T224451Z-1-001/gem-hostinger/`.
- Animación del robot (Asesorías): 193 cuadros en `assets/images/robot_cayendo_frames/`.

## Verlo en local

```bash
python -m http.server 5500
```

Abrir http://localhost:5500

## Problemas detectados (para los próximos cambios)

- Ninguna página tiene datos estructurados (JSON-LD).
- No existen `robots.txt`, `sitemap.xml` ni `llms.txt`, y tampoco hay favicon.
- `index.html` declara `lang="en"` y repite `og:locale` (es y en). Solo el inicio tiene canonical y Open Graph.
- Los servicios no tienen página propia. No hay FAQ, testimonios, logos de clientes, casos ni precios.
- El cargo y el nombre de Andrés cambian entre páginas, y el año del informe GEM no coincide.
