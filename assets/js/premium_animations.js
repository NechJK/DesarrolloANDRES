/* ================================================================
   PREMIUM ANIMATIONS v2.0
   Extiende reference_index_new.js
   Scroll Storytelling · Mondly-inspired · Webflow transitions
   ================================================================ */

/**
 * Entry point — llamado desde initScript() al final
 */
function initPremiumAnimations() {
  initAiChampionsScrollReveal();
  initAdvisoryFloatingProduct();
  initWorkTilesReveal();
  initTimelineItemsFocus();
  initAccordionStaggerEntrance();
  initGuinnessHintAnimation();
  initServiceCardsOpacity();
  initContactFormReveal();
  initScrollSectionDividers();
  initInnerPageHeaderLine();
}

/* ----------------------------------------------------------------
   Posición de layout (cadena de offsetTop), inmune a los transforms
   y al culling de secciones de Locomotive. Los triggers basados en
   `trigger:` miden con getBoundingClientRect y, si un refresh corre
   con la sección "culled" (sin su transform de scroll), el start
   queda corrupto: las entradas disparan tarde o nunca y la sección
   se percibe vacía tras el carrusel.
   ---------------------------------------------------------------- */
function paLayoutTop(element) {
  var top = 0;
  var el = element;
  while (el) {
    top += el.offsetTop;
    el = el.offsetParent;
  }
  return top;
}

/* ----------------------------------------------------------------
   AI CHAMPIONS — Paneles que crecen y se relevan con el scroll
   ---------------------------------------------------------------- */
