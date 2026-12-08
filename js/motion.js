/* Motion for msaevan.com.
   One authored entrance for the hero; everything on scroll (reading progress, photos opening up,
   the Journey rail) is native CSS scroll-driven animation in the stylesheet.
   Without JS, or with reduced motion, the page is static and complete. */
(function () {
  var r = document.documentElement;
  function q(s, c) { return (c || document).querySelector(s); }
  function qa(s, c) { return [].slice.call((c || document).querySelectorAll(s)); }
  function release() { r.classList.remove('pre'); }
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !window.gsap || !window.SplitText) { release(); return; }
  gsap.registerPlugin(SplitText);

  /* reading progress along the header (animated by a CSS scroll timeline) */
  var bar = q('.bar'), fx = document.createElement('i');
  fx.className = 'fx'; fx.setAttribute('aria-hidden', 'true'); bar.appendChild(fx);

  var fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([fonts, new Promise(function (res) { setTimeout(res, 800); })]).then(intro);

  function intro() {
    var name = SplitText.create(q('#h-name').children, { type: 'lines', mask: 'lines', linesClass: 'ln', aria: 'auto' });
    var p = q('.portrait');
    var tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });
    tl.from(name.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: 'expo.out' }, 0)
      .from(qa('.hero [data-in]:not(.stats)'), { y: 16, autoAlpha: 0, stagger: 0.07 }, 0.3)
      .from(p, { y: 24, autoAlpha: 0, duration: 1 }, 0.15)
      .from(q('.arch img', p), { scale: 1.08, duration: 1.6, ease: 'expo.out' }, 0.15)
      .from(qa('.stats > div'), { y: 16, autoAlpha: 0, stagger: 0.06, duration: 0.8 }, 0.5);
    /* the headline numbers count up to their real values ("7,000+" keeps its comma and plus) */
    qa('.stats dd').forEach(function (dd, i) {
      var m = dd.textContent.trim().match(/^([\d,]+)(.*)$/);
      if (!m) return;
      var end = +m[1].replace(/,/g, ''), o = { v: 0 }, tail = m[2];
      tl.to(o, { v: end, duration: 1.5, ease: 'power2.out', onUpdate: function () {
        dd.textContent = Math.round(o.v).toLocaleString('en-US') + tail;
      } }, 0.55 + i * 0.06);
    });
    release();
  }
})();
