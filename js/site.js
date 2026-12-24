/* msaevan.com: the map story, counters, project peek, world arcs. No dependencies. */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* 1. The map follows the story: each step names the city it lights. */
  var bd=document.querySelector('.bd');
  if(bd&&'IntersectionObserver' in window){
    var cities={};bd.querySelectorAll('.city').forEach(function(c){cities[c.dataset.c]=c});
    var glow=bd.querySelector('.glow');
    var order=[].map.call(document.querySelectorAll('.step[data-c]'),function(s){return s.dataset.c});
    function show(key){
      bd.dataset.s=key;var st=bd.closest('.stage');if(st)st.dataset.s=key;
      var hit=order.indexOf(key);
      Object.keys(cities).forEach(function(k){var c=cities[k],i=order.indexOf(k);c.classList.toggle('on',k===key);c.classList.toggle('seen',hit>-1&&i>-1&&i<hit)});
      var c=cities[key];if(c&&glow){var pt=c.querySelector('.pt');glow.setAttribute('cx',pt.getAttribute('cx'));glow.setAttribute('cy',pt.getAttribute('cy'))}
    }
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)show(e.target.dataset.c)})},{rootMargin:'-45% 0px -45% 0px'});
    document.querySelectorAll('.step[data-c]').forEach(function(s){so.observe(s)});
  }
  /* 2. Numbers count up once, the first time they are seen. The real value is in the HTML. */
  var nums=document.querySelectorAll('[data-n]');
  if(!reduce&&'IntersectionObserver' in window){
    var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,txt=el.textContent,n=+el.dataset.n,suf=txt.replace(/[\d,]/g,''),t0=0,dur=1100;
      function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur),v=Math.round(n*(1-Math.pow(1-k,4)));el.textContent=v.toLocaleString('en-US')+suf;if(k<1)requestAnimationFrame(f);else el.textContent=txt}
      requestAnimationFrame(f)})},{threshold:.6});
    nums.forEach(function(n){co.observe(n)});
  }
  /* 3. Programs: the photo follows the pointer over a row. */
  var peek=document.querySelector('.peek');
  if(peek&&matchMedia('(hover:hover) and (pointer:fine)').matches){
    var img=peek.querySelector('img'),x=0,y=0,tx=0,ty=0,raf=0;
    function loop(){x+=(tx-x)*(reduce?1:.18);y+=(ty-y)*(reduce?1:.18);peek.style.translate=(x+24)+'px '+(y-peek.offsetHeight/2)+'px';raf=(Math.abs(tx-x)+Math.abs(ty-y)>.5)?requestAnimationFrame(loop):0}
    document.querySelectorAll('.row[data-img]').forEach(function(r){
      r.addEventListener('pointerenter',function(e){img.src=r.dataset.img;img.alt='';tx=x=e.clientX;ty=y=e.clientY;loop();peek.classList.add('on')});
      r.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;if(!raf)raf=requestAnimationFrame(loop)});
      r.addEventListener('pointerleave',function(){peek.classList.remove('on')});
    });
  }
  /* 4. World: arcs draw from Dhaka when the map comes into view. */
  var wm=document.querySelector('.wmap');
  if(wm&&'IntersectionObserver' in window){var wo=new IntersectionObserver(function(es){if(es[0].isIntersecting){wm.classList.add('in');wo.disconnect()}},{threshold:.35});wo.observe(wm)}else if(wm)wm.classList.add('in');
})();
