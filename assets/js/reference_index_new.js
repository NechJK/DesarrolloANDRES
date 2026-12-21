gsap.registerPlugin(ScrollTrigger);

let scroll;

const body = document.body;
const select = (e) => document.querySelector(e);
const selectAll = (e) => document.querySelectorAll(e);
const pageCleanups = [];

function cleanupPage() {
  pageCleanups.splice(0).forEach((cleanup) => cleanup());
}

// A single listener survives navigation; page-specific listeners do not.
ScrollTrigger.addEventListener('refresh', () => { if (scroll) scroll.update(); });
window.addEventListener('resize', () => { if (scroll) scroll.update(); });
//const container = select('.site-main');

initPremiumLoaderParticles();
initFullPageServiceLinks();
initPageTransitions();

// The service-card CTAs must open the complete Services document. Bypassing
// Barba here prevents the previous page's Locomotive transform and scroll
// limits from being carried into servicios.html.
function initFullPageServiceLinks() {
  document.addEventListener("click", function(event) {
    const link = event.target.closest('a.service-card__button[data-full-page-services]');
    if (!link || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    window.location.assign(link.href);
  }, true);
}

function initPremiumLoaderParticles() {
  const particleWrap = select(".premium-loader__particles");

  if (!particleWrap || particleWrap.offsetParent === null || particleWrap.dataset.ready === "true") {
    return;
  }

  particleWrap.dataset.ready = "true";

  for (let index = 0; index < 34; index += 1) {
    const particle = document.createElement("i");
    const angle = (360 / 34) * index + Math.random() * 10;
    const radius = 48 + Math.random() * 34;
    const duration = 2.8 + Math.random() * 3.8;

    particle.className = "premium-loader__particle";
    particle.style.setProperty("--angle", `${angle}deg`);
    particle.style.setProperty("--radius", `${radius}%`);
    particle.style.setProperty("--duration", `${duration}s`);
    particle.style.setProperty("--delay", `${Math.random() * -duration}s`);
    particle.style.setProperty("--dot-size", `${1.4 + Math.random() * 2.8}px`);
    particle.style.setProperty("--alpha", `${0.26 + Math.random() * 0.58}`);
    particle.style.setProperty("--scale", `${0.72 + Math.random() * 1.05}`);
    particle.style.setProperty("--float", `${-8 + Math.random() * 16}px`);

    particleWrap.appendChild(particle);
  }
}

// Animation - First Page Load
function initLoaderHome() { 

  var tl = gsap.timeline();
  tl.timeScale(2.5);

  tl.set(".loading-container", {
    autoAlpha: 1,
    visibility: "visible"
  });

	tl.set(".loading-screen", { 
		top: "0",
	});	

  if ($(window).width() > 540) { 
    tl.set("main .once-in", {
      y: "50vh"
    });
  } else {
    tl.set("main .once-in", {
      y: "10vh"
    });
  }

  tl.set(".loading-words", { 
		opacity: 0,
    y: -50
	});

  tl.set(".loading-words .active", { 
		display: "none",
	});

  tl.set(".loading-words .home-active, .loading-words .home-active-last", { 
		display: "block",
    opacity: 0
	});

  tl.set(".loading-words .home-active-first", { 
		opacity: 1,
	});

  if ($(window).width() > 540) { 
    tl.set(".loading-screen .rounded-div-wrap.bottom", { 
      height: "10vh",
    });	
  } else {
    tl.set(".loading-screen .rounded-div-wrap.bottom", { 
      height: "5vh",
    });	
  }

  tl.set("html", { 
		cursor: "wait"
	});

  tl.call(function() {
    scroll.stop();
  });

  tl.to(".loading-words", {
		duration: .5,
		opacity: 1,
    y: -50,
    ease: "Power4.easeOut",
    delay: .15
	});

  tl.to(".loading-words .home-active", {
		duration: .01,
		opacity: 1,
    stagger: .15,
    ease: "none",
    onStart: homeActive
  },"=-.4");

  function homeActive() {
    gsap.to(".loading-words .home-active", {
      duration: .01,
      opacity: 0,
      stagger: .15,
      ease: "none",
      delay: .15
    });
  }

  tl.to(".loading-words .home-active-last", {
		duration: .01,
		opacity: 1,
    delay: .15
  });
  
	tl.to(".loading-screen", {
		duration: .8,
		top: "-110%",
		ease: "Power4.easeInOut",
    delay: .1
  });

  tl.to(".loading-screen .rounded-div-wrap.bottom", {
		duration: 1,
		height: "0vh",
		ease: "Power4.easeInOut"
	},"=-.8");

  tl.to(".loading-words", {
		duration: .3,
		opacity: 0,
    ease: "linear"
	},"=-.8");

	tl.set(".loading-screen", { 
		top: "-110%" 
	});	

  tl.set(".loading-screen .rounded-div-wrap.bottom", { 
		height: "0vh"
	});	

  tl.to("main .once-in", {
		duration: 1.5,
    y: "0vh",
    stagger: .07,
		ease: "Expo.easeOut",
    clearProps: true
	},"=-.8");

  tl.set("html", { 
		cursor: "auto"
	},"=-1.2");

  tl.call(function() {
    scroll.start();
    animateHeroSplitText();
  });

  tl.set(".loading-container", {
    autoAlpha: 0,
    visibility: "hidden"
  });
  
}

// Animation - First Page Load
function initLoader() { 

  var tl = gsap.timeline();
  tl.timeScale(2.5);

  tl.set(".loading-container", {
    autoAlpha: 1,
    visibility: "visible"
  });

	tl.set(".loading-screen", { 
		top: "0",
	});	

  if ($(window).width() > 540) { 
    tl.set("main .once-in", {
      y: "50vh"
    });
  } else {
    tl.set("main .once-in", {
      y: "10vh"
    });
  }

  tl.set(".loading-words", { 
		opacity: 1,
    y: -50
	});

  if ($(window).width() > 540) { 
    tl.set(".loading-screen .rounded-div-wrap.bottom", { 
      height: "10vh",
    });	
  } else {
    tl.set(".loading-screen .rounded-div-wrap.bottom", { 
      height: "5vh",
    });	
  }

  tl.set("html", { 
		cursor: "wait"
	});
  
	tl.to(".loading-screen", {
		duration: .8,
		top: "-100%",
		ease: "Power4.easeInOut",
    delay: .2
  });

  tl.to(".loading-screen .rounded-div-wrap.bottom", {
		duration: 1,
		height: "0vh",
		ease: "Power4.easeInOut"
	},"=-.8");

  tl.to(".loading-words", {
		duration: .3,
		opacity: 0,
    ease: "linear",
	},"=-.8");

	tl.set(".loading-screen", { 
		top: "calc(-100%)" 
	});	

  tl.set(".loading-screen .rounded-div-wrap.bottom", { 
		height: "0vh"
	});	

  tl.to("main .once-in", {
		duration: 1,
    y: "0vh",
    stagger: .05,
		ease: "Expo.easeOut",
    clearProps: "true"
	},"=-.8");

  tl.set("html", { 
		cursor: "auto",
	},"=-.8");

  tl.set(".loading-container", {
    autoAlpha: 0,
    visibility: "hidden"
  });

}


// Animation - Page transition In
function pageTransitionIn() {
	var tl = gsap.timeline();

  tl.set(".loading-container", {
    autoAlpha: 1,
    visibility: "visible"
  });

  tl.call(function() {
    scroll.stop();
  });

  tl.set(".loading-screen", { 
		top: "100%" 
	});	

  tl.set(".loading-words", { 
		opacity: 0,
    y: 0
	});

  tl.set("html", { 
		cursor: "wait"
	});

  if ($(window).width() > 540) { 
    tl.set(".loading-screen .rounded-div-wrap.bottom", { 
      height: "10vh",
    });	
  } else {
    tl.set(".loading-screen .rounded-div-wrap.bottom", { 
      height: "5vh",
    });	
  }

	tl.to(".loading-screen", {
		duration: .5,
		top: "0%",
		ease: "Power4.easeIn"
	});

  if ($(window).width() > 540) { 
    tl.to(".loading-screen .rounded-div-wrap.top", {
      duration: .4,
      height: "10vh",
      ease: "Power4.easeIn"
    },"=-.5");
  } else {
    tl.to(".loading-screen .rounded-div-wrap.top", {
      duration: .4,
      height: "10vh",
      ease: "Power4.easeIn"
    },"=-.5");
  }

  tl.to(".loading-words", {
		duration: .8,
		opacity: 1,
    y: -50,
    ease: "Power4.easeOut",
    delay: .05
	});

  tl.set(".loading-screen .rounded-div-wrap.top", {
		height: "0vh"
	});

	tl.to(".loading-screen", {
		duration: .8,
		top: "-100%",
		ease: "Power3.easeInOut"
	},"=-.2");

  tl.to(".loading-words", {
		duration: .6,
		opacity: 0,
    ease: "linear"
	},"=-.8");

  tl.to(".loading-screen .rounded-div-wrap.bottom", {
		duration: .85,
		height: "0",
		ease: "Power3.easeInOut"
	},"=-.6");

  tl.set("html", { 
		cursor: "auto"
	},"=-0.6");

  tl.set(".loading-screen .rounded-div-wrap.bottom", {
    height: "0vh"
  });

  tl.set(".loading-screen", { 
		top: "100%" 
	});	

  tl.set(".loading-words", {
		opacity: 0,
	});

  tl.set(".loading-container", {
    autoAlpha: 0,
    visibility: "hidden"
  });
  
}


// Animation - Page transition Out
function pageTransitionOut() {
	var tl = gsap.timeline();

  if ($(window).width() > 540) {
    tl.set("main .once-in", {
      y: "50vh",
      opacity: 0
    });
  } else {
    tl.set("main .once-in", {
      y: "20vh",
      opacity: 0
    });
  }

  tl.call(function() {
    scroll.start();
    animateHeroSplitText();
  });

  tl.to("main .once-in", {
    duration: 1,
    y: "0vh",
    opacity: 1,
    stagger: .05,
    ease: "Expo.easeOut",
    delay: .8,
    clearProps: "true"
  });

}

function initPageTransitions() {

  //let scroll;

  // Barba navega entre páginas con fetch(); abierto con doble clic
  // (protocolo file://) el navegador bloquea esas peticiones por CORS,
  // así que la transición nunca resuelve y el clic termina en una página
  // rota o en blanco en vez de la que corresponde. En ese caso se omite
  // Barba por completo y se deja la navegación nativa del navegador
  // (funciona igual, sin transición animada), inicializando solo lo que
  // necesita la página actual.
  if (window.location.protocol === 'file:') {
    var currentContainer = select('[data-barba="container"]');
    var isHome = currentContainer && currentContainer.dataset.barbaNamespace === 'home';
    initSmoothScroll(document);
    initScript();
    initCookieViews();
    if (isHome) {
      initLoaderHome();
    } else {
      initLoader();
    }
    return;
  }

  // do something before the transition starts
  barba.hooks.before(() => {
    select('html').classList.add('is-transitioning');
  });

  // do something after the transition finishes
  barba.hooks.after(() => {
    select('html').classList.remove('is-transitioning');
    // Recalculate the new page, reset it to its hero and leave scrolling
    // enabled. Native window.scrollTo() does not reset Locomotive Scroll.
    scroll.init();
    scroll.scrollTo('top', {
      offset: 0,
      duration: 0,
      disableLerp: true
    });
    scroll.update();
    scroll.start();
    ScrollTrigger.refresh();
  });

  // scroll to the top of the page
  barba.hooks.enter(() => {
    scroll.destroy();
  });

  // scroll to the top of the page
  barba.hooks.afterEnter(() => {
    window.scrollTo(0, 0);
    if (scroll) {
      scroll.scrollTo('top', {
        offset: 0,
        duration: 0,
        disableLerp: true
      });
      scroll.update();
    }
    initCookieViews();
  });

  if ($(window).width() > 540) { 
    barba.hooks.leave(() => {
      $(".btn-hamburger, .btn-menu").removeClass('active');
      $("main").removeClass('nav-active');
    }); 
  }
  

  barba.init({
    sync: true,
    debug: false,
    timeout:7000,
    transitions: [{
      name: 'default',
      once(data) {
        // do something once on the initial page load
        initSmoothScroll(data.next.container);
        initScript();
        initCookieViews();
        initLoader();
      },
      async leave(data) {
        cleanupPage();
        // animate loading screen in
        pageTransitionIn(data.current);
        await delay(495);
        data.current.container.remove();
      },
      async enter(data) {
        // animate loading screen away
        pageTransitionOut(data.next);
        initNextWord(data);
      },
      async beforeEnter(data) {
        ScrollTrigger.getAll().forEach(t => t.kill());
        scroll.destroy();
        initSmoothScroll(data.next.container);
        initScript(); 
      },
    }, 
    {
      name: 'to-home',
      from: {
      },
      to: {
        namespace: ['home']
      },
      once(data) {
        // do something once on the initial page load
        initSmoothScroll(data.next.container);
        initScript();
        initCookieViews();
        initLoaderHome();
      },
    }]
  });

  function initSmoothScroll(container) {

    scroll = new LocomotiveScroll({
      el: container.querySelector('[data-scroll-container]'),
      smooth: true,
    });

    scroll.on("scroll", () => ScrollTrigger.update());

    ScrollTrigger.scrollerProxy('[data-scroll-container]', {
      scrollTop(value) {
        return arguments.length ? scroll.scrollTo(value, 0, 0) : scroll.scroll.instance.scroll.y;
      }, // we don't have to define a scrollLeft because we're only scrolling vertically.
      getBoundingClientRect() {
        return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
      },
      // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. With data-scroll-section, Locomotive transforms the sections (not the container), so checking the container's inline transform always reports "fixed" and position:fixed breaks inside the transformed section ancestors. The html.has-scroll-smooth class is the reliable signal that transform-based smooth scroll is active.
      pinType: document.documentElement.classList.contains('has-scroll-smooth') ? "transform" : "fixed"
    });

    ScrollTrigger.defaults({
      scroller: document.querySelector('[data-scroll-container]'),
    });

    /**
     * Remove Old Locomotive Scrollbar
     */

    const scrollbar = selectAll('.c-scrollbar');

    if(scrollbar.length > 1) {
      scrollbar[0].remove();
    }

    // each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
    // after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
    ScrollTrigger.refresh();
  }  
}

function initNextWord(data) {
  // update Text Loading https://github.com/barbajs/barba/issues/507
  let parser = new DOMParser();
  let dom = parser.parseFromString(data.next.html, 'text/html');
  let nextProjects = dom.querySelector('.loading-words');
  document.querySelector('.loading-words').innerHTML = nextProjects.innerHTML;
}

function delay(n) {
	n = n || 2000;
	return new Promise((done) => {
		setTimeout(() => {
			done();
		}, n);
	});
}


/**
 * Fire all scripts on page load
 */
function initScript() {
  select('body').classList.remove('is-loading');
  initWindowInnerheight();
  initCheckTouchDevice();
  initHamburgerNav();
  initSectionMenuTransitions();
  initContactFormSubmission();
  initContactReturnPosition();
  initFocusAccordion();
  initServicesFolderDeploy();
  initGuinnessFlipCard();
  initOrbit3DCarousel();
  initMultiImageCarousel();
  initAudienceBlocksReveal();
  initRobotHeadTurn();
  initMagneticButtons();
  initStickyCursorWithDelay();
  initVisualFilter();
  initScrolltriggerNav();
  initScrollLetters();
  initInitialHashScroll();
  initStatNumbers();
  initHeroSplitText();
  initAIChampionsHighlightScroll();
  initTricksWords();
  initContactForm();
  initTimeZone();
  initLazyLoad();
  initPlayVideoInview();
  initScrolltriggerAnimations();
  if (typeof initPremiumAnimations === 'function') { initPremiumAnimations(); }
}

/**
* Contact form submission
*/
function initContactFormSubmission() {
  const form = document.querySelector('.contact-form');
  if (!form || form.dataset.submitReady === 'true') return;

  form.dataset.submitReady = 'true';
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('.contact-form__status');
  const defaultLabel = button ? button.textContent : 'Enviar mensaje';
  const recipient = form.dataset.recipient;

  if (!recipient) return;

  form.addEventListener('submit', async function(event) {
    event.preventDefault();

    if (!form.reportValidity()) return;

    if (button) {
      button.disabled = true;
      button.textContent = 'Enviando…';
    }
    if (status) {
      status.className = 'contact-form__status';
      status.textContent = 'Enviando su mensaje…';
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(recipient), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });

      const result = await response.json().catch(function() { return {}; });
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'No se pudo enviar el formulario.');
      }

      form.reset();
      const currentScroll = scroll && scroll.scroll && scroll.scroll.instance
        ? scroll.scroll.instance.scroll.y
        : window.scrollY;
      sessionStorage.setItem('contactReturnUrl', window.location.href);
      sessionStorage.setItem('contactReturnScroll', String(currentScroll || 0));
      window.location.assign('gracias.html');
    } catch (error) {
      if (status) {
        status.classList.add('is-error');
        status.textContent = 'No pudimos enviar el mensaje. Inténtelo nuevamente o escriba a consultoria@andresbarriga.com.';
      }
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = defaultLabel;
      }
    }
  });
}