function initAiChampionsScrollReveal() {
  document.querySelectorAll('[data-ai-scroll-reveal]').forEach(function(section) {
    if (section.dataset.aiRevealReady === 'true') return;

    var panels = Array.from(section.querySelectorAll('.panel'));
    var progress = section.querySelector('.progress');
    if (panels.length < 2 || !progress) return;
    section.dataset.aiRevealReady = 'true';

    // The static gallery remains readable when motion is reduced.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var stage = document.createElement('div');
    stage.className = 'reveal-stage';
    while (section.firstChild) stage.appendChild(section.firstChild);
    section.appendChild(stage);
    var viewportUnit = CSS.supports('height', '100svh') ? 'svh' : 'vh';
    section.style.height = (panels.length * 100) + viewportUnit;

    var slides = panels.map(function(panel, index) {
      panel.style.zIndex = index;
      var image = panel.querySelector('img');
      image.style.objectFit = 'fill';
      image.style.transformOrigin = image.classList.contains('img-frame-faces') ? '50% 22%' : '50% 50%';
      var bar = document.createElement('span');
      var fill = document.createElement('i');
      bar.appendChild(fill);
      progress.appendChild(bar);
      return {
        panel: panel,
        media: panel.querySelector('.media'),
        image: image,
        aspect: Number(image.getAttribute('width')) / Number(image.getAttribute('height')) || 1,
        caption: panel.querySelector('.caption'),
        bar: fill,
        ready: false
      };
    });
    var driver = typeof scroll !== 'undefined' ? scroll : null;
    var width = 1, height = 1, top = 0, travel = 1;
    var previewWidth = 1, previewHeight = 1, gutter = 0, bottom = 0;
    var disposed = false, resizeTimer = null, refreshFrame = null;
    var loadStarted = false;

    function clamp(value) { return Math.max(0, Math.min(1, value)); }
    function smooth(value) { value = clamp(value); return value * value * (3 - 2 * value); }
    function scrollY() {
      return document.documentElement.classList.contains('has-scroll-smooth') && driver
        ? driver.scroll.instance.scroll.y : window.scrollY;
    }

    function renderMedia(slide, x, y, sx, sy, radius, zoom) {
      // Fixed-size layers: transforms never reflow a slide or its neighbours.
      slide.media.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + sx + ',' + sy + ')';
      slide.media.style.borderRadius = (radius / sx) + 'px / ' + (radius / sy) + 'px';
      // Compensate for unequal axes so portraits and faces never stretch.
      var frameAspect = (width * sx) / (height * sy);
      var imageX = Math.max(1, slide.aspect / frameAspect) * zoom;
      var imageY = Math.max(1, frameAspect / slide.aspect) * zoom;
      slide.image.style.transform = 'scale(' + imageX + ',' + imageY + ')';
    }

    function render() {
      if (disposed || !section.isConnected) return;
      var offset = Math.max(0, Math.min(travel, scrollY() - top));
      var phase = offset / travel * (slides.length - 1);
      var current = Math.min(slides.length - 1, Math.floor(phase));
      var next = current + 1;
      var fraction = phase - current;
      // Keep a decoded photograph underneath every transition, including
      // fast jumps on a slow connection or returning from another page.
      while (current > 0 && !slides[current].ready) current--;
      if (current !== Math.floor(phase) || !slides[next] || !slides[next].ready) {
        next = -1;
        fraction = 0;
      }
      var expansion = smooth(fraction);
      stage.style.transform = 'translate3d(0,' + offset + 'px,0)';

      slides.forEach(function(slide, index) {
        var visible = index === current || index === next;
        slide.panel.style.visibility = visible ? 'visible' : 'hidden';
        slide.panel.setAttribute('aria-hidden', index === current ? 'false' : 'true');
        slide.bar.style.transform = 'scaleY(' + (index === current ? 1 : 0) + ')';
        if (!visible) return;

        if (index === current) {
          renderMedia(slide, 0, 0, 1, 1, 0, 1 + .08 * fraction);
          slide.media.style.opacity = 1;
          slide.caption.style.opacity = 1 - smooth(fraction / .45);
          slide.caption.style.transform = 'translateY(' + (-20 * fraction) + 'px)';
        } else {
          var w = previewWidth + (width - previewWidth) * expansion;
          var h = previewHeight + (height - previewHeight) * expansion;
          var x = index % 2 ? width - previewWidth - gutter : gutter;
          var y = height - previewHeight - bottom;
          renderMedia(slide, x * (1 - expansion), y * (1 - expansion),
            w / width, h / height, 18 * (1 - expansion), 1);
          slide.media.style.opacity = phase < 1 ? 1 : smooth(fraction / .12);
          slide.caption.style.opacity = smooth((fraction - .62) / .3);
          slide.caption.style.transform = 'translateY(' + (20 * (1 - expansion)) + 'px)';
        }
      });
    }

    function measure() {
      if (disposed || !section.isConnected) return;
      width = stage.clientWidth;
      height = stage.clientHeight;
      var scrollSection = section.closest('[data-scroll-section]');
      var smoothScroll = document.documentElement.classList.contains('has-scroll-smooth');
      top = section.getBoundingClientRect().top;
      if (smoothScroll && scrollSection && window.DOMMatrixReadOnly) {
        // Undo the actual ancestor transform, even when Locomotive culls
        // that section. offsetTop rounds fractions and can leave a seam.
        var matrix = new DOMMatrixReadOnly(getComputedStyle(scrollSection).transform);
        top -= matrix.m42;
      } else if (smoothScroll) {
        top = paLayoutTop(section);
      } else {
        top += window.scrollY;
      }
      travel = Math.max(1, section.offsetHeight - height);
      var compact = window.matchMedia('(max-width: 760px)').matches;
      previewWidth = compact ? width * .46 : Math.max(272, Math.min(480, window.innerWidth * .26));
      previewHeight = Math.min(height * .4, previewWidth * .625);
      gutter = width * (compact ? .05 : .06);
      bottom = height * (compact ? .08 : .09);
      render();
    }

    function loadSlides() {
      if (loadStarted || disposed) return;
      loadStarted = true;
      slides.forEach(function(slide) {
        slide.image.loading = 'eager';
        var decoded = slide.image.decode ? slide.image.decode() : Promise.resolve();
        decoded.catch(function() {}).then(function() {
          if (disposed) return;
          slide.ready = slide.image.complete && slide.image.naturalWidth > 0;
          if (slide.ready) slide.aspect = slide.image.naturalWidth / slide.image.naturalHeight;
          render();
        });
      });
    }

    // Position both layers from the same scroll value, without interpolating
    // the stage separately or rounding its offset to whole pixels.
    if (driver) driver.on('scroll', render);
    window.addEventListener('scroll', render, { passive: true });
    ScrollTrigger.addEventListener('refresh', measure);
    var observer = new IntersectionObserver(function(entries) {
      if (entries.some(function(entry) { return entry.isIntersecting; })) {
        loadSlides();
        observer.disconnect();
      }
    }, { rootMargin: '100% 0px' });
    observer.observe(section);

    function onResize() {
      measure();
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function() {
        measure();
        ScrollTrigger.refresh();
      }, 150);
    }
    window.addEventListener('resize', onResize);
    measure();
    refreshFrame = requestAnimationFrame(function() { ScrollTrigger.refresh(); });

    if (typeof pageCleanups !== 'undefined') pageCleanups.push(function() {
      disposed = true;
      if (driver) driver.off('scroll', render);
      window.removeEventListener('scroll', render);
      window.removeEventListener('resize', onResize);
      ScrollTrigger.removeEventListener('refresh', measure);
      observer.disconnect();
      clearTimeout(resizeTimer);
      cancelAnimationFrame(refreshFrame);
    });
  });
}

