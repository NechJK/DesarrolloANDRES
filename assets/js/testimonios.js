// Voces de ejemplo para la demo. NO son citas reales: cada una lleva la etiqueta "Ejemplo ilustrativo".
// Para usar una opinión real, cambia ejemplo a false y completa nombre, cargo y organización con permiso de la persona.
(function () {
  'use strict';
  var VOCES = [
    { sector: 'Acuicultura', ejemplo: true, texto: 'Antes cada cierre de producción nos tomaba dos días de copiar datos entre hojas. Ahora el reporte llega armado y el equipo dedica ese tiempo a decidir.', cargo: 'Gerente de operaciones', org: 'Empresa acuícola' },
    { sector: 'Agroindustria', ejemplo: true, texto: 'Lo más útil fue que no nos hablaron de tecnología: empezaron por una tarea que nos dolía y la resolvieron en semanas, con alguien de planta involucrado.', cargo: 'Jefe de planta', org: 'Empresa agroindustrial' },
    { sector: 'Alimentos', ejemplo: true, texto: 'Teníamos las ventas en tres archivos distintos. Hoy el comité comercial ve un solo tablero cada lunes y las reuniones son más cortas.', cargo: 'Gerente comercial', org: 'Empresa de alimentos' },
    { sector: 'Educación superior', ejemplo: true, texto: 'Las encuestas de cada curso se convirtieron en un reporte automático. Seguimos revisando el resultado, pero ya no empezamos de cero.', cargo: 'Directora de educación continua', org: 'Universidad' },
    { sector: 'Investigación', ejemplo: true, texto: 'Nos ayudó a ordenar cómo usar la IA con rigor: qué se automatiza, qué se verifica y quién firma el resultado.', cargo: 'Investigador', org: 'Equipo de estudios sectoriales' },
    { sector: 'Salud', ejemplo: true, texto: 'El cálculo de horas extra se hacía a mano y siempre había discusiones. Con el desarrollo a medida quedó claro y verificable.', cargo: 'Administrador', org: 'Clínica privada' }
  ];
  function pintar() {
    var raiz = document.getElementById('voices');
    if (!raiz || raiz.dataset.listo) return;
    raiz.dataset.listo = '1';
    var tabs = raiz.querySelector('.voices-tabs'), panel = raiz.querySelector('.voices-panel');
    function mostrar(i) {
      var v = VOCES[i];
      tabs.querySelectorAll('button').forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      panel.replaceChildren();
      if (v.ejemplo) { var e = document.createElement('span'); e.className = 'voices-badge'; e.textContent = 'Ejemplo ilustrativo · no es una cita real'; panel.append(e); }
      var q = document.createElement('blockquote'); q.textContent = '“' + v.texto + '”';
      var c = document.createElement('figcaption'), n = document.createElement('strong'); n.textContent = v.cargo; c.append(n, v.org);
      panel.append(q, c);
    }
    VOCES.forEach(function (v, i) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = v.sector;
      b.addEventListener('click', function () { mostrar(i); });
      b.addEventListener('keydown', function (ev) {
        var d = ev.key === 'ArrowDown' || ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowUp' || ev.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return; ev.preventDefault();
        var k = (i + d + VOCES.length) % VOCES.length; mostrar(k); tabs.children[k].focus();
      });
      tabs.append(b);
    });
    mostrar(0);
  }
  pintar();
  document.addEventListener('DOMContentLoaded', pintar);
  window.addEventListener('load', pintar);
})();
