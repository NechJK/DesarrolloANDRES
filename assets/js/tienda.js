// Pedidos de la tienda de desarrollos. Demo: se guardan solo en este navegador.
(function () {
  var dialogo = document.getElementById('pedido');
  if (!dialogo) return;
  var form = document.getElementById('pedido-form');
  var listo = document.getElementById('pedido-listo');
  var abiertoEn = 0;

  document.addEventListener('click', function (e) {
    var boton = e.target.closest('[data-pedido]');
    if (boton) {
      form.reset();
      form.hidden = false;
      listo.hidden = true;
      form.elements.interes.value = boton.dataset.pedido;
      document.getElementById('pedido-interes').textContent = boton.dataset.pedido;
      abiertoEn = Date.now();
      dialogo.showModal();
      form.elements.nombre.focus();
    }
    if (e.target.closest('[data-cerrar]')) dialogo.close();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var datos = Object.fromEntries(new FormData(form));
    // Campo trampa lleno o envío en menos de 2 s: parece un bot, no se guarda.
    var bot = datos.web || Date.now() - abiertoEn < 2000;
    delete datos.web;
    if (!bot) {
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
})();
