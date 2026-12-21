// Catálogo que usan el pago y las recomendaciones. "con" es la cápsula complementaria.
window.AB_CURSOS = {
  "prompt": {
    "titulo": "Estructura un prompt efectivo",
    "precio": 5,
    "minutos": 30,
    "pagina": "curso-prompt-efectivo.html",
    "descripcion": "Aprende a pedirle a la IA lo que necesitas, sin repetir la pregunta cinco veces.",
    "con": "contabilidad",
    "portada": {"img": "assets/images/cursos/andres-en-clase.jpg", "alt": "Andrés Barriga explica un tema a un grupo durante una clase"},
    "por": "Usa tu nuevo prompt para ordenar ingresos y gastos."
  },
  "contabilidad": {
    "titulo": "Lleva tu contabilidad con IA",
    "precio": 8,
    "minutos": 45,
    "pagina": "curso-contabilidad-ia.html",
    "descripcion": "Arma un registro sencillo de ingresos y gastos con ayuda de la IA.",
    "con": "prompt",
    "portada": {"img": "assets/images/cursos/contabilidad-ia.jpg", "alt": "Ilustración: una hoja de cálculo y una calculadora pasan por la IA y se convierten en un registro"},
    "por": "Aprende a pedir bien y ahorra correcciones en tu registro."
  },
  "app": {
    "titulo": "Crea una app sencilla con IA",
    "precio": 10,
    "minutos": 60,
    "pagina": "curso-app-ia.html",
    "descripcion": "Pasa de una idea a una primera app, sin saber programar.",
    "con": "prompt",
    "portada": {"img": "assets/images/cursos/crear-app-ia.jpg", "alt": "Ilustración: una persona crea una app para el móvil con ayuda de la IA"},
    "por": "Aprende a pedir bien antes de construir tu app."
  }
};
// Pase mensual: todas las cápsulas durante 30 días. Precio ficticio, como los demás.
window.AB_PASE = { titulo: 'Pase mensual: todas las cápsulas', precio: 12, dias: 30, portada: { img: 'assets/images/cursos/andres-en-clase.jpg', alt: 'Andrés Barriga explica un tema a un grupo durante una clase' } };
// Recuerda en este navegador qué cápsulas se "compraron" en la demo.
window.AB_ACCESOS = {
  lista: function () { try { return JSON.parse(localStorage.getItem('ab-accesos')) || []; } catch (e) { return []; } },
  pase: function () { return Number(localStorage.getItem('ab-pase')) > Date.now(); },
  tiene: function (id) { return this.pase() || this.lista().includes(id); },
  diasPase: function () { return Math.max(0, Math.ceil((Number(localStorage.getItem('ab-pase')) - Date.now()) / 86400000)); },
  darPase: function (dias) { localStorage.setItem('ab-pase', String(Date.now() + dias * 86400000)); },
  agregar: function (ids) { localStorage.setItem('ab-accesos', JSON.stringify([...new Set(this.lista().concat(ids))])); }
};
