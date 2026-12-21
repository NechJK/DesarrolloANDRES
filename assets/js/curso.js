// Avance de la cápsula, guardado en el navegador. Agrega ?reiniciar=1 para repetir la demo.
(function () {
  var id = document.querySelector('[data-curso]').dataset.curso;
  var claveAvance = 'ab-avance-' + id;
  if (new URLSearchParams(location.search).has('reiniciar')) {
    localStorage.removeItem('ab-accesos');
    Object.keys(AB_CURSOS).forEach(function (c) { localStorage.removeItem('ab-avance-' + c); });
    history.replaceState(null, '', location.pathname);
  }
  var acceso = AB_ACCESOS.tiene(id);
  var hechas = [];
  try { hechas = JSON.parse(localStorage.getItem(claveAvance)) || []; } catch (e) { /* avance dañado */ }
  var lecciones = document.querySelectorAll('[data-leccion]');
  var botones = document.querySelectorAll('[data-ir]');
  var bloqueo = document.getElementById('bloqueo');
  var final = document.getElementById('final');
  var avance = document.getElementById('avance');
  var actual = 0;

  // Al terminar, primero la cápsula complementaria y luego el resto.
  function recomendar() {
    var caja = document.getElementById('sigue');
    var orden = [...new Set([AB_CURSOS[id].con].concat(Object.keys(AB_CURSOS)))].filter(function (c) { return c !== id; });
    caja.replaceChildren.apply(caja, orden.map(function (c) {
      var datos = AB_CURSOS[c];
      var tiene = AB_ACCESOS.tiene(c);
      var tarjeta = document.createElement('div');
      tarjeta.className = 'td-card';
      [['p', datos.minutos + ' minutos' + (tiene ? '' : ', $' + datos.precio), 'td-meta'], ['h3', datos.titulo], ['p', datos.descripcion]].forEach(function (x) {
        var el = document.createElement(x[0]);
        el.textContent = x[1];
        if (x[2]) el.className = x[2];
        tarjeta.append(el);
      });
      var a = document.createElement('a');
      a.className = 'td-btn';
      a.href = tiene ? datos.pagina : 'pago.html?curso=' + c;
      a.textContent = tiene ? 'Abrir cápsula' : 'Comprar por $' + datos.precio;
      a.setAttribute('aria-label', a.textContent + ': ' + datos.titulo);
      tarjeta.append(a);
      return tarjeta;
    }));
  }

  function mostrar(n, enfocar) {
    var fin = n >= lecciones.length;
    var cerrada = !acceso && n > 0;
    lecciones.forEach(function (l, i) {
      l.hidden = i !== n || cerrada;
      if (l.hidden) l.querySelectorAll('video').forEach(function (v) { v.pause(); });
    });
    bloqueo.hidden = !cerrada;
    final.hidden = !fin || cerrada;
    avance.hidden = cerrada || fin;
    if (!final.hidden) recomendar();
    actual = n;
    botones.forEach(function (b, i) {
      if (i === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      b.querySelector('small').textContent = hechas.includes(i) ? 'Lista' : (!acceso && i > 0 ? 'Bloqueada' : b.dataset.min);
    });
    document.getElementById('progreso').value = hechas.length;
    document.getElementById('progreso-texto').textContent = hechas.length + ' de ' + lecciones.length + ' lecciones completas';
    document.getElementById('completar').textContent = n === lecciones.length - 1 ? 'Terminar cápsula' : 'Completar y seguir';
    if (enfocar) (cerrada ? bloqueo : fin ? final : lecciones[n]).querySelector('h2').focus();
  }

  botones.forEach(function (b) {
    b.dataset.min = b.querySelector('small').textContent;
    b.addEventListener('click', function () { mostrar(Number(b.dataset.ir), true); });
  });
  document.getElementById('completar').addEventListener('click', function () {
    if (!hechas.includes(actual)) hechas.push(actual);
    localStorage.setItem(claveAvance, JSON.stringify(hechas));
    var sigue = actual + 1;
    // Al terminar la última, vuelve a la primera lección pendiente, si queda alguna.
    if (sigue === lecciones.length && hechas.length < lecciones.length) {
      sigue = 0;
      while (hechas.includes(sigue)) sigue++;
    }
    mostrar(sigue, true);
  });

  var armador = document.getElementById('armador');
  var salida = document.getElementById('salida');
  function armar() {
    return Array.from(new FormData(armador))
      .filter(function (p) { return p[1].trim(); })
      .map(function (p) { return p[0] + ': ' + p[1].trim(); }).join('\n');
  }
  armador.addEventListener('submit', function (e) { e.preventDefault(); });
  armador.addEventListener('input', function () { salida.textContent = armar() || 'Empieza por el primer campo.'; });
  document.getElementById('copiar').addEventListener('click', function () {
    var boton = this;
    var texto = armar();
    if (!texto) { armador.elements[0].focus(); return; }
    navigator.clipboard.writeText(texto).then(function () { boton.textContent = 'Copiado'; }, function () { boton.textContent = 'Selecciona el texto y cópialo'; });
    setTimeout(function () { boton.textContent = 'Copiar'; }, 2500);
  });

  var primera = 0;
  while (acceso && hechas.includes(primera)) primera++;
  mostrar(acceso ? primera : 0, false);
})();
