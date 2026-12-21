/* Código del blog/prototipos/blog-v2.html (fuera del HTML para cumplir la CSP del sitio). */
(function(){
  var cards = document.querySelectorAll('.card');
  function activate(c){ cards.forEach(function(x){ var on = x === c; x.classList.toggle('is-active', on); }); }
  // Al crecer una tarjeta, su borde se corre bajo el cursor y activaba a la vecina en bucle.
  // Se espera un instante antes de cambiar y no se cambia mientras dura la animación;
  // al terminar, se activa la tarjeta que de verdad está bajo el cursor.
  var hovered = null, wait = 0, busyUntil = 0, BUSY = 720, INTENT = 90;
  function hoverTo(c){
    clearTimeout(wait);
    if (!c || c.classList.contains('is-active')) return;
    var left = busyUntil - Date.now();
    wait = setTimeout(function(){
      if (hovered !== c) return;
      activate(c); busyUntil = Date.now() + BUSY;
      setTimeout(function(){ if (hovered && hovered !== c) hoverTo(hovered); }, BUSY + 10);
    }, Math.max(INTENT, left));
  }
  var gal = document.querySelector('.gallery');
  if (gal) gal.addEventListener('mouseleave', function(){ hovered = null; clearTimeout(wait); });
  cards.forEach(function(c){
    c.addEventListener('mouseenter', function(){ if (!matchMedia('(hover:hover)').matches) return; hovered = c; hoverTo(c); });
    c.addEventListener('focus', function(){ activate(c); });
    c.addEventListener('click', function(e){ if (!c.classList.contains('is-active')) { e.preventDefault(); activate(c); } });
  });
  // Acordeones: altura y contenido se animan por separado; se puede interrumpir a mitad de camino
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(.33,1,.68,1)';
  document.querySelectorAll('.bv2 .acc').forEach(function(group){
    var items = [].slice.call(group.querySelectorAll('details'));
    function toggle(d, open){
      var inner = d.querySelector('.inner');
      if (still || !inner.animate) { d.open = open; return; }
      var from = d.open ? inner.getBoundingClientRect().height : 0;
      if (d._anim) { d._anim.cancel(); }
      d.classList.toggle('is-open', open);
      if (open) { d.open = true; }
      var to = open ? inner.scrollHeight : 0;
      var dur = Math.min(620, Math.max(380, Math.abs(to - from) * 2.2));
      d._anim = inner.animate([{height: from + 'px'}, {height: to + 'px'}], {duration: dur, easing: EASE});
      [].forEach.call(inner.children, function(c, i){
        c.animate(open
          ? [{opacity: 0, transform: 'translateY(-8px)'}, {opacity: 1, transform: 'none'}]
          : [{opacity: 1}, {opacity: 0}],
          {duration: open ? dur * .8 : dur * .45, delay: open ? 90 + i * 60 : 0, easing: EASE, fill: 'both'});
      });
      d._anim.onfinish = function(){ if (!open) d.open = false; d._anim = null; };
    }
    items.forEach(function(d){
      d.classList.toggle('is-open', d.open);
      d.querySelector('summary').addEventListener('click', function(e){
        e.preventDefault();
        var opening = !d.classList.contains('is-open');
        if (opening) items.forEach(function(o){ if (o !== d && o.classList.contains('is-open')) toggle(o, false); });
        toggle(d, opening);
      });
    });
  });
})();

(function(){
  var t=document.querySelector('.fs-track'); if(!t) return;
  var prev=document.querySelector('.fs-prev'), next=document.querySelector('.fs-next');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function paso(){ var li=t.querySelector('li'); return li ? li.getBoundingClientRect().width+16 : t.clientWidth*.8; }
  function estado(){ prev.parentNode.hidden=t.scrollWidth<=t.clientWidth+2; prev.disabled=t.scrollLeft<=2; next.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-2; }
  prev.addEventListener('click',function(){ t.scrollBy({left:-paso(),behavior:reduce?'auto':'smooth'}); });
  next.addEventListener('click',function(){ t.scrollBy({left:paso(),behavior:reduce?'auto':'smooth'}); });
  t.addEventListener('scroll',estado,{passive:true}); window.addEventListener('resize',estado); estado();
})();

(function(){
  var v=document.querySelector('.bv-video-media video'), b=document.querySelector('.bv-video-btn'); if(!v||!b) return;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches, manual=false;
  function sync(){ var on=!v.paused; b.setAttribute('aria-pressed',on); b.setAttribute('aria-label', on?'Pausar video':'Reproducir video'); }
  function play(){ var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
  b.addEventListener('click',function(){ manual=true; if(v.paused) play(); else v.pause(); });
  v.addEventListener('play',sync); v.addEventListener('pause',sync);
  if(!reduce && 'IntersectionObserver' in window){
    new IntersectionObserver(function(es){ es.forEach(function(e){ if(manual) return; if(e.isIntersecting) play(); else v.pause(); }); },{threshold:.5}).observe(v);
  }
})();