/* ----------------------------------------------------------------
   ASESORÍAS · PLANES — Producto 3D flotante guiado por scroll
   (efecto-scroll-producto-flotante.md): el producto viaja por la
   columna izquierda mientras las cards apiladas pasan a su lado;
   el scroll interpola pose (y/rotación/escala) y frame de la
   secuencia 3D. Sin pin de ScrollTrigger: viaje manual en Y, que sí
   compone con las secciones transformadas de Locomotive.
   ---------------------------------------------------------------- */
function initAdvisoryFloatingProduct() {
  var stage = document.querySelector('[data-advisory-float]');
  if (!stage || stage.dataset.advisoryFloatReady === 'true') return;
  stage.dataset.advisoryFloatReady = 'true';

  var floatCol = stage.querySelector('.advisory-float');
  var inner = stage.querySelector('.advisory-float__inner');
  var canvas = stage.querySelector('.advisory-float__canvas');
  var plans = gsap.utils.toArray('.advisory-plan', stage);
  if (!floatCol || !inner || !canvas || !plans.length) return;

  var ctx = canvas.getContext('2d');
  if (!ctx) return;
  var frameCount = parseInt(stage.dataset.frameCount, 10) || 0;
  var framePath = stage.dataset.framePath || '';
  // Los primeros frames muestran al robot entrando por arriba con la
  // cabeza recortada fuera del canvas: se saltan para que la figura
  // arranque siempre completa y bien encuadrada.
  var frameStart = Math.min(frameCount - 1, parseInt(stage.dataset.frameStart, 10) || 0);
  var images = new Array(frameCount);
  var loadStarted = false;
  var state = { frame: frameStart };
  var drawnExact = -1;
  var queue = [];
  var activeLoads = 0;
  var cachedFrames = [];
  var failedFrames = new Set();
  var disposed = false;

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  reduceMotion = reduceMotion || !!(navigator.connection && navigator.connection.saveData);

  if (typeof pageCleanups !== 'undefined') {
    pageCleanups.push(function() {
      disposed = true;
      queue = [];
      images = [];
    });
  }

  function frameSrc(index) {
    return framePath.replace('{i}', ('00' + index).slice(-3));
  }

  function isReady(img) {
    return img && img.complete && img.naturalWidth > 0;
  }

  function render() {
    if (disposed) return;
    var target = Math.round(gsap.utils.clamp(0, frameCount - 1, state.frame));
    if (loadStarted) {
      // Latest pose first, at most two requests and twelve decoded frames.
      queue = (reduceMotion ? [target] : [target, target + 1, target - 1, target + 2])
        .filter(function(index) { return index >= frameStart && index < frameCount && !images[index] && !failedFrames.has(index); });
      pumpFrames();
    }
    if (target === drawnExact) return;

    var img = images[target];
    var exact = isReady(img);
    if (!exact) {
      // mientras cargan, pintar el frame cargado más cercano
      img = null;
      for (var d = 1; d < frameCount && !img; d++) {
        if (isReady(images[target - d])) img = images[target - d];
        else if (isReady(images[target + d])) img = images[target + d];
      }
    }
    if (!img) return;

    // Los frames tienen transparencia (fondo recortado): sin limpiar, el
    // frame anterior queda pintado detrás y se filtra por los bordes.
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    drawnExact = exact ? target : -1;
  }

  function startLoading() {
    if (loadStarted || !frameCount) return;
    loadStarted = true;
    render();
  }

  function pumpFrames() {
    while (!disposed && activeLoads < 2 && queue.length) {
      (function(index) {
        if (images[index] || failedFrames.has(index)) return;
        var img = new Image();
        images[index] = img;
        activeLoads++;
        img.decoding = 'async';
        img.onload = function() {
          activeLoads--;
          if (disposed) return;
          cachedFrames.push(index);
          while (cachedFrames.length > 12) {
            var old = cachedFrames.shift();
            images[old] = null;
          }
          drawnExact = -1;
          render();
        };
        img.onerror = function() {
          activeLoads--;
          failedFrames.add(index);
          if (!disposed) pumpFrames();
        };
        img.src = frameSrc(index);
      })(queue.shift());
    }
  }

  // Posición de layout inmune a los transforms de Locomotive (ver reveal)
  function stageLayoutTop() {
    var top = 0;
    var el = stage;
    while (el) {
      top += el.offsetTop;
      el = el.offsetParent;
    }
    return top;
  }

  if (reduceMotion) {
    state.frame = Math.floor(frameCount / 2);
    startLoading();
    return;
  }

  // Carga diferida: arranca cuando la sección se aproxima al viewport
  ScrollTrigger.create({
    start: function() { return Math.max(1, stageLayoutTop() - window.innerHeight); },
    end: function() { return stageLayoutTop() + stage.offsetHeight; },
    onEnter: startLoading,
    once: true
  });

  function travel() {
    return Math.max(0, floatCol.offsetHeight - inner.offsetHeight);
  }

  var SEGMENTS = plans.length; // un tramo de pose por card

  // Timeline en pausa: la progresa a mano desde el ScrollTrigger de abajo,
  // así controlamos exactamente cuándo avanza (nunca al volver a subir).
  var timeline = gsap.timeline({ paused: true });

  // Riel vertical: el producto acompaña a las cards durante todo el tramo
  timeline.fromTo(inner, { y: 0 }, {
    y: function() { return travel(); },
    ease: 'none',
    duration: SEGMENTS
  }, 0);

  // Secuencia 3D: el loop completo repartido a lo largo del scroll
  timeline.fromTo(state, { frame: frameStart }, {
    frame: frameCount - 1,
    ease: 'none',
    duration: SEGMENTS,
    onUpdate: render
  }, 0);

  // Waypoints de pose por card (inclinación y escala, estilo MD)
  timeline.fromTo(canvas,
    { rotate: -4.5, scale: .97, xPercent: -2 },
    { rotate: 3.5, scale: 1.03, xPercent: 2.5, ease: 'power1.inOut', duration: SEGMENTS / 2 }, 0);
  timeline.to(canvas,
    { rotate: -3, scale: .98, xPercent: -1, ease: 'power1.inOut', duration: SEGMENTS / 2 }, SEGMENTS / 2);

  // El progreso más alto alcanzado nunca retrocede: al subir el scroll el
  // robot se queda quieto en su última pose en vez de "recaer" hacia atrás.
  var maxProgress = 0;

  // El recorrido de scroll debe cubrir TODA la altura de la columna (las
  // 3 cards apiladas), no solo el hueco corto de travel(): si no, la pose
  // final se alcanza a los pocos px de scroll y el resto de la sección
  // queda con el robot congelado y el hueco gris sin llenarse.
  function scrubLength() {
    // Finish while the complete canvas is still inside the viewport.
    return Math.max(1, travel());
  }

  ScrollTrigger.create({
    start: function() { return Math.max(1, stageLayoutTop()); },
    end: function() { return Math.max(2, stageLayoutTop() + scrubLength()); },
    invalidateOnRefresh: true,
    onUpdate: function(self) {
      if (self.progress > maxProgress) maxProgress = self.progress;
      timeline.progress(maxProgress);

      var active = Math.min(plans.length - 1, Math.floor(maxProgress * plans.length));
      plans.forEach(function(plan, index) {
        plan.classList.toggle('is-active', index === active);
      });
    },
    // Al volver arriba de la página y salir del todo de la sección, se
    // reinicia el recorrido: si en la misma sesión el usuario vuelve a
    // bajar, la animación debe repetirse en vez de quedar congelada en
    // la última pose alcanzada la vez anterior.
    onLeaveBack: function() {
      maxProgress = 0;
      timeline.progress(0);
      plans.forEach(function(plan) {
        plan.classList.remove('is-active');
      });
    }
  });

  window.requestAnimationFrame(function() {
    ScrollTrigger.refresh();
  });

  if (document.body.dataset.advisoryFloatResizeReady !== 'true') {
    document.body.dataset.advisoryFloatResizeReady = 'true';
    var advisoryResizeTimer = null;

    window.addEventListener('resize', function() {
      window.clearTimeout(advisoryResizeTimer);
      advisoryResizeTimer = window.setTimeout(function() {
        ScrollTrigger.refresh();
      }, 200);
    });
  }
}

