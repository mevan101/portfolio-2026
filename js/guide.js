/* The guide: a small drawing of Evan walks along the bottom edge of the screen as you scroll,
   past a numbered tick for each chapter. Wide screens with a mouse only (see .guide in the CSS).
   Decorative: hidden from assistive tech, and the page is complete without it. */
(function () {
  if (!matchMedia('(min-width:1000px) and (pointer:fine)').matches) return;
  var chaps = [].slice.call(document.querySelectorAll('.chap'));
  if (!chaps.length) return;

  var g = document.createElement('div');
  g.className = 'guide'; g.setAttribute('aria-hidden', 'true');
  g.innerHTML = '<img class="me" src="illustrations/evan/evan-walk.svg" alt="" width="267" height="450">';
  var ticks = chaps.map(function (c) {
    var t = document.createElement('span');
    t.className = 'tk'; t.textContent = c.querySelector('.cn').textContent;
    g.appendChild(t); return t;
  });
  document.body.appendChild(g);

  var root = document.documentElement, last = scrollY, idle, pos = [];
  function measure() {
    var max = root.scrollHeight - innerHeight;
    pos = chaps.map(function (c) { return Math.min(1, (c.getBoundingClientRect().top + scrollY) / max); });
    ticks.forEach(function (t, i) { t.style.left = (pos[i] * 100) + '%'; });
  }
  function update() {
    var max = root.scrollHeight - innerHeight, p = max > 0 ? scrollY / max : 0;
    g.style.setProperty('--p', p.toFixed(4));
    g.classList.toggle('on', scrollY > innerHeight * 0.6);
    ticks.forEach(function (t, i) { t.classList.toggle('past', p >= pos[i] - 0.002); });
  }
  var raf = 0;
  addEventListener('scroll', function () {
    if (!raf) raf = requestAnimationFrame(function () { raf = 0; update(); });
    g.classList.add('walking');
    g.classList.toggle('back', scrollY < last);
    last = scrollY;
    clearTimeout(idle); idle = setTimeout(function () { g.classList.remove('walking'); }, 160);
  }, { passive: true });
  addEventListener('resize', function () { measure(); update(); });
  addEventListener('load', function () { measure(); update(); });
  measure(); update();
})();
