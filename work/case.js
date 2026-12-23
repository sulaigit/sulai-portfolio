// Case-study pages: reveal blocks as they scroll in, and drift the hero's ghost title.
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('motion')) return;
  var items = [].slice.call(document.querySelectorAll('[data-reveal]'));
  function show(el) { el.classList.add('is-in'); }

  if (!('IntersectionObserver' in window)) { items.forEach(show); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
  items.forEach(function (el) { io.observe(el); });

  // Anything already scrolled past (deep links, fast jumps) shows at once.
  function sweep() {
    var h = window.innerHeight;
    items.forEach(function (el) { if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < h) show(el); });
  }
  window.addEventListener('load', sweep);
  window.addEventListener('hashchange', sweep);

  var ghost = document.querySelector('.cs-hero__ghost');
  var ticking = false;
  if (ghost) {
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, window.innerHeight);
        ghost.style.translate = (-y * 0.25) + 'px 0';
        ticking = false;
      });
    }, { passive: true });
  }
})();
