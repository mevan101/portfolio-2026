/* The character drawings, sketched in.
   Each <img class="evan"> is swapped for its own SVG shortly before it scrolls into view, so the
   stylesheet can colour it with the page's ink and paper (light and dark alike). With motion allowed,
   the lines then draw themselves in order and the ink fills settle in after them.
   If anything fails the <img> simply stays, and the stylesheet still recolours it for dark mode.
   window.sketchRedraw(el) replays a drawing; js/evan.js uses it when Journey changes year. */
(function () {
  if (!('IntersectionObserver' in window) || !window.fetch || !window.DOMParser) return;
  var motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cache = {};
  var get = function (src) {
    return cache[src] || (cache[src] = fetch(src).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }));
  };

  // spread: how long the strokes take to start, from the first to the last
  var prep = function (svg, spread) {
    var paths = svg.querySelectorAll('path'), n = paths.length;
    for (var i = 0; i < n; i++) {
      var p = paths[i], len = 0;
      if (p.getAttribute('stroke')) { try { len = Math.ceil(p.getTotalLength()) + 2; } catch (e) {} }
      p.style.setProperty('--l', len);
      p.style.setProperty('--t', Math.min(0.8, Math.max(0.28, len / 650)).toFixed(2) + 's');
      p.style.setProperty('--d', (i / n * spread).toFixed(3) + 's');
    }
  };

  var redraw = function (svg) {
    if (!motion || !svg || svg.tagName.toLowerCase() !== 'svg') return;
    svg.classList.remove('drawn');
    svg.getBoundingClientRect();
    requestAnimationFrame(function () { requestAnimationFrame(function () { svg.classList.add('drawn'); }); });
  };
  window.sketchRedraw = redraw;

  var draw = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      draw.unobserve(e.target);
      redraw(e.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.25 });

  var swap = function (img) {
    if (motion) img.classList.add('wait');
    get(img.currentSrc || img.src).then(function (text) {
      var svg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
      if (!svg || svg.nodeName.toLowerCase() !== 'svg') throw new Error('not svg');
      svg = document.importNode(svg, true);
      ['class', 'width', 'height', 'data-y'].forEach(function (a) {
        if (img.hasAttribute(a)) svg.setAttribute(a, img.getAttribute(a));
      });
      svg.classList.remove('wait');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      img.replaceWith(svg);
      if (!motion) return;
      svg.classList.add('sk');
      var frame = svg.closest('.frames');
      prep(svg, frame ? 0.55 : 1.1);
      // Journey frames: the one showing draws now; the others draw when their year comes up
      if (frame) { if (svg.classList.contains('on')) redraw(svg); else svg.classList.add('drawn'); }
      else draw.observe(svg);
    }).catch(function () { img.classList.remove('wait'); });
  };

  var near = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      near.unobserve(e.target);
      // a Journey frame brings its siblings along, so a year change never waits on the network
      var fr = e.target.closest('.frames');
      if (fr) fr.querySelectorAll('img.evan').forEach(function (i) { near.unobserve(i); swap(i); });
      else swap(e.target);
    });
  }, { rootMargin: '600px 0px' });
  document.querySelectorAll('img.evan').forEach(function (img) { near.observe(img); });

  // mouse only: pointing at a drawing sketches it again (not more often than every 2.6s)
  if (motion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var busy = new WeakMap();
    document.addEventListener('pointerover', function (e) {
      var svg = e.target.closest && e.target.closest('.sh .spot svg.evan, .split .side > svg.evan, footer svg.lunch');
      if (!svg || busy.get(svg)) return;
      busy.set(svg, true);
      redraw(svg);
      setTimeout(function () { busy.delete(svg); }, 2600);
    });
  }
})();
