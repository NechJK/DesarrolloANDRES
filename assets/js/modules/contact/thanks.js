(async function () {
  'use strict';
  const title = document.querySelector('h1');
  const message = document.getElementById('thanks-message');
  const back = document.getElementById('return-link');
  const countdown = document.querySelector('.thanks-return');
  let destination = new URL('contacto.html', window.location.href).href;
  try {
    const saved = sessionStorage.getItem('contactReturnUrl');
    const url = saved && new URL(saved, location.href);
    if (url && url.origin === location.origin && /\/(index|contacto|servicios|asesorias|trayectoria)\.html$/.test(url.pathname)) destination = url.href;
  } catch (_) {}
  back.href = destination;
  try {
    const response = await fetch('api/contact.php?action=receipt', { credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.timeout(10000) });
    const data = await response.json();
    if (!response.ok || data.success !== true) throw new Error('No receipt');
    title.textContent = 'Gracias';
    document.querySelector('.thanks-mark').textContent = '✓';
    message.textContent = 'El servidor de correo aceptó tu consulta para su envío. Responderemos al correo indicado.';
    countdown.hidden = false;
    let remaining = 6;
    function goBack() {
      try {
        sessionStorage.setItem('contactReturnPending', 'true');
        sessionStorage.removeItem('contactReturnUrl');
      } catch (_) {}
      location.replace(destination);
    }
    const timer = setInterval(() => {
      document.getElementById('countdown').textContent = String(--remaining);
      if (remaining <= 0) { clearInterval(timer); goBack(); }
    }, 1000);
    back.addEventListener('click', event => { event.preventDefault(); clearInterval(timer); goBack(); });
  } catch (_) {
    title.textContent = 'Contacto';
    message.textContent = 'No hay una confirmación de envío vigente en esta sesión. Si ya enviaste una consulta, revisa tu correo; también puedes escribir a consultoria@andresbarriga.com.';
  }
}());