function initContactReturnPosition() {
  if (sessionStorage.getItem('contactReturnPending') !== 'true') return;

  const savedScroll = Number(sessionStorage.getItem('contactReturnScroll')) || 0;
  sessionStorage.removeItem('contactReturnPending');
  sessionStorage.removeItem('contactReturnScroll');

  window.setTimeout(function() {
    if (scroll) {
      scroll.scrollTo(savedScroll, {
        duration: 0,
        disableLerp: true
      });
      scroll.update();
    } else {
      window.scrollTo(0, savedScroll);
    }
    ScrollTrigger.refresh();
  }, 500);
}

function initMultiImageCarousel() {
  const carousels = selectAll("[data-multi-image-carousel]");

  carousels.forEach((carousel) => {
    if (carousel.dataset.multiCarouselReady === "true") {
      return;
    }

    const items = Array.from(carousel.querySelectorAll("[data-carousel-item]"));
    const dotsWrap = carousel.querySelector("[data-carousel-dots]");

    if (!items.length || !dotsWrap) {
      return;
    }

    carousel.dataset.multiCarouselReady = "true";

    let active = 0;
    let startX = 0;
    let dragDelta = 0;
    let dragging = false;
    let autoplay = null;

    const dots = items.map((_, index) => {
      const dot = document.createElement("button");
      dot.className = "ai-champions-gallery__dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Ver imagen ${index + 1}`);
      dot.addEventListener("click", () => {
        active = index;
        render();
        restartAutoplay();
      });
      dotsWrap.appendChild(dot);
      return dot;
    });

    function wrap(index) {
      return (index + items.length) % items.length;
    }

    function render() {
      items.forEach((item) => {
        item.classList.remove("is-active", "is-prev", "is-next", "is-far-prev", "is-far-next");
      });

      items[active].classList.add("is-active");
      items.forEach((item, index) => {
        item.setAttribute("aria-hidden", index === active ? "false" : "true");
      });
      items[wrap(active - 1)].classList.add("is-prev");
      items[wrap(active + 1)].classList.add("is-next");
      items[wrap(active - 2)].classList.add("is-far-prev");
      items[wrap(active + 2)].classList.add("is-far-next");

      dots.forEach((dot, index) => {
        dot.classList.toggle("is-active", index === active);
      });
    }

    function move(direction) {
      active = wrap(active + direction);
      render();
    }

    function restartAutoplay() {
      if (autoplay) {
        clearInterval(autoplay);
      }

      autoplay = setInterval(() => move(1), 4000);
    }

    carousel.addEventListener("pointerdown", (event) => {
      if (event.target.closest("[data-carousel-prev], [data-carousel-next], [data-carousel-dots]")) {
        return;
      }

      dragging = true;
      startX = event.clientX;
      dragDelta = 0;
      carousel.setPointerCapture && carousel.setPointerCapture(event.pointerId);
    });

    carousel.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      dragDelta = event.clientX - startX;
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;

      if (Math.abs(dragDelta) > 42) {
        move(dragDelta < 0 ? 1 : -1);
        restartAutoplay();
      }
    }

    carousel.addEventListener("pointerup", endDrag);
    carousel.addEventListener("pointercancel", endDrag);
    carousel.addEventListener("pointerleave", endDrag);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        autoplay && clearInterval(autoplay);
      } else {
        restartAutoplay();
      }
    });

    render();
    restartAutoplay();
  });
}

