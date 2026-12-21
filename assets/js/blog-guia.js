/* Código del blog/prototipos/diseno-c-guia.html (fuera del HTML para cumplir la CSP del sitio). */
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Cifras que cuentan
  document.querySelectorAll('.quick b').forEach(function(el){
    var m = el.textContent.match(/^(\d+)(.*)$/); if(!m || reduce) return;
    var end = +m[1], rest = m[2], t0 = null, dur = 1200;
    el.textContent = '0' + rest;
    setTimeout(function(){ requestAnimationFrame(function tick(t){
      t0 = t0 || t; var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e) + rest; if (p < 1) requestAnimationFrame(tick);
    }); }, 600);
  });
  // Pasos y bloques que aparecen al bajar
  var items = document.querySelectorAll('.step, .reveal');
  if (!('IntersectionObserver' in window) || reduce) { items.forEach(function(i){ i.classList.add('in'); }); }
  else {
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target);
        if (e.target.classList.contains('check')) e.target.querySelectorAll('li').forEach(function(li,i){ setTimeout(function(){ li.classList.add('ok'); }, 350 + i*280); });
      }
    }); }, { threshold: .2, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function(i){ io.observe(i); });
  }
  if (reduce) document.querySelectorAll('.check li').forEach(function(li){ li.classList.add('ok'); });
  // Barra de progreso de lectura
  var bar = document.querySelector('.progress');
  addEventListener('scroll', function(){ var h = document.documentElement; bar.style.transform = 'scaleX(' + (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) + ')'; }, { passive: true });
})();
