/* The character drawings (illustrations/evan/, drawn in Figma).
   Journey: shows the drawing for the year being read, with its place as a caption;
   scenes slide in from the direction you're scrolling.
   Recognition: the hop plays once when it scrolls into view.
   Everything else is CSS. Without this file the 2020 drawing stays in Journey. */
(function () {
  if (!('IntersectionObserver' in window)) return;

  var scene = document.querySelector('[data-evan="journey"]');
  if (scene) {
    var frames = scene.querySelectorAll('.frames .evan');
    var yr = scene.querySelector('.cap b');
    var pl = scene.querySelector('.cap span');
    var byYear = {};
    for (var i = 0; i < frames.length; i++) byYear[frames[i].getAttribute('data-y')] = frames[i];
    var current = frames[0];
    var moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;

    var show = function (li) {
      var y = li.querySelector('.yr').textContent.trim();
      var next = byYear[y];
      if (!next || next === current) return;
      // the next scene slides in from the side you're heading toward
      if (moving) {
        var d = +y > +current.getAttribute('data-y') ? 1 : -1;
        next.style.transition = 'none';
        next.style.translate = (d * 28) + 'px 0';
        void next.offsetWidth;
        next.style.transition = next.style.translate = '';
        current.style.translate = (-d * 28) + 'px 0';
      }
      next.style.translate = '';
      current.classList.remove('on');
      next.classList.add('on');
      current = next;
      if (yr) yr.textContent = y;
      var p = li.querySelector('.pl');
      if (pl && p) pl.textContent = p.textContent;
    };

    var io = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) if (entries[j].isIntersecting) show(entries[j].target);
    }, { rootMargin: '-40% 0px -59% 0px' });
    var items = document.querySelectorAll('#journey .log li');
    for (var k = 0; k < items.length; k++) io.observe(items[k]);
  }

  var hop = document.querySelector('#recognition .spot');
  if (hop) {
    var once = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { hop.classList.add('go'); once.disconnect(); }
    }, { threshold: 0.6 });
    once.observe(hop);
  }
})();