function initAudienceBlocksReveal() {
  const grid = select(".home-body-intro .intro-audience-grid");

  if (!grid || grid.dataset.audienceRevealReady === "true") {
    return;
  }

  const items = Array.from(grid.querySelectorAll(".intro-audience-item"));

  if (!items.length) {
    return;
  }

  grid.dataset.audienceRevealReady = "true";

  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  gsap.set(items, {
    opacity: 0,
    y: "2.2em"
  });

  gsap.to(items, {
    opacity: 1,
    y: 0,
    duration: 1.05,
    ease: "expo.out",
    stagger: 0.28,
    scrollTrigger: {
      trigger: grid,
      start: "top 82%",
      toggleActions: "play none none none"
    }
  });
}

function initOrbit3DCarousel() {
  const carousels = selectAll("[data-orbit-carousel]");

  carousels.forEach((carousel) => {
    if (carousel.dataset.orbitReady === "true") {
      return;
    }

    const cards = Array.from(carousel.querySelectorAll("[data-orbit-card]"));
    const dotsWrap = carousel.querySelector("[data-orbit-dots]");
    const prev = carousel.querySelector("[data-orbit-prev]");
    const next = carousel.querySelector("[data-orbit-next]");
    const stage = carousel.querySelector(".orbit-carousel__stage");

    if (!cards.length || !stage) {
      return;
    }

    carousel.dataset.orbitReady = "true";

    let rotation = 0;
    let active = 0;
    let startX = 0;
    let startRotation = 0;
    let velocity = 0;
    let previousX = 0;
    let previousTime = 0;
    let dragging = false;
    let hovered = false;
    let raf = null;
    let scrollRotation = 0;
    let interactionRotation = 0;

    const dots = cards.map((_, index) => {
      const dot = document.createElement("button");
      dot.className = "orbit-carousel__dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Ir a experiencia ${index + 1}`);
      dot.addEventListener("click", () => {
        interactionRotation = -index * (360 / cards.length) - scrollRotation;
        rotation = scrollRotation + interactionRotation;
        render();
      });
      dotsWrap && dotsWrap.appendChild(dot);
      return dot;
    });

    function normalizeAngle(angle) {
      return ((angle % 360) + 360) % 360;
    }

    function angleDistance(angle) {
      let distance = normalizeAngle(angle);
      if (distance > 180) distance -= 360;
      return distance;
    }

    function updateActive() {
      const step = 360 / cards.length;
      active = Math.round(normalizeAngle(-rotation) / step) % cards.length;
    }

    function render() {
      const compact = window.matchMedia("(max-width: 720px)").matches;
      const step = 360 / cards.length;
      const depth = compact ? 150 : 245;
      const fadeLimit = compact ? 74 : 86;
      const minGap = compact ? 22 : 34;

      updateActive();

      cards.forEach((card, index) => {
        const angle = (index * step) + rotation;
        const distance = Math.abs(angleDistance(angle));
        const signedDistance = angleDistance(angle);
        const opacity = distance > fadeLimit ? 0 : Math.max(.12, 1 - distance / fadeLimit);
        const blur = Math.max(0, Math.min(1.4, distance / 66));
        const scale = Math.max(.68, 1 - distance / 300);
        const gapOffset = signedDistance === 0 ? 0 : Math.sign(signedDistance) * (minGap + Math.min(distance, 72) * (compact ? .24 : .36));

        card.style.zIndex = String(1000 - Math.round(distance));
        card.style.opacity = opacity;
        card.style.filter = `blur(${blur}px) saturate(${Math.max(.78, 1 - distance / 900)})`;
        card.style.pointerEvents = distance < step * .48 ? "auto" : "none";
        card.style.transform = `translate(calc(-50% + ${gapOffset}px), -50%) rotateY(${angle}deg) translateZ(${depth}px) scale(${scale})`;
        card.setAttribute("aria-hidden", distance > step * .48 ? "true" : "false");
      });

      dots.forEach((dot, index) => {
        dot.classList.toggle("is-active", index === active);
      });
    }

    function move(direction) {
      interactionRotation -= direction * (360 / cards.length);
      rotation = scrollRotation + interactionRotation;
      render();
    }

    prev && prev.addEventListener("click", () => move(-1));
    next && next.addEventListener("click", () => move(1));

    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    });

    carousel.addEventListener("pointerdown", (event) => {
      dragging = true;
      startX = event.clientX;
      previousX = event.clientX;
      previousTime = performance.now();
      startRotation = interactionRotation;
      velocity = 0;
      carousel.classList.add("is-dragging");
      carousel.setPointerCapture && carousel.setPointerCapture(event.pointerId);
    });

    carousel.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const now = performance.now();
      const deltaX = event.clientX - previousX;
      const elapsed = Math.max(16, now - previousTime);
      velocity = deltaX / elapsed;
      previousX = event.clientX;
      previousTime = now;
      interactionRotation = startRotation + ((event.clientX - startX) * .28);
      rotation = scrollRotation + interactionRotation;
      render();
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      carousel.classList.remove("is-dragging");
      interactionRotation += velocity * 100;
      rotation = scrollRotation + interactionRotation;
      snapToNearest();
    }

    carousel.addEventListener("pointerup", endDrag);
    carousel.addEventListener("pointercancel", endDrag);
    carousel.addEventListener("pointerleave", endDrag);
    carousel.addEventListener("mouseenter", () => { hovered = true; });
    carousel.addEventListener("mouseleave", () => { hovered = false; });
    window.addEventListener("resize", () => render());

    carousel.tabIndex = 0;

    function snapToNearest() {
      const step = 360 / cards.length;
      const target = Math.round(interactionRotation / step) * step;
      gsap.to({ value: interactionRotation }, {
        value: target,
        duration: .7,
        ease: "power3.out",
        onUpdate: function() {
          interactionRotation = this.targets()[0].value;
          rotation = scrollRotation + interactionRotation;
          render();
        }
      });
    }

    if (typeof ScrollTrigger !== "undefined") {
      ScrollTrigger.create({
        trigger: carousel,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollRotation = gsap.utils.interpolate(95, -95, self.progress);
          rotation = scrollRotation + interactionRotation;
          render();
        }
      });
    }

    function tick() {
      if (!dragging && !hovered) {
        interactionRotation -= .035;
        rotation = scrollRotation + interactionRotation;
        render();
      }

      raf = requestAnimationFrame(tick);
    }

    render();
    raf = requestAnimationFrame(tick);
  });
}

