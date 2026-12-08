/* Scroll reveals for msaevan.com.
   Section headings rise out of a mask; ledes, cards, Journey years, logos and travel
   stamps fade up in a short stagger the first time they come into view. Each plays once.
   The character drawings arrive the same way, then breathe slowly (styles in index.html).
   Scrubbed effects (the Recently deck, the hero receding)
   are CSS scroll-driven animations in the stylesheet.
   Content is hidden only after this script runs, so without JS (or with reduced motion)
   the page is complete and still. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var root = document.documentElement;
  // The Recently cards fan out with the scroll instead, where the browser can do that.
  var deck = window.CSS && CSS.supports('animation-timeline: view()') && matchMedia('(min-width: 981px)').matches;

  // [selector, reveal style, stagger step in ms]
  var groups = [
    ['main .s h2', 'rv-h'],
    ['main .s .lede', 'rv'],
    ['.partners .tier > p', 'rv'],
    ['.partners li', 'rv', 30],
    [deck ? null : '.now > .card', 'rv', 70],
    ['.progs > .card', 'rv', 70],
    ['#journey .log li', 'rv-x'],
    ['#experience .groups > *', 'rv', 70],
    ['#recognition .rec > *', 'rv', 70],
    ['#background .props > .card', 'rv', 70],
    ['.stamps li', 'rv-stamp', 70],
    // the character drawings: a small pop, a walk-in for Recently, a wave for Contact
    ['#now .sh .spot', 'rv-walk'],
    ['main .s:not(#now) .sh .spot', 'rv-pop'],
    ['.split .side > .evan', 'rv-pop'],
    ['footer .lunch', 'rv-pop'],
    ['#contact .hi', 'rv-hi'],
    ['.contact .panel', 'rv-grow']
  ];

  var all = [], targets = new Map();
  groups.forEach(function (g) {
    if (!g[0]) return;
    var els = document.querySelectorAll(g[0]);
    var parent = null, i = 0;
    for (var k = 0; k < els.length; k++) {
      var el = els[k];
      // count the stagger within each row of siblings
      if (el.parentNode !== parent) { parent = el.parentNode; i = 0; }
      el.classList.add(g[1]);
      el.style.setProperty('--d', (g[2] ? Math.min(i, 10) * g[2] : 0) + 'ms');
      i++;
      all.push(el);
      // a heading masked by clip-path has no visible area, so watch its parent instead
      var watch = el;
      if (g[1] === 'rv-h') {
        watch = el.parentNode;
        while (getComputedStyle(watch).display === 'contents') watch = watch.parentNode;
      }
      (targets.get(watch) || targets.set(watch, []).get(watch)).push(el);
    }
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      targets.get(e.target).forEach(function (el) { el.classList.add('is-in'); });
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

  root.classList.add('mo');
  targets.forEach(function (els, watch) { io.observe(watch); });

  // card spotlight: track the pointer over the card it is on (mouse only, one card at a time)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var lit = null, px = 0, py = 0, frame = 0;
    var paint = function () {
      frame = 0;
      if (!lit) return;
      var r = lit.getBoundingClientRect();
      lit.style.setProperty('--mx', (px - r.left) + 'px');
      lit.style.setProperty('--my', (py - r.top) + 'px');
    };
    addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.card');
      if (card !== lit) {
        if (lit) { lit.style.removeProperty('--mx'); lit.style.removeProperty('--my'); }
        lit = card;
      }
      px = e.clientX; py = e.clientY;
      if (lit && !frame) frame = requestAnimationFrame(paint);
    }, { passive: true });
  }

  // printing, or jumping straight to an anchor far down, should never leave things hidden
  function showAll() { all.forEach(function (el) { el.classList.add('is-in'); }); }
  addEventListener('beforeprint', showAll);
})();
