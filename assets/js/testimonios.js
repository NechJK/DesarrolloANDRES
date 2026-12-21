// Voces de DEMOSTRACIÓN: textos escritos para la demo, no dichos por las empresas. Cada una lleva la etiqueta
// "Texto de demostración". Antes de publicar de verdad, reemplazar por la opinión real aprobada por cada empresa.
// Para usar una opinión real, cambia ejemplo a false y completa nombre, cargo y organización con permiso de la persona.
(function () {
  'use strict';
  var VOCES = [
    { sector: 'Nowsa', logo: 'assets/images/clientes/nowsa.png', color: '#2B6CB0', ejemplo: true, texto: 'Antes cada cierre de producción nos tomaba dos días de copiar datos entre hojas. Ahora el reporte llega armado y el equipo dedica ese tiempo a decidir.', cargo: 'Gerencia de operaciones', org: 'Nowsa' },
    { sector: 'Biomar', logo: 'assets/images/clientes/biomar.png', color: '#0F7B8A', ejemplo: true, texto: 'Lo más útil fue que no nos hablaron de tecnología: empezaron por una tarea que nos dolía y la resolvieron en semanas, con alguien de nuestro equipo involucrado.', cargo: 'Gerencia técnica', org: 'Biomar' },
    { sector: 'La Chilenita', logo: 'assets/images/clientes/chilenita.png', color: '#B5322E', ejemplo: true, texto: 'Teníamos las ventas repartidas en varios archivos. Hoy el comité comercial ve un solo tablero cada lunes y las reuniones son más cortas.', cargo: 'Gerencia comercial', org: 'La Chilenita' },
    { sector: 'GEM Ecuador', logo: 'assets/images/clientes/gem.png', color: '#C47F0A', ejemplo: true, texto: 'Nos ayudó a ordenar cómo usar la IA con rigor: qué se automatiza, qué se verifica y quién firma el resultado.', cargo: 'Equipo de investigación', org: 'GEM Ecuador' },
    { sector: 'UEES', logo: 'assets/images/clientes/uees.png', color: '#7A1F3D', ejemplo: true, texto: 'Las encuestas de cada curso se convirtieron en un reporte automático. Seguimos revisando el resultado, pero ya no empezamos de cero.', cargo: 'Educación continua', org: 'UEES' }
  ];
  function pintar() {
    var raiz = document.getElementById('voices');
    if (!raiz || raiz.dataset.listo) return;
    raiz.dataset.listo = '1';
    var tabs = raiz.querySelector('.voices-tabs'), panel = raiz.querySelector('.voices-panel');
    var primera = true;
    function pintarPanel(v) {
      panel.replaceChildren();
      if (v.ejemplo) { var e = document.createElement('span'); e.className = 'voices-badge'; e.textContent = 'Texto de demostración · pendiente de aprobación de la empresa'; panel.append(e); }
      var q = document.createElement('blockquote'); q.textContent = '“' + v.texto + '”';
      var c = document.createElement('figcaption'), n = document.createElement('strong'); n.textContent = v.cargo; c.append(n, v.org);
      panel.append(q, c);
    }
    function mostrar(i) {
      var v = VOCES[i];
      tabs.querySelectorAll('button').forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      if (primera) { primera = false; pintarPanel(v); return; }
      panel.classList.add('is-swapping');
      setTimeout(function () { pintarPanel(v); panel.classList.remove('is-swapping'); }, 170);
    }
    VOCES.forEach(function (v, i) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.style.setProperty('--marca', v.color || '#22333B'); b.setAttribute('aria-label', v.sector);
      // Si hay un archivo de logo (v.logo) se usa; si no, un logotipo tipográfico con monograma.
      if (v.logo) { var im = document.createElement('img'); im.src = v.logo; im.alt = ''; b.append(im); }
      else { var m = document.createElement('i'); m.setAttribute('aria-hidden', 'true'); m.textContent = v.sector.charAt(0); var t = document.createElement('span'); t.textContent = v.sector; b.append(m, t); }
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
  window.SiteVoices = Object.freeze({ init: pintar });
  pintar();
  document.addEventListener('DOMContentLoaded', pintar);
  window.addEventListener('load', pintar);
})();