function initHeroSplitText() {
  const targets = selectAll(".split-hero-kicker, .split-intro-title");

  targets.forEach((target) => {
    if (target.dataset.splitReady === "true") {
      return;
    }

    const text = target.textContent.trim();
    const splitLines = target.dataset.splitLines ? target.dataset.splitLines.split("|") : null;
    target.dataset.splitReady = "true";
    target.setAttribute("aria-label", text);
    target.innerHTML = "";

    const lines = splitLines || [text];

    lines.forEach((lineText) => {
      const line = document.createElement("span");
      line.className = "split-line";
      line.setAttribute("aria-hidden", "true");

      Array.from(lineText).forEach((char) => {
        const span = document.createElement("span");

        if (char === " ") {
          span.className = "split-space";
          span.innerHTML = "&nbsp;";
        } else {
          span.className = "split-char";
          span.textContent = char;
        }

        line.appendChild(span);
      });

      target.appendChild(line);
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const loadingScreen = select(".loading-screen");
          const loaderTop = loadingScreen ? parseFloat(getComputedStyle(loadingScreen).top) : -1;

          if (loaderTop >= 0) {
            return;
          }

          animateHeroSplitText(target);
          observer.unobserve(target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "-100px"
    });

    observer.observe(target);
  });
}

function animateHeroSplitText(target) {
  const title = target || select(".split-hero-kicker, .split-intro-title");

  if (!title || title.dataset.splitAnimated === "true") {
    return;
  }

  const chars = title.querySelectorAll(".split-char, .split-space");

  if (!chars.length) {
    return;
  }

  title.dataset.splitAnimated = "true";

  gsap.to(chars, {
    opacity: 1,
    y: 0,
    duration: 1.25,
    ease: "power3.out",
    stagger: 0.05,
    onComplete: function() {
      console.log("All letters have animated!");
    }
  });
}

function initAIChampionsHighlightScroll() {
  const highlightLine = select(".split-intro-title--highlight .split-line:nth-child(2)");

  if (!highlightLine || highlightLine.dataset.highlightScrollReady === "true") {
    return;
  }

  highlightLine.dataset.highlightScrollReady = "true";

  const state = { progress: 0 };

  function applyHighlightProgress() {
    highlightLine.style.setProperty("--ai-highlight-progress", state.progress.toFixed(4));
    highlightLine.style.setProperty("--ai-highlight-width", `${(state.progress * 100).toFixed(2)}%`);
  }

  applyHighlightProgress();

  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    state.progress = 1;
    applyHighlightProgress();
    return;
  }

  function playHighlight() {
    gsap.killTweensOf(state);
    state.progress = 0;
    applyHighlightProgress();
    gsap.to(state, {
      progress: 1,
      duration: 1.15,
      ease: "power2.inOut",
      onUpdate: applyHighlightProgress
    });
  }

  function resetHighlight() {
    gsap.killTweensOf(state);
    state.progress = 0;
    applyHighlightProgress();
  }

  // Posición de layout (cadena de offsetTop), inmune a los transforms y al
  // culling de secciones de Locomotive: un scrub anclado al rect del elemento
  // se invierte al subir (el efecto se "des-tipea"), así que el tipeo se
  // reproduce completo cada vez que la línea entra al viewport, en ambas
  // direcciones, y se rearma al salir.
  function highlightLayoutTop() {
    let top = 0;
    let el = highlightLine;
    while (el) {
      top += el.offsetTop;
      el = el.offsetParent;
    }
    return top;
  }

  ScrollTrigger.create({
    start: function() { return Math.max(1, highlightLayoutTop() - window.innerHeight * 0.82); },
    end: function() { return highlightLayoutTop() + highlightLine.offsetHeight; },
    invalidateOnRefresh: true,
    onEnter: playHighlight,
    onEnterBack: playHighlight,
    onLeave: resetHighlight,
    onLeaveBack: resetHighlight
  });
}

/**
* Window Inner Height Check
*/
function initWindowInnerheight() {
    
  // https://css-tricks.com/the-trick-to-viewport-units-on-mobile/
  $(document).ready(function(){
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    $('.btn-hamburger').click(function(){
      let vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    });
  });

}

/**
* Check touch device
*/
function initCheckTouchDevice() {
    
  function isTouchScreendevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints;      
  };
  
  if(isTouchScreendevice()){
    $('main').addClass('touch');
    $('main').removeClass('no-touch');
  } else {
    $('main').removeClass('touch');
    $('main').addClass('no-touch');
  }
  $(window).off('resize.siteTouch').on('resize.siteTouch', function() {
    if(isTouchScreendevice()){
       $('main').addClass('touch');
       $('main').removeClass('no-touch');
    } else {
       $('main').removeClass('touch');
       $('main').addClass('no-touch');
    }
  });

}

/**
* Hamburger Nav Open/Close
*/
function initHamburgerNav() {
    
  // Open/close navigation when clicked .btn-hamburger

  $(document).ready(function(){
    $(".btn-hamburger, .btn-menu").click(function(){
      if ($(".btn-hamburger, .btn-menu").hasClass('active')) {
          $(".btn-hamburger, .btn-menu").removeClass('active');
          $("main").removeClass('nav-active');
          scroll.start();
      } else {
          $(".btn-hamburger, .btn-menu").addClass('active');
          $("main").addClass('nav-active');
          scroll.stop();
      }
    });
    $('.fixed-nav-back').click(function(){
      $(".btn-hamburger, .btn-menu").removeClass('active');
      $("main").removeClass('nav-active');
      scroll.start();
    });
  });
  $(document).keydown(function(e){
    if(e.keyCode == 27) {
      if ($('main').hasClass('nav-active')) {
          $(".btn-hamburger, .btn-menu").removeClass('active');
          $("main").removeClass('nav-active');
          scroll.start();
      } 
    }
  });

}

/**
* Section Menu Transitions
*/
function initSectionMenuTransitions() {
  $(document).off('click.sectionMenu').on('click.sectionMenu', 'a.js-section-link', function(e) {
    const hash = this.getAttribute('href');
    if (!hash || hash.charAt(0) !== '#') return;

    const target = hash === '#home' ? document.querySelector('.home-header') : document.querySelector(hash);
    if (!target) return;

    e.preventDefault();

    const tl = gsap.timeline();
    const bottomHeight = $(window).width() > 540 ? "10vh" : "5vh";

    tl.call(function() {
      $(".btn-hamburger, .btn-menu").removeClass('active');
      $("main").removeClass('nav-active');
      if (scroll) scroll.stop();
    });

    tl.set(".loading-screen", {
      top: "100%"
    });

    tl.set(".loading-words", {
      opacity: 0,
      y: -50
    });

    tl.set(".loading-screen .rounded-div-wrap.top", {
      height: "0vh"
    });

    tl.set(".loading-screen .rounded-div-wrap.bottom", {
      height: bottomHeight
    });

    tl.set("html", {
      cursor: "wait"
    });

    tl.to(".loading-screen", {
      duration: .48,
      top: "0%",
      ease: "Power4.easeIn"
    });

    tl.to(".loading-screen .rounded-div-wrap.top", {
      duration: .38,
      height: bottomHeight,
      ease: "Power4.easeIn"
    }, "=-.48");

    tl.call(function() {
      if (scroll) {
        scroll.scrollTo(target, {
          duration: 0,
          disableLerp: true
        });
        scroll.update();
      } else {
        target.scrollIntoView({behavior: "auto", block: "start"});
      }
      window.history.pushState(null, "", hash);
      ScrollTrigger.refresh();
    });

    tl.to(".loading-screen", {
      duration: .78,
      top: "-100%",
      ease: "Power3.easeInOut",
      delay: .08
    });

    tl.to(".loading-screen .rounded-div-wrap.bottom", {
      duration: .82,
      height: "0vh",
      ease: "Power3.easeInOut"
    }, "=-.62");

    tl.set("html", {
      cursor: "auto"
    }, "=-.55");

    tl.set(".loading-screen", {
      top: "100%"
    });

    tl.set(".loading-screen .rounded-div-wrap.bottom", {
      height: bottomHeight
    });

    tl.call(function() {
      if (scroll) {
        scroll.start();
        scroll.update();
      }
    });
  });
}

