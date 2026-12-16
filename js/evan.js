/* The character drawings (illustrations/evan/, drawn in Figma).
   Journey: shows the drawing for the year being read, with its place as a caption;
   each new scene sketches itself in (js/sketch.js).
   Without this file the 2020 drawing stays in Journey. */
(function () {
  if (!('IntersectionObserver' in window)) return;

  var scene = document.querySelector('[data-evan="journey"]');
  if (scene) {
    // js/sketch.js may swap these <img>s for inline SVGs, so look them up fresh each time
    var frame = function (y) { return scene.querySelector('.frames .evan[data-y="' + y + '"]'); };
    var yr = scene.querySelector('.cap b');
    var pl = scene.querySelector('.cap span');
    var shown = scene.querySelector('.frames .evan.on').getAttribute('data-y');

    var show = function (li) {
      var y = li.querySelector('.yr').textContent.trim();
      var next = frame(y), current = frame(shown);
      if (!next || y === shown) return;
      if (current) current.classList.remove('on');
      next.classList.add('on');
      if (window.sketchRedraw) window.sketchRedraw(next);
      shown = y;
      if (yr) yr.textContent = y;
      var p = li.querySelector('.pl');
      if (pl && p) pl.textContent = p.textContent;
    };

    // the year being read is the last one whose top has passed 40% of the screen;
    // checked on every scroll frame, so jumps (links, Page Down) land on the right year too
    var items = document.querySelectorAll('#journey .log li'), queued = false;
    var pick = function () {
      queued = false;
      var line = innerHeight * 0.4, at = items[0];
      for (var k = 0; k < items.length; k++) if (items[k].getBoundingClientRect().top <= line) at = items[k];
      show(at);
    };
    var queue = function () { if (!queued) { queued = true; requestAnimationFrame(pick); } };
    // only listen while Journey is on screen
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { addEventListener('scroll', queue, { passive: true }); queue(); }
      else removeEventListener('scroll', queue);
    }).observe(document.getElementById('journey'));
  }

})();
