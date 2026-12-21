(function () {
  'use strict';
  const endpoint = 'api/contact.php';
  const OFFLINE = 'No pudimos conectar con el formulario seguro. Recarga la página en unos minutos o escríbenos por LinkedIn.';

  // contacto.html?solucion=reporte-automatico → rellena la necesidad (botón "Quiero algo así" de la tienda).
  function prefillSolution(form) {
    let slug = '';
    try { slug = new URLSearchParams(window.location.search).get('solucion') || ''; } catch (_) { return; }
    if (!/^[a-z0-9-]{1,60}$/.test(slug)) return;
    const hidden = form.elements.namedItem('solucion');
    const need = form.elements.namedItem('necesidad');
    if (hidden) hidden.value = slug;
    if (need && !need.value) need.value = 'Me interesa una solución como «' + slug.replace(/-/g, ' ') + '». En mi empresa lo necesitamos para: ';
  }

  async function request(options) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(endpoint, { credentials: 'same-origin', cache: 'no-store', ...options, signal: controller.signal });
      let data;
      try { data = await response.json(); }
      catch (_) { throw new Error(OFFLINE); } // el servidor no respondió con JSON (por ejemplo, sin PHP)
      return { response, data };
    } catch (error) {
      if (error.name === 'AbortError' || error.message === OFFLINE) throw error;
      throw new Error(OFFLINE); // sin conexión con el servidor
    } finally { clearTimeout(timeout); }
  }

  // Demo: la consulta aceptada también llega a la bandeja de Pedidos (pedidos.html) con su puntaje.
  function saveToTray(form, data) {
    try {
      const get = name => (form.elements.namedItem(name) || {}).value || '';
      const label = name => { const e = form.elements.namedItem(name); return e && e.selectedOptions && e.selectedOptions[0] ? e.selectedOptions[0].textContent : ''; };
      const list = JSON.parse(localStorage.getItem('ab-pedidos') || '[]');
      list.push({
        id: 'contacto-' + Date.now(), fecha: new Date().toISOString(), origen: 'Formulario de contacto',
        nombre: get('nombre'), empresa: get('empresa'), correo: get('email'), interes: label('tipo'), necesidad: get('necesidad'),
        rol: label('rol'), plazo: label('plazo'), presupuesto: label('presupuesto'), tamano: label('tamano'), area: label('area'),
        puntaje: Number(data.puntaje) || 0, perfil: data.perfil || 'frio'
      });
      localStorage.setItem('ab-pedidos', JSON.stringify(list));
    } catch (_) { /* almacenamiento opcional; nunca bloquea el envío */ }
  }

  function init() {
    const form = document.querySelector('.contact-form');
    if (!form || form.dataset.submitReady === 'true') return;
    form.dataset.submitReady = 'true';
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.contact-form__status');
    const defaultLabel = button.textContent;
    let csrf = '';
    prefillSolution(form);
    // Aviso amable (no bloquea): si el perfil apunta a aprender por cuenta propia, se sugieren los cursos.
    const hint = form.querySelector('#fit-hint');
    function updateHint() {
      if (!hint) return;
      const v = name => (form.elements.namedItem(name) || {}).value || '';
      const low = v('presupuesto') === 'menos-500' && (v('plazo') === 'explorando' || v('rol') === 'investiga');
      hint.hidden = !(low || (v('tipo') === 'curso'));
    }
    form.addEventListener('change', updateHint);
    let pending = false;

    // Formulario en 3 pasos: cada "Siguiente" valida solo los campos de su paso.
    const steps = Array.from(form.querySelectorAll('.form-step'));
    const dots = Array.from(form.querySelectorAll('[data-step-dot]'));
    let current = 0;
    function go(n) {
      current = Math.max(0, Math.min(steps.length - 1, n));
      steps.forEach((step, i) => { step.hidden = i !== current; });
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-current', i === current);
        dot.classList.toggle('is-done', i < current);
        if (i === current) dot.setAttribute('aria-current', 'step'); else dot.removeAttribute('aria-current');
      });
      const legend = steps[current] && steps[current].querySelector('legend');
      if (legend) { legend.tabIndex = -1; legend.focus({ preventScroll: true }); }
    }
    function stepValid(n) {
      const fields = Array.from(steps[n].querySelectorAll('input, select, textarea'));
      for (const field of fields) if (!field.checkValidity()) { field.reportValidity(); return false; }
      return true;
    }
    form.querySelectorAll('[data-next]').forEach(b => b.addEventListener('click', () => { if (stepValid(current)) go(current + 1); }));
    form.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => go(current - 1)));
    form.addEventListener('keydown', event => { // Enter en un campo de texto = "Siguiente", no enviar
      if (event.key === 'Enter' && current < steps.length - 1 && event.target.tagName === 'INPUT') { event.preventDefault(); if (stepValid(current)) go(current + 1); }
    });

    function message(text, error, soft) {
      status.textContent = text;
      status.className = 'contact-form__status' + (error ? (soft ? ' is-offline' : ' is-error') : '');
      if (error && !soft) status.focus();
    }
    async function token() {
      const { response, data } = await request({ method: 'GET' });
      if (!response.ok || !/^[a-f0-9]{64}$/.test(data.csrf || '')) throw new Error('No se pudo iniciar el formulario. Recarga la página o escríbenos por correo.');
      csrf = data.csrf;
    }
    // Block submission even before this deferred script runs; only enable after server handshake.
    button.disabled = true;
    token().then(() => { button.disabled = false; message('', false); }).catch(error => message(error.message, true, error.message === OFFLINE));
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (current < steps.length - 1) { if (stepValid(current)) go(current + 1); return; }
      if (pending || !form.reportValidity()) return;
      pending = true;
      button.disabled = true;
      button.textContent = 'Enviando…';
      form.setAttribute('aria-busy', 'true');
      form.querySelectorAll('[aria-invalid]').forEach(field => field.removeAttribute('aria-invalid'));
      form.querySelectorAll('[data-error-for]').forEach(error => { error.textContent = ''; });
      message('Enviando tu consulta…', false);
      try {
        if (!csrf) await token();
        const payload = Object.fromEntries(new FormData(form));
        payload.csrf = csrf;
        const { response, data } = await request({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (!response.ok || data.success !== true) {
          Object.entries(data.errors || {}).forEach(([name, text]) => {
            const field = form.elements.namedItem(name);
            const error = form.querySelector('[data-error-for="' + name.replace(/[^a-z]/g, '') + '"]');
            if (field) field.setAttribute('aria-invalid', 'true');
            if (error) error.textContent = text;
          });
          if (response.status === 403) { csrf = ''; await token(); }
          const bad = form.querySelector('[aria-invalid="true"]'); // lleva al paso del primer campo con error
          if (bad) { const at = steps.findIndex(step => step.contains(bad)); if (at >= 0) go(at); }
          throw new Error(data.message || 'No se pudo completar el envío.');
        }
        try {
          sessionStorage.setItem('contactReturnUrl', window.location.href);
          const position = window.scrollY || 0;
          sessionStorage.setItem('contactReturnScroll', String(position));
        } catch (_) { /* Browser storage is optional; never store form values. */ }
        saveToTray(form, data);
        form.reset();
        go(0);
        window.location.assign('gracias.html');
      } catch (error) {
        message(error.name === 'AbortError' ? 'No pudimos confirmar el envío. Puedes reintentar sin cambiar los datos; si el servidor ya lo aceptó, no lo duplicará durante 15 minutos.' : error.message, true);
      } finally {
        pending = false;
        button.disabled = false;
        button.textContent = defaultLabel;
        form.removeAttribute('aria-busy');
      }
    });
  }
  window.SiteContact = Object.freeze({ init });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
}());