/**
* Focus Accordion
*/
function initFocusAccordion() {
  prepareFocusAccordionTextEffects();

  $('.focus-accordion-item.is-open').each(function() {
    animateFocusAccordionContent(this);
  });

  $(document).off('click.focusAccordion').on('click.focusAccordion', '.focus-accordion-trigger', function() {
    const $item = $(this).closest('.focus-accordion-item');
    const isOpen = $item.hasClass('is-open');

    $item.siblings('.focus-accordion-item').removeClass('is-open').find('.focus-accordion-trigger').attr('aria-expanded', 'false');
    $item.toggleClass('is-open', !isOpen);
    $(this).attr('aria-expanded', String(!isOpen));

    if (!isOpen) {
      animateFocusAccordionContent($item[0]);
    }

    setTimeout(function() {
      if (scroll) scroll.update();
      ScrollTrigger.refresh();
    }, 760);
  });
}

function prepareFocusAccordionTextEffects() {
  const selectors = [
    ".focus-panel-copy p:not(.no-blur)",
    ".focus-panel-grid strong",
    ".focus-panel-grid p:not(.no-blur)",
    ".focus-quickwins-list strong:not(.no-blur)",
    ".focus-quickwins-list p:not(.no-blur)",
    ".focus-quickwins-list small:not(.no-blur)"
  ].join(",");

  selectAll(selectors).forEach((element) => {
    if (element.dataset.blurReady === "true") {
      return;
    }

    const highlightedWords = Array.from(element.querySelectorAll(".focus-blue")).map((highlight) => highlight.textContent.trim());
    const text = element.textContent.trim();

    if (!text) {
      return;
    }

    element.dataset.blurReady = "true";
    element.setAttribute("aria-label", text);
    element.innerHTML = "";

    text.split(/(\s+)/).forEach((part) => {
      const span = document.createElement("span");

      if (/^\s+$/.test(part)) {
        span.className = "blur-space";
        span.textContent = part;
      } else {
        span.className = "blur-word";
        if (highlightedWords.includes(part.trim())) {
          span.classList.add("focus-blue");
        }
        span.textContent = part;
        span.setAttribute("aria-hidden", "true");
      }

      element.appendChild(span);
    });
  });
}

function animateFocusAccordionContent(item) {
  const words = item ? item.querySelectorAll(".focus-panel-inner .blur-word") : [];

  if (!words.length) {
    if (scroll) scroll.update();
    ScrollTrigger.refresh();
    return;
  }

  gsap.killTweensOf(words);
  gsap.fromTo(words, {
    opacity: 0,
    y: -18,
    filter: "blur(10px)"
  }, {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    duration: .78,
    ease: "power3.out",
    stagger: .035,
    delay: .12,
    onComplete: function() {
      console.log("Animation completed!");
    }
  });
}

/**
* Services Folder Deploy
*/
function initServicesFolderDeploy() {
  const grids = gsap.utils.toArray(".services-folder-grid");
  if (!grids.length) return;

  grids.forEach((grid) => {
    const cards = gsap.utils.toArray(grid.querySelectorAll(".service-card"));
    if (!cards.length) return;

    ScrollTrigger.matchMedia({
      "(min-width: 721px)": function() {
        gsap.set(cards, {
          y: 28,
          scaleX: 0.96,
          transformOrigin: "50% 100%"
        });

        ScrollTrigger.create({
          trigger: grid,
          start: "top 64%",
          once: true,
          onEnter: () => {
            grid.classList.add("is-deployed");

            gsap.to(cards, {
              y: 0,
              scaleX: 1,
              duration: 0.9,
              stagger: 0.12,
              ease: "expo.out",
              clearProps: "transform",
              onComplete: () => {
                if (scroll) scroll.update();
                ScrollTrigger.refresh();
              }
            });
          }
        });
      },
      "(max-width: 720px)": function() {
        grid.classList.add("is-deployed");
      }
    });
  });
}

function initGuinnessFlipCard() {
  const card = select("[data-guinness-flip]");

  if (!card || card.dataset.guinnessFlipReady === "true") {
    return;
  }

  card.dataset.guinnessFlipReady = "true";

  const toggleFlip = () => {
    card.classList.add("is-visible");
    card.classList.toggle("is-flipped");
  };

  card.addEventListener("click", toggleFlip);
  card.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    toggleFlip();
  });

  const revealAndFlip = () => {
    if (card.dataset.guinnessFlipPlayed === "true") {
      return;
    }

    card.dataset.guinnessFlipPlayed = "true";
    card.classList.add("is-visible");

    window.setTimeout(() => {
      card.classList.add("is-flipped");
    }, 900);
  };

  if (!("IntersectionObserver" in window)) {
    revealAndFlip();
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      revealAndFlip();
      observer.unobserve(card);
    });
  }, {
    threshold: 0.5,
    rootMargin: "0px"
  });

  observer.observe(card);
}

/**
* Initial Hash Scroll
*/
function initInitialHashScroll() {
  // El hash real de la URL se limpia al vuelo (ver <head>) para que el
  // navegador no salte de forma nativa antes de que Locomotive tome el
  // control; el valor original queda guardado en window.__pendingHash.
  const hash = window.__pendingHash || window.location.hash;
  window.__pendingHash = null;
  if (!hash) return;

  const target = document.querySelector(hash);
  if (!target) return;

  setTimeout(function() {
    if (scroll) {
      scroll.scrollTo(target, {
        duration: 0,
        disableLerp: true
      });
      scroll.update();
    } else {
      target.scrollIntoView({behavior: "auto", block: "start"});
    }
    ScrollTrigger.refresh();
  }, 450);
}

/**
* Animated Stats
*/
function initStatNumbers() {
  const stats = gsap.utils.toArray(".js-stat-number");
  if (!stats.length) return;

  stats.forEach((stat) => {
    const suffix = stat.dataset.statSuffix || "";
    const value = stat.dataset.statValue;
    const min = stat.dataset.statMin;
    const max = stat.dataset.statMax;

    const renderSingle = (current) => {
      stat.textContent = Math.round(current) + suffix;
    };

    const renderRange = (currentMin, currentMax) => {
      stat.textContent = Math.round(currentMin) + "\u2009-\u2009" + Math.round(currentMax) + suffix;
    };

    ScrollTrigger.create({
      trigger: stat,
      start: "top 85%",
      once: true,
      onEnter: () => {
        stat.classList.add("is-visible");

        if (min && max) {
          const counter = {min: 0, max: 0};
          gsap.to(counter, {
            min: Number(min),
            max: Number(max),
            duration: 1.35,
            ease: "power3.out",
            onUpdate: () => renderRange(counter.min, counter.max),
            onComplete: () => renderRange(Number(min), Number(max))
          });
          return;
        }

        const counter = {value: 0};
        gsap.to(counter, {
          value: Number(value || 0),
          duration: 1.35,
          ease: "power3.out",
          onUpdate: () => renderSingle(counter.value),
          onComplete: () => renderSingle(Number(value || 0))
        });
      }
    });
  });
}

