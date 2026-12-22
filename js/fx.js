/* Pointer and loop effects for msaevan.com (no libraries).
   - Cards carry a soft light that follows the pointer.
   - The hero portrait tilts a little toward the pointer; primary buttons lean toward it.
   - The partner band and the contact band loop seamlessly (their copies are hidden from assistive tech).
   Pointer effects run only with a fine pointer; movement is skipped for reduced motion. */
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var raf = function (fn) { var q = false, a; return function (e) { a = e; if (q) return; q = true; requestAnimationFrame(function () { q = false; fn(a); }); }; };

  if (fine) {
    /* light on cards */
    document.addEventListener('pointermove', raf(function (e) {
      var c = e.target.closest && e.target.closest('.card');
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      c.classList.add('lit');
    }), { passive: true });
    document.addEventListener('pointerout', function (e) {
      var c = e.target.closest && e.target.closest('.card');
      if (c && !c.contains(e.relatedTarget)) c.classList.remove('lit');
    });

    if (!still) {
      /* hero tilt */
      var hero = document.querySelector('.hero'), pic = document.querySelector('.portrait');
      if (hero && pic) {
        hero.addEventListener('pointermove', raf(function (e) {
          var r = pic.getBoundingClientRect(), x = (e.clientX - (r.left + r.width / 2)) / innerWidth, y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
          pic.style.setProperty('--rx', (x * 10).toFixed(2) + 'deg');
          pic.style.setProperty('--ry', (-y * 8).toFixed(2) + 'deg');
        }), { passive: true });
        hero.addEventListener('pointerleave', function () { pic.style.setProperty('--rx', '0deg'); pic.style.setProperty('--ry', '0deg'); });
      }
      /* magnetic buttons */
      [].forEach.call(document.querySelectorAll('.btn.go, .pill'), function (b) {
        b.addEventListener('pointermove', raf(function (e) {
          var r = b.getBoundingClientRect(), x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
          b.style.setProperty('--tx', Math.max(-7, Math.min(7, x * .22)).toFixed(1) + 'px');
          b.style.setProperty('--ty', Math.max(-5, Math.min(5, y * .3)).toFixed(1) + 'px');
        }));
        b.addEventListener('pointerleave', function () { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); });
      });
    }
  }

  if (still) return;
  /* seamless loops: repeat the content until half the track covers its window, then double it */
  function loop(track, box, mark) {
    if (!track || !box) return;
    var kids = [].slice.call(track.children), w = track.scrollWidth || 1, n = Math.max(1, Math.ceil(box.clientWidth / w));
    for (var k = 1; k < n * 2; k++) kids.forEach(function (el) {
      var c = el.cloneNode(true); c.setAttribute('aria-hidden', 'true');
      [].forEach.call(c.querySelectorAll('img'), function (i) { i.alt = ''; });
      track.appendChild(c);
    });
    track.classList.add(mark);
  }
  loop(document.querySelector('.partners .t2'), document.querySelector('.partners .rail'), 'mq');
  [].forEach.call(document.querySelectorAll('.band'), function (b) { loop(b.querySelector('p'), b, 'dup'); });
})();
