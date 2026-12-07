/* Motion for msaevan.com, illustrated edition.
   One authored entrance for the hero; everything on scroll (reading progress, the Journey rail,
   drawings settling into place) is native CSS scroll-driven animation in the stylesheet.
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
    var p = q('.portrait'), soft = 'power3.out', bounce = 'back.out(1.7)';
    var tl = gsap.timeline({ defaults: { ease: soft, duration: 0.9 } });
    tl.from(q('.hi'), { y: 14, autoAlpha: 0, duration: 0.7 }, 0)
      .from(name.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: 'expo.out' }, 0.1)
      .from(qa('.hero [data-in]:not(.hi):not(.stats)'), { y: 18, autoAlpha: 0, stagger: 0.07 }, 0.35)
      .from(p, { y: 28, autoAlpha: 0, duration: 1 }, 0.15)
      .from(q('.glow', p), { scale: 0.5, autoAlpha: 0, duration: 1.6, ease: 'expo.out' }, 0.2)
           .from(q('.orbits', p), { scale: 0.7, autoAlpha: 0, duration: 1.6, ease: 'expo.out' }, 0.3)
      .from(q('.arch img', p), { scale: 1.1, duration: 1.6, ease: 'expo.out' }, 0.15)
      .from(qa('.doodle', p), { scale: 0, rotate: -40, transformOrigin: '50% 50%', stagger: 0.08, duration: 0.6, ease: bounce }, 0.75)
      .from(q('.badge-42', p), { y: 16, scale: 0.9, autoAlpha: 0, duration: 0.8, ease: bounce }, 0.9)
      .from(qa('.stats > div'), { y: 22, autoAlpha: 0, stagger: 0.07, duration: 0.8 }, 0.55);
    release();
  }
})();
