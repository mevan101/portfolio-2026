/* Motion for msaevan.com.
   The hero entrance is plain CSS (see "hero entrance" in index.html), so nothing waits on this file.
   This adds the reading-progress line under the header and counts the four headline numbers
   up to their real values. Without JS, or with reduced motion, the page is static and complete. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* reading progress along the header (animated by a CSS scroll timeline) */
  var bar = document.querySelector('.bar');
  if (bar) { var fx = document.createElement('i'); fx.className = 'fx'; fx.setAttribute('aria-hidden', 'true'); bar.appendChild(fx); }

  /* "7,000+" keeps its comma and plus; the real value is restored at the end whatever happens */
  var out = function (t) { return 1 - Math.pow(1 - t, 3); };
  [].forEach.call(document.querySelectorAll('.stats dd'), function (dd, i) {
    var text = dd.textContent.trim(), m = text.match(/^([\d,]+)(.*)$/);
    if (!m) return;
    var end = +m[1].replace(/,/g, ''), tail = m[2], start = null, delay = 450 + i * 50, dur = 1400;
    dd.textContent = '0' + tail;
    requestAnimationFrame(function step(now) {
      if (start === null) start = now + delay;
      var t = Math.min(1, Math.max(0, (now - start) / dur));
      dd.textContent = t < 1 ? Math.round(end * out(t)).toLocaleString('en-US') + tail : text;
      if (t < 1) requestAnimationFrame(step);
    });
  });
})();
