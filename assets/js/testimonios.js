// Testimonios de organizaciones. Solo se muestran citas textuales AUTORIZADAS por quien las dijo.
// Para agregar una, pega un objeto en la lista con estos campos (todos obligatorios):
//   { texto: 'Cita exacta.', nombre: 'Nombre', cargo: 'Cargo', organizacion: 'Organización', autorizado: true }
// Mientras la lista esté vacía, la sección muestra solo los resultados medidos de Quick Wins.
(function () {
  'use strict';
  var TESTIMONIOS = [];
  function pintar() {
    var caja = document.getElementById('proof-quotes');
    if (!caja || caja.dataset.listo) return;
    caja.dataset.listo = '1';
    TESTIMONIOS.filter(function (t) { return t && t.autorizado === true && t.texto && t.nombre && t.organizacion; })
      .forEach(function (t) {
        var q = document.createElement('blockquote'); q.className = 'proof-quote';
        var p = document.createElement('p'); p.textContent = '“' + t.texto + '”';
        var c = document.createElement('cite'); c.textContent = t.nombre + (t.cargo ? ', ' + t.cargo : '') + ' · ' + t.organizacion;
        q.append(p, c); caja.append(q);
      });
  }
  pintar();
  document.addEventListener('DOMContentLoaded', pintar);
  window.addEventListener('load', pintar);
})();