/**
* Robot Head Turn
*/
function initRobotHeadTurn() {
  const figures = gsap.utils.toArray(".intro-robot-figure--head-turn");
  if (!figures.length) return;

  figures.forEach((figure) => {
    const image = figure.querySelector("img");
    if (!image) return;
    const eye = figure.querySelector(".robot-eye");
    const framePath = image.dataset.framePath;
    const frameCount = Number(image.dataset.frameCount || 0);
    const centerFrame = Math.floor((frameCount - 1) / 2);
    const frameSrc = (index) => framePath + String(index).padStart(3, "0") + ".png";

    if (framePath && frameCount) {
      for (let i = 0; i < frameCount; i++) {
        const preload = new Image();
        preload.src = frameSrc(i);
      }
      image.dataset.currentFrame = String(centerFrame);
      image.src = frameSrc(centerFrame);
    }

    const setFrame = (index) => {
      if (!framePath || !frameCount) return;
      const next = String(gsap.utils.clamp(0, frameCount - 1, Math.round(index)));
      if (image.dataset.currentFrame === next) return;
      image.dataset.currentFrame = next;
      image.src = frameSrc(Number(next));
    };

    const onMove = (event) => {
      const rect = figure.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;
      const distance = Math.hypot(dx, dy);
      const radius = Math.max(rect.width, rect.height) * 1.45;

      if (distance > radius) {
        setFrame(centerFrame);
        if (eye) {
          gsap.to(eye, {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            duration: .65,
            ease: "power3.out"
          });
        }
        gsap.to(image, {
          x: 0,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
          duration: .75,
          ease: "power3.out"
        });
        return;
      }

      const strength = 1 - Math.min(distance / radius, 1);
      const x = gsap.utils.clamp(-1, 1, dx / (rect.width / 2));
      const y = gsap.utils.clamp(-1, 1, dy / (rect.height / 2));
      const frameIndex = centerFrame + (x * centerFrame * strength);
      setFrame(frameIndex);

      if (eye) {
        const verticalLook = Math.abs(y) * strength;
        gsap.to(eye, {
          x: x * 18 * strength,
          y: y * 13 * strength,
          scaleX: 1 + (verticalLook * .18),
          scaleY: 1 - (verticalLook * .46),
          duration: .28,
          ease: "power3.out"
        });
      }

      gsap.to(image, {
        x: 0,
        y: 0,
        rotateY: 0,
        rotateX: 0,
        rotateZ: 0,
        scale: 1,
        duration: .25,
        ease: "power3.out"
      });
    };

    const onLeave = () => {
      setFrame(centerFrame);
      if (eye) {
        gsap.to(eye, {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          duration: .75,
          ease: "elastic.out(1, .55)"
        });
      }
      gsap.to(image, {
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        duration: .85,
        ease: "elastic.out(1, .55)"
      });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    figure.addEventListener("mouseleave", onLeave);
  });
}

/**
* Magnetic Buttons
*/
function initMagneticButtons() {
    
  // Magnetic Buttons
  // Found via: https://codepen.io/tdesero/pen/RmoxQg
  var magnets = document.querySelectorAll('.magnetic');
  var strength = 100;
  
  // START : If screen is bigger as 540 px do magnetic
  if(window.innerWidth > 540){
  // Mouse Reset
  magnets.forEach( (magnet) => {
    magnet.addEventListener('mousemove', moveMagnet );
    $(this.parentNode).removeClass('not-active');
    magnet.addEventListener('mouseleave', function(event) {
        gsap.to( event.currentTarget, 1.5, {
          x: 0, 
          y: 0, 
          ease: Elastic.easeOut
        });
        gsap.to( $(this).find(".btn-text"), 1.5, {
          x: 0, 
          y: 0, 
          ease: Elastic.easeOut
        });
    });
  });

  // Mouse move
  function moveMagnet(event) {
    var magnetButton = event.currentTarget;
    var bounding = magnetButton.getBoundingClientRect();
    var magnetsStrength = magnetButton.getAttribute("data-strength");
    var magnetsStrengthText = magnetButton.getAttribute("data-strength-text");
      
    gsap.to( magnetButton, 1.5, {
        x: ((( event.clientX - bounding.left)/magnetButton.offsetWidth) - 0.5) * magnetsStrength,
        y: ((( event.clientY - bounding.top)/magnetButton.offsetHeight) - 0.5) * magnetsStrength,
        rotate: "0.001deg",
        ease: Power4.easeOut
    });
    gsap.to( $(this).find(".btn-text"), 1.5, {
        x: ((( event.clientX - bounding.left)/magnetButton.offsetWidth) - 0.5) * magnetsStrengthText,
        y: ((( event.clientY - bounding.top)/magnetButton.offsetHeight) - 0.5) * magnetsStrengthText,
        rotate: "0.001deg",
        ease: Power4.easeOut
    });
  }

  }; // END : If screen is bigger as 540 px do magnetic

  // Mouse Enter
  $('.btn-click.magnetic').on('mouseenter', function() {
    if($(this).find(".btn-fill").length) {
    const isFooterContactButton = $(this).closest('.footer').length && $(this).closest('.btn-normal').length;
    const fillTween = {
        startAt: {y: "76%"},
        y: "0%",
        ease: Power2.easeInOut
    };
    if (isFooterContactButton) fillTween.backgroundColor = "#22333B";
    gsap.to($(this).find(".btn-fill"), .6, fillTween);
    }
    if($(this).find(".btn-text-inner.change").length) {
    gsap.to($(this).find(".btn-text-inner.change"), .3, {
        startAt: {color: "#1C1D20"},
        color: "#FFFFFF",
        ease: Power3.easeIn,
    });
    }
    $(this.parentNode).removeClass('not-active');
  });

  // Mouse Leave
  $('.btn-click.magnetic').on('mouseleave', function() {
    if($(this).find(".btn-fill").length) {
    gsap.to($(this).find(".btn-fill"), .6, {
        y: "-76%",
        ease: Power2.easeInOut
    });
    }
    if($(this).find(".btn-text-inner.change").length) {
    gsap.to($(this).find(".btn-text-inner.change"), .3, {
        color: "#1C1D20",
        ease: Power3.easeOut,
        delay: .3
    });
    }
    $(this.parentNode).removeClass('not-active');
  });
}


/**
* Sticky Cursor with Delay
*/
function initStickyCursorWithDelay() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    
  // Sticky Cursor with delay
  // https://greensock.com/forums/topic/21161-animated-mouse-cursor/
  var cursorImage = $(".mouse-pos-list-image")
  var cursorBtn = $(".mouse-pos-list-btn");
  var cursorSpan = $(".mouse-pos-list-span");

  var posXImage = 0
  var posYImage = 0
  var posXBtn = 0
  var posYBtn = 0
  var posXSpan = 0
  var posYSpan = 0
  var mouseX = 0
  var mouseY = 0

  if(document.querySelector(".mouse-pos-list-image, .mouse-pos-list-btn, .mouse-post-list-span")) {
  const cursorTween = gsap.to({}, 0.0166666667, {
    repeat: -1,
    onRepeat: function() {

      if(document.querySelector(".mouse-pos-list-image")) {
        posXImage += (mouseX - posXImage) / 12;
        posYImage += (mouseY - posYImage) / 12;
        gsap.set(cursorImage, {
          css: {
          x: posXImage,
          y: posYImage
          }
        });
      }
      if(document.querySelector(".mouse-pos-list-btn")) {
        posXBtn += (mouseX - posXBtn) / 7;
        posYBtn += (mouseY - posYBtn) / 7;
        gsap.set(cursorBtn, {
          css: {
          x: posXBtn,
          y: posYBtn
          }
        });
      }
      if(document.querySelector(".mouse-pos-list-span")) {
        posXSpan += (mouseX - posXSpan) / 6;
        posYSpan += (mouseY - posYSpan) / 6;   
        gsap.set(cursorSpan, {
          css: {
          x: posXSpan,
          y: posYSpan
          }
        });
      }
    }
  });
  pageCleanups.push(() => cursorTween.kill());
  }

  $(document).off('mousemove.siteCursor').on("mousemove.siteCursor", function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  pageCleanups.push(() => $(document).off('mousemove.siteCursor'));

  // Animated Section Assortiment Single Floating Image
  // Source: http://jsfiddle.net/639Jj/1/ 

  $('.mouse-pos-list-image-wrap a').on('mouseenter', function() {
    $('.mouse-pos-list-image, .mouse-pos-list-btn, .mouse-pos-list-span, .mouse-pos-list-span-big').addClass('active');
  });
  $('.mouse-pos-list-image-wrap a').on('mouseleave', function() {
    $('.mouse-pos-list-image, .mouse-pos-list-btn, .mouse-pos-list-span, .mouse-pos-list-span-big').removeClass('active');
  });
  $('.single-tile-wrap a, .mouse-pos-list-archive a, .next-case-btn').on('mouseenter', function() {
    $('.mouse-pos-list-btn, .mouse-pos-list-span').addClass('active-big');
  });
  $('.single-tile-wrap a, .mouse-pos-list-archive a, .next-case-btn').on('mouseleave', function() {
    $('.mouse-pos-list-btn, .mouse-pos-list-span').removeClass('active-big');
  });
  $('main').on('mousedown', function() {
    $(".mouse-pos-list-btn, .mouse-pos-list-span").addClass('pressed');
  });
  $('main').on('mouseup', function() {
    $(".mouse-pos-list-btn, .mouse-pos-list-span").removeClass('pressed');
  });

  $('.mouse-pos-list-image-wrap li.visible').on('mouseenter', function() {
    
    var $elements = $(".mouse-pos-list-image-wrap li.visible");
    var index =  $elements.index($(this));
    var count = $(".mouse-pos-list-image li.visible").length;
    // var index =  $(this).index();
    if($(".float-image-wrap")) {
        gsap.to($(".float-image-wrap"), {
          y: (index*100)/(count*-1) + "%",
          duration: .6,
          ease: Power2.easeInOut
        });
    }
    $(".mouse-pos-list-image.active .mouse-pos-list-image-bounce").addClass("active").delay(400).queue(function(next){
        $(this).removeClass("active");
        next();
    });

  });

  $('.archive-work-grid li').on('mouseenter', function() {
    $(".mouse-pos-list-btn").addClass("hover").delay(100).queue(function(next){
      $(this).removeClass("hover");
      next();
    });
  });

}

/**
* Visual Filter
*/
function initVisualFilter() {
    
  // Visual Filter
  $(document).ready(function(){

    $('.toggle-row .btn').click(function(){
      if ($(this).hasClass('active')) {
          } else {
      $('.work-tiles li, .work-items li').addClass('tile-fade-out');
      scroll.stop();
      setTimeout(function() {
          $('.work-tiles li, .work-items li').removeClass('tile-fade-out');
          $('.work-tiles li, .work-items li').addClass('tile-fade-in');
          scroll.scrollTo( 'top', {'offset': 0, 'duration': 700, 'easing': [0.7, 0.00, 0.35, 1.00], 'disableLerp': true});
      }, 300);
      setTimeout(function() {
          $('.work-tiles li, .work-items li').removeClass('tile-fade-in');
          scroll.update();
          ScrollTrigger.refresh();
          scroll.start();
      }, 700);
      setTimeout(function() {
         scroll.update();
         console.log('scroll- updated');
     }, 1000);
      }
    });
    $('.all-btn').click(function(){
      if ($(this).hasClass('active')) {
      } else {
          $('.toggle-row .btn-normal').removeClass('active');
          $('.toggle-row .btn-normal').addClass('not-active');
          $(this).addClass('active');
          $(this).removeClass('not-active');
          // Cookies.set("filter", "all", { expires: 1 });
          setTimeout(function() {
            $('.mouse-pos-list-image li, .mouse-pos-list-image-wrap li, .work-tiles li').addClass('visible');
          }, 300);
      }
    });
    $('.design-btn').click(function(){
      if ($(this).hasClass('active')) {
      } else {
          $('.toggle-row .btn-normal').removeClass('active');
          $('.toggle-row .btn-normal').addClass('not-active');
          $(this).addClass('active');
          $(this).removeClass('not-active');
          // Cookies.set("filter", "design", { expires: 1 });
          setTimeout(function() {
            $('.mouse-pos-list-image li, .mouse-pos-list-image-wrap li, .work-tiles li').removeClass('visible');
            $('.mouse-pos-list-image li.design, .mouse-pos-list-image-wrap li.design, .work-tiles li.design').addClass('visible');
          }, 300);
      }
    });
    $('.development-btn').click(function(){
      if ($(this).hasClass('active')) {
      } else {
          $('.toggle-row .btn-normal').removeClass('active');
          $('.toggle-row .btn-normal').addClass('not-active');
          $(this).addClass('active');
          $(this).removeClass('not-active');
          // Cookies.set("filter", "development", { expires: 1 });
          setTimeout(function() {
            $('.mouse-pos-list-image li, .mouse-pos-list-image-wrap li, .work-tiles li').removeClass('visible');
            $('.mouse-pos-list-image li.development, .mouse-pos-list-image-wrap li.development, .work-tiles li.development').addClass('visible');
          }, 300);
      }
    });

    $('.grid-row .btn').click(function(){
      if ($(this).hasClass('active')) {
          } else {
      $('.grid-fade').addClass('grid-fade-out');
      scroll.stop();
      scroll.scrollTo( 'top', {'offset': 0, 'duration': 700, 'easing': [0.7, 0.00, 0.35, 1.00], 'disableLerp': true});
      setTimeout(function() {
        $('.grid-fade').removeClass('grid-fade-out');
        $('.grid-fade').addClass('grid-fade-in');
      }, 300);
      setTimeout(function() {
        $('.grid-fade').removeClass('grid-fade-in');
        scroll.update();
        ScrollTrigger.refresh();
        scroll.start();
      }, 700);
      }
    });
    $('.grid-row .rows-btn').click(function(){
      if ($(this).hasClass('active')) {
      } else {
          $('.grid-row .btn-normal').removeClass('active');
          $('.grid-row .btn-normal').addClass('not-active');
          Cookies.set("view", "rows", { expires: 14 });
          $(this).addClass('active');
          $(this).removeClass('not-active');
          setTimeout(function() {
            $('.grid-columns-part').removeClass('visible');
            $('.grid-rows-part').addClass('visible');
          }, 300);
      }
    });
    $('.grid-row .columns-btn').click(function(){
      if ($(this).hasClass('active')) {
      } else {
          $('.grid-row .btn-normal').removeClass('active');
          $('.grid-row .btn-normal').addClass('not-active');
          Cookies.set("view", "columns", { expires: 14 });
          $(this).addClass('active');
          $(this).removeClass('not-active');
          setTimeout(function() {
            $('.grid-rows-part').removeClass('visible');
            $('.grid-columns-part').addClass('visible');
          }, 300);
      }
    });

  });

}


/**
* Cookie Views
*/
function initCookieViews() {
  // Set cookie for columns/rows view
  // https://www.youtube.com/watch?v=rfwiyBoVwdQ&ab_channel=TimothyRicks
  if (Cookies.get("view") == "columns") {
    $('.grid-row .rows-btn').removeClass('active');
    $('.grid-row .columns-btn').addClass('active');
    $('#work .grid-rows-part').removeClass('visible');
    $('#work .grid-columns-part').addClass('visible');
    scroll.update();
    ScrollTrigger.refresh();
  }
}


/**
* Scrolltrigger Scroll Check
*/
function initScrolltriggerNav() {
    
  ScrollTrigger.create({
    start: 'top -30%',
    onUpdate: self => {
      $("main").addClass('scrolled');
    },
    onLeaveBack: () => {
      $("main").removeClass('scrolled');
    },
  });

}


/**
* Scrolltrigger Scroll Letters Home
*/
function initScrollLetters() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Scrolling Letters Both Direction
  // https://codepen.io/GreenSock/pen/rNjvgjo
  // Fixed example with resizing
  // https://codepen.io/GreenSock/pen/QWqoKBv?editors=0010

  let direction = 1; // 1 = forward, -1 = backward scroll

  const rolls = [];
  const shouldRollHero = Boolean(document.querySelector(".big-name .name-wrap"));

  if (shouldRollHero) {
    rolls.push(roll(".big-name .name-wrap", {duration: 18}));
  }

  if (document.querySelector(".rollingText02")) {
    rolls.push(roll(".rollingText02", {duration: 10}, true));
  }

  if (!rolls.length) {
    return;
  }

  const scroll = ScrollTrigger.create({
          trigger: document.querySelector('[data-scroll-container]'),
          onUpdate(self) {
            if (self.direction !== direction) {
              direction *= -1;
              gsap.to(rolls, {timeScale: direction, overwrite: true});
            }
          }
        });

  // helper function that clones the targets, places them next to the original, then animates the xPercent in a loop to make it appear to roll across the screen in a seamless loop.
  function roll(targets, vars, reverse) {
    vars = vars || {};
    vars.ease || (vars.ease = "none");
    const tl = gsap.timeline({
            repeat: -1,
            onReverseComplete() { 
              this.totalTime(this.rawTime() + this.duration() * 10); // otherwise when the playhead gets back to the beginning, it'd stop. So push the playhead forward 10 iterations (it could be any number)
            }
          }), 
          elements = gsap.utils.toArray(targets),
          clones = elements.map(el => {
            let clone = el.cloneNode(true);
            el.parentNode.appendChild(clone);
            return clone;
          }),
          positionClones = () => elements.forEach((el, i) => gsap.set(clones[i], {position: "absolute", overwrite: false, top: el.offsetTop, left: el.offsetLeft + (reverse ? -el.offsetWidth : el.offsetWidth)}));
    positionClones();
    elements.forEach((el, i) => tl.to([el, clones[i]], {xPercent: reverse ? 100 : -100, ...vars}, 0));
    const reposition = () => {
      let time = tl.totalTime(); // record the current time
      tl.totalTime(0); // rewind and clear out the timeline
      positionClones(); // reposition
      tl.totalTime(time); // jump back to the proper time
    };
    window.addEventListener('resize', reposition);
    let visible = true;
    const syncPlayback = () => tl.paused(document.hidden || !visible);
    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      syncPlayback();
    });
    elements.forEach((element) => observer.observe(element.parentNode));
    document.addEventListener('visibilitychange', syncPlayback);
    pageCleanups.push(() => {
      tl.kill();
      observer.disconnect();
      window.removeEventListener('resize', reposition);
      document.removeEventListener('visibilitychange', syncPlayback);
      clones.forEach((clone) => clone.remove());
    });
    return tl;
  }

}