/* ----------------------------------------------------------------
   1. WORK TILES — Entrada Z-pattern (izq ↔ der por fila)
   ---------------------------------------------------------------- */
function initWorkTilesReveal() {
  var tiles = gsap.utils.toArray('.work-tiles-home > div > ul > li, .work-tiles-home > div > ul li');

  if (!tiles.length) {
    tiles = gsap.utils.toArray('.work-tiles-home li');
  }

  if (!tiles.length || tiles[0].dataset.paTileReady === 'true') return;

  var dirX = ['-1.4em', '1.4em', '-1.4em', '1.4em'];

  tiles.forEach(function(tile, i) {
    if (tile.dataset.paTileReady === 'true') return;
    tile.dataset.paTileReady = 'true';

    gsap.set(tile, {
      opacity: 0,
      y: '2em',
      x: dirX[i % 4]
    });

    ScrollTrigger.create({
      trigger: tile,
      start: 'top 88%',
      once: true,
      onEnter: function() {
        gsap.to(tile, {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 0.88,
          ease: 'expo.out',
          delay: (i % 2 === 0 ? 0 : 0.1)
        });
      }
    });
  });
}

/* ----------------------------------------------------------------
   3. TIMELINE ITEMS — Foco narrativo: activo brilla, pasados dimman
   ---------------------------------------------------------------- */
