/* =====================================================================
   js/cinematic.js — حركة سينمائية مرتبطة بالسكرول (بدون مكتبات).
   1) ميلان 3D لكل قسم أثناء الدخول والخروج   2) بارالاكس للهيرو مع الماوس
   3) ظهور متتابع للعناصر                      4) عدّ تصاعدي للأرقام
   ===================================================================== */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  if (root.classList.contains('stage-on')) return; // وضع المشاهد شغال
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  root.classList.add('cx-on');

  const bar = document.createElement('div'); bar.className = 'cx-bar'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
  const wraps = [...document.querySelectorAll(".band:not(.hero):not(#campaigns) > .wrap")];
  const hero = document.querySelector('.hero'), heroPhoto = document.querySelector('.hero-photo');
  let ticking = false;

  function frame() {
    ticking = false;
    const vh = innerHeight, sc = scrollY, max = Math.max(1, root.scrollHeight - vh);
    root.style.setProperty('--cx-p', (sc / max).toFixed(4));
    if (hero) hero.style.setProperty('--sy', clamp(sc / (hero.offsetHeight * .8), 0, 1).toFixed(3));
    const narrow = innerWidth < 760, tilt = narrow ? 5 : 9;
    wraps.forEach(w => {
      const r = w.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const a = clamp((vh * .95 - r.top) / (vh * .55), 0, 1);   // دخول من تحت
      const b = clamp(r.bottom / (vh * .5), 0, 1);               // خروج لفوق
      const k = Math.min(a, b), inv = 1 - k, entering = a <= b;
      w.style.setProperty('--cx-o', entering ? '0%' : '100%');
      w.style.transform = inv < .001 ? '' : `rotateX(${(entering ? 1 : -1) * inv * tilt}deg) translate3d(0,${(entering ? 1 : -1) * inv * 40}px,${-inv * 120}px) scale(${1 - inv * .05})`;
      w.style.opacity = inv < .001 ? '' : (1 - inv * .65).toFixed(3);
    });
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); frame();

  // بارالاكس الماوس (للأجهزة اللي فيها ماوس فقط)
  if (hero && matchMedia('(hover: hover)').matches) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      hero.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    });
    hero.addEventListener('pointerleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
  }

  // ظهور متتابع
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('cx-in'); io.unobserve(e.target); } }), matchMedia('(max-width: 899px)').matches ? { threshold: 0, rootMargin: '0px 0px 12% 0px' } : { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  const SEL = '.services > li, .pillars > li, .skills > *, .facts > *, .contact-links > li, .about-text > *, .section-lead, #worksBody > *, #labBody > *, #motionBody > *, #experienceBody > *';
  function tag() {
    document.querySelectorAll(SEL).forEach(el => {
      if (el.dataset.cx) return; el.dataset.cx = '1';
      const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.setProperty('--cx-i', Math.min(sib, 8)); el.classList.add('cx-r'); io.observe(el);
    });
  }
  tag();
  let mt; new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(tag, 80); }).observe(document.getElementById('main'), { childList: true, subtree: true });

  // عدّ تصاعدي للأرقام
  function countUp(li) {
    const s = li.querySelector('strong'); if (!s || li.dataset.cxc) return; li.dataset.cxc = '1';
    const m = /^(\D*)(\d[\d,.]*)(.*)$/.exec(s.textContent.trim()); if (!m) return;
    const end = parseFloat(m[2].replace(/,/g, '')), t0 = performance.now(), dur = 1600;
    li.classList.add('cx-count');
    (function step(now) {
      const p = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
      s.textContent = m[1] + Math.round(end * e).toLocaleString('en-US') + m[3];
      if (p < 1) requestAnimationFrame(step); else li.classList.remove('cx-count');
    })(t0);
  }
  const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); sio.unobserve(e.target); } }), { threshold: .6 });
  document.querySelectorAll('.stats li').forEach(li => sio.observe(li));
})();
