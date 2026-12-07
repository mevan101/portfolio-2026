/* Evan, the site's little character: an original Notion-style line drawing (dark wavy hair,
   stubble, white tee, navy shorts, sneakers), rigged at hips, knees, shoulders and elbows.
   Scenes: [data-buddy="journey"] walks through the years as you scroll the Journey,
   [data-buddy="contact"] waves and jumps, [data-buddy="lost"] looks around on the 404 page.
   Purely decorative (aria-hidden); with reduced motion it stands still. */
(function () {
  var S = 'stroke="var(--bl)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  var T = 'stroke="var(--bl)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  var F = 'fill="var(--bf)"', H = 'fill="var(--bh)"', A = 'fill="var(--ba)"', N = 'fill="none"';

  function leg(cls, x) {
    return '<g transform="translate(' + x + ' 152)"><g class="th ' + cls + '">' +
      '<path d="M-6.5 28 L6.5 28 L6 46 L-6 46 Z" ' + F + '/>' +
      '<path d="M-6.5 30 L-6 46 M6.5 30 L6 46" ' + N + ' ' + S + '/>' +
      '<g transform="translate(0 45)"><g class="kn">' +
        '<circle r="5.6" ' + F + '/>' +
        '<path d="M-6 -1 L6 -1 L5 30 L-5 30 Z" ' + F + '/>' +
        '<path d="M-6 0 L-5 28 M6 0 L5 28" ' + N + ' ' + S + '/>' +
        '<path d="M-5.6 26 L5.6 26 L5.6 33 L-5.6 33 Z" ' + H + ' ' + S + '/>' +
        '<path d="M-8 33 L7 33 C15 33 20 36 20 41 L-9 41 C-10 38 -10 35 -8 33 Z" ' + F + ' ' + S + '/>' +
        '<path d="M2 33.5 L4.5 36.5 M6.5 33.5 L9 35.8" ' + N + ' ' + T + '/>' +
      '</g></g>' +
      '<path d="M-13 -6 L13 -6 L12.5 30 Q0 34.5 -12.5 30 Z" ' + H + ' ' + S + '/>' +
    '</g></g>';
  }
  function arm(cls, x) {
    return '<g transform="translate(' + x + ' 96)"><g class="ua ' + cls + '">' +
      '<path d="M-5.5 15 L5.5 15 L5 31 L-5 31 Z" ' + F + '/>' +
      '<path d="M-5.5 16 L-5 31 M5.5 16 L5 31" ' + N + ' ' + S + '/>' +
      '<g transform="translate(0 31)"><g class="fa">' +
        '<circle r="4.6" ' + F + '/>' +
        '<path d="M-4.5 -1 L4.5 -1 L4 22 L-4 22 Z" ' + F + '/>' +
        '<path d="M-4.5 0 L-4 21 M4.5 0 L4 21" ' + N + ' ' + S + '/>' +
        '<circle cy="26" r="5.6" ' + F + ' ' + S + '/>' +
      '</g></g>' +
      '<path d="M-10.5 -3 C-4 -8 7 -8 11.5 -2 L10 18 L-9 18 Z" ' + F + ' ' + S + '/>' +
    '</g></g>';
  }
  function rig() {
    return '<g class="rig">' +
      arm('bk', 91) + leg('bk', 97) +
      '<path d="M99.5 76 L108.5 76 L108.5 92 L99.5 92 Z" ' + F + '/>' +
      '<path d="M99.5 78 L99.5 90 M108.5 79 L108.5 89" ' + N + ' ' + S + '/>' +
      '<path d="M83 93 C92 86 116 86 125 92 L127 150 C112 154 96 154 81 150 Z" ' + F + ' ' + S + '/>' +
      '<path d="M97.5 88.5 C101 93.5 107 93.5 110.5 88.5" ' + N + ' ' + T + '/>' +
      '<path d="M81 145 C96 149 112 149 127 145 L127.5 159 L80.5 159 Z" ' + H + ' ' + S + '/>' +
      leg('fr', 111) +
      '<g class="hd">' +
        '<path d="M94 40 C102 33 117 35 121 46 C122 50 122 52 123 54 L127.5 60 C128 62 125.5 63.5 122.5 63.5 C122.5 67 121.5 70 119.5 72.5 C117 77.5 112 80.5 106 80.5 C97 80.5 89 73.5 87 64 C85 55 87 46 94 40 Z" ' + F + ' ' + S + '/>' +
        '<path d="M86.5 65 C77.5 59 77 44 85.5 37 C85.5 28.5 96 23.5 103 27 C108 21.5 118.5 23.5 120.5 30 C127 30 130 37.5 125.5 42.5 C127.5 47 123 50.5 119 48.5 C116 51.5 111.5 49.5 109.5 52 C106 50 102 52.5 102 57 C100 61 98.5 62 97 66.5 C93.5 70.5 89.5 69.5 86.5 65 Z" ' + H + ' ' + S + '/>' +
        '<path d="M100 58.5 C95.5 57.5 95 64.5 99.5 66.5" ' + F + ' ' + S + '/>' +
        '<path class="eye" d="M110 57.5 Q113.5 54 117 57.5" ' + N + ' ' + S + '/>' +
        '<path d="M114 70 Q118 73 121.5 69" ' + N + ' ' + S + '/>' +
        '<g fill="var(--bl)"><circle cx="103.5" cy="74.5" r=".95"/><circle cx="107" cy="77.3" r=".95"/><circle cx="111" cy="77" r=".95"/><circle cx="114.5" cy="75.2" r=".95"/><circle cx="106.5" cy="72.6" r=".9"/><circle cx="110.5" cy="74" r=".9"/></g>' +
      '</g>' +
      arm('fr', 117) +
    '</g>';
  }

  /* scenery for the Journey walk, one vignette per year, 280 units apart, ground at y=239.5 */
  function win(x, y, w, h) { return '<path d="M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'Z" ' + F + ' ' + T + '/>'; }
  function scenery() {
    var g = '';
    // 2020 Pirganj: tin-roof home and a tree
    g += '<g transform="translate(0 0)">' +
      '<path d="M44 239.5 V184 H122 V239.5" ' + F + ' ' + S + '/>' +
      '<path d="M32 186 L83 150 L134 186 Z" ' + A + ' ' + S + '/>' +
      '<path d="M48 175 L118 175 M58 166 L108 166" ' + N + ' ' + T + '/>' +
      '<path d="M73 239.5 V209 H92 V239.5" ' + F + ' ' + S + '/>' + win(100, 198, 14, 14) +
      '<path d="M107 198 V212 M100 205 H114" ' + N + ' ' + T + '/>' +
      '<path d="M199 239.5 C200 222 199 208 201 196" ' + N + ' ' + S + '/>' +
      '<path d="M201 200 C172 204 166 176 182 166 C180 146 206 138 216 152 C236 150 242 176 228 186 C230 200 214 206 201 200 Z" ' + F + ' ' + S + '/>' +
      '<path d="M190 176 C194 172 199 174 199 179 M211 166 C216 164 220 168 218 172" ' + N + ' ' + T + '/>' +
      '<path d="M150 112 q5 -6 10 0 q5 -6 10 0 M176 98 q4 -5 8 0 q4 -5 8 0" ' + N + ' ' + T + '/></g>';
    // 2021 college
    g += '<g transform="translate(280 0)">' +
      '<path d="M34 239.5 V178 H186 V239.5" ' + F + ' ' + S + '/>' +
      '<path d="M24 180 L110 140 L196 180 Z" ' + F + ' ' + S + '/>' +
      '<circle cx="110" cy="164" r="7" ' + A + ' ' + T + '/>' +
      '<path d="M54 186 V232 M78 186 V232 M102 186 V232 M118 186 V232 M142 186 V232 M166 186 V232 M28 239.5 H192" ' + N + ' ' + S + '/>' +
      '<path d="M228 239.5 V128" ' + N + ' ' + S + '/><path d="M228 130 C240 126 250 136 264 131 L264 152 C250 157 240 147 228 151 Z" ' + A + ' ' + S + '/></g>';
    // 2022 Dhaka
    var w = '';
    for (var r = 0; r < 5; r++) for (var c = 0; c < 3; c++) w += win(30 + c * 16, 132 + r * 20, 8, 10);
    for (r = 0; r < 4; r++) for (c = 0; c < 2; c++) w += win(166 + c * 18, 116 + r * 26, 9, 12);
    g += '<g transform="translate(560 0)">' +
      '<path d="M22 239.5 V120 H82 V239.5" ' + F + ' ' + S + '/>' +
      '<path d="M94 239.5 V158 H146 V239.5" ' + A + ' ' + S + '/>' +
      '<path d="M156 239.5 V104 H212 V239.5 M184 104 V84 M184 84 l0 0" ' + F + ' ' + S + '/>' +
      '<path d="M104 172 H136 M104 186 H136 M104 200 H136 M104 214 H136" ' + N + ' ' + T + '/>' + w +
      '<path d="M226 239.5 V176 H262 V239.5" ' + F + ' ' + S + '/>' + '</g>';
    // 2023 community: a meetup under bunting
    g += '<g transform="translate(840 0)">' +
      '<path d="M30 128 Q140 150 250 128" ' + N + ' ' + T + '/>' +
      '<path d="M48 132 l8 18 l8 -15 Z M92 139 l8 18 l8 -16 Z M136 141 l8 18 l8 -18 Z M180 139 l8 17 l8 -18 Z M222 133 l8 16 l8 -18 Z" ' + A + ' ' + T + '/>' +
      '<path d="M50 204 H230 V211 H50 Z" ' + F + ' ' + S + '/><path d="M62 211 V239.5 M218 211 V239.5" ' + N + ' ' + S + '/>' +
      '<path d="M82 204 L88 178 H124 L120 204 Z" ' + F + ' ' + S + '/><path d="M150 204 L156 178 H192 L188 204 Z" ' + F + ' ' + S + '/>' +
      '<circle cx="104" cy="191" r="4" ' + A + '/><circle cx="172" cy="191" r="4" ' + A + '/>' +
      '<path d="M140 104 c0 -12 26 -12 26 0 c0 9 -10 10 -14 10 l-6 7 l1 -7 c-4 -1 -7 -4 -7 -10 Z" ' + F + ' ' + T + '/>' +
      '<path d="M147 103 h12 M147 108 h8" ' + N + ' ' + T + '/></g>';
    // 2024 the flight
    g += '<g transform="translate(1120 0)">' +
      '<path d="M30 200 C20 200 18 186 30 184 C30 170 50 168 56 178 C62 168 80 172 78 186 C88 186 88 200 78 200 Z" ' + F + ' ' + S + '/>' +
      '<path d="M170 160 C162 160 160 150 170 148 C170 138 186 136 190 144 C196 136 210 140 208 150 C216 150 216 160 208 160 Z" ' + F + ' ' + S + '/>' +
      '<path d="M8 128 C40 120 70 116 100 110" ' + N + ' ' + T + ' stroke-dasharray="2 7"/>' +
      '<path d="M104 112 C140 98 186 92 214 98 C222 100 222 108 214 110 L118 118 C110 119 104 117 104 112 Z" ' + F + ' ' + S + '/>' +
      '<path d="M156 104 L132 78 L144 78 L176 103 Z M124 114 L112 132 L122 132 L142 113 Z M106 111 L100 96 L108 96 L116 109 Z" ' + A + ' ' + S + '/>' +
      '<g fill="var(--bl)"><circle cx="178" cy="102" r="1.6"/><circle cx="188" cy="101" r="1.6"/><circle cx="198" cy="101" r="1.6"/></g></g>';
    // 2025 Iowa: barn, silo, corn, snow
    g += '<g transform="translate(1400 0)">' +
      '<path d="M36 239.5 V182 L64 152 H132 L160 182 V239.5" fill="var(--bp)" ' + S + '/>' +
      '<path d="M78 239.5 V198 H118 V239.5 M78 198 L118 239.5 M118 198 L78 239.5" ' + N + ' ' + S + '/>' +
      win(90, 166, 16, 14) +
      '<path d="M176 239.5 V146 C176 128 208 128 208 146 V239.5" ' + F + ' ' + S + '/>' +
      '<path d="M176 168 H208 M176 192 H208 M176 216 H208" ' + N + ' ' + T + '/>' +
      '<path d="M232 239.5 C233 214 234 196 236 176 M236 206 C226 204 222 196 220 190 M234 192 C244 190 248 182 250 176 M256 239.5 C256 220 258 204 260 188 M258 214 C266 212 270 204 272 198" ' + N + ' ' + S + '/>' +
      '<path d="M40 110 l0 10 M35 115 l10 0 M120 96 l0 8 M116 100 l8 0 M210 104 l0 10 M205 109 l10 0" ' + N + ' ' + T + '/></g>';
    // 2026 hack day
    g += '<g transform="translate(1680 0)">' +
      '<path d="M212 114 H262 V228 H212 Z" ' + A + ' ' + S + '/>' +
      '<path d="M208 110 H266 M208 232 H266 M237 232 V239.5 M222 239.5 H252" ' + N + ' ' + S + '/>' +
      '<path d="M222 132 H252 M222 144 H246 M222 200 H252 M222 210 H242" ' + N + ' ' + T + '/>' +
      '<path d="M225 172 C230 160 244 160 249 172 M229 172 C232 165 242 165 245 172 M237 156 V164" ' + N + ' ' + T + '/>' +
      '<path d="M30 200 H190 V207 H30 Z" ' + F + ' ' + S + '/><path d="M42 207 V239.5 M178 207 V239.5" ' + N + ' ' + S + '/>' +
      '<path d="M56 200 L62 172 H100 L96 200 Z" ' + F + ' ' + S + '/><path d="M118 200 L124 172 H162 L158 200 Z" ' + F + ' ' + S + '/>' +
      '<path d="M70 186 l6 -5 l-6 -5 M84 186 h8" ' + N + ' ' + T + '/><circle cx="141" cy="186" r="4" ' + A + '/>' +
      '<path d="M150 108 h22 v8 c0 10 -6 16 -11 16 c-5 0 -11 -6 -11 -16 Z M161 132 v8 M154 142 h14" ' + A + ' ' + S + '/>' +
      '<path d="M150 112 c-8 0 -8 10 1 11 M172 112 c8 0 8 10 -1 11" ' + N + ' ' + T + '/></g>';
    return g + '<path d="M-200 239.5 H2200" ' + N + ' ' + S + '/>';
  }

  function svg(vb, inner, cls) {
    return '<svg class="bsv ' + (cls || '') + '" viewBox="' + vb + '" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }

  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-buddy]').forEach(function (el) {
    var kind = el.getAttribute('data-buddy');
    if (kind === 'journey') journey(el);
    else if (kind === 'contact') contact(el);
    else if (kind === 'lost') lost(el);
  });

  function journey(el) {
    el.innerHTML = svg('0 16 400 234', '<g class="strip">' + scenery() + '</g><g transform="translate(-8 0)">' + rig() + '</g>', 'walker') +
      '<p class="cap" aria-hidden="true"><b></b> <span></span></p>';
    var s = el.querySelector('svg'), strip = el.querySelector('.strip'), cap = el.querySelector('.cap');
    var items = [].slice.call(document.querySelectorAll('#journey .log li'));
    if (!items.length) return;
    var last = -1, idle, ticking = false, lastY = scrollY;
    function place() {
      ticking = false;
      var y = scrollY + innerHeight * 0.5, c = items.map(function (li) { var b = li.getBoundingClientRect(); return b.top + scrollY + b.height / 2; });
      var p = 0;
      if (y >= c[c.length - 1]) p = c.length - 1;
      else if (y > c[0]) for (var i = 0; i < c.length - 1; i++) if (y < c[i + 1]) { p = i + (y - c[i]) / (c[i + 1] - c[i]); break; }
      strip.setAttribute('transform', 'translate(' + (140 - 280 * p).toFixed(1) + ' 0)');
      var k = Math.round(p);
      if (k !== last) {
        last = k;
        cap.querySelector('b').textContent = items[k].querySelector('.yr').textContent;
        cap.querySelector('span').textContent = items[k].querySelector('.pl').textContent;
      }
    }
    function onScroll() {
      var dy = scrollY - lastY; lastY = scrollY;
      if (!still && dy) {
        s.classList.add('walking'); s.classList.toggle('back', dy < 0);
        clearTimeout(idle); idle = setTimeout(function () { s.classList.remove('walking'); }, 180);
      }
      if (!ticking) { ticking = true; requestAnimationFrame(place); }
    }
    var on = false;
    new IntersectionObserver(function (es) {
      var v = es[0].isIntersecting;
      if (v && !on) { addEventListener('scroll', onScroll, { passive: true }); on = true; place(); }
      else if (!v && on) { removeEventListener('scroll', onScroll); on = false; s.classList.remove('walking'); }
    }, { rootMargin: '100px 0px' }).observe(document.getElementById('journey'));
    place();
  }

  function contact(el) {
    var extra =
      '<path d="M-40 239.5 H260" fill="none" ' + S + '/>' +
      '<path d="M160 214 h44 v25.5 h-44 Z" ' + F + ' ' + S + '/><path d="M160 214 l22 15 l22 -15" ' + N + ' ' + S + '/>' +
      '<path d="M150 120 C170 96 196 104 190 122 C186 136 164 130 176 112 C186 98 210 92 226 96" ' + N + ' ' + T + ' stroke-dasharray="2 7"/>' +
      '<path d="M226 88 L258 92 L232 108 L234 98 Z" ' + F + ' ' + S + '/><path d="M234 98 L258 92" ' + N + ' ' + T + '/>';
    el.innerHTML = svg('-50 -46 340 296', extra + '<g transform="translate(14 0)">' + rig() + '</g>', 'waver');
    var s = el.querySelector('svg');
    if (still) return;
    function jump() {
      if (s.classList.contains('jump')) return;
      s.classList.add('jump');
      setTimeout(function () { s.classList.remove('jump'); }, 1150);
    }
    el.addEventListener('click', jump);
    var go = document.querySelector('.panel .btn.go');
    if (go) { go.addEventListener('mouseenter', jump); go.addEventListener('focus', jump); }
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) setTimeout(jump, 450); }, { threshold: 0.6 }).observe(el);
  }

  function lost(el) {
    var q = '<path d="M170 50 c0 -14 22 -14 22 0 c0 9 -11 9 -11 18 M181 78 v.5" fill="none" ' + S + '/>' +
      '<path d="M-40 239.5 H260" fill="none" ' + S + '/>';
    el.innerHTML = svg('-40 8 300 240', q + '<g transform="translate(10 0)">' + rig() + '</g>', 'lost');
  }
})();
