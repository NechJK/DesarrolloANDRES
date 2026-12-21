/* geo.js — Persona 2. Al abrir o cerrar una pregunta frecuente, avisa a Locomotive Scroll
   (que escucha "resize") para que recalcule el alto de la página y no se corte el contenido. */
(function () {
  if (window.__geoFaqListener) return;
  window.__geoFaqListener = true;
  document.addEventListener('toggle', function (e) {
    if (e.target && e.target.closest && e.target.closest('.geo-faq')) {
      window.dispatchEvent(new Event('resize'));
    }
  }, true);
})();
