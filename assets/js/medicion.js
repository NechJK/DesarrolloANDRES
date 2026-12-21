/* medicion.js — Persona 2. Medición con consentimiento para andresbarriga.com.
 *
 * APAGADO por defecto: mientras CONFIG no tenga identificadores, no se carga
 * ninguna herramienta ni se muestra el aviso.
 *
 * Para activarlo, Andrés llena los identificadores de sus cuentas:
 *   ga4     → Google Analytics 4 (el sitio publicado usa hoy G-SGWQQRQ15Y; confirmar)
 *   clarity → Microsoft Clarity (mapas de calor), gratis
 *   metaPixel → Píxel de Meta, solo si hay campañas de anuncios
 *
 * Modo demostración: añadir ?medicion=demo a la URL. Muestra el aviso y escribe
 * los eventos en la consola, sin cargar nada externo.
 *
 * Otras páginas pueden registrar eventos con:
 *   window.abMedicion.evento('envio_formulario', { servicio: 'asesoria' });
 * y reabrir el aviso con window.abMedicion.preferencias().
 */
(function () {
  'use strict';

  var CONFIG = {
    ga4: '',
    clarity: '',
    metaPixel: ''
  };

  var CLAVE = 'ab-consentimiento';
  var VERSION = 1; // subir si cambian las herramientas, para volver a preguntar
  var demo = /[?&]medicion=demo\b/.test(location.search);
  var activo = demo || !!(CONFIG.ga4 || CONFIG.clarity || CONFIG.metaPixel);
  var cargado = false;
  // En demostración la decisión dura solo la pestaña, para poder repetir la demo.
  var almacen = (function () { try { return demo ? sessionStorage : localStorage; } catch (e) { return null; } })();

  // ---------- consentimiento ----------
  function leer() {
    try {
      var v = JSON.parse(almacen.getItem(CLAVE) || 'null');
      return v && v.version === VERSION ? v.decision : null;
    } catch (e) { return null; }
  }
  function guardar(decision) {
    try { almacen.setItem(CLAVE, JSON.stringify({ decision: decision, version: VERSION, fecha: new Date().toISOString() })); } catch (e) {}
  }

  // ---------- carga de herramientas (solo con "si") ----------
  function script(src) {
    var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s);
  }
  function cargar() {
    if (cargado) return; cargado = true;
    if (demo) { console.info('[medición demo] Consentimiento aceptado. En producción se cargarían:', CONFIG); eventosIniciales(); return; }
    if (CONFIG.ga4) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', CONFIG.ga4, { anonymize_ip: true });
      script('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.ga4));
    }
    if (CONFIG.clarity) {
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      script('https://www.clarity.ms/tag/' + encodeURIComponent(CONFIG.clarity));
    }
    if (CONFIG.metaPixel) {
      var f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
      f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
      window._fbq = f;
      script('https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', CONFIG.metaPixel);
      window.fbq('track', 'PageView');
    }
    eventosIniciales();
  }

  // ---------- eventos ----------
  function evento(nombre, datos) {
    if (!cargado) return;
    datos = datos || {};
    datos.pagina = location.pathname;
    if (demo) { console.info('[medición demo] evento:', nombre, datos); return; }
    if (window.gtag) window.gtag('event', nombre, datos);
    if (window.clarity) window.clarity('event', nombre);
    if (window.fbq && nombre === 'envio_formulario') window.fbq('track', 'Lead');
  }

  var IA = /(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai)/i;
  function eventosIniciales() {
    var ref = document.referrer || '';
    var utm = (location.search.match(/[?&]utm_source=([^&]+)/) || [])[1] || '';
    var m = ref.match(IA) || decodeURIComponent(utm).match(IA);
    if (m) evento('visita_desde_ia', { origen: m[1].toLowerCase() });
    lecturaArticulo();
  }

  // Lectura al 75 %: un marcador invisible dentro del artículo. Funciona también
  // con el desplazamiento suave del sitio, que no mueve la ventana.
  function lecturaArticulo() {
    var cont = document.querySelector('article, .bv2');
    if (!cont || !('IntersectionObserver' in window)) return;
    if (getComputedStyle(cont).position === 'static') cont.style.position = 'relative';
    var marca = document.createElement('div');
    marca.setAttribute('aria-hidden', 'true');
    marca.style.cssText = 'position:absolute;left:0;top:75%;width:1px;height:1px;pointer-events:none;';
    cont.appendChild(marca);
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { evento('lectura_articulo', { titulo: document.title }); io.disconnect(); }
    });
    io.observe(marca);
  }

  // Clics hacia contacto y aperturas de preguntas frecuentes (delegados: sirven
  // también después de las transiciones de página del sitio).
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="contacto.html"], a[href^="mailto:"]');
    if (a) {
      var origen = (a.getAttribute('href').match(/[?&]origen=([^&]+)/) || [])[1] || '';
      evento('clic_agendar', { origen: origen, texto: (a.textContent || '').trim().slice(0, 60) });
    }
  }, true);
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (d.tagName === 'DETAILS' && d.open) {
      var s = d.querySelector('summary');
      evento('abre_pregunta', { pregunta: s ? s.textContent.trim().slice(0, 100) : '' });
    }
  }, true);

  // ---------- aviso de cookies ----------
  var aviso;
  function mostrarAviso() {
    if (aviso) { aviso.hidden = false; aviso.querySelector('button').focus(); return; }
    var css = document.createElement('style');
    css.textContent =
      '.ab-aviso{position:fixed;left:50%;bottom:clamp(.8rem,3vw,1.5rem);transform:translateX(-50%);z-index:2147483000;width:min(560px,calc(100% - 1.6rem));' +
      'background:#22333B;color:#EAE0D5;border-radius:1.2rem;padding:1.2rem 1.3rem;box-shadow:0 18px 40px rgba(10,9,8,.28);' +
      "font:15px/1.55 'Neue Montreal','Helvetica Neue',Arial,sans-serif;animation:ab-entra .5s cubic-bezier(.22,1,.36,1)}" +
      '.ab-aviso p{margin:0 0 1rem;color:#EAE0D5}.ab-aviso strong{display:block;font-weight:400;font-size:1.05rem;margin-bottom:.3rem;color:#FBF8F4}' +
      '.ab-aviso .ab-acc{display:flex;gap:.6rem}.ab-aviso button{flex:1;font:inherit;border-radius:999px;padding:.7rem 1rem;cursor:pointer;border:1px solid #C6AC8F;transition:background .2s,color .2s}' +
      '.ab-aviso .ab-si{background:#C6AC8F;color:#0A0908}.ab-aviso .ab-si:hover{background:#EAE0D5}' +
      '.ab-aviso .ab-no{background:transparent;color:#EAE0D5}.ab-aviso .ab-no:hover{background:rgba(234,224,213,.12)}' +
      '.ab-aviso button:focus-visible{outline:2px solid #FBF8F4;outline-offset:2px}' +
      '@keyframes ab-entra{from{opacity:0;transform:translate(-50%,12px)}}' +
      '@media (prefers-reduced-motion:reduce){.ab-aviso{animation:none}}';
    document.head.appendChild(css);
    aviso = document.createElement('section');
    aviso.className = 'ab-aviso';
    aviso.setAttribute('role', 'region');
    aviso.setAttribute('aria-label', 'Aviso de cookies');
    aviso.innerHTML =
      '<strong>¿Nos deja medir cómo se usa el sitio?</strong>' +
      '<p>Usamos cookies para saber qué páginas ayudan a los gerentes y mejorar el contenido. Solo se activan si usted acepta, y puede cambiar su decisión cuando quiera.</p>' +
      '<div class="ab-acc"><button type="button" class="ab-no">Rechazar</button><button type="button" class="ab-si">Aceptar</button></div>';
    aviso.querySelector('.ab-si').addEventListener('click', function () { guardar('si'); aviso.hidden = true; cargar(); });
    aviso.querySelector('.ab-no').addEventListener('click', function () { guardar('no'); aviso.hidden = true; if (demo) console.info('[medición demo] Consentimiento rechazado: no se carga nada.'); });
    document.body.appendChild(aviso);
  }

  window.abMedicion = {
    evento: evento,
    preferencias: function () { if (activo) mostrarAviso(); },
    estado: function () { return { activo: activo, demo: demo, decision: leer(), cargado: cargado }; }
  };

  if (!activo) return;
  function iniciar() {
    var d = leer();
    if (d === 'si') cargar();
    else if (d === null) mostrarAviso();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