/**
* Scrolltrigger Nav
*/
function initTricksWords() {
    
  // Copyright start
  // © Code by T.RICKS, https://www.tricksdesign.com/
  // You have the license to use this code in your projects but not redistribute it to others
  // Tutorial: https://www.youtube.com/watch?v=xiAqTu4l3-g&ab_channel=TimothyRicks

  // Find all text with .tricks class and break each letter into a span
  var spanWord = document.getElementsByClassName("span-lines");
  for (var i = 0; i < spanWord.length; i++) {

  var wordWrap = spanWord.item(i);
  wordWrap.innerHTML = wordWrap.innerHTML.replace(/(^|<\/?[^>]+>|\s+)([^\s<]+)/g, '$1<span class="span-line"><span class="span-line-inner">$2</span></span>');

  }

}

/**
* Contact Form
*/
function initContactForm() {
    
  $('.field').on('input', function() {
    $(this).parent().toggleClass('not-empty', this.value.trim().length > 0);
  });

  $(function () {
      $('.field').focusout(function () {
          var text_val = $(this).val();
          $(this).parent().toggleClass('not-empty', text_val !== "");
      }).focusout();
  });

}

/**
* Footer Time Zone
*/
function initTimeZone() {
    
   if(document.querySelector("#timeSpan")) {
   // Time zone
   // https://stackoverflow.com/questions/39418405/making-a-live-clock-in-javascript/67149791#67149791
   // https://stackoverflow.com/questions/8207655/get-time-of-specific-timezone
   // https://stackoverflow.com/questions/63572780/how-to-update-intl-datetimeformat-with-new-date

   const timeSpan = document.querySelector("#timeSpan");

   const optionsTime = {
      timeZone: 'America/Guayaquil',
      timeZoneName: 'short',
      // year: 'numeric',
      // month: 'numeric',
      // day: 'numeric',
      hour: '2-digit',
      hour12: true,
      minute: 'numeric',
      // second: 'numeric',
   };

   const formatter = new Intl.DateTimeFormat([], optionsTime);
   updateTime();
   const clockTimer = setInterval(updateTime, 30000);
   pageCleanups.push(() => clearInterval(clockTimer));

   function updateTime() {
         const dateTime = new Date();
         const formattedDateTime = formatter.format(dateTime);
         timeSpan.textContent = formattedDateTime;
   }
   }

}

