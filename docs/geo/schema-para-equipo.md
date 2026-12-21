# Datos estructurados para copiar (de la Persona 2)

Todos los bloques usan los mismos identificadores (`@id`), para que Google y las IA entiendan que son la misma persona y el mismo negocio en todas las páginas.

## Persona 1: pegar en el `<head>` de `index.html`

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://andresbarriga.com/#sitio",
      "url": "https://andresbarriga.com/",
      "name": "Andrés Barriga",
      "inLanguage": "es",
      "publisher": {"@id": "https://andresbarriga.com/#consultoria"}
    },
    {
      "@type": "Person",
      "@id": "https://andresbarriga.com/#andres-barriga",
      "name": "Andrés Barriga",
      "alternateName": ["Andrés Barriga Gonzaga", "Andrés Barriga, MBA"],
      "jobTitle": "Consultor de inteligencia artificial aplicada a negocios",
      "url": "https://andresbarriga.com/",
      "image": "https://andresbarriga.com/assets/images/about/foto_sobre_mi.webp",
      "worksFor": {"@id": "https://andresbarriga.com/#consultoria"},
      "sameAs": ["https://www.linkedin.com/in/andresbarrigag/", "https://www.instagram.com/andresbarrigag/"]
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://andresbarriga.com/#consultoria",
      "name": "Andrés Barriga — Consultoría en IA aplicada",
      "description": "Consultoría y capacitación en inteligencia artificial para empresas en Ecuador. Programas que terminan en soluciones funcionando, con retorno medido en horas ahorradas.",
      "url": "https://andresbarriga.com/",
      "founder": {"@id": "https://andresbarriga.com/#andres-barriga"},
      "areaServed": {"@type": "Country", "name": "Ecuador"}
    }
  ]
}
</script>
```

Además, en `index.html`:
- Cambiar `<html lang="en">` por `<html lang="es">`.
- Dejar un solo `<meta property="og:locale" content="es_EC"/>`.
- Usar una URL completa en `og:image`: `https://andresbarriga.com/assets/images/reference-dennis/gallery/Imagen_1_web.jpg`.

## Persona 3: pegar en el `<head>` de `cursos.html`

Precios ficticios de la demo. Cambiarlos cuando Andrés defina los reales.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Cápsulas de IA aplicada",
  "itemListElement": [
    {
      "@type": "ListItem", "position": 1,
      "item": {
        "@type": "Course",
        "name": "Estructura un prompt efectivo",
        "description": "Cápsula en video de 30 minutos para escribir instrucciones claras a herramientas de IA.",
        "inLanguage": "es",
        "provider": {"@id": "https://andresbarriga.com/#andres-barriga"},
        "offers": {"@type": "Offer", "price": "5", "priceCurrency": "USD", "category": "Paid"},
        "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "online", "courseWorkload": "PT30M"}
      }
    },
    {
      "@type": "ListItem", "position": 2,
      "item": {
        "@type": "Course",
        "name": "Lleva tu contabilidad con IA",
        "description": "Cápsula en video de 45 minutos para organizar la contabilidad con ayuda de herramientas de IA.",
        "inLanguage": "es",
        "provider": {"@id": "https://andresbarriga.com/#andres-barriga"},
        "offers": {"@type": "Offer", "price": "8", "priceCurrency": "USD", "category": "Paid"},
        "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "online", "courseWorkload": "PT45M"}
      }
    },
    {
      "@type": "ListItem", "position": 3,
      "item": {
        "@type": "Course",
        "name": "Crea una app sencilla con IA",
        "description": "Cápsula en video de 60 minutos para construir una aplicación sencilla con IA, sin programar desde cero.",
        "inLanguage": "es",
        "provider": {"@id": "https://andresbarriga.com/#andres-barriga"},
        "offers": {"@type": "Offer", "price": "10", "priceCurrency": "USD", "category": "Paid"},
        "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "online", "courseWorkload": "PT1H"}
      }
    }
  ]
}
</script>
```