function initTimelineItemsFocus() {
  var items = gsap.utils.toArray('.about-timeline-item');
  if (items.length < 2) return;

  items.forEach(function(item) {
    if (item.dataset.paFocusReady === 'true') return;
    item.dataset.paFocusReady = 'true';

    ScrollTrigger.create({
      trigger: item,
      start: 'top 62%',
      end: 'bottom 38%',
      onEnter: function() {
        gsap.to(item, { opacity: 1, duration: 0.42, ease: 'power2.out', overwrite: 'auto' });
      },
      onLeave: function() {
        gsap.to(item, { opacity: 0.48, duration: 0.55, ease: 'power2.out', overwrite: 'auto' });
      },
      onEnterBack: function() {
        gsap.to(item, { opacity: 1, duration: 0.42, ease: 'power2.out', overwrite: 'auto' });
      },
      onLeaveBack: function() {
        gsap.to(item, { opacity: 0.48, duration: 0.55, ease: 'power2.out', overwrite: 'auto' });
      }
    });
  });
}

/* ----------------------------------------------------------------
   4. ACORDEÓN — Entrada escalonada desde la izquierda
   ---------------------------------------------------------------- */
function initAccordionStaggerEntrance() {
  var section = document.querySelector('.focus-accordion-section');
  if (!section || section.dataset.paAccordionReady === 'true') return;
  section.dataset.paAccordionReady = 'true';

  var items = gsap.utils.toArray(section.querySelectorAll('.focus-accordion-item'));
  if (!items.length) return;

  gsap.set(items, { x: '-1.6em', opacity: 0 });

  // Dispara apenas asoma el borde superior de la sección (92% del viewport,
  // antes era 78%) y con una entrada más corta: la animación por tiempo
  // queda desacoplada del scroll, así que si dispara tarde o dura mucho el
  // usuario ya tiene la sección centrada en pantalla mientras el contenido
  // sigue apareciendo, y se percibe como una demora.
  ScrollTrigger.create({
    start: function() { return Math.max(1, paLayoutTop(section) - window.innerHeight * 0.92); },
    end: function() { return paLayoutTop(section) + section.offsetHeight; },
    invalidateOnRefresh: true,
    once: true,
    onEnter: function() {
      gsap.to(items, {
        x: 0,
        opacity: 1,
        duration: 0.42,
        ease: 'power2.out',
        stagger: 0.05
      });
    }
  });
}

