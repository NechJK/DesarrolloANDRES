/* Secciones de las páginas de servicio: autodiagnóstico y selector de ejemplos.
   El contenido ya está en el HTML; este script solo agrega la interacción. */
(function () {
  'use strict';
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';

  function verdict(n, t) {
    if (n === 0) return 'Cuantas más marque, más le va a servir este programa.';
    if (n === t) return 'Todo coincide: este programa está pensado para su caso.';
    if (n >= Math.ceil(t / 2)) return 'Coincide en lo principal. Vale la pena conversarlo.';
    return 'Coincide en parte. En una conversación vemos si es el programa indicado.';
  }

  function initFit(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = '1';
    var boxes = root.querySelectorAll('input[type="checkbox"]');
    var bars = root.querySelectorAll('.svc-fit__bar i');
    var count = root.querySelector('[data-fit-n]');
    var text = root.querySelector('[data-fit-verdict]');
    function update() {
      var n = 0;
      boxes.forEach(function (b) { if (b.checked) n++; });
      count.textContent = n;
      bars.forEach(function (bar, i) { bar.classList.toggle('is-on', i < n); });
      text.textContent = verdict(n, boxes.length);
    }
    boxes.forEach(function (b) { b.addEventListener('change', update); });
    root.querySelector('.svc-fit__score').hidden = false;
    update();
  }

  function initPicker(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = '1';
    var tabs = root.querySelector('.svc-picker__tabs');
    var panels = Array.prototype.slice.call(root.querySelectorAll('.svc-picker__panel'));
    var buttons = panels.map(function (panel, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.id = panel.id + '-tab';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', panel.id);
      b.innerHTML = '<span></span>' + ARROW;
      b.firstChild.textContent = panel.querySelector('.svc-picker__area').textContent;
      b.addEventListener('click', function () { select(i); });
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', b.id);
      panel.tabIndex = 0;
      tabs.appendChild(b);
      return b;
    });
    function select(k, focus) {
      buttons.forEach(function (b, j) {
        b.setAttribute('aria-selected', j === k ? 'true' : 'false');
        b.tabIndex = j === k ? 0 : -1;
        panels[j].hidden = j !== k;
      });
      if (focus) buttons[k].focus();
    }
    tabs.addEventListener('keydown', function (e) {
      var i = buttons.indexOf(document.activeElement);
      var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (i < 0 || !d) return;
      e.preventDefault();
      select((i + d + buttons.length) % buttons.length, true);
    });
    tabs.hidden = false;
    root.classList.add('is-ready');
    select(0);
    // El alto de la página cambió: Locomotive Scroll debe recalcularlo.
    // 'scroll' es la variable global (let) de Locomotive; no está en window.
    try { if (typeof scroll !== 'undefined' && scroll && typeof scroll.update === 'function') scroll.update(); } catch (e) {}
  }

  function init() {
    document.querySelectorAll('[data-svc-fit]').forEach(initFit);
    document.querySelectorAll('[data-svc-picker]').forEach(initPicker);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  // Navegación con Barba: volver a iniciar cuando cambie la página.
  new MutationObserver(init).observe(document.documentElement, { childList: true, subtree: true });
})();