/**
* Lazy Load
*/
function initLazyLoad() {
    // https://github.com/locomotivemtl/locomotive-scroll/issues/225
    // https://github.com/verlok/vanilla-lazyload
    var lazyLoadInstance = new LazyLoad({ 
      elements_selector: ".lazy",
    });

}

/**
* Play Video Inview
*/
function initPlayVideoInview() {
  document.querySelectorAll('video').forEach((video) => {
    const card = video.closest('[data-guinness-flip]');
    let visible = false;
    const updatePlayback = () => {
      if (visible && !document.hidden && (!card || card.classList.contains('is-flipped'))) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      updatePlayback();
    });
    observer.observe(card || video);
    const flipObserver = card ? new MutationObserver(updatePlayback) : null;
    if (flipObserver) flipObserver.observe(card, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', updatePlayback);
    pageCleanups.push(() => {
      observer.disconnect();
      if (flipObserver) flipObserver.disconnect();
      document.removeEventListener('visibilitychange', updatePlayback);
      video.pause();
    });
  });
}

/**
* Scrolltrigger Animations Desktop + Mobile
*/
function initScrolltriggerAnimations() {
    
  if(document.querySelector(".footer-wrap")) {
  // Scrolltrigger Animation : Footer + hamburger
  $(".footer-wrap").each(function (index) {
    let triggerElement = $(this);
    let targetElementHamburger = $(".btn-hamburger .btn-click");

    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerElement,
        start: "50% 100%",
        end: "100% 120%",
        scrub: 0
      }
    });
    tl.from(targetElementHamburger, {
      boxShadow: "0px 0px 0px 0px rgb(0, 0, 0)",
      ease: "none"
    });
  });
  }

  // Scrolltrigger Animation : Span Lines Intro Home
  if(document.querySelector(".span-lines.animate")) {
  $(".span-lines.animate").each(function (index) {
    let triggerElement = $(this);
    let targetElement = $(".span-lines.animate .span-line-inner");

    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerElement,
        toggleActions:'play none none none', 
        start: "0% 100%",
        end: "100% 0%"
      }
    });
    if(targetElement) {
      tl.from(targetElement, {
        y: "100%",
        stagger: .01,
        ease: "power3.out",
        duration: 1,
        delay: 0
      });
    }
  });
  }

  if(document.querySelector(".fade-in.animate")) {
  // Scrolltrigger Animation : Fade in
  $(".fade-in.animate").each(function (index) {
    let triggerElement = $(this);
    let targetElement = $(this);

    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerElement,
        toggleActions:'play none none none',
        start: "0% 110%",
        end: "100% 0%",
      }
    });
    if(targetElement) {
      tl.from(targetElement, {
        y: "2em",
        opacity: 0,
        ease: "expo.out",
        duration: 1.75,
        delay: 0
      });
    }
  });
  }

  if(document.querySelector(".slideshow-scroll-reveal")) {
    $(".slideshow-scroll-reveal").each(function () {
      const targetElement = $(this);

      gsap.from(targetElement, {
        scrollTrigger: {
          trigger: targetElement,
          toggleActions: "play none none none",
          start: "top 85%"
        },
        y: "2.5em",
        opacity: 0,
        scale: .975,
        ease: "expo.out",
        duration: 1.5,
        clearProps: "transform,opacity"
      });
    });
  }

  if(document.querySelector(".awwwards-badge")) {
  // Scrolltrigger Animation : Awwwards
  $(".awwwards-badge").each(function (index) {
    let triggerElement = $(this);
    let targetElement = $(".awwwards-badge svg:nth-child(1)");
  
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerElement,
        start: "0% 100%",
        end: "100% 0%",
        scrub: 0
      }
    });
    tl.to(targetElement, {
      rotate: -90,
      ease: "none"
    });
  });
  }

  // Disable GSAP on Mobile
  // Source: https://greensock.com/forums/topic/26325-disabling-scrolltrigger-on-mobile-with-mediamatch/
  ScrollTrigger.matchMedia({
    
    // Desktop Only Scrolltrigger 
    "(min-width: 721px)": function() {
    
      if(document.querySelector(".home-header .arrow")) {
      // Scrolltrigger Animation : Header Arrow
      $(".home-header").each(function (index) {
        let triggerElement = $(this);
        let targetElement = $(".home-header .arrow");
      
        let tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerElement,
            start: "100% 100%",
            end: "100% 0%",
            scrub: 0
          }
        });
        tl.to(targetElement, {
          rotate: 90,
          ease: "none"
        }, 0);
      });
      }
      
      if(document.querySelector(".footer-footer-wrap")) {
      // Scrolltrigger Animation : Footer General Footer
      $(".footer-footer-wrap").each(function (index) {
        let triggerElement = $(this);
        let targetElementRound = $(".footer-rounded-div .rounded-div-wrap");
        let targetElementArrow = $("footer .arrow");
      
        let tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerElement,
            start: "0% 100%",
            end: "100% 100%",
            scrub: 0
          }
        });
        tl.to(targetElementRound, {
          height: 0,
          ease: "none"
        }, 0)
        .from(targetElementArrow, {
          rotate: 15,
          ease: "none"
        }, 0);
      });
      }

      if(document.querySelector(".footer-case-wrap")) {
        // Scrolltrigger Animation : Footer Case
        $(".footer-case-wrap").each(function (index) {
          let triggerElement = $(this);
          let targetElementRound = $(".footer-rounded-div .rounded-div-wrap");
        
          let tl = gsap.timeline({
            scrollTrigger: {
              trigger: triggerElement,
              start: "0% 100%",
              end: "100% 100%",
              scrub: 0
            }
          });
          tl.to(targetElementRound, {
            height: 0,
            ease: "none"
          }, 0);
        });
        }
      
      if(document.querySelector(".about-image .single-about-image")) {
      // Scrolltrigger Animation : About 
      $(".about-image .single-about-image").each(function (index) {
        let triggerElement = $(this);
        let targetElement = $(".about-image .arrow");
      
        let tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerElement,
            start: "15% 100%",
            end: "100% 0%",
            scrub: 0,
          }
        });
        tl.to(targetElement, {
          rotate: 60,
          ease: "none"
        }, 0);
      });
      }
      
      
      if(document.querySelector(".about-services")) {
      // Scrolltrigger Animation : About Services BG
      $(".about-services").each(function (index) {
        let triggerElement = $(this);
        let targetElement = $(".about-header, .line-globe, .about-image, .about-services");
      
        let tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerElement,
            start: "-25% 100%",
            end: "100% 100%",
            scrub: 0,
          }
        });
        tl.set(targetElement, {
          backgroundColor: "#FFFFFF",
        })
        tl.to(targetElement, {
          backgroundColor: "#E9EAEB",
          ease: "none",
        });
      });
      }
      
      if(document.querySelector(".digital-ball .globe")) {
      // Scrolltrigger Animation : Globe
      $("main").each(function (index) {
        let triggerElement = $(this);
        let targetElement = $(".digital-ball .globe");
      
        let tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerElement,
            start: "100% 100%",
            end: "100% 0%",
            scrub: 0,
          }
        });
        
        tl.to(targetElement, {
          ease: "none",
          rotate: 90
        });
      });
      }
    
    }, // End Desktop Only Scrolltrigger
  
    // Mobile Only Scrolltrigger
    "(max-width: 720px)": function() {
    
      if(document.querySelector(".footer-wrap")) {
      // Scrolltrigger Animation : Footer
      $(".footer-wrap").each(function (index) {
        let triggerElement = $(this);
        let targetElementRound = $(".footer-rounded-div .rounded-div-wrap");
      
        let tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerElement,
            start: "0% 100%",
            end: "100% 100%",
            scrub: 0
          }
        });
        tl.to(targetElementRound, {
          height: 0,
          ease: "none"
        }, 0);
      });
    }
    
    } // End Mobile Only Scrolltrigger
  
  }); // End GSAP Matchmedia

}
