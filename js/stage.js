/* =====================================================================
   js/stage.js — وضع المشاهد (Cinematic Stage). السكرول/الأسهم/السحب/القائمة تنقلك بين المشاهد.
   المشهد الطويل يتسكرول بداخله أولا ثم ينتقل. المشاهد الفاضية (لسه ماضفتش أعمال) تتخطى تلقائيا.
   ===================================================================== */
(function () {
  'use strict';
  const root = document.documentElement, main = document.getElementById('main');
  const all = [...main.querySelectorAll(':scope > section.band')];
  const ENABLED = true;   // false = تعطيل وضع المشاهد نهائيا (واحذف السكربت الصغير من <head> في index.html)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 899px)');   // موبايل/تابلت صغير: صفحة عادية بتمرير طبيعي بدل المشاهد
  let fx, dotsKey = '', list = [], cur = 0, pend = null, lock = false, on = false, built = false, started = false, dots;

  const SEL = 'h2, .section-lead, .hero-copy > *, .hero-photo, .stats li, .g-head > *:not(h2), .g-stage, .pr-chips, .g-nav, .g-hint, .lg-row, .about-visual > *, .about-text > *:not(h2), .services > li, .pillars > li, .skill-group, .timeline > li, .studio-channels, .contact-grid > div > *:not(h2), .form, [id$="Body"] > *:not(.timeline):not(.skills)';
  const isEmpty = s => { if (s.hidden) return true; const b = s.querySelector('[id$="Body"]'); return !!b && !!b.querySelector('.empty') && ![...b.querySelectorAll('a,img,li,article,video')].some(e => !e.closest('.empty')); };

  function tag() {
    all.forEach(s => {
      const els = [...s.querySelectorAll(SEL)].filter(e => !e.parentElement.closest('.st'));
      els.forEach((e, k) => { if (e.classList.contains('st')) return; e.classList.add('st'); if (e.classList.contains('g-stage')) e.classList.add('big'); e.style.setProperty('--i', Math.min(k, 10)); e.style.setProperty('--d', k % 2 ? 1 : -1); });
    });
    list = all.filter(s => !isEmpty(s));
    all.forEach(s => { const a = document.querySelector('.menu a[href="#' + s.id + '"]'); if (a) a.hidden = !list.includes(s); });
    const key = list.map(s => s.id).join() + App.getLang();
    if (!dots || dotsKey !== key) { dotsKey = key; buildDots(); }
  }
  function buildDots() {
    if (!dots) { dots = document.createElement('nav'); dots.className = 'dots'; dots.setAttribute('aria-label', App.ui('a11y.sections')); document.body.appendChild(dots); }
    dots.setAttribute('aria-label', App.ui('a11y.sections'));
    dots.replaceChildren(...list.map((s, k) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', (document.querySelector('.menu a[href="#' + s.id + '"]') || {}).textContent || (s.id === 'top' ? App.ui('nav.home') : s.id)); b.onclick = () => go(k); return b; }));
    if (started) paint();   // قبل البداية ما نرسمش: المشهد الصح (من الهاش) يتحدد الأول
  }
  // عدّاد الأرقام: يعد بسرعة لرقم أكبر ثم يرجع ويقف على الرقم الحقيقي
  function countStats() {
    document.querySelectorAll('.hero .stats li strong').forEach(s => {
      const raw = s.dataset.final || (s.dataset.final = s.textContent.trim()), m = /^(\D*)(\d+)(.*)$/.exec(raw);
      if (!m || s._run) return; const end = +m[2]; if (!end) return; const peak = Math.max(12, end * 3), t0 = performance.now() + 450, dur = 1500;
      s._run = true; s.textContent = m[1] + '0' + m[3];
      (function step(n) {
        if (n < t0) { requestAnimationFrame(step); return; }
        const p = Math.min(1, (n - t0) / dur); let v;
        if (p < .62) { const q = p / .62; v = Math.round(peak * (1 - (1 - q) * (1 - q))); }
        else { const q = (p - .62) / .38; v = Math.round(peak + (end - peak) * (1 - Math.pow(1 - q, 3))); }
        s.textContent = m[1] + (p >= 1 ? end : v) + m[3];
        if (p < 1) requestAnimationFrame(step); else s._run = false;
      })(performance.now());
    });
  }
  let lastId = '';
  function paint(w) {
    all.forEach(s => s.classList.remove('active', 'past'));
    list.forEach((s, k) => { if (k === cur) s.classList.add('active'); else if (!w && k < cur) s.classList.add('past'); });
    fx && fx.style.setProperty('--sp', list.length > 1 ? (cur / (list.length - 1)).toFixed(3) : 0);
    if (dots) [...dots.children].forEach((b, k) => b.classList.toggle('cur', k === cur));
    const id = list[cur] && list[cur].id; if (id === 'top' && lastId !== 'top') countStats(); lastId = id;
    document.body.dataset.scene = id || '';
    document.querySelectorAll('.menu a').forEach(a => a.classList.toggle('cur', !!list[cur] && a.getAttribute('href') === '#' + list[cur].id));
  }
  // الانتقال لمشهد. لو تجاوزنا الأخير نرجع للأول (والعكس) بنفس إحساس الحركة
  function go(k) {
    if (lock || !list.length) return; let w = '';
    if (k >= list.length) { k = 0; w = 'fwd'; } else if (k < 0) { k = list.length - 1; w = 'back'; }
    if (k === cur) return;
    const prev = w ? w === 'back' : k < cur, ent = list[k];
    if (w) {
      // الالتفاف: المشهد الحالي يتلاشى في مكانه بسرعة، والهدف يدخل من مسافة قريبة وعناصره تظهر بسرعة
      const out = list[cur];
      out.classList.add('noanim'); out.classList.remove('past'); void out.offsetWidth; out.classList.remove('noanim');
      out.classList.add('xout'); setTimeout(() => out.classList.remove('xout'), 600);
      ent.classList.add('noanim'); ent.classList.remove('past'); ent.classList.add('near'); void ent.offsetWidth; ent.classList.remove('noanim');
      ent.classList.add('fast'); setTimeout(() => ent.classList.remove('fast', 'near'), 1400);
    }
    cur = k; lock = true; paint(w);
    ent.scrollTop = prev ? ent.scrollHeight : 0;
    try { history.replaceState(null, '', '#' + ent.id); } catch (e) {}
    setTimeout(() => { lock = false; if (pend !== null) { const p = pend; pend = null; go(p); } }, 1050);
  }
  const blocked = () => document.body.classList.contains('lock') || document.querySelector('[role="dialog"]');

  addEventListener('wheel', e => {
    if (!on || e.ctrlKey || blocked()) return;
    const now = performance.now(), gap = now - lastW; lastW = now;
    if (lock || gap < 140) { e.preventDefault(); return; }   // نتجاهل ذيل حركة التراكباد
    const s = list[cur], dy = e.deltaY; if (Math.abs(dy) < 8) return;
    // الفائض الصغير لا يستحق خطوة سكرول داخلية: المطبوعات والهيرو ≤ 48px (هوامش فقط بعد ضبط المقاسات)
    // وباقي الأقسام ≤ 8px — عجلة واحدة تنقل مباشرة للقسم التالي. الفائض الأكبر يتسكرول داخليا كالمعتاد.
    const slack = (s.id === 'prints' || s.id === 'top') ? 72 : 8;
    const can = s.scrollHeight > s.clientHeight + slack;   // v90: الحملات بصفوف من 3 ممكن تفيض على الشاشات الصغيرة، فتتسكرول داخليا زي باقي الأقسام
    if (can && ((dy > 0 && s.scrollTop + s.clientHeight < s.scrollHeight - 2) || (dy < 0 && s.scrollTop > 2))) return;
    e.preventDefault(); go(cur + (dy > 0 ? 1 : -1));
  }, { passive: false });
  let ty = null, lastW = 0;
  let edge = null;   // حالة سكرول المشهد لحظة لمس الشاشة: السحبة التي تحرّك السكرول الداخلي لا تنقلك لمشهد آخر في نفس اللحظة
  addEventListener('touchstart', e => { ty = e.touches[0].clientY; const s = list[cur]; edge = s ? { can: s.scrollHeight > s.clientHeight + 2, top: s.scrollTop <= 2, bottom: s.scrollTop + s.clientHeight >= s.scrollHeight - 2 } : null; }, { passive: true });
  addEventListener('touchend', e => {
    if (!on || ty == null || blocked()) return; const dy = ty - e.changedTouches[0].clientY; ty = null; if (Math.abs(dy) < 70) return;
    if (edge && edge.can && ((dy > 0 && !edge.bottom) || (dy < 0 && !edge.top))) return;
    go(cur + (dy > 0 ? 1 : -1));
  }, { passive: true });
  addEventListener('keydown', e => {
    if (!on || e.ctrlKey || e.metaKey || e.altKey || blocked() || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    if (e.key === ' ' && /^(BUTTON|A|SUMMARY)$/.test((e.target || {}).tagName || '')) return;   // لا نعترض تفعيل الأزرار بالمسطرة
    const k = e.key; const sc = list[cur]; const can = sc.scrollHeight > sc.clientHeight + 2;   // v90: الحملات تتسكرول داخليا لو فاضت
    if (['ArrowDown', 'PageDown', ' '].includes(k) && !(can && sc.scrollTop + sc.clientHeight < sc.scrollHeight - 2)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowUp', 'PageUp'].includes(k) && !(can && sc.scrollTop > 2)) { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') { e.preventDefault(); go(0); } else if (k === 'End') { e.preventDefault(); go(list.length - 1); }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!on || !a) return;
    const id = a.getAttribute('href').slice(1), k = list.findIndex(s => s.id === id); if (k < 0) return;
    e.preventDefault(); if (lock) { pend = k; return; } go(k);
  }, true);
  // الرجوع من صفحة المشروع: نعلّم إن الزيارة جاية من الـ index (عشان زر رجوع الصفحة يرجع خطوة واحدة)
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('a[href*="project.html"]')) { try { sessionStorage.setItem('hyvFromIndex', '1'); } catch (x) {} } }, true);
  addEventListener('hashchange', () => { const k = list.findIndex(s => s.id === location.hash.slice(1)); if (on && k >= 0) go(k); });
  let pm = 0; addEventListener('pointermove', e => { if (!on || !fx || pm) return; pm = requestAnimationFrame(() => { pm = 0; fx.style.setProperty('--mx', ((e.clientX / innerWidth) * 2 - 1).toFixed(2)); }); }, { passive: true });

  function buildFx() {
    fx = document.createElement('div'); fx.className = 'fx'; fx.setAttribute('aria-hidden', 'true');
    fx.innerHTML = '<div class="beam"></div><div class="floor"></div><div class="orb a"></div><div class="orb b"></div>';
    document.body.prepend(fx);
  }
  function apply() {
    const lite = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.connection && navigator.connection.saveData);
    const want = ENABLED && !reduce.matches && !small.matches && !lite;   // نفس شرط السكربت في <head> داخل index.html: كل الشاشات، موبايل وديسكتوب
    root.classList.toggle('stage-on', want);   // يصحح الكلاس الذي وضعه سكربت الـ head لو اختلف الشرط
    if (want === on) return; on = want;
    if (!on) return;
    if (!built) {
      built = true; buildFx(); tag();
      // المشهد الابتدائي من الهاش قبل أي رسم: لو الهاش على قسم غير الهيرو ما يظهرش الهيرو لحظة
      const k = list.findIndex(s => s.id === location.hash.slice(1)); cur = Math.max(0, k);
      // أول رسم فورا (من غير انتظار الخطوط أو صورة الهيرو) حتى يظهر محتوى الهيرو على طول
      const ready = new Promise(r => setTimeout(r, 0));
      ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => { started = true; paint(); fit(); })));
    }
    else if (started) paint();
  }

  // v98: كل مشهد يتظبط (تصغير بسيط) عشان يتساع في الشاشة من غير سكرول داخلي، فعجلة واحدة تنقلك للمشهد التالي على طول.
  // لو المحتوى أطول بكتير (موبايل مثلا) بنسيبه بحجمه الطبيعي ويتسكرول داخليا زي الأول.
  const FIT_MIN = .68;
  let ft = 0;
  function fit() {
    if (!on) return;
    all.forEach(s => {
      const c = s.querySelector(':scope > .wrap'); if (!c) return;
      c.style.zoom = '';
      const cs = getComputedStyle(s), pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom), avail = s.clientHeight - pad;
      if (avail <= 0) return;
      const need = c.offsetHeight, slack = (s.id === 'prints' || s.id === 'top') ? 48 : 8;
      if (need <= avail + slack) return;
      let z = avail / need;
      if (z < FIT_MIN) return;
      for (let i = 0; i < 4; i++) {
        c.style.zoom = z.toFixed(3);
        if (c.offsetHeight <= avail + 1) break;
        z *= .97;
        if (z < FIT_MIN) { c.style.zoom = ''; break; }
      }
    });
  }
  const queueFit = () => { clearTimeout(ft); ft = setTimeout(fit, 60); };
  let mt; new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(() => { if (on && started) { tag(); cur = Math.min(cur, list.length - 1); paint(); fit(); } }, 120); }).observe(main, { childList: true, subtree: true });
  addEventListener('resize', () => { apply(); queueFit(); });
  addEventListener('load', queueFit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueFit);
  if (reduce.addEventListener) reduce.addEventListener('change', apply);
  if (small.addEventListener) small.addEventListener('change', () => { apply(); queueFit(); });
  apply();
  // بدون وضع المشاهد (حركة مخففة / أجهزة ضعيفة): تمييز الرابط الحالي حسب القسم الظاهر في الشاشة
  if (typeof IntersectionObserver === 'function') {
    const io = new IntersectionObserver(es => { if (on) return; es.forEach(e => { if (!e.isIntersecting) return; document.querySelectorAll('.menu a').forEach(a => a.classList.toggle('cur', a.getAttribute('href') === '#' + e.target.id)); }); }, { rootMargin: '-45% 0px -50% 0px' });
    all.forEach(s => io.observe(s));
  }
  // الـ boot: يمنع السكرول الناعم وقت فتح الصفحة على هاش (عشان ما يظهرش انتقال من الأول)
  setTimeout(() => root.classList.remove('boot'), 1200);
})();
