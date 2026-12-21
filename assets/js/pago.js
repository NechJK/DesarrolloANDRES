// Pago simulado: no envía datos a ningún servidor.
(function () {
  var cursos = window.AB_CURSOS;
  var pedido = new URLSearchParams(location.search).get('curso');
  var esPack = (pedido === 'pase' || pedido === 'pack');
  var id = Object.keys(cursos).includes(pedido) ? pedido : 'prompt';
  var curso = esPack ? AB_PASE : cursos[id];
  // Complemento: el recomendado o, si ya lo tiene, otra cápsula que le falte.
  var extraId = esPack ? undefined : [curso.con].concat(Object.keys(cursos)).find(function (c) { return c !== id && !AB_ACCESOS.tiene(c); });
  var form = document.getElementById('pago-form');
  var boton = form.querySelector('[type=submit]');
  var error = document.getElementById('pago-error');
  var extra = document.getElementById('extra');
  var $ = function (i) { return document.getElementById(i); };

  function total() { return curso.precio + (extra.checked && extraId ? cursos[extraId].precio : 0); }
  function pintar() {
    $('total').textContent = '$' + total() + ',00';
    boton.textContent = 'Pagar $' + total() + ' (demo)';
  }
  function portada(c) {
    var d = document.createElement('div');
    if (c.portada && c.portada.img) {
      var i = document.createElement('img'); i.src = c.portada.img; i.alt = c.portada.alt || ''; i.width = 640; i.height = 360; d.append(i);
    } else if (c.portada && c.portada.filas) {
      d.className = 'td-portada-filas'; d.setAttribute('aria-hidden', 'true');
      c.portada.filas.forEach(function (f) { var r = document.createElement('p'); var a = document.createElement('span'); a.textContent = f[0]; var b = document.createElement('b'); b.textContent = f[1]; r.append(a, b); d.append(r); });
    }
    return d;
  }
  $('res-portada').append(portada(curso));
  if (esPack) $('res-cabecera').textContent = 'Tu pase';
  else $('pase-oferta').hidden = false;
  $('res-titulo').textContent = curso.titulo;
  $('res-precio').textContent = '$' + curso.precio;
  if (extraId) {
    $('extra-caja').hidden = false;
    $('extra-titulo').textContent = 'Agrega también: ' + cursos[extraId].titulo;
    $('extra-por').textContent = extraId === curso.con ? curso.por : cursos[extraId].descripcion;
    $('extra-precio').textContent = '+ $' + cursos[extraId].precio;
  }
  extra.checked = false;
  extra.addEventListener('change', pintar);
  pintar();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var aprobado = new FormData(form).get('resultado') === 'ok';
    error.hidden = true;
    boton.disabled = extra.disabled = true;
    boton.textContent = 'Procesando…';
    setTimeout(function () {
      boton.disabled = extra.disabled = false;
      pintar();
      if (!aprobado) { error.hidden = false; return; }
      var comprados = esPack ? Object.keys(cursos) : extra.checked && extraId ? [id, extraId] : [id];
      if (esPack) AB_ACCESOS.darPase(AB_PASE.dias); else AB_ACCESOS.agregar(comprados);
      $('pago-codigo').textContent = 'DEMO-' + String(Date.now()).slice(-6);
      comprados.forEach(function (c, i) {
        var a = document.createElement('a');
        a.className = 'td-btn' + (i ? ' td-btn--borde' : '');
        a.href = cursos[c].pagina;
        a.textContent = 'Empezar: ' + cursos[c].titulo;
        $('pago-abrir').append(a);
      });
      $('pago-vista').hidden = true;
      $('pago-listo').hidden = false;
      $('pago-listo').querySelector('h1').focus();
    }, 1500);
  });
})();
