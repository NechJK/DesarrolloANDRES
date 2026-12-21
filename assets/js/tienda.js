// Tienda de desarrollos y página de cursos: calculadora, formulario de pedidos y animaciones de entrada.
(function () {
  // El scroll suave del sitio debe medir de nuevo cuando cambia el alto de la página.
  document.querySelectorAll('.td-faq details').forEach(function (d) {
    d.addEventListener('toggle', function () { if (window.scroll && typeof scroll.update === 'function') scroll.update(); });
  });

  // Entrada suave. Sin JavaScript, o con movimiento reducido, todo se ve desde el inicio.
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var vista = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('td-visible');
        vista.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.td-seccion .td-intro, .td-destacada, .td-card, .td-caso, .td-compara > div, .td-pack, .td-calc, .td-pasos li').forEach(function (el) {
      el.classList.add('td-entra');
      vista.observe(el);
    });
  }

  // Calculadora: horas y dinero que hoy consume la tarea.
  var calc = document.getElementById('calc-form');
  var miles = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  function calcular() {
    var v = { personas: Number(calc.elements.personas.value), horas: Number(calc.elements.horas.value), sueldo: Number(calc.elements.sueldo.value) || 0 };
    v.costo = v.sueldo / 160;
    v.semana = v.personas * v.horas;
    v.anual = v.semana * 48;
    return v;
  }
  if (calc) {
    var pintar = function () {
      var v = calcular();
      document.getElementById('calc-personas').textContent = v.personas;
      document.getElementById('calc-horas').textContent = v.horas;
      document.getElementById('calc-costo').textContent = '$' + v.costo.toFixed(2).replace('.', ',');
      document.getElementById('calc-anual').textContent = miles(v.anual);
      document.getElementById('calc-dinero').textContent = '$' + miles(Math.round(v.anual * v.costo));
    };
    calc.querySelectorAll('[data-sueldo]').forEach(function (b) {
      b.addEventListener('click', function () {
        calc.elements.sueldo.value = b.dataset.sueldo;
        calc.querySelectorAll('[data-sueldo]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        pintar();
      });
    });
    calc.addEventListener('input', function (e) {
      if (e.target.name === 'sueldo') calc.querySelectorAll('[data-sueldo]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.sueldo === e.target.value)); });
      pintar();
    });
    calc.addEventListener('submit', function (e) { e.preventDefault(); });
    pintar();
  }

  // Pedidos. Demo: se guardan solo en este navegador.
  var dialogo = document.getElementById('pedido');
  if (!dialogo) return;
  var form = document.getElementById('pedido-form');
  var listo = document.getElementById('pedido-listo');
  var pasos = form.querySelectorAll('[data-paso]');
  var abiertoEn = 0;

  function irAPaso(n) {
    pasos.forEach(function (p) { p.hidden = p.dataset.paso !== String(n); });
    document.getElementById('pedido-paso').textContent = 'Paso ' + n + ' de 2';
    document.getElementById('pedido-titulo').textContent = n === 1 ? 'Cuéntanos la tarea' : 'Ahora, sobre ti';
    dialogo.scrollTop = 0;
    form.elements[n === 1 ? 'necesidad' : 'nombre'].focus();
  }
  function paso1Valido() {
    return Array.from(pasos[0].querySelectorAll('input, select, textarea')).every(function (c) { return c.reportValidity(); });
  }

  document.addEventListener('click', function (e) {
    var boton = e.target.closest('[data-pedido]');
    if (boton) {
      form.reset();
      form.hidden = false;
      listo.hidden = true;
      form.elements.interes.value = boton.dataset.pedido;
      document.getElementById('pedido-interes').textContent = boton.dataset.pedido;
      if ('calculo' in boton.dataset) {
        var h = calcular().semana;
        form.elements.horas.value = h < 5 ? 'Menos de 5' : h <= 15 ? 'De 5 a 15' : h <= 40 ? 'De 16 a 40' : 'Más de 40';
      }
      abiertoEn = Date.now();
      dialogo.showModal();
      irAPaso(1);
    }
    if (e.target.closest('[data-cerrar]')) dialogo.close();
  });
  dialogo.addEventListener('wheel', function (e) { e.stopPropagation(); });
  document.getElementById('pedido-seguir').addEventListener('click', function () { if (paso1Valido()) irAPaso(2); });
  document.getElementById('pedido-volver').addEventListener('click', function () { irAPaso(1); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // Enter en el paso 1 avanza; no envía.
    if (pasos[1].hidden) { if (paso1Valido()) irAPaso(2); return; }
    if (!form.reportValidity()) return;
    var datos = Object.fromEntries(new FormData(form));
    // Campo trampa lleno o envío en menos de 2 s: parece un bot, no se guarda.
    var bot = datos.web || Date.now() - abiertoEn < 2000;
    delete datos.web;
    if (!bot) {
      datos.id = String(Date.now());
      datos.fecha = new Date().toISOString();
      try {
        var lista = JSON.parse(localStorage.getItem('ab-pedidos') || '[]');
        lista.push(datos);
        localStorage.setItem('ab-pedidos', JSON.stringify(lista));
      } catch (err) { /* navegador sin almacenamiento */ }
    }
    form.hidden = true;
    listo.hidden = false;
    listo.querySelector('h2').focus();
  });
  form.noValidate = true;
})();