/* ----------------------------------------------------------------
   5. GUINNESS FLIP CARD — Micro-tilt al entrar en viewport
   ---------------------------------------------------------------- */
function initGuinnessHintAnimation() {
  var card = document.querySelector('[data-guinness-flip]');
  if (!card || card.dataset.paHintReady === 'true') return;
  card.dataset.paHintReady = 'true';

  if (!('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      if (card.classList.contains('is-flipped')) {
        observer.unobserve(card);
        return;
      }

      setTimeout(function() {
        if (!card.classList.contains('is-flipped')) {
          card.classList.add('pa-hint-play');
          setTimeout(function() {
            card.classList.remove('pa-hint-play');
          }, 1700);
        }
      }, 650);

      observer.unobserve(card);
    });
  }, { threshold: 0.5 });

  observer.observe(card);
}

/* ----------------------------------------------------------------
   6. SERVICE CARDS — Opacity de entrada (y + scaleX ya las maneja
      initServicesFolderDeploy, aquí sumamos fade)
   ---------------------------------------------------------------- */
function initServiceCardsOpacity() {
  if (window.innerWidth < 721) return;

  var grids = gsap.utils.toArray('.services-folder-grid');
  if (!grids.length) return;

  grids.forEach(function(grid) {
    if (grid.dataset.paOpacityReady === 'true') return;
    grid.dataset.paOpacityReady = 'true';

    var cards = gsap.utils.toArray(grid.querySelectorAll('.service-card'));
    if (!cards.length) return;

    gsap.set(cards, { opacity: 0 });

    ScrollTrigger.create({
      start: function() { return Math.max(1, paLayoutTop(grid) - window.innerHeight * 0.7); },
      end: function() { return paLayoutTop(grid) + grid.offsetHeight; },
      invalidateOnRefresh: true,
      once: true,
      onEnter: function() {
        gsap.to(cards, {
          opacity: 1,
          duration: 0.72,
          ease: 'power2.out',
          stagger: 0.14
        });
      }
    });
  });
}

/* ----------------------------------------------------------------
   7. CONTACT FORM — Entrada stagger de campos + métodos
   ---------------------------------------------------------------- */
