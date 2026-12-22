/* Scroll reveals for msaevan.com.
   Section headings rise out of a mask; ledes, cards, Journey years, logos and travel
   stamps fade up in a short stagger the first time they come into view. Each plays once.
   The character drawings sketch themselves in (js/sketch.js).
   The one scrubbed effect (the hero receding) is a CSS scroll-driven animation in the stylesheet.
   Content is hidden only after this script runs, so without JS (or with reduced motion)
   the page is complete and still. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var root = document.documentElement;
  // [selector, reveal style, stagger step in ms]
  var groups = [
    ['main .s h2, .contact h2', 'rv-h'],
    ['main .s .lede', 'rv'],
    ['.partners .tier > p', 'rv'],
    ['.partners li', 'rv', 30],
    ['.now > .card', 'rv', 70],
    ['.progs > .card', 'rv', 70],
    [window.CSS && CSS.supports('animation-timeline: view()') ? null : '#journey .log li', 'rv-x'],  // scroll-linked focus in the stylesheet where supported
    ['#experience .groups > *', 'rv', 70],
    ['#recognition .rec > *', 'rv', 70],
    ['#background .props > .card', 'rv', 70],
    ['.stamps li', 'rv-stamp', 70],
    ['.contact .panel', 'rv-grow']
  ];

  // headings rise word by word: wrap each word (also inside the highlighter) in a mask
  function words(h) {
    var n = 0, walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), list = [], t;
    while ((t = walk.nextNode())) list.push(t);
    list.forEach(function (node) {
      var parts = node.nodeValue.split(/(\s+)/), frag = document.createDocumentFragment();
      parts.forEach(function (w) {
        if (!w) return;
        if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
        var o = document.createElement('span'), i = document.createElement('span');
        o.className = 'wd'; o.style.setProperty('--wi', n++); i.textContent = w; o.appendChild(i); frag.appendChild(o);
      });
      node.parentNode.replaceChild(frag, node);
    });
    h.style.setProperty('--wn', n);
  }

  var all = [], targets = new Map();
  groups.forEach(function (g) {
    if (!g[0]) return;
    var els = document.querySelectorAll(g[0]);
    var parent = null, i = 0;
    for (var k = 0; k < els.length; k++) {
      var el = els[k];
      // count the stagger within each row of siblings
      if (el.parentNode !== parent) { parent = el.parentNode; i = 0; }
      if (g[1] === 'rv-h') words(el);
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

  // printing, or jumping straight to an anchor far down, should never leave things hidden
  function showAll() { all.forEach(function (el) { el.classList.add('is-in'); }); }
  addEventListener('beforeprint', showAll);
})();
