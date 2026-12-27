/* Nines Media: pink light effects for page headers.
   Finds the page's header (hero), and if it has no photo or video of its own, adds:
   drifting pink glow orbs, floating outline shapes, and a canvas network of
   pink nodes with light pulses travelling between them (reacts to the pointer).
   Works on light and dark headers; respects reduced motion; pauses off screen. */
(function () {
  if (window.__nmHeroFx) return; window.__nmHeroFx = 1;
  var SEL = '.article-hero, header.hero, section.hero, .static-hero, .page-hero, [data-hero-fx]';

  function findHero() {
    var h = document.querySelector('[data-hero-fx]') || document.querySelector(SEL);
    if (!h) {
      var h1 = document.querySelector('main h1, h1');
      if (h1) h = h1.closest('section, header');
      if (h && (h.tagName === 'HEADER' && h.querySelector('nav'))) h = null; // site header, not a hero
    }
    return h;
  }

  function lum(c) {
    var m = c.match(/\d+(\.\d+)?/g); if (!m) return 1;
    if (m.length > 3 && +m[3] === 0) return null;
    return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255;
  }
  function bgLum(el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) {
      var l = lum(getComputedStyle(e).backgroundColor); if (l !== null) return l;
    }
    return 1;
  }

  function run() {
    var hero = findHero(); if (!hero || hero.hasAttribute('data-no-hero-fx')) return;
    var cs = getComputedStyle(hero);
    if (cs.backgroundImage !== 'none' && !/gradient/.test(cs.backgroundImage)) return;
    if (hero.querySelector(':scope > video, :scope > canvas, :scope > picture, :scope > img, .nm-globe')) return;

    var dark = bgLum(hero) < 0.45;
    hero.classList.add('nm-fx', dark ? 'nm-fx-dark' : 'nm-fx-light');
    if (cs.position === 'static') hero.style.position = 'relative';

    var css = document.createElement('style');
    css.textContent =
      '.nm-fx{overflow:hidden;isolation:isolate}' +
      '.nm-fx>*:not(.nm-fx-layer){position:relative;z-index:2}' +
      '.nm-fx-layer{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}' +
      '.nm-fx-orbs i{position:absolute;border-radius:50%;filter:blur(70px);will-change:transform;animation:nmDrift 22s ease-in-out infinite alternate}' +
      '.nm-fx-orbs i:nth-child(1){width:38vw;height:38vw;max-width:560px;max-height:560px;right:-8vw;top:-14vw;background:#FF2D6B}' +
      '.nm-fx-orbs i:nth-child(2){width:26vw;height:26vw;max-width:400px;max-height:400px;right:22%;bottom:-12vw;background:#c41f8f;animation-delay:-7s;animation-duration:26s}' +
      '.nm-fx-orbs i:nth-child(3){width:20vw;height:20vw;max-width:300px;max-height:300px;left:-6vw;bottom:-6vw;background:#ff6a3d;animation-delay:-13s}' +
      '.nm-fx-orbs i:nth-child(4){width:14vw;height:14vw;max-width:220px;max-height:220px;right:8%;top:45%;background:#FF2D6B;animation-delay:-3s;animation-duration:18s}' +
      '.nm-fx-light .nm-fx-orbs i{opacity:.12}.nm-fx-light .nm-fx-orbs i:nth-child(3){opacity:.06}' +
      '.nm-fx-dark .nm-fx-orbs i{opacity:.28}.nm-fx-dark .nm-fx-orbs i:nth-child(3){opacity:.14}' +
      '@keyframes nmDrift{0%{transform:translate(0,0) scale(1)}50%{transform:translate(-6vw,4vw) scale(1.15)}100%{transform:translate(4vw,-3vw) scale(.92)}}' +
      '.nm-fx-shapes b{position:absolute;bottom:-60px;display:block;border:1px solid #FF2D6B;opacity:0;animation:nmRise linear infinite}' +
      '.nm-fx-shapes b.r{border-radius:50%}.nm-fx-shapes b.s{border-radius:6px}' +
      '.nm-fx-shapes b.p{border:0;background:linear-gradient(#FF2D6B,#FF2D6B) center/100% 1.5px no-repeat,linear-gradient(#FF2D6B,#FF2D6B) center/1.5px 100% no-repeat}' +
      '.nm-fx-shapes b.d{border:0;border-radius:50%;background:#FF2D6B;box-shadow:0 0 10px 2px rgba(255,45,107,.35)}' +
      '@keyframes nmRise{0%{transform:translateY(0) rotate(0);opacity:0}12%{opacity:var(--o)}85%{opacity:var(--o)}100%{transform:translateY(calc(-1 * var(--h))) rotate(var(--rot));opacity:0}}' +
      '.nm-fx-canvas{position:absolute;inset:0;width:100%;height:100%}' +
      '.nm-fx-light .nm-fx-canvas{opacity:.55}.nm-fx-dark .nm-fx-canvas{opacity:.7}' +
      '.nm-fx-sheen{position:absolute;inset:0;background:radial-gradient(1200px 500px at 85% -10%,rgba(255,45,107,.04),transparent 60%)}' +
      '@media (max-width:700px){.nm-fx-canvas{opacity:.4 !important}.nm-fx-orbs i{filter:blur(48px)}.nm-fx-orbs i:nth-child(1){width:70vw;height:70vw;top:-30vw;right:-25vw}}' +
      '@media (prefers-reduced-motion:reduce){.nm-fx-orbs i,.nm-fx-shapes b{animation:none}.nm-fx-shapes{display:none}}';
    document.head.appendChild(css);

    var layer = document.createElement('div');
    layer.className = 'nm-fx-layer'; layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = '<div class="nm-fx-sheen"></div><div class="nm-fx-orbs"><i></i><i></i><i></i><i></i></div><canvas class="nm-fx-canvas"></canvas><div class="nm-fx-shapes"></div>';
    hero.insertBefore(layer, hero.firstChild);

    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // floating shapes, biased to the right half so text stays clean
    var shapes = layer.querySelector('.nm-fx-shapes');
    var kinds = ['r', 'r', 's', 'p', 'd', 'd', 'r', 's', 'p', 'd', 'r', 'd'];
    var H = hero.offsetHeight + 120;
    if (hero.hasAttribute('data-fx-no-shapes')) kinds = [];
    kinds.forEach(function (k, i) {
      var b = document.createElement('b'); b.className = k;
      var size = k === 'd' ? 4 + Math.random() * 5 : 14 + Math.random() * 34;
      var left = (i % 3 === 0 ? 8 + Math.random() * 30 : 45 + Math.random() * 52);
      var o = dark ? (k === 'd' ? .28 : .12) : (k === 'd' ? .2 : .08); // very subtle
      b.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + left + '%;' +
        '--o:' + o + ';--h:' + H + 'px;--rot:' + (Math.random() > .5 ? '' : '-') + (90 + Math.random() * 270 | 0) + 'deg;' +
        'animation-duration:' + (35 + Math.random() * 40).toFixed(1) + 's;animation-delay:-' + (Math.random() * 70).toFixed(1) + 's';
      shapes.appendChild(b);
    });

    // network of pink nodes with travelling pulses
    var c = layer.querySelector('canvas'), ctx = c.getContext('2d');
    var DPR = Math.min(window.devicePixelRatio || 1, 2), W, Hh, nodes = [], pulses = [], visible = true, mouse = { x: -1e4, y: -1e4 };
    var cols = dark ? ['#FF2D6B', '#ff7aa3', '#ffffff'] : ['#FF2D6B', '#e0245e', '#ff86ab'];
    var lineRGB = dark ? '255,120,160' : '255,45,107';
    function init() {
      var r = c.getBoundingClientRect(); W = c.width = Math.max(1, r.width * DPR); Hh = c.height = Math.max(1, r.height * DPR);
      var n = Math.round((r.width * r.height) / (r.width < 700 ? 14000 : 11000));
      nodes = [];
      for (var i = 0; i < Math.min(n, 110); i++) {
        // fewer nodes over the text column on the left
        var x = Math.random(); if (x < .45 && Math.random() < .55) x = .45 + Math.random() * .55;
        nodes.push({ x: x * W, y: Math.random() * Hh, vx: (Math.random() - .5) * .12 * DPR, vy: (Math.random() - .5) * .12 * DPR,
          r: (Math.random() * 1.8 + .9) * DPR, c: cols[Math.random() * cols.length | 0] });
      }
      pulses = [];
    }
    var LINK = 140 * DPR;
    function frame() {
      if (!visible) { raf = 0; return; }
      ctx.clearRect(0, 0, W, Hh);
      for (var k = 0; k < nodes.length; k++) {
        var n = nodes[k]; n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1; if (n.y < 0 || n.y > Hh) n.vy *= -1;
        var dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 130 * DPR && d > 0) { n.x += dx / d * 1.1; n.y += dy / d * 1.1; }
      }
      ctx.lineWidth = DPR * .9;
      for (var i = 0; i < nodes.length; i++) for (var j = i + 1; j < nodes.length; j++) {
        var a = nodes[i], b = nodes[j], dd = Math.hypot(a.x - b.x, a.y - b.y);
        if (dd < LINK) {
          ctx.strokeStyle = 'rgba(' + lineRGB + ',' + ((1 - dd / LINK) * (dark ? .3 : .3)).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          if (!reduced && Math.random() < .002 && pulses.length < 40) pulses.push({ a: a, b: b, t: 0 });
        }
      }
      for (var m = 0; m < nodes.length; m++) {
        var q = nodes[m]; ctx.fillStyle = q.c; ctx.globalAlpha = .9;
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      pulses = pulses.filter(function (p) {
        p.t += .0056;
        var x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t, R = 11 * DPR;
        var g = ctx.createRadialGradient(x, y, 0, x, y, R);
        g.addColorStop(0, dark ? 'rgba(255,255,255,.95)' : 'rgba(255,45,107,.95)');
        g.addColorStop(.35, 'rgba(255,45,107,.55)'); g.addColorStop(1, 'rgba(255,45,107,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
        return p.t < 1;
      });
      raf = reduced ? 0 : requestAnimationFrame(frame);
    }
    var raf = 0;
    function start() { if (!raf) raf = requestAnimationFrame(frame); }
    init(); start();
    if ('ResizeObserver' in window) new ResizeObserver(function () { init(); if (reduced) frame(); }).observe(c);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) start(); }).observe(hero);
    document.addEventListener('visibilitychange', function () { visible = !document.hidden; if (visible) start(); });
    hero.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); mouse = { x: (e.clientX - r.left) * DPR, y: (e.clientY - r.top) * DPR }; });
    hero.addEventListener('pointerleave', function () { mouse = { x: -1e4, y: -1e4 }; });
    window.__nmHeroFx = { hero: hero, dark: dark };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
