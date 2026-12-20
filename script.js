(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body;

  /* ---------- film leader 3-2-1 ---------- */
  var leader = document.getElementById('leader');
  var leaderNum = document.getElementById('leaderNum');
  function ready() {
    if (leader) leader.classList.add('is-done');
    body.classList.add('is-ready');
  }
  if (reduce || !leader) {
    ready();
  } else {
    var n = 3;
    var tick = setInterval(function () {
      n -= 1;
      if (n <= 0) { clearInterval(tick); ready(); }
      else leaderNum.textContent = n;
    }, 420);
    leader.addEventListener('click', function () { clearInterval(tick); ready(); });
    setTimeout(ready, 2500); // safety net
  }

  /* ---------- header ---------- */
  var top = document.getElementById('top');
  function onScroll() { top.classList.toggle('is-stuck', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- timecode ---------- */
  var tc = document.getElementById('timecode');
  var t0 = performance.now();
  function pad(v) { return (v < 10 ? '0' : '') + v; }
  function timecode() {
    var ms = performance.now() - t0;
    var f = Math.floor(ms / (1000 / 24));
    var ff = f % 24, s = Math.floor(f / 24), ss = s % 60, m = Math.floor(s / 60), mm = m % 60, hh = Math.floor(m / 60);
    tc.textContent = pad(hh) + ':' + pad(mm) + ':' + pad(ss) + ':' + pad(ff);
  }
  if (tc && !reduce) setInterval(timecode, 1000 / 24);

  /* ---------- spotlight follows the pointer ---------- */
  var hero = document.getElementById('hero');
  var spot = document.getElementById('spot');
  var stage = document.getElementById('stage');
  if (hero && stage && spot && !reduce) {
    /* pointer: spotlight plus a slight 3D tilt of the eagle and words */
    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      spot.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      spot.style.setProperty('--my', (e.clientY - r.top) + 'px');
      stage.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      stage.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    });
    stage.addEventListener('pointerleave', function () {
      stage.style.setProperty('--px', 0); stage.style.setProperty('--py', 0);
    });

    /* scroll: the stage stays pinned while --p runs 0 to 1 */
    var ticking = false;
    function progress() {
      ticking = false;
      var total = hero.offsetHeight - window.innerHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / total)) : 0;
      stage.style.setProperty('--p', p.toFixed(4));
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(progress); }
    }, { passive: true });
    window.addEventListener('resize', progress);
    progress();
  }

  /* ---------- embers ---------- */
  var cv = document.getElementById('embers');
  if (cv && cv.getContext && !reduce) {
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, dpr = 1, parts = [], running = false, raf = 0;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var want = Math.round(Math.min(170, W / 8));
      while (parts.length < want) parts.push(spawn(true));
      parts.length = want;
    }
    function spawn(anywhere) {
      var spread = (Math.random() + Math.random() + Math.random()) / 3; // bias to the centre
      return {
        x: W * spread + (Math.random() - .5) * W * .25,
        y: anywhere ? Math.random() * H : H + Math.random() * 40,
        r: Math.random() * 1.9 + .4,
        vy: Math.random() * .9 + .25,
        sway: Math.random() * Math.PI * 2,
        sw: Math.random() * .02 + .006,
        hot: Math.random() < .22
      };
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y -= p.vy; p.sway += p.sw; p.x += Math.sin(p.sway) * .5;
        var life = Math.max(0, Math.min(1, p.y / H));       // 1 at bottom, 0 at top
        var a = Math.pow(life, 1.6) * .95;
        if (p.y < -10 || a < .01) { parts[i] = spawn(false); continue; }
        ctx.beginPath();
        ctx.fillStyle = p.hot ? 'rgba(255,120,60,' + a + ')' : 'rgba(246,217,143,' + a + ')';
        ctx.shadowColor = p.hot ? 'rgba(226,55,31,.9)' : 'rgba(217,180,90,.9)';
        ctx.shadowBlur = 10;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
    function stop() { running = false; cancelAnimationFrame(raf); }
    resize();
    window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { en[0].isIntersecting ? start() : stop(); }).observe(cv);
    } else start();
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- service tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.pipe__tabs [role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).classList.toggle('is-active', on);
    });
    if (focus) tab.focus();
    if (tab.scrollIntoView && window.matchMedia('(max-width: 980px)').matches) tab.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var j = -1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = tabs.length - 1;
      if (j > -1) { e.preventDefault(); selectTab(tabs[j], true); }
    });
  });

  /* services.html#s11 opens that service */
  var m = /^#s(\d+)$/.exec(window.location.hash);
  if (m && tabs[m[1] - 1]) {
    selectTab(tabs[m[1] - 1], false);
    var pipe = document.querySelector('.pipe');
    if (pipe) setTimeout(function () { pipe.scrollIntoView({ block: 'start' }); }, 60);
  }

  /* ---------- project brief: opens WhatsApp or the mail app ---------- */
  var form = document.getElementById('brief');
  var PHONE = '919113063817';
  var EMAIL = 'burjstudio07@gmail.com';
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var brand = form.elements.brand.value.trim();
      var type = form.elements.type.value;
      var msg = form.elements.msg.value.trim();
      var who = name ? "I'm " + name + (brand ? ' from ' + brand : '') + '.' : (brand ? "I'm from " + brand + '.' : '');
      var text = 'Hi Burj Studio, ' + who + '\nLooking for: ' + type + (msg ? '\n\n' + msg : '');
      var via = (e.submitter && e.submitter.getAttribute('data-via')) || 'whatsapp';
      if (via === 'email') {
        window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Project enquiry: ' + type) +
                               '&body=' + encodeURIComponent(text);
      } else {
        var wa = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text);
        if (!window.open(wa, '_blank')) window.location.href = wa; // fall back if the popup is blocked
      }
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
