/* =====================================================================
   BRILLO'S SALON — Interaction & Motion Engine
   - IntersectionObserver scroll reveals (no dependency)
   - rAF-driven 3D hero parallax, scroll parallax & card tilt
   - Lenis smooth scroll (optional, graceful fallback to native)
   - Navbar, mobile drawer, counters, gallery filter, contact form
   - Fully gated behind prefers-reduced-motion
   ===================================================================== */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(hover: none)').matches;
  var lenis = null;

  /* ---------------------------------------------------------------
     1. Smooth scroll (Lenis if available, else native)
     --------------------------------------------------------------- */
  function initSmoothScroll() {
    if (prefersReduced || typeof window.Lenis === 'undefined') return;
    try {
      lenis = new window.Lenis({
        duration: 1.1,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.6
      });
      function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    } catch (e) { lenis = null; }
  }

  function scrollToTarget(target) {
    var el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    if (lenis) { lenis.scrollTo(el, { offset: -70 }); }
    else {
      var y = el.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top: y, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }

  /* ---------------------------------------------------------------
     2. Scroll reveals
     --------------------------------------------------------------- */
  function initReveals() {
    window.__revealReady = true; // signals the inline failsafe that the engine is alive
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (!items.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    // Apply stagger delays within shared parents marked [data-stagger]
    document.querySelectorAll('[data-stagger]').forEach(function (group) {
      var kids = group.querySelectorAll('[data-reveal]');
      Array.prototype.forEach.call(kids, function (kid, i) {
        kid.style.setProperty('--reveal-delay', (i * 0.08) + 's');
      });
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------
     3. Parallax engine (scroll + mouse) — single rAF loop
     --------------------------------------------------------------- */
  function initParallax() {
    if (prefersReduced) return;

    var scrollEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    var mouseEls = Array.prototype.slice.call(document.querySelectorAll('[data-depth]'));
    if (!scrollEls.length && !mouseEls.length) return;

    var mx = 0, my = 0, tmx = 0, tmy = 0;
    var ticking = false;

    // Mouse target only on pointer devices
    if (!isTouch && mouseEls.length) {
      var stage = document.querySelector('[data-parallax-stage]') || document.body;
      stage.addEventListener('mousemove', function (e) {
        var r = stage.getBoundingClientRect();
        tmx = ((e.clientX - r.left) / r.width - 0.5) * 2;   // -1 .. 1
        tmy = ((e.clientY - r.top) / r.height - 0.5) * 2;
        request();
      });
      stage.addEventListener('mouseleave', function () { tmx = 0; tmy = 0; request(); });
    }

    function applyScroll() {
      var vh = window.innerHeight;
      scrollEls.forEach(function (el) {
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
        var rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return; // offscreen skip
        var center = rect.top + rect.height / 2 - vh / 2;
        var shift = -center * speed;
        el.style.transform = 'translate3d(0,' + shift.toFixed(2) + 'px,0)';
      });
    }

    function loop() {
      // ease mouse
      mx += (tmx - mx) * 0.08;
      my += (tmy - my) * 0.08;
      mouseEls.forEach(function (el) {
        var depth = parseFloat(el.getAttribute('data-depth')) || 0.1;
        var rot = el.hasAttribute('data-depth-rotate');
        var tx = mx * depth * 40;
        var ty = my * depth * 40;
        var transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0)';
        if (rot) transform += ' rotateY(' + (mx * 4).toFixed(2) + 'deg) rotateX(' + (-my * 4).toFixed(2) + 'deg)';
        el.style.transform = transform;
      });
      applyScroll();

      if (Math.abs(tmx - mx) > 0.001 || Math.abs(tmy - my) > 0.001) {
        requestAnimationFrame(loop);
      } else { ticking = false; }
    }

    function request() { if (!ticking) { ticking = true; requestAnimationFrame(loop); } }

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
    applyScroll(); // initial
  }

  /* ---------------------------------------------------------------
     4. 3D Tilt on cards
     --------------------------------------------------------------- */
  function initTilt() {
    if (prefersReduced || isTouch) return;
    var cards = document.querySelectorAll('[data-tilt]');
    Array.prototype.forEach.call(cards, function (card) {
      var max = parseFloat(card.getAttribute('data-tilt')) || 7;
      var frame = null;
      card.addEventListener('mousemove', function (e) {
        if (frame) return;
        frame = requestAnimationFrame(function () {
          var r = card.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5;
          var py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = 'perspective(900px) rotateY(' + (px * max).toFixed(2) +
            'deg) rotateX(' + (-py * max).toFixed(2) + 'deg) translateY(-6px)';
          frame = null;
        });
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------------
     5. Navbar (scroll state + anchor links)
     --------------------------------------------------------------- */
  function initNav() {
    var nav = document.querySelector('.nav');
    if (!nav) return;
    function onScroll() {
      if (window.pageYOffset > 24) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    var toggle = nav.querySelector('.nav__toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';
        if (lenis) { open ? lenis.stop() : lenis.start(); }
      });
      nav.querySelectorAll('.drawer-link').forEach(function (a) {
        a.addEventListener('click', function () {
          nav.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
          if (lenis) lenis.start();
        });
      });
    }

    // Smooth in-page anchors
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href.length < 2) return;
      a.addEventListener('click', function (e) {
        var target = document.querySelector(href);
        if (target) { e.preventDefault(); scrollToTarget(target); }
      });
    });
  }

  /* ---------------------------------------------------------------
     6. Animated counters
     --------------------------------------------------------------- */
  function initCounters() {
    var nums = document.querySelectorAll('[data-count]');
    if (!nums.length) return;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(nums, function (el) {
        el.textContent = el.getAttribute('data-count');
      });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var end = parseFloat(el.getAttribute('data-count'));
        var dur = 1600, start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = end * eased;
          el.textContent = (end % 1 === 0) ? Math.round(val).toLocaleString('en-IN') : val.toFixed(1);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    Array.prototype.forEach.call(nums, function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------
     7. Gallery filter
     --------------------------------------------------------------- */
  function initGallery() {
    var filterWrap = document.querySelector('.gallery-filter');
    if (!filterWrap) return;
    var items = document.querySelectorAll('.gallery__item, .ba[data-cat]');
    filterWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;
      filterWrap.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      var cat = btn.getAttribute('data-filter');
      Array.prototype.forEach.call(items, function (item) {
        var show = cat === 'all' || item.getAttribute('data-cat') === cat;
        item.classList.toggle('is-hidden', !show);
      });
    });
  }

  /* ---------------------------------------------------------------
     8. Contact / booking form -> WhatsApp + inline validation
     --------------------------------------------------------------- */
  function initForm() {
    var form = document.querySelector('[data-booking-form]');
    if (!form) return;
    var phone = form.getAttribute('data-wa-number') || '';

    function setError(field, on) { field.classList.toggle('has-error', on); }

    form.querySelectorAll('input, textarea, select').forEach(function (input) {
      input.addEventListener('blur', function () {
        var field = input.closest('.field');
        if (field && input.required) setError(field, !input.value.trim());
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll('[required]').forEach(function (input) {
        var field = input.closest('.field');
        var ok = !!input.value.trim();
        if (field) setError(field, !ok);
        if (!ok && valid) { input.focus(); valid = false; }
      });
      if (!valid) return;

      var data = {};
      form.querySelectorAll('input, textarea, select').forEach(function (i) {
        if (i.name) data[i.name] = i.value.trim();
      });

      var msg =
        "*New Booking Request — Brillo's Salon*%0A%0A" +
        '👤 Name: ' + (data.name || '-') + '%0A' +
        '📞 Phone: ' + (data.phone || '-') + '%0A' +
        '💇 Service: ' + (data.service || 'Not specified') + '%0A' +
        '📅 Preferred date/time: ' + (data.datetime || 'Flexible') + '%0A' +
        '📝 Notes: ' + (data.message || '-');

      var success = form.querySelector('.form-success');
      if (success) success.classList.add('show');

      var waUrl = 'https://wa.me/' + phone.replace(/[^0-9]/g, '') + '?text=' + msg;
      window.open(waUrl, '_blank', 'noopener');
      form.reset();
    });
  }

  /* ---------------------------------------------------------------
     9. Footer year
     --------------------------------------------------------------- */
  function initYear() {
    var y = document.querySelector('[data-year]');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------------------
     Boot
     --------------------------------------------------------------- */
  function boot() {
    initSmoothScroll();
    initReveals();
    initParallax();
    initTilt();
    initNav();
    initCounters();
    initGallery();
    initForm();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else { boot(); }
})();
