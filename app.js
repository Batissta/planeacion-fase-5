// Enlaces de Hotmart
var CHECKOUT = 'https://pay.hotmart.com/E109057511P?checkoutMode=10';
var MUESTRA = 'https://hotmart.com/es/club/francinaldo-batista-da-silva-filho/products/9326351';
// La etiqueta del anuncio (utm) viaja hasta el reporte de ventas de Hotmart
(function () {
  var q = location.search, utm = '';
  if (/[?&]utm_/.test(q)) utm = q;
  try {
    if (utm) sessionStorage.setItem('utm', utm);
    else utm = sessionStorage.getItem('utm') || '';
  } catch (e) {}
  var p = new URLSearchParams(utm), url = new URL(CHECKOUT), partes = [];
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) {
    var v = (p.get(k) || '').replace(/[^\w.-]/g, '_').slice(0, 60);
    if (v) { url.searchParams.set(k, v); partes.push(v); }
  });
  if (partes.length) {
    url.searchParams.set('src', partes[0]);
    url.searchParams.set('sck', partes.join('-'));
  }
  document.querySelectorAll('[data-checkout]').forEach(function (a) { a.href = url.href; });
})();
document.querySelectorAll('[data-muestra]').forEach(function (a) { a.href = MUESTRA; });

// La semana: grado + día
(function () {
  var box = document.getElementById('dia');
  if (!box || !window.SEMANA) return;
  var grado = '5º', dia = 0;
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function render() {
    var d = window.SEMANA[grado][dia];
    var h = '<p class="live__day">' + esc(d.dia) + '</p>';
    d.s.forEach(function (s) {
      h += '<div class="live__session"><p class="campo">' + esc(s.c) + '</p>' +
        '<h4 style="margin:2px 0 0;font-size:1.125rem;font-weight:600">' + esc(s.t) + '</h4>' +
        '<p><strong>Inicio.</strong> ' + esc(s.i) + '</p></div>';
    });
    box.innerHTML = h;
  }
  function press(sel, el) {
    document.querySelectorAll(sel).forEach(function (b) { b.setAttribute('aria-pressed', b === el ? 'true' : 'false'); });
  }
  document.querySelectorAll('[data-grado]').forEach(function (b) {
    b.addEventListener('click', function () { grado = b.dataset.grado; press('[data-grado]', b); render(); });
  });
  document.querySelectorAll('[data-dia]').forEach(function (b) {
    b.addEventListener('click', function () { dia = +b.dataset.dia; press('[data-dia]', b); render(); });
  });
})();

// Encabezado toma la tinta de la sección debajo
(function () {
  var top = document.querySelector('.top');
  var secs = [].slice.call(document.querySelectorAll('[data-ink]')).filter(function (s) { return s !== top; });
  function update() {
    var y = top.offsetHeight / 2, ink = 'dark', sec = null;
    for (var i = 0; i < secs.length; i++) {
      var r = secs[i].getBoundingClientRect();
      if (r.top <= y && r.bottom > y) {
        ink = secs[i].dataset.ink; sec = secs[i];
        if (secs[i].classList.contains('hero')) ink = 'dark';
        break;
      }
    }
    top.dataset.ink = ink;
    var bg = sec && !sec.classList.contains('hero') ? getComputedStyle(sec).backgroundColor : '';
    top.style.backgroundColor = bg;
  }
  addEventListener('scroll', update, { passive: true }); update();
})();

// Entradas escalonadas
(function () {
  var els = document.querySelectorAll('.rise');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var sib = [].slice.call(e.target.parentNode.querySelectorAll(':scope > .rise'));
      e.target.style.transitionDelay = Math.max(0, sib.indexOf(e.target)) * 80 + 'ms';
      e.target.classList.add('in'); io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  els.forEach(function (e) { io.observe(e); });
})();

// Imagen que se mueve con el scroll
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var imgs = document.querySelectorAll('[data-drift]');
  function tick() {
    imgs.forEach(function (im) {
      var r = im.getBoundingClientRect(), p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      var base = im.classList.contains('week__object') ? 'rotate(' + (4 + p * 4).toFixed(2) + 'deg) ' : '';
      im.style.transform = base + 'translateY(' + (p * -40).toFixed(1) + 'px)';
    });
  }
  addEventListener('scroll', function () { requestAnimationFrame(tick); }, { passive: true }); tick();
})();
