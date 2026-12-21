// Cápsulas interactivas. Cada lección es una serie de pasos que la persona hace, no solo lee.
// El contenido está en cursos-contenido.js. Agrega ?reiniciar=1 para repetir la demo.
(function () {
  var id = document.querySelector('[data-curso]').dataset.curso;
  var DATOS = AB_CURSOS[id];
  var C = AB_CONTENIDO[id].lecciones;
  var claveAvance = 'ab-avance-' + id;
  var claveRes = 'ab-resultado-' + id;

  if (new URLSearchParams(location.search).has('reiniciar')) {
    localStorage.removeItem('ab-accesos'); localStorage.removeItem('ab-pase');
    Object.keys(AB_CURSOS).forEach(function (c) { localStorage.removeItem('ab-avance-' + c); localStorage.removeItem('ab-resultado-' + c); });
    history.replaceState(null, '', location.pathname);
  }

  var acceso = AB_ACCESOS.tiene(id);
  var hechas = [];
  try { hechas = JSON.parse(localStorage.getItem(claveAvance)) || []; } catch (e) { /* avance dañado */ }
  var panel = document.getElementById('panel');
  var menu = document.getElementById('menu');
  var actual = 0, paso = 0, alSalir = null;

  function h(tag, props) {
    var e = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'html') e.innerHTML = v; // solo contenido escrito por el equipo
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) añadir(e, arguments[i]);
    return e;
  }
  function añadir(e, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { añadir(e, x); });
    else e.append(c.nodeType ? c : document.createTextNode(c));
  }
  function llenar(el) { el.replaceChildren(); for (var i = 1; i < arguments.length; i++) añadir(el, arguments[i]); }
  function poner(el) { for (var i = 1; i < arguments.length; i++) añadir(el, arguments[i]); }
  function usd(n) {
    return '$' + n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  function minLeccion(l) { return l.pasos.reduce(function (t, p) { return t + p.m; }, 0); }
  function guardarAvance() { localStorage.setItem(claveAvance, JSON.stringify(hechas)); }
  function bloqueada(i) { return !acceso && i > 0; }

  // ------------------------------------------------------------ menú lateral
  function pintarMenu() {
    menu.replaceChildren.apply(menu, C.map(function (l, i) {
      var estado = hechas.includes(i) ? 'Lista' : bloqueada(i) ? 'Bloqueada' : minLeccion(l) + ' min';
      var b = h('button', { type: 'button', onclick: function () { mostrar(i); } }, h('span', { text: (i + 1) + '. ' + l.t }), h('small', { text: estado }));
      if (i === actual) b.setAttribute('aria-current', 'true');
      return h('li', null, b);
    }));
    document.getElementById('progreso').value = hechas.length;
    document.getElementById('progreso').max = C.length;
    document.getElementById('progreso-texto').textContent = hechas.length + ' de ' + C.length + ' lecciones completas';
  }

  // ------------------------------------------------------------ navegación
  function mostrar(n, terminada) {
    actual = n; paso = 0; alSalir = null;
    pintarMenu();
    if (n >= C.length) return pintarFinal();
    if (bloqueada(n)) return pintarBloqueo(terminada);
    pintarPaso();
  }

  function pintarPaso() {
    var lec = C[actual], p = lec.pasos[paso], total = lec.pasos.length;
    var caja = h('div', { class: 'td-paso' });
    var ultimo = paso === total - 1;
    var boton = h('button', { class: 'td-btn', type: 'button', disabled: '', id: 'continuar', onclick: siguiente }, ultimo ? (actual === C.length - 1 ? 'Terminar cápsula' : 'Terminar lección') : 'Continuar');
    var listo = function () { boton.disabled = false; };
    var titulo = h('h2', { tabindex: '-1', text: lec.t });
    var puntos = h('ol', { class: 'td-puntos-paso', 'aria-hidden': 'true' }, lec.pasos.map(function (_, i) { return h('li', { class: i < paso ? 'hecho' : i === paso ? 'ahora' : '' }); }));
    llenar(panel, 
      h('p', { class: 'td-paso-n', text: 'Lección ' + (actual + 1) + ' de ' + C.length + ' · Paso ' + (paso + 1) + ' de ' + total + ' · ' + p.m + ' min' }),
      puntos, titulo,
      p.titulo && h('h3', { text: p.titulo }),
      caja,
      h('div', { class: 'td-paso-pie' }, boton)
    );
    RENDER[p.tipo](p, caja, listo, function (f) { alSalir = f; });
    titulo.focus({ preventScroll: true });
    if (paso > 0 || actual > 0) panel.scrollIntoView({ block: 'nearest' });
  }

  function siguiente() {
    if (alSalir) { alSalir(); alSalir = null; }
    var lec = C[actual];
    if (paso < lec.pasos.length - 1) { paso++; pintarPaso(); return; }
    if (!hechas.includes(actual)) hechas.push(actual);
    guardarAvance();
    var sig = actual + 1;
    // Al terminar la última, vuelve a la primera lección pendiente, si queda alguna.
    if (sig === C.length && hechas.length < C.length) { sig = 0; while (hechas.includes(sig)) sig++; }
    mostrar(sig, true);
  }

  function pintarBloqueo(terminada) {
    var resto = C.slice(1);
    var min = resto.reduce(function (t, l) { return t + minLeccion(l); }, 0);
    llenar(panel, 
      h('h2', { tabindex: '-1', text: terminada ? 'Terminaste la primera lección' : 'Esta lección es parte de la cápsula' }),
      h('p', { text: terminada ? 'Ya probaste cómo cambia la respuesta cuando pides bien. En las ' + resto.length + ' lecciones que siguen (' + min + ' minutos) aprendes a:' : 'Compra la cápsula por $' + DATOS.precio + ' y abre las ' + C.length + ' lecciones. Esto es lo que sigue:' }),
      h('ol', { class: 'td-teaser' }, resto.map(function (l) { return h('li', null, h('strong', { text: l.t }), h('span', { text: l.resumen }), h('small', { text: minLeccion(l) + ' min' })); })),
      h('div', { class: 'td-acciones' },
        h('a', { class: 'td-btn', href: 'pago.html?curso=' + id, text: 'Comprar por $' + DATOS.precio }),
        h('a', { class: 'td-btn td-btn--borde', href: 'pago.html?curso=pase', text: 'Pase mensual: las tres por $12' }),
        h('button', { class: 'td-btn td-btn--borde', type: 'button', onclick: function () { mostrar(0); }, text: 'Repetir la lección 1' })
      )
    );
    panel.querySelector('h2').focus({ preventScroll: true });
  }

  function pintarFinal() {
    var res = localStorage.getItem(claveRes);
    var orden = [DATOS.con].concat(Object.keys(AB_CURSOS)).filter(function (c, i, a) { return c !== id && a.indexOf(c) === i; });
    llenar(panel, 
      h('h2', { tabindex: '-1', text: 'Terminaste la cápsula' }),
      h('p', { text: 'Ya sabes hacerlo, y tienes algo hecho por ti. Pruébalo hoy con una tarea real.' }),
      res && h('div', { class: 'td-ejemplo' }, h('strong', { text: 'Tu resultado' }), h('div', { class: 'td-salida', text: res }), copiar(res)),
      h('h3', { text: AB_ACCESOS.pase() ? 'Ahora, para tu empresa' : 'Tu siguiente paso' }),
      AB_ACCESOS.pase() ? h('div', { class: 'td-sigue' },
        h('div', { class: 'td-card' }, h('p', { class: 'td-meta', text: 'Tu pase sigue activo ' + AB_ACCESOS.diasPase() + ' días' }), h('h3', { text: 'Pide un desarrollo a medida' }), h('p', { text: 'Si ya sabes qué tarea repites cada semana, el equipo la revisa y te propone cómo automatizarla.' }), h('a', { class: 'td-btn', href: 'desarrollos.html', text: 'Ver desarrollos' })),
        h('div', { class: 'td-card' }, h('p', { class: 'td-meta', text: 'Asesoría' }), h('h3', { text: 'Llévalo a tu equipo' }), h('p', { text: 'Una sesión con Andrés Barriga para aplicar IA en tu empresa.' }), h('a', { class: 'td-btn', href: 'asesorias.html', text: 'Conocer las asesorías' }))
      ) : h('div', { class: 'td-sigue' }, orden.map(function (c) {
        var d = AB_CURSOS[c], tiene = AB_ACCESOS.tiene(c);
        return h('div', { class: 'td-card' },
          h('p', { class: 'td-meta', text: d.minutos + ' minutos' + (tiene ? '' : ', $' + d.precio) }),
          h('h3', { text: d.titulo }), h('p', { text: d.por }),
          h('a', { class: 'td-btn', href: tiene ? d.pagina : 'pago.html?curso=' + c, text: tiene ? 'Abrir cápsula' : 'Comprar por $' + d.precio, 'aria-label': (tiene ? 'Abrir cápsula: ' : 'Comprar por $' + d.precio + ': ') + d.titulo }));
      }).concat(h('div', { class: 'td-card' }, h('p', { class: 'td-meta', text: 'Las tres cápsulas' }), h('h3', { text: 'Pase mensual por $12' }), h('p', { text: 'Todas las cápsulas durante 30 días, sin renovación automática.' }), h('a', { class: 'td-btn', href: 'pago.html?curso=pase', text: 'Obtener el pase' })))),
      h('p', null, '¿Quieres llevar esto a tu equipo? ', h('a', { href: 'asesorias.html', text: 'Conoce las asesorías para empresas' }), '.')
    );
    panel.querySelector('h2').focus({ preventScroll: true });
  }

  function copiar(texto) {
    var b = h('button', { class: 'td-btn td-btn--borde', type: 'button', text: 'Copiar', onclick: function () {
      navigator.clipboard.writeText(texto()).then(function () { b.textContent = 'Copiado'; }, function () { b.textContent = 'Selecciona el texto y cópialo'; });
      setTimeout(function () { b.textContent = 'Copiar'; }, 2500);
    } });
    var t = texto; if (typeof t !== 'function') { texto = function () { return t; }; }
    return b;
  }

  // ------------------------------------------------------------ tipos de paso
  var RENDER = {

    leer: function (p, caja, listo) { poner(caja, h('div', { class: 'td-leer', html: p.html })); listo(); },

    elegir: function (p, caja, listo) {
      var fb = h('p', { class: 'td-feedback', 'aria-live': 'polite' });
      var lista = h('div', { class: 'td-opciones-lista', role: 'group', 'aria-label': p.p });
      p.ops.forEach(function (op) {
        var b = h('button', { type: 'button', class: 'td-opcion', text: op.t, onclick: function () {
          if (op.ok) {
            b.classList.add('td-ok');
            lista.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
            fb.className = 'td-feedback td-feedback--ok'; fb.textContent = 'Correcto. ' + op.why;
            listo();
          } else {
            b.classList.add('td-mal'); b.disabled = true;
            fb.className = 'td-feedback td-feedback--mal'; fb.textContent = 'Todavía no. ' + op.why;
          }
        } });
        lista.append(b);
      });
      poner(caja, h('p', { class: 'td-pregunta', text: p.p }), lista, fb);
    },

    multi: function (p, caja, listo) {
      var intentos = 0, fb = h('p', { class: 'td-feedback', 'aria-live': 'polite' });
      var filas = p.ops.map(function (op) {
        var inp = h('input', { type: 'checkbox' });
        var why = h('small', { class: 'td-why' });
        return { op: op, inp: inp, why: why, fila: h('label', { class: 'td-check' }, inp, h('span', null, op.t, why)) };
      });
      var boton = h('button', { class: 'td-btn td-btn--borde', type: 'button', text: 'Comprobar', onclick: function () {
        intentos++;
        var mal = filas.filter(function (f) { return f.inp.checked && !f.op.ok; });
        var faltan = filas.filter(function (f) { return !f.inp.checked && f.op.ok; });
        filas.forEach(function (f) { f.fila.className = 'td-check'; f.why.textContent = ''; });
        function cerrar(revelar) {
          boton.disabled = true;
          filas.forEach(function (f) {
            if (revelar) f.inp.checked = f.op.ok;
            f.inp.disabled = true;
            f.fila.className = 'td-check' + (f.op.ok ? ' td-ok' : '');
            f.why.textContent = f.op.why;
          });
          listo();
        }
        if (!mal.length && !faltan.length) { fb.className = 'td-feedback td-feedback--ok'; fb.textContent = 'Correcto.'; cerrar(false); }
        else if (intentos >= 2) { fb.className = 'td-feedback td-feedback--mal'; fb.textContent = 'Estas son las respuestas correctas. Lee el motivo de cada una.'; cerrar(true); }
        else {
          mal.forEach(function (f) { f.fila.className = 'td-check td-mal'; f.why.textContent = f.op.why; });
          var partes = [];
          if (mal.length) partes.push(mal.length === 1 ? 'Marcaste una que no va (en rojo).' : 'Marcaste ' + mal.length + ' que no van (en rojo).');
          if (faltan.length) partes.push(faltan.length === 1 ? 'Te falta marcar una.' : 'Te faltan ' + faltan.length + ' por marcar.');
          fb.className = 'td-feedback td-feedback--mal'; fb.textContent = partes.join(' ') + ' Corrige y vuelve a comprobar.';
        }
      } });
      poner(caja, h('p', { class: 'td-pregunta', text: p.p }), h('div', { class: 'td-opciones-lista' }, filas.map(function (f) { return f.fila; })), boton, fb);
    },

    ordenar: function (p, caja, listo) {
      var n = p.items.length, base = p.items.map(function (_, i) { return i; }), rot = n > 3 ? 2 : 1;
      var orden = base.slice(rot).concat(base.slice(0, rot)), intentos = 0, marcas = null;
      var lista = h('ol', { class: 'td-orden' });
      var fb = h('p', { class: 'td-feedback', 'aria-live': 'polite' });
      function pintar(foco) {
        lista.replaceChildren.apply(lista, orden.map(function (k, pos) {
          var cls = marcas ? (k === pos ? 'td-ok' : 'td-mal') : '';
          var arriba = h('button', { type: 'button', 'aria-label': 'Subir: ' + p.items[k], text: '↑', disabled: pos === 0 ? '' : null, onclick: function () { mover(pos, -1); } });
          var abajo = h('button', { type: 'button', 'aria-label': 'Bajar: ' + p.items[k], text: '↓', disabled: pos === n - 1 ? '' : null, onclick: function () { mover(pos, 1); } });
          if (pos === 0) arriba.removeAttribute('disabled'); if (pos === 0) arriba.setAttribute('aria-disabled', 'true');
          return h('li', { class: cls }, h('span', { text: p.items[k] }), h('span', { class: 'td-orden-btn' }, arriba, abajo));
        }));
        if (foco) { var bs = lista.children[foco.pos].querySelectorAll('button'); bs[foco.dir < 0 ? 0 : 1].focus(); }
      }
      function mover(pos, dir) {
        var nuevo = pos + dir; if (nuevo < 0 || nuevo >= n) return;
        var t = orden[pos]; orden[pos] = orden[nuevo]; orden[nuevo] = t; marcas = null;
        pintar({ pos: nuevo, dir: dir });
      }
      var boton = h('button', { class: 'td-btn td-btn--borde', type: 'button', text: 'Comprobar', onclick: function () {
        intentos++; marcas = true;
        var bien = orden.every(function (k, pos) { return k === pos; });
        if (bien) { fb.className = 'td-feedback td-feedback--ok'; fb.textContent = 'Correcto. ' + p.porque; boton.disabled = true; listo(); }
        else if (intentos >= 2) { orden = base.slice(); fb.className = 'td-feedback td-feedback--mal'; fb.textContent = 'Este es el orden. ' + p.porque; boton.disabled = true; listo(); }
        else { fb.className = 'td-feedback td-feedback--mal'; fb.textContent = 'Casi. Los que quedaron en rojo están fuera de lugar.'; }
        pintar();
      } });
      pintar();
      poner(caja, h('p', { class: 'td-pregunta', text: p.p }), lista, boton, fb);
    },

    chat: function (p, caja, listo) {
      var vistos = 0, hilo = h('div', { class: 'td-hilo', 'aria-live': 'polite' });
      var botones = h('div', { class: 'td-pedidos' }, p.pedidos.map(function (q) {
        var b = h('button', { type: 'button', class: 'td-pedido-op', onclick: function () {
          b.disabled = true; b.classList.add('td-ok');
          hilo.append(h('div', { class: 'td-msj td-msj--yo', text: q.texto }));
          var ia = h('div', { class: 'td-msj td-msj--ia' }, h('span', { class: 'td-apagado', text: 'Escribiendo…' }));
          hilo.append(ia);
          setTimeout(function () {
            ia.replaceChildren(h('div', { html: q.respuesta }), h('p', { class: 'td-nota-ia', text: q.nota }));
            vistos++; if (vistos === p.pedidos.length) listo();
          }, 600);
        } }, h('strong', { text: q.titulo }), h('span', { text: q.texto }));
        return b;
      }));
      poner(caja, h('p', { text: p.intro }), h('p', { class: 'td-apagado', text: 'Prueba cada pedido:' }), botones, hilo);
    },

    construir: function (p, caja, listo) {
      var sel = {}, avisado = false;
      var prev = h('div', { class: 'td-salida' }), resp = h('div', { class: 'td-ia-resp', 'aria-live': 'polite' });
      var medidor = h('p', { class: 'td-apagado' }), barra = h('i');
      function actualizar() {
        var n = Object.keys(sel).length;
        prev.textContent = [p.base].concat(p.piezas.filter(function (_, i) { return sel[i]; }).map(function (x) { return x.texto; })).join(' ');
        barra.style.width = (n / p.piezas.length * 100) + '%';
        medidor.textContent = 'Piezas: ' + n + ' de ' + p.piezas.length + (n < p.meta ? '. Suma al menos ' + p.meta + '.' : '. Muy bien.');
        var nivel = p.niveles.filter(function (x) { return x.desde <= n; }).pop();
        resp.innerHTML = nivel.html;
        if (n >= p.meta) listo();
      }
      var chips = h('div', { class: 'td-chips' }, p.piezas.map(function (x, i) {
        return h('button', { type: 'button', class: 'td-chip', 'aria-pressed': 'false', text: x.etiqueta, onclick: function (e) {
          var b = e.currentTarget;
          if (sel[i]) { delete sel[i]; b.setAttribute('aria-pressed', 'false'); } else { sel[i] = 1; b.setAttribute('aria-pressed', 'true'); }
          actualizar();
        } });
      }));
      poner(caja, h('p', { text: p.intro }), chips, h('p', { class: 'td-etiqueta', text: 'Tu pedido' }), prev, h('div', { class: 'td-meter', 'aria-hidden': 'true' }, barra), medidor, h('p', { class: 'td-etiqueta', text: 'Respuesta de la IA' }), resp);
      actualizar();
    },

    armar: function (p, caja, listo, fijar) {
      var campos = p.campos.map(function (c) {
        var ctl = h(c.area ? 'textarea' : 'input', { placeholder: c.ph, maxlength: '400', 'aria-label': c.label });
        var marca = h('span', { class: 'td-marca', 'aria-hidden': 'true', text: '○' });
        return { c: c, ctl: ctl, marca: marca, fila: h('label', { class: 'td-campo' }, marca, ' ', c.label, ctl) };
      });
      var salida = h('div', { class: 'td-salida', 'aria-live': 'polite' }), cuenta = h('p', { class: 'td-apagado' });
      function texto() {
        return campos.filter(llena).map(function (f) { return f.c.label + ': ' + f.ctl.value.trim(); }).join('\n');
      }
      function llena(f) { return f.ctl.value.trim().length >= 8; }
      function actualizar() {
        var n = 0;
        campos.forEach(function (f) { var ok = llena(f); if (ok) n++; f.marca.textContent = ok ? '●' : '○'; });
        salida.textContent = texto() || 'Empieza por el primer campo.';
        cuenta.textContent = 'Piezas completas: ' + n + ' de ' + campos.length + (n < p.min ? '. Completa al menos ' + p.min + '.' : '. Listo.');
        if (n >= p.min) listo();
      }
      var ej = h('button', { class: 'td-btn td-btn--borde', type: 'button', text: 'Usar un ejemplo', onclick: function () {
        campos.forEach(function (f) { f.ctl.value = f.c.ej; }); actualizar();
      } });
      campos.forEach(function (f) { f.ctl.addEventListener('input', actualizar); });
      if (p.guarda) fijar(function () { if (texto()) localStorage.setItem(claveRes, texto()); });
      poner(caja, h('p', { text: p.intro }), campos.map(function (f) { return f.fila; }), h('div', { class: 'td-acciones' }, ej, copiar(texto)), h('p', { class: 'td-etiqueta', text: 'Tu resultado' }), salida, cuenta);
      actualizar();
    },

    clasificar: function (p, caja, listo) {
      var intentos = 0, fb = h('p', { class: 'td-feedback', 'aria-live': 'polite' }), totales = h('div', { class: 'td-totales', 'aria-live': 'polite' });
      var filas = p.filas.map(function (f) {
        var s = h('select', { 'aria-label': f.detalle }, h('option', { value: '', text: 'Elegir…' }), p.opciones.map(function (o) { return h('option', { value: o, text: o }); }));
        var nota = h('small', { class: 'td-why' });
        s.addEventListener('change', function () { tr.className = ''; nota.textContent = ''; sumar(); });
        var tr = h('tr', null, f.fecha ? h('td', { text: f.fecha }) : null, h('td', null, f.detalle, nota), typeof f.valor === 'number' ? h('td', { class: 'td-num', text: usd(f.valor) }) : null, h('td', null, s));
        return { f: f, s: s, tr: tr, nota: nota };
      });
      function sumar() {
        var t = {}; p.opciones.forEach(function (o) { t[o] = 0; });
        filas.forEach(function (x) { if (x.s.value) t[x.s.value] += (x.f.valor || 0); });
        var partes = p.opciones.map(function (o) { return h('span', null, o + ': ', h('strong', { text: usd(t[o]) })); });
        if (p.balance) partes.push(h('span', null, 'Te queda: ', h('strong', { text: usd(t.Ingreso - t.Gasto) })));
        totales.replaceChildren.apply(totales, partes);
      }
      function acepta(x, v) { return [].concat(x.f.resp).includes(v); }
      var boton = h('button', { class: 'td-btn td-btn--borde', type: 'button', text: 'Comprobar', onclick: function () {
        intentos++;
        var todo = true;
        filas.forEach(function (x) {
          var ok = acepta(x, x.s.value);
          if (!ok) todo = false;
          x.tr.className = ok ? 'td-ok' : 'td-mal';
          x.nota.textContent = ok && x.f.nota ? x.f.nota : '';
        });
        if (todo) { fb.className = 'td-feedback td-feedback--ok'; fb.textContent = 'Todo en su lugar.'; boton.disabled = true; filas.forEach(function (x) { x.s.disabled = true; }); listo(); }
        else if (intentos >= 2) {
          filas.forEach(function (x) { x.s.value = [].concat(x.f.resp)[0]; x.s.disabled = true; x.tr.className = 'td-ok'; });
          sumar(); fb.className = 'td-feedback td-feedback--mal'; fb.textContent = 'Te dejé las respuestas correctas. Mira los totales.'; boton.disabled = true; listo();
        } else { fb.className = 'td-feedback td-feedback--mal'; fb.textContent = 'Revisa los que quedaron en rojo.'; }
      } });
      sumar();
      poner(caja, h('p', { class: 'td-pregunta', text: p.p }), h('div', { class: 'td-scroll-x' }, h('table', { class: 'td-clas' }, h('tbody', null, filas.map(function (x) { return x.tr; })))), totales, boton, fb);
    },

    tabla: function (p, caja, listo) {
      var sel = {}, fb = h('div', { class: 'td-feedback', 'aria-live': 'polite' });
      var vista = h('div', { class: 'td-scroll-x' });
      function actualizar() {
        var cols = p.cols.filter(function (_, i) { return sel[i]; });
        vista.replaceChildren(cols.length ? h('table', { class: 'td-mini' }, h('tbody', null,
          h('tr', null, cols.map(function (c) { return h('th', { text: c.t }); })),
          [0, 1, 2].map(function (r) { return h('tr', null, cols.map(function (c) { return h('td', { text: c.v[r] }); })); })
        )) : h('p', { class: 'td-apagado', text: 'Elige las columnas para ver la tabla.' }));
        var falta = p.cols.filter(function (c, i) { return c.esencial && !sel[i]; }).map(function (c) { return c.t; });
        var malas = p.cols.filter(function (c, i) { return c.evita && sel[i]; });
        var msgs = [];
        if (malas.length) msgs.push(malas.map(function (c) { return c.t + ': ' + c.why; }).join(' '));
        if (falta.length) msgs.push('Faltan columnas esenciales: ' + falta.join(', ') + '.');
        else if (cols.length < p.min) msgs.push('Suma al menos ' + p.min + ' columnas.');
        var ok = !falta.length && !malas.length && cols.length >= p.min;
        fb.className = 'td-feedback' + (ok ? ' td-feedback--ok' : msgs.length ? ' td-feedback--mal' : '');
        fb.textContent = ok ? 'Buena tabla: ' + cols.length + ' columnas que la IA y las fórmulas pueden leer.' : msgs.join(' ');
        if (ok) listo();
      }
      var chips = h('div', { class: 'td-chips' }, p.cols.map(function (c, i) {
        return h('button', { type: 'button', class: 'td-chip', 'aria-pressed': 'false', text: c.t, onclick: function (e) {
          var b = e.currentTarget;
          if (sel[i]) { delete sel[i]; b.setAttribute('aria-pressed', 'false'); } else { sel[i] = 1; b.setAttribute('aria-pressed', 'true'); }
          actualizar();
        } });
      }));
      poner(caja, h('p', { text: p.intro }), chips, vista, fb);
      actualizar();
    },

    app: function (p, caja, listo) {
      var pedidos = [{ c: 'Lucía', pr: 'Torta de chocolate', f: '24/12', ok: false }, { c: 'Colegio San José', pr: '40 pasteles', f: '22/12', ok: true }];
      var agrego = false, entrego = false, extras = {};
      var lista = h('ul', { class: 'td-app-lista' });
      var aviso = h('p', { class: 'td-error', role: 'alert' });
      var tareas = [h('li', { text: 'Agrega un pedido nuevo (cliente y producto).' }), h('li', { text: 'Marca un pedido como entregado.' })];
      var cliente = h('input', { placeholder: 'Cliente', 'aria-label': 'Cliente', maxlength: '40' });
      var producto = h('input', { placeholder: 'Producto', 'aria-label': 'Producto', maxlength: '40' });
      var fecha = h('input', { type: 'date', 'aria-label': 'Fecha de entrega' });
      var notas = h('input', { placeholder: 'Notas', 'aria-label': 'Notas', maxlength: '60', hidden: '' });
      var precio = h('input', { placeholder: 'Precio', 'aria-label': 'Precio', type: 'number', min: '0', hidden: '' });
      function pintar() {
        lista.replaceChildren.apply(lista, pedidos.map(function (x) {
          return h('li', null,
            h('div', null, h('strong', { text: x.c }), h('span', { text: x.pr + ' · ' + x.f + (x.n ? ' · ' + x.n : '') + (x.p ? ' · $' + x.p : '') })),
            h('button', { type: 'button', class: x.ok ? 'td-ok' : '', 'aria-pressed': String(x.ok), text: x.ok ? 'Entregado' : 'Pendiente', onclick: function () {
              x.ok = !x.ok; if (x.ok) entrego = true; pintar(); revisar();
            } }));
        }));
      }
      function revisar() {
        tareas[0].className = agrego ? 'hecho' : ''; tareas[1].className = entrego ? 'hecho' : '';
        if (agrego && entrego) listo();
      }
      var guardar = h('button', { type: 'button', class: 'td-btn', text: 'Guardar pedido', onclick: function () {
        if (!cliente.value.trim() || !producto.value.trim()) { aviso.textContent = 'Falta el cliente o el producto.'; return; }
        aviso.textContent = '';
        var d = fecha.value ? fecha.value.slice(8, 10) + '/' + fecha.value.slice(5, 7) : 'sin fecha';
        pedidos.unshift({ c: cliente.value.trim(), pr: producto.value.trim(), f: d, ok: false, n: notas.value.trim(), p: precio.value });
        cliente.value = producto.value = notas.value = precio.value = ''; fecha.value = '';
        agrego = true; pintar(); revisar();
      } });
      var chips = (p.opcionales || []).length ? h('div', { class: 'td-chips' }, h('span', { class: 'td-apagado', text: 'Agrégale un campo:' }), p.opcionales.map(function (o) {
        var ctl = o === 'Notas' ? notas : precio;
        return h('button', { type: 'button', class: 'td-chip', 'aria-pressed': 'false', text: o, onclick: function (e) {
          extras[o] = !extras[o]; ctl.hidden = !extras[o]; e.currentTarget.setAttribute('aria-pressed', String(!!extras[o]));
        } });
      })) : null;
      pintar(); revisar();
      poner(caja, h('p', { text: p.intro }), h('ul', { class: 'td-tareas' }, tareas), chips,
        h('div', { class: 'td-telefono' }, h('div', { class: 'td-tel-cab', text: 'Pedidos de Camila' }), lista,
          h('div', { class: 'td-tel-form' }, cliente, producto, fecha, notas, precio, aviso, guardar)));
    },

    probar: function (p, caja, listo) {
      var hechas = 0, fallas = 0, resumen = h('p', { class: 'td-feedback', 'aria-live': 'polite' });
      var lista = h('ul', { class: 'td-pruebas' }, p.casos.map(function (c) {
        var res = h('span', { class: 'td-apagado' });
        var b = h('button', { type: 'button', class: 'td-btn td-btn--borde', text: 'Probar', onclick: function () {
          b.disabled = true; hechas++; if (c.falla) fallas++;
          res.className = c.falla ? 'td-error' : 'td-ok-txt'; res.textContent = (c.falla ? '✗ ' : '✓ ') + c.r;
          if (hechas === p.casos.length) { resumen.className = 'td-feedback td-feedback--ok'; resumen.textContent = 'Encontraste ' + fallas + ' fallas en ' + hechas + ' pruebas. Una app real se prueba así.'; listo(); }
        } });
        return h('li', null, h('div', null, h('strong', { text: c.t }), res), b);
      }));
      poner(caja, h('p', { text: p.intro }), lista, resumen);
    }
  };

  pintarMenu();
  var primera = 0;
  while (acceso && hechas.includes(primera) && primera < C.length) primera++;
  mostrar(acceso ? primera : 0);
})();