function initContactFormReveal() {
  var form = document.querySelector('.contact-form');
  if (form && form.dataset.paContactReady !== 'true') {
    form.dataset.paContactReady = 'true';

    var labels = gsap.utils.toArray(form.querySelectorAll('label'));
    var button = form.querySelector('button');
    var elements = labels.concat(button ? [button] : []);

    if (elements.length) {
      gsap.set(elements, { opacity: 0, y: '1.2em' });

      ScrollTrigger.create({
        trigger: form,
        start: 'top 82%',
        once: true,
        onEnter: function() {
          gsap.to(elements, {
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: 'expo.out',
            stagger: 0.09
          });
        }
      });
    }
  }

  var methods = gsap.utils.toArray('.contact-method');
  if (methods.length && methods[0].dataset.paMethodReady !== 'true') {
    methods.forEach(function(m) { m.dataset.paMethodReady = 'true'; });

    gsap.set(methods, { opacity: 0, x: '-1.6em' });

    ScrollTrigger.create({
      trigger: methods[0],
      start: 'top 85%',
      once: true,
      onEnter: function() {
        gsap.to(methods, {
          opacity: 1,
          x: 0,
          duration: 0.72,
          ease: 'expo.out',
          stagger: 0.11
        });
      }
    });
  }
}

/* ----------------------------------------------------------------
   8. STRIPES / DIVISORES — Dibujado de izquierda a derecha
   ---------------------------------------------------------------- */
function initScrollSectionDividers() {
  var stripes = gsap.utils.toArray('.stripe.animate');

  stripes.forEach(function(stripe) {
    if (stripe.dataset.paStripeReady === 'true') return;
    stripe.dataset.paStripeReady = 'true';

    gsap.set(stripe, { scaleX: 0, transformOrigin: 'left center' });

    ScrollTrigger.create({
      start: function() { return Math.max(1, paLayoutTop(stripe) - window.innerHeight * 0.92); },
      end: function() { return paLayoutTop(stripe) + Math.max(1, stripe.offsetHeight); },
      invalidateOnRefresh: true,
      once: true,
      onEnter: function() {
        gsap.to(stripe, {
          scaleX: 1,
          duration: 1.1,
          ease: 'expo.out'
        });
      }
    });
  });
}

/* ----------------------------------------------------------------
   9. INNER PAGE HEADER — Línea decorativa que aparece bajo el título
   ---------------------------------------------------------------- */
function initInnerPageHeaderLine() {
  var headers = gsap.utils.toArray('.services-page-header');

  headers.forEach(function(header) {
    if (header.dataset.paHeaderLineReady === 'true') return;
    header.dataset.paHeaderLineReady = 'true';

    var h1 = header.querySelector('h1');
    if (!h1) return;

    var lineEl = document.createElement('span');
    lineEl.className = 'pa-header-line';
    h1.parentNode.insertBefore(lineEl, h1.nextSibling);

    setTimeout(function() {
      lineEl.classList.add('pa-line-drawn');
    }, 400);
  });
}

/* ----------------------------------------------------------------
   ARRANQUE SEGURO
   reference_index_new.js se carga antes que este archivo y puede ejecutar
   initScript() cuando initPremiumAnimations todavía no existe. Este arranque
   garantiza el registro de los triggers al completar el DOM.
   ---------------------------------------------------------------- */
function bootPremiumAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  window.requestAnimationFrame(function() {
    initPremiumAnimations();
    ScrollTrigger.refresh();
  });

  // Los triggers se miden antes de que fuentes, imágenes y el loader terminen
  // de asentar el layout; sin estos refrescos tardíos los start/end quedan
  // desplazados unas decenas de px.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function() { ScrollTrigger.refresh(); });
  }

  var lateRefresh = function() { ScrollTrigger.refresh(); };

  if (document.readyState === 'complete') {
    lateRefresh();
  } else {
    window.addEventListener('load', lateRefresh, { once: true });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootPremiumAnimations, { once: true });
} else {
  bootPremiumAnimations();
}

/* ----------------------------------------------------------------
   PAGE TRANSITION ENHANCEMENT
   Barba global hook: fade-out del contenedor saliente.
   Este hook se registra cuando Barba ya está inicializado.
   ---------------------------------------------------------------- */
(function registerBarbaFadeHook() {
  if (typeof barba === 'undefined' || !barba.hooks) return;

  barba.hooks.before(function(data) {
    if (data && data.current && data.current.container) {
      gsap.to(data.current.container, {
        opacity: 0,
        duration: 0.28,
        ease: 'power2.in',
        overwrite: 'auto'
      });
    }
  });
}());
