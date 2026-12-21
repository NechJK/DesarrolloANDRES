// Bandeja demo: califica cada pedido con lo que la persona respondió. Nada se borra solo.
(function () {
  // Puntos por respuesta. Máximo: 100.
  var PUNTOS = {
    rol: { 'Yo decido': 25, 'Recomiendo a quien decide': 15 },
    plazo: { 'Este mes': 25, 'En los próximos 3 meses': 15 },
    presupuesto: { 'Ya está aprobado': 20, 'Hay que aprobarlo': 10 },
    horas: { 'Más de 40': 20, 'De 16 a 40': 15, 'De 5 a 15': 8 }
  };
  var CORREO_PERSONAL = /@(gmail|hotmail|outlook|live|yahoo|icloud|proton|protonmail)\./i;
  var CORREO_TEMPORAL = /@(mailinator|yopmail|guerrillamail|10minutemail|tempmail|temp-mail|sharklasers)\./i;
  var NOMBRES = { alta: 'Llamar primero', media: 'Pedir más datos', baja: 'Responder por correo', dudosa: 'Dudoso' };
  var ESTADOS = ['Nuevo', 'Contactado', 'Cotizado', 'Descartado'];

  function calificar(p) {
    if (typeof p.puntaje === 'number' && p.perfil) {
      // Pedido del formulario de contacto: el servidor ya calculó el puntaje.
      var t = p.necesidad || '', al = [];
      if (CORREO_TEMPORAL.test(p.correo || '')) al.push('usa un correo temporal');
      if (/https?:\/\/|www\./i.test(t)) al.push('incluye enlaces');
      return { puntos: p.puntaje, alertas: al, nivel: al.length ? 'dudosa' : ({ caliente: 'alta', tibio: 'media' }[p.perfil] || 'baja') };
    }
    var puntos = Object.keys(PUNTOS).reduce(function (t, k) { return t + (PUNTOS[k][p[k]] || 0); }, 0);
    var correo = p.correo || '', texto = p.necesidad || '', alertas = [];
    if (!CORREO_PERSONAL.test(correo) && !CORREO_TEMPORAL.test(correo)) puntos += 10;
    if (CORREO_TEMPORAL.test(correo)) alertas.push('usa un correo temporal');
    if (/https?:\/\/|www\./i.test(texto)) alertas.push('incluye enlaces');
    if (/(.)\1{6,}/.test(texto) || texto.trim().split(/\s+/).length < 5) alertas.push('la descripción no se entiende');
    return { puntos: puntos, alertas: alertas, nivel: alertas.length ? 'dudosa' : puntos >= 65 ? 'alta' : puntos >= 40 ? 'media' : 'baja' };
  }

  var EJEMPLOS = [
    { nombre: 'Lucía (ejemplo)', empresa: 'Distribuidora de ejemplo', correo: 'lucia@distribuidora.example', interes: 'Reportes y tableros', necesidad: 'Cada lunes dos personas copian las ventas de cinco sucursales a un solo Excel para la gerencia.', horas: 'De 16 a 40', herramientas: 'Excel y correo', rol: 'Yo decido', plazo: 'Este mes', presupuesto: 'Hay que aprobarlo' },
    { nombre: 'Marco (ejemplo)', empresa: 'Clínica de ejemplo', correo: 'marco.ejemplo@gmail.com', interes: 'Nómina automatizada', necesidad: 'Calculamos a mano las horas extra de 40 empleados con turnos distintos cada quincena.', horas: 'De 5 a 15', herramientas: 'Excel', rol: 'Recomiendo a quien decide', plazo: 'En los próximos 3 meses', presupuesto: 'Hay que aprobarlo' },
    { nombre: 'Ana (ejemplo)', empresa: 'Estudiante', correo: 'ana.ejemplo@gmail.com', interes: 'Desarrollo a medida', necesidad: 'Quiero saber cuánto cuesta una app parecida a las de delivery.', horas: 'Menos de 5', herramientas: '', rol: 'Solo estoy averiguando', plazo: 'Sin fecha', presupuesto: 'Todavía no' },
    { nombre: 'Oferta (ejemplo)', empresa: 'SEO', correo: 'promo@mailinator.com', interes: 'Desarrollo a medida', necesidad: 'Gane dinero rápido con nuestra oferta, entre a http://oferta.example ahora mismo', horas: 'Más de 40', herramientas: '', rol: 'Yo decido', plazo: 'Este mes', presupuesto: 'Ya está aprobado' }
  ];

  var filtro = 'todos';
  var caja = document.getElementById('bandeja');
  function leer() { try { return JSON.parse(localStorage.getItem('ab-pedidos')) || []; } catch (e) { return []; } }
  function guardar(l) { localStorage.setItem('ab-pedidos', JSON.stringify(l)); }
  function el(tipo, texto, clase) {
    var e = document.createElement(tipo);
    if (texto) e.textContent = texto;
    if (clase) e.className = clase;
    return e;
  }

  function tarjeta(p) {
    var c = p.cal, art = el('article', '', 'td-pedido'), cab = el('div', '', 'td-pedido-cab'), cuerpo = el('div');
    cab.append(el('span', c.nivel === 'dudosa' ? 'Sin puntaje' : c.puntos + '/100', 'td-puntos'), el('span', NOMBRES[c.nivel], 'td-nivel td-nivel--' + c.nivel));
    cuerpo.append(el('h2', (p.empresa || 'Sin empresa') + ': ' + (p.interes || 'Pedido')), el('p', p.necesidad));
    if (c.alertas.length) cuerpo.append(el('p', 'Revisar antes de responder: ' + c.alertas.join(', ') + '.', 'td-error'));
    var dl = el('dl');
    [['Origen', p.origen], ['Contacto', p.nombre], ['Correo', p.correo], ['Papel', p.rol], ['Tamaño', p.tamano], ['Área', p.area], ['Para cuándo', p.plazo], ['Presupuesto', p.presupuesto], ['Horas por semana', p.horas], ['Hoy usan', p.herramientas], ['Llegó', new Date(p.fecha).toLocaleString('es-EC', { dateStyle: 'medium', timeStyle: 'short' })]].forEach(function (d) {
      if (!d[1]) return;
      var g = el('div');
      g.append(el('dt', d[0]), el('dd', d[1]));
      dl.append(g);
    });
    var acc = el('div', '', 'td-acciones'), estado = el('label', 'Estado ', 'td-estado'), sel = el('select');
    ESTADOS.forEach(function (n) { sel.append(new Option(n, n, false, n === (p.estado || 'Nuevo'))); });
    sel.addEventListener('change', function () {
      guardar(leer().map(function (x) { if ((x.id || x.fecha) === (p.id || p.fecha)) x.estado = sel.value; return x; }));
    });
    estado.append(sel);
    if (c.nivel !== 'dudosa') {
      var a = el('a', 'Responder', 'td-btn');
      a.href = 'mailto:' + encodeURIComponent(p.correo || '') + '?subject=' + encodeURIComponent('Tu pedido: ' + (p.interes || 'desarrollo'));
      acc.append(a);
    }
    acc.append(estado);
    cuerpo.append(dl, acc);
    art.append(cab, cuerpo);
    return art;
  }

  function pintar() {
    var orden = { alta: 0, media: 1, baja: 2, dudosa: 3 };
    var todos = leer().map(function (p) { return Object.assign({}, p, { cal: calificar(p) }); })
      .sort(function (a, b) { return orden[a.cal.nivel] - orden[b.cal.nivel] || b.cal.puntos - a.cal.puntos; });
    document.querySelectorAll('[data-filtro]').forEach(function (b) {
      var f = b.dataset.filtro;
      b.dataset.nombre = b.dataset.nombre || b.textContent;
      b.textContent = b.dataset.nombre + ' (' + todos.filter(function (p) { return f === 'todos' || p.cal.nivel === f; }).length + ')';
      b.setAttribute('aria-pressed', String(f === filtro));
    });
    var lista = todos.filter(function (p) { return filtro === 'todos' || p.cal.nivel === filtro; });
    caja.replaceChildren.apply(caja, lista.length ? lista.map(tarjeta) : [el('p', todos.length ? 'No hay pedidos en este grupo.' : 'Todavía no hay pedidos. Envía uno desde Desarrollos o carga los ejemplos.', 'td-panel')]);
    document.getElementById('exportar').disabled = !todos.length;
  }

  document.querySelectorAll('[data-filtro]').forEach(function (b) {
    b.addEventListener('click', function () { filtro = b.dataset.filtro; pintar(); });
  });
  function sinEjemplos() { return leer().filter(function (p) { return !p.ejemplo; }); }
  document.getElementById('ejemplos').addEventListener('click', function () {
    guardar(sinEjemplos().concat(EJEMPLOS.map(function (p, i) { return Object.assign({ id: 'ejemplo-' + i, ejemplo: true, fecha: new Date().toISOString() }, p); })));
    pintar();
  });
  document.getElementById('quitar-ejemplos').addEventListener('click', function () { guardar(sinEjemplos()); pintar(); });
  document.getElementById('exportar').addEventListener('click', function () {
    var campos = ['fecha', 'estado', 'nombre', 'empresa', 'correo', 'interes', 'necesidad', 'horas', 'herramientas', 'rol', 'plazo', 'presupuesto'];
    // El apóstrofo evita que Excel ejecute como fórmula lo que escribió un desconocido.
    var celda = function (v) { v = String(v || ''); return '"' + (/^[=+\-@\t\r]/.test(v) ? "'" + v : v).replace(/"/g, '""') + '"'; };
    var filas = leer().map(function (p) { var c = calificar(p); return [c.puntos, NOMBRES[c.nivel]].concat(campos.map(function (k) { return k === 'estado' ? p[k] || 'Nuevo' : p[k]; })).map(celda).join(';'); });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + ['puntos', 'grupo'].concat(campos).join(';') + '\n' + filas.join('\n')], { type: 'text/csv' }));
    a.download = 'pedidos.csv';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
  pintar();
})();
