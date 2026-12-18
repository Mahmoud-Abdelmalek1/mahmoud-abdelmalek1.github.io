/* =====================================================================
   js/gallery.js — معرض أعمالي: شريط تصميمات يتحرك يمينا + مشهد اللوجوهات (صفّان متعاكسان)
   + قسم الهوية البصرية + أقسام المطبوعات (كل نوع بطريقة عرض مختلفة، والبروشور كتاب يتقلب).
   الأسهم تحرّك الشريط، السحب بالماوس/اللمس، والضغط على أي عمل يفتحه بحجم كبير مع أسهم.
   المحتوى من data/gallery.js و data/prints.js
   ===================================================================== */
(function () {
  'use strict';
  const { D, t, ui, h, safeSrc, orderBy } = App, $ = id => document.getElementById(id), root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const ICON = { l: '<path d="M15 5l-7 7 7 7"/>', r: '<path d="M9 5l7 7-7 7"/>' };
  const svg = s => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[s]}</svg>`;
  let raf = 0, last = 0;

  function lightbox(list, start, opts) {
    // v78: solo = الصورة لوحدها بأبعادها الكاملة، من غير كلام ولا أسهم (قسم السوشيال ميديا)
    const solo = !!(opts && opts.solo);
    let cur = start; const wrap = i => ((i % list.length) + list.length) % list.length;
    const rtlNext = document.dir === 'rtl';   // v77: في العربي "التالي" على الشمال (نفس قاعدة كتاب البروشور)
    const dlg = h('dialog', { class: 'media lb' + (opts && opts.white ? ' lb-white' : '') + (solo ? ' lb-solo' : ''), 'aria-label': ui('gallery.title') });
    const img = h('img', { alt: '' }), cap = h('p', { class: 'lb-cap' });
    const show = i => { cur = wrap(i); const it = list[cur]; img.src = safeSrc(it.src); img.alt = t(it.alt) || t(it.title) || ''; cap.textContent = t(it.title) || ''; cap.hidden = !cap.textContent; };
    const mk = (cls, label, side, fn) => { const b = h('button', { class: 'lb-btn ' + cls, type: 'button', 'aria-label': label, onclick: e => { e.stopPropagation(); fn(); } }); b.innerHTML = svg(side); return b; };
    dlg.append(h('button', { class: 'media-close', type: 'button', 'aria-label': ui('motion.close'), onclick: () => dlg.close() }, '✕'),
      h('div', { class: 'media-body' }, img, ...(solo ? [] : [cap])),
      ...(solo ? [] : [mk('lb-l', ui(rtlNext ? 'gallery.next' : 'gallery.prev'), 'l', () => show(cur + (rtlNext ? 1 : -1))), mk('lb-r', ui(rtlNext ? 'gallery.prev' : 'gallery.next'), 'r', () => show(cur + (rtlNext ? -1 : 1)))]));
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('media-body')) dlg.close(); });
    if (!solo) dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(cur + (rtlNext ? -1 : 1)); else if (e.key === 'ArrowLeft') show(cur + (rtlNext ? 1 : -1)); });
    dlg.addEventListener('close', () => { document.body.classList.remove('lock'); dlg.remove(); });
    document.body.append(dlg); show(cur); document.body.classList.add('lock'); dlg.showModal();
    return dlg;
  }

  /* ---------- محرك الشريط (للسوشيال والحملات وبعض المطبوعات): dir=1 يمين، dir=-1 شمال ---------- */
  const reels = [];
  function createReel(stageId, prevId, nextId, dir, opts) {
    const R = { stage: $(stageId), x: 0, W: 0, track: null, tween: null, drag: null, hover: false, moved: false, dir };
    const measure = () => { if (R.track && !R.grid) R.W = R.track.scrollWidth / (+R.track.dataset.copies || 1); };
    const small = matchMedia('(max-width: 899px)');
    const reduceMo = matchMedia('(prefers-reduced-motion: reduce)');
    // السحب كارت-كارت بس لمن الحركة التلقائية مقفولة (تقليل الحركة)، غير كده الشريط بيتحرك زي اللابتوب
    const paged = () => !!(opts && opts.solo) && small.matches && reduceMo.matches && !!R.track && !R.grid && !R.still;   // موبايل: كارت واحد في المنتصف، بدون حركة تلقائية
    const nearest = () => { const ts = [...R.track.children], pos = R.stage.clientWidth / 2 - (R.x - R.W); let bi = 0, bd = 1e9; ts.forEach((t, i) => { const d = Math.abs(t.offsetLeft + t.offsetWidth / 2 - pos); if (d < bd) { bd = d; bi = i; } }); return bi; };
    const snapTo = i => { const ts = [...R.track.children]; i = Math.max(0, Math.min(ts.length - 1, i)); const t = ts[i]; const target = R.stage.clientWidth / 2 - (t.offsetLeft + t.offsetWidth / 2) + R.W; R.tween = { t0: performance.now(), d: 420, from: R.x, dx: target - R.x }; };
    R.paged = paged;
    let cnt = null, fr = 0;
    R.count = () => {
      if (!paged()) { if (cnt) cnt.hidden = true; return; }
      if (!cnt) { cnt = h('p', { class: 'g-count', 'aria-hidden': 'true' }); const nv = R.stage.parentElement.querySelector('.g-nav'); nv ? nv.before(cnt) : R.stage.after(cnt); }
      const n = (R.list || []).length; if (!n) return;
      const k = nearest() % n + 1, txt = k + ' / ' + n; cnt.hidden = false; if (cnt.textContent !== txt) cnt.textContent = txt;
    };
    R.tickCount = () => { if (R.paged() && !R.centered && R.W && R.track.children.length) { R.centered = true; const t = R.track.children[0]; R.x = R.stage.clientWidth / 2 - (t.offsetLeft + t.offsetWidth / 2) + R.W; } if (!R.paged()) { if (cnt && !cnt.hidden) cnt.hidden = true; return; } if (R.tween || R.drag || cnt === null || ++fr % 20 === 0) R.count(); };
    const kick = d => { if (paged()) { measure(); return snapTo(nearest() - d); } measure(); R.tween = { t0: performance.now(), d: 650, from: R.x, dx: d * Math.max(260, R.stage.clientWidth * .55) }; };
    R.fill = (list, empties) => {
      R.list = list; R.empties = empties; R.centered = false;
      const mk = (it, i) => {
        if (!it) return h('div', { class: 'g-tile is-empty', style: '--r:4 / 5', 'aria-hidden': 'true' });
        if (opts && opts.tile) return opts.tile(it, i);
        const label = t(it.alt) || t(it.title) || (ui(it.href ? 'campaigns.item' : 'gallery.item') + ' ' + (i + 1));
        const img = h('img', { src: safeSrc(it.src), alt: t(it.alt) || t(it.title) || '', draggable: 'false', decoding: 'async', loading: i < 6 ? 'eager' : 'lazy' });
        // كارت له رابط (حملة / شركة كاملة): يفتح صفحته، وعليه الاسم والشركة. غيره: يكبّر الصورة.
        const tag = it.href && (t(it.title) || t(it.client)) ? h('span', { class: 'g-tag' }, h('b', {}, t(it.title)), t(it.client) && h('small', {}, t(it.client))) : null;
        const plain = list.filter(x => x && !x.href);
        const tile = it.href
          ? h('a', { class: 'g-tile is-link', href: it.href, 'aria-label': label + (t(it.client) ? ' — ' + t(it.client) : ''), draggable: 'false', onclick: e => { if (R.moved) e.preventDefault(); else if (opts && opts.remember) { try { sessionStorage.setItem('hyvReturn', String(returnY(R.stage))); } catch (x) {} } } }, img, tag)
          : h('button', { class: 'g-tile', type: 'button', 'aria-label': label, onclick: () => { if (!R.moved) lightbox(opts && opts.solo ? [it] : plain, opts && opts.solo ? 0 : plain.indexOf(it), opts && opts.solo ? { solo: 1 } : undefined); } }, img);
        tile.style.setProperty('--r', it.ratio || '1 / 1');
        // بدون ratio في البيانات: نقرأ المقاس الحقيقي للصورة بعد تحميلها، فلا تتقص الصورة أبدا
        if (!it.ratio) img.addEventListener('load', () => { if (img.naturalWidth) { tile.style.setProperty('--r', img.naturalWidth + ' / ' + img.naturalHeight); R.measure(); } });
        return tile;
      };
      const base = list.length ? list : Array.from({ length: empties ?? 8 }, () => null);
      const set = () => base.map(mk);
      R.still = false;
      R.track = h('div', { class: 'g-track', 'data-copies': 1 }, ...set());
      R.stage.replaceChildren(R.track); measure();
      // قائمة ثابتة (الحملات): شبكة عادية بلا شريط ولا حركة ولا أسهم ولا تكرار
      if (R.grid) { R.W = 0; R.still = true; R.track.classList.add('is-grid'); R.track.style.transform = ''; return; }
      // القسم مخفي (تاب مطبوعات غير مفعّل): العرض صفر والقياس باطل — يُعاد الملء عند إظهار التاب
      if (!R.stage.clientWidth) { R.deferred = true; return; }
      // أعمال قليلة (لا تملأ عرض الشاشة): نعرضها ثابتة في المنتصف بدون تكرار ولا حركة ولا أسهم
      const nav = R.stage.parentElement.querySelector('.g-nav'), still = !(opts && opts.alwaysNav) && list.length > 0 && R.W + 24 < R.stage.clientWidth * .92;
      R.still = still; R.track.classList.toggle('is-still', still); if (nav) nav.hidden = still;
      if (still) { R.W = 0; R.track.style.transform = ''; return; }
      const copies = Math.max(2, Math.ceil(R.stage.clientWidth / Math.max(1, R.W)) + 1);
      // النسخ المكررة للحركة المستمرة: مخفية عن قارئ الشاشة وخارج ترتيب Tab
      const dupe = n => { n.setAttribute('aria-hidden', 'true'); n.tabIndex = -1; return n; };
      for (let c = 1; c < copies; c++) R.track.append(...set().map(dupe));
      R.track.dataset.copies = copies; measure();
    };
    R.grid = !!(opts && opts.grid);
    const prev = $(prevId), next = $(nextId);
    prev && prev.addEventListener('click', () => kick(1)); next && next.addEventListener('click', () => kick(-1));
    const st = R.stage; let x0 = 0, xs = 0;
    st.addEventListener('mouseenter', () => { R.hover = true; }); st.addEventListener('mouseleave', () => { R.hover = false; R.drag = null; });
    let i0 = 0;
    st.addEventListener('pointerdown', e => { R.drag = true; R.moved = false; x0 = e.clientX; xs = R.x; R.tween = null; if (paged()) i0 = nearest(); });
    st.addEventListener('pointermove', e => { if (!R.drag) return; const dx = e.clientX - x0; if (Math.abs(dx) > 6) R.moved = true; if (R.moved) R.x = xs + dx; });
    const up = () => { if (R.drag && R.moved && paged()) { const dx = R.x - xs; let n = nearest(); if (n === i0 && Math.abs(dx) > 36) n = i0 - Math.sign(dx); snapTo(n); } R.drag = null; setTimeout(() => { R.moved = false; }, 0); };
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up); st.addEventListener('dragstart', e => e.preventDefault());
    st.addEventListener('error', e => { const tile = e.target.closest && e.target.closest('.g-tile'); if (tile) tile.classList.add('is-broken'); }, true);   // صورة لا تُحمّل: إطار جاهز بدل أيقونة مكسورة
    R.measure = measure; reels.push(R); return R;
  }
  const isActive = st => { const b = st.closest('.band'); return !root.classList.contains('stage-on') || (b && b.classList.contains('active')); };
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(50, now - last) / 1000; last = now;
    reels.forEach(R => {
      if (!R.track || !R.W || !isActive(R.stage)) return;
      if (!reduce.matches && !R.hover && !R.drag && !R.tween && !(R.paged && R.paged())) R.x += R.dir * 42 * dt;
      if (R.tween) { const p = Math.min(1, (now - R.tween.t0) / R.tween.d), e = 1 - Math.pow(1 - p, 3); R.x = R.tween.from + R.tween.dx * e; if (p >= 1) R.tween = null; }
      R.x = ((R.x % R.W) + R.W) % R.W;
      R.track.style.transform = `translate3d(${(R.x - R.W).toFixed(1)}px,0,0)`;
      R.tickCount && R.tickCount();
    });
  }
  // حملات (section: "social") وشغل الشركات (section: "prints") تأتي من data/projects.js بأغلفتها
  function fromProjects(section) {
    return App.sortItems(D.projects.items.filter(p => p.section === section && p.slug)).map(p => {
      const cover = p.cover || ((p.images || [])[0] || {}).src;
      return cover ? { src: cover, ratio: p.coverRatio, title: p.title, client: p.client, href: App.projectUrl('projects', p.slug), category: p.printCategory || 'company', order: p.order } : null;
    }).filter(Boolean);
  }

  // الحملات الظاهرة في الشبكة بس: من غير خانات فاضية
  /* موبايل: كل حملة = صف (الاسم + شريط تصاميم أفقي بالسحب) عشان الشغل يبان أكتر من غلاف واحد */
  function renderCampStrips(items) {
    const host = $('cStage'); if (!host) return;
    let box = $('cStrips');
    if (!box) { box = h('div', { id: 'cStrips', class: 'c-strips' }); host.after(box); }
    box.textContent = '';
    const order = window.CAMP_ORDER || {};
    items.forEach(it => {
      if (!it || !it.href) return;
      const m = /[?&]p=([^&]+)/.exec(it.href); const slug = m && decodeURIComponent(m[1]);
      const imgs = ((slug && order[slug]) || [it.src]).filter(Boolean);
      const show = imgs.slice(0, 8);
      const strip = h('div', { class: 'c-strip' });
      show.forEach((src, i) => strip.append(h('a', { class: 'c-thumb', href: it.href, tabindex: i ? '-1' : '0', 'aria-label': t(it.title) }, h('img', { src: safeSrc(src), alt: '', draggable: 'false', decoding: 'async', loading: i < 2 ? 'eager' : 'lazy' }))));
      if (imgs.length > show.length) strip.append(h('a', { class: 'c-thumb c-more', href: it.href }, h('b', {}, '+' + (imgs.length - show.length)), h('span', {}, ui('campaigns.more') || (root.lang === 'en' ? 'View all' : 'شوف الكل'))));
      box.append(h('article', { class: 'c-row' },
        h('a', { class: 'c-head', href: it.href }, h('b', {}, t(it.title)), t(it.client) ? h('small', {}, t(it.client)) : null, h('i', { 'aria-hidden': 'true' }, imgs.length + ' ' + (root.lang === 'en' ? 'designs' : 'تصميم'))),
        strip));
    });
  }
  function campaignTiles(list, total) {
    return list.slice(0, total);
  }

  /* ---------- ظهور متدرج عند الوصول للقسم (وفي وضع المشاهد: عند تفعيل المشهد) ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), matchMedia('(max-width: 899px)').matches ? { threshold: 0, rootMargin: '0px 0px 12% 0px' } : { threshold: .12 }) : null;
  function arm(el) {
    const band = el.closest('.band');
    if (band && band.classList.contains('active')) { el.classList.add('in'); return; }   // المشهد ظاهر بالفعل (إعادة رسم عند تبديل اللغة)
    if (io && !root.classList.contains('stage-on')) io.observe(el);                      // وضع المشاهد: المراقب بالأسفل يتولى الأمر
    else if (!io) el.classList.add('in');
  }
  const bandObs = new MutationObserver(ms => ms.forEach(m => {
    const b = m.target;
    if (b.classList.contains('active')) b.querySelectorAll('.pr-sec:not(.in), .id-grid:not(.in)').forEach(el => el.classList.add('in'));
  }));
  ['prints', 'identity'].forEach(id => { const b = $(id); if (b) bandObs.observe(b, { attributes: true, attributeFilter: ['class'] }); });

  /* ---------- كتاب البروشور: صفحة كاملة واحدة تتقلب فوق الصفحة التالية ----------
     كل صفحة بمقاسها كامل ولا تُقصّ. التقليب حركة واحدة ثابتة (BOOK_FLIP_MS) والضغطات أثناءها تُحفظ في طابور (حد أقصى BOOK_QUEUE) ولا تضيع.
     الكتاب حلقة: من الأخيرة للغلاف ومن الغلاف للأخيرة. "التالي" هو الاتجاه الذي تُقرأ فيه الصفحات:
     يمين في الإنجليزي ويسار في العربي. الأزرار والأسهم والسحب والمناطق الشفافة كلها تتبع نفس القاعدة. */
  const BOOK_FLIP_MS = 620, BOOK_QUEUE = 4;   // v77: مدة أطول شوية عشان الحركة تبقى شبه الورقة الحقيقية
  const bookTeardowns = [];   // تنظيف تأثيرات المطبوعات عند إعادة الرسم
  function teardownBooks() { bookTeardowns.splice(0).forEach(fn => { try { fn(); } catch (e) {} }); }
  function bookEl(book) {
    const pages = (book.pages || []).filter(pg => pg && pg.src);
    if (!pages.length) return null;
    const n = pages.length;
    let cur = 0, busy = false, pending = 0, stepId = 0, fallback = 0;
    const title = t(book.title) || ui('prints.title');
    const rtl = () => document.dir === 'rtl';
    const fwd = () => (rtl() ? -1 : 1);   // اتجاه "التالي" على الشاشة
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bk = h('div', { class: 'bk', role: 'group', 'aria-label': title, tabindex: '0' });
    const stage = h('div', { class: 'bk-stage', style: 'aspect-ratio:' + (book.ratio || '1000 / 714') });
    const sheets = pages.map((pg, i) => h('div', { class: 'bk-sheet' },
      h('div', { class: 'bk-face bk-front' },
        h('img', { src: safeSrc(pg.src), alt: title + ' — ' + (i + 1), draggable: 'false', decoding: 'async' }),
        h('div', { class: 'bk-shade', 'aria-hidden': 'true' })),
      h('div', { class: 'bk-face bk-back', 'aria-hidden': 'true' })));
    const shades = sheets.map(sh => sh.querySelector('.bk-shade'));
    const count = h('span', { class: 'bk-count' });
    const say = () => { count.textContent = (cur + 1) + ' / ' + n; };
    // الصفحة الظاهرة فقط (bk-on)، والصفحة المتقلبة فوقها (bk-top)
    const paint = () => sheets.forEach((sh, i) => { sh.classList.toggle('bk-on', i === cur); sh.classList.remove('bk-top'); });
    const stopAll = () => {
      clearTimeout(fallback); fallback = 0;
      sheets.forEach(sh => sh.getAnimations().forEach(a => a.cancel()));
      shades.forEach(s => s.getAnimations().forEach(a => a.cancel()));
    };
    function finish(id) {
      if (id !== stepId || !busy) return;   // تنهي الحركة مرة واحدة فقط
      stopAll();
      paint(); say();
      busy = false;
      if (pending) { const d = Math.sign(pending); pending -= d; step(d); }
    }
    function step(dir) {
      const from = cur, to = (cur + dir + n) % n;
      const ti = dir > 0 ? from : to, ui2 = dir > 0 ? to : from;   // ti: الورقة المتقلبة، ui2: التي تحتها
      const top = sheets[ti], under = sheets[ui2];
      const id = ++stepId;
      busy = true; cur = to; say();
      stopAll();
      sheets.forEach(sh => { sh.classList.toggle('bk-on', sh === top || sh === under); sh.classList.remove('bk-top'); });
      top.classList.add('bk-top');
      const f = fwd(), a = -180 * f;   // v77: الورقة تقلب زي الكتاب الحقيقي: العربي درفته على اليمين وتطير من الشمال لليمين، والإنجليزي درفته على الشمال وتطير من اليمين للشمال
      top.style.transformOrigin = f > 0 ? 'left center' : 'right center';   // الدرفة جهة التجليد (عكس اتجاه الطيران)
      const anims = [];
      if (reduced) {
        anims.push(top.animate(dir > 0 ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease', fill: 'both' }));
      } else {
        // v77: انحناء شبه حقيقي — الورقة بترفع لفوق في نص التقليب (translateZ) وتتكوّر شوية (scale) وتميل ميلان خفيف (rotateZ)، والبداية أسرع من النهاية زي الورق
        const lift = 56, tilt = 2.4 * f * (dir > 0 ? 1 : -1);
        const mid = `rotateY(${a * .5}deg) translateZ(${lift}px) scale(1.035) rotateZ(${tilt}deg)`;
        const end = `rotateY(${a}deg) translateZ(0) scale(1) rotateZ(0deg)`;
        const turn = dir > 0
          ? [{ transform: 'rotateY(0deg) translateZ(0) scale(1) rotateZ(0deg)', easing: 'cubic-bezier(.55,.08,.68,.53)' }, { transform: mid, offset: .48, easing: 'cubic-bezier(.23,.62,.36,1)' }, { transform: end }]
          : [{ transform: end, easing: 'cubic-bezier(.55,.08,.68,.53)' }, { transform: mid, offset: .52, easing: 'cubic-bezier(.23,.62,.36,1)' }, { transform: 'rotateY(0deg) translateZ(0) scale(1) rotateZ(0deg)' }];
        anims.push(top.animate(turn, { duration: BOOK_FLIP_MS, fill: 'both' }));
        const sh = shades[ti];
        const shadeKf = dir > 0 ? [{ opacity: 0 }, { opacity: .6, offset: .5 }, { opacity: 0 }] : [{ opacity: .6 }, { opacity: 0 }];
        anims.push(sh.animate(shadeKf, { duration: BOOK_FLIP_MS, easing: 'linear', fill: 'both' }));
      }
      fallback = setTimeout(() => finish(id), BOOK_FLIP_MS + 250);   // شبكة أمان لو توقفت الحركة
      Promise.all(anims.map(an => an.finished)).then(() => finish(id), () => finish(id));
    }
    // طلب تقليب: لو فيه حركة شغالة تتخزن في الطابور (بحد أقصى) بدل ما تضيع
    function request(dir) {
      if (n < 2) return;
      if (!busy) step(dir);
      else pending = Math.max(-BOOK_QUEUE, Math.min(BOOK_QUEUE, pending + dir));
    }
    /* لا تقليب تلقائي: الكتاب يتقلب بضغطة الزائر فقط، ويرجع للغلاف فورا كلما دخل مجال الرؤية من جديد */
    let visible = false;
    const band = bk.closest('.band');
    const sceneOk = () => !document.documentElement.classList.contains('stage-on') || !band || band.classList.contains('active');
    const resetInstant = () => { stopAll(); busy = false; pending = 0; stepId++; cur = 0; paint(); say(); };
    let swipedAt = -1e9;
    const zone = (cls, label, d) => h('button', { class: 'bk-zone ' + cls, type: 'button', 'aria-label': label,
      onclick: () => { if (performance.now() - swipedAt > 400) request(d); } });
    stage.append(h('div', { class: 'bk-end', 'aria-hidden': 'true' }), ...sheets, zone('bk-zprev', ui('book.prev'), -1), zone('bk-znext', ui('book.next'), 1));
    bk.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { request(fwd()); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { request(-fwd()); e.preventDefault(); }
    });
    // سحب بالإصبع: نفس اتجاه حركة الورقة (يسار في الإنجليزي = التالي، ويمين في العربي = التالي)
    let sx = null, sy = null;
    bk.addEventListener('touchstart', e => { if (e.touches.length !== 1) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    bk.addEventListener('touchcancel', () => { sx = null; }, { passive: true });
    bk.addEventListener('touchend', e => {
      if (sx == null || e.changedTouches.length !== 1) { sx = null; return; }
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return;   // سحبة قصيرة أو رأسية (تمرير الصفحة) لا تقلب
      swipedAt = performance.now();
      request(-Math.sign(dx) * fwd());
    }, { passive: true });
    // v77: الضغط على الصورة نفسها (مش الأطراف الجانبية) يفتحها بحجم كامل عند الصفحة الحالية — زي اللوجوهات بالظبط
    bk.addEventListener('click', e => {
      if (e.target.closest('.bk-zone')) return;                       // الأطراف الجانبية دورها التقليب
      if (performance.now() - swipedAt < 400) return;                 // دي سحبة تقليب مش ضغطة
      lightbox(pages.map((pg, i) => ({ src: pg.src, title: title + ' — ' + (i + 1) })), cur);
    });
    const evalVis = () => {
      const r = bk.getBoundingClientRect();
      const ratio = r.height ? Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / r.height : 0;
      const on = ratio >= .4 && bk.offsetParent !== null && sceneOk();
      if (on === visible) return;
      visible = on;
      if (visible) resetInstant();
    };
    let visTick = false;
    const evalVisThrottled = () => { if (visTick) return; visTick = true; requestAnimationFrame(() => { visTick = false; evalVis(); }); };
    addEventListener('scroll', evalVisThrottled, { passive: true });
    const visPoll = setInterval(evalVis, 900);
    const mo = band ? new MutationObserver(evalVis) : null;
    if (mo) mo.observe(band, { attributes: true, attributeFilter: ['class'] });
    bookTeardowns.push(() => { clearInterval(visPoll); removeEventListener('scroll', evalVisThrottled); if (mo) mo.disconnect(); stopAll(); });
    const navBtn = (side, label, d) => { const b = h('button', { class: 'g-btn', type: 'button', 'aria-label': label, onclick: () => request(d) }); b.innerHTML = svg(side); return b; };
    // ترتيب الأزرار حسب الاتجاه: في العربي "التالي" على اليسار (سهم لليسار) و"السابق" على اليمين
    const navItems = rtl()
      ? [navBtn('l', ui('book.next'), 1), count, navBtn('r', ui('book.prev'), -1)]
      : [navBtn('l', ui('book.prev'), -1), count, navBtn('r', ui('book.next'), 1)];
    paint(); say();
    bk.append(stage);
    return h('figure', { class: 'bk-wrap' },
      bk,
      h('div', { class: 'g-nav bk-nav' }, ...navItems),
      t(book.title) && h('figcaption', { class: 'bk-cap' }, t(book.title)));
  }

  /* ---------- أقسام المطبوعات: كل نوع لوحده بطريقة عرض مختلفة ---------- */
  // v40 بطلب المستخدم: الرول أب والاستيكرات في شريط متحرك مثل قسم تصميمات السوشيال ميديا بالظبط
  // (وضعا stand وduo القديمان محتفظ بهما في الكود لو رغب في الرجوع إليهما)
  const PRINT_MODES = { brochure: 'book', rollup: 'reel', stickers: 'pairs', card: 'fan', folder: 'reel', banner: 'grid', products: 'grid', company: 'reel', other: 'grid' };
  let reelSeq = 0;
  function subReel(list, slots, fills, dir, opts) {
    const uid = ++reelSeq;
    const wrap = h('div', { class: 'pr-reel' },
      h('div', { class: 'g-stage', id: 'prStage' + uid, role: 'group' }),
      h('div', { class: 'g-nav' },
        (() => { const b = h('button', { class: 'g-btn', id: 'prPrev' + uid, type: 'button', 'aria-label': ui('gallery.prev') }); b.innerHTML = svg('l'); return b; })(),
        (() => { const b = h('button', { class: 'g-btn', id: 'prNext' + uid, type: 'button', 'aria-label': ui('gallery.next') }); b.innerHTML = svg('r'); return b; })()));
    fills.push(() => createReel('prStage' + uid, 'prPrev' + uid, 'prNext' + uid, dir == null ? -1 : dir, opts).fill(list, slots));
    return wrap;
  }

  /* ---------- لايت بوكس زوج الاستيكر: التصميم أولا وتحته موك أب المنتج ---------- */
  function pairLightbox(pairs, start) {
    let cur = start; const wrapI = i => ((i % pairs.length) + pairs.length) % pairs.length;
    const rtlNext = document.dir === 'rtl';   // v77: نفس قاعدة اللايت بوكس — في العربي "التالي" على الشمال
    const dlg = h('dialog', { class: 'media lb lb-pair', 'aria-label': ui('prints.title') });
    const imgA = h('img', { alt: '', decoding: 'async' }), imgB = h('img', { alt: '', decoding: 'async' }), cap = h('p', { class: 'lb-cap' });
    const show = i => {
      cur = wrapI(i); const p = pairs[cur];
      imgA.src = safeSrc(p.src); imgA.alt = t(p.title) || '';
      if (p.mock) { imgB.src = safeSrc(p.mock); imgB.alt = ''; imgB.hidden = false; } else imgB.hidden = true;
      cap.textContent = t(p.title) || ''; cap.hidden = !cap.textContent;
    };
    const mk = (cls, label, side, fn) => { const b = h('button', { class: 'lb-btn ' + cls, type: 'button', 'aria-label': label, onclick: e => { e.stopPropagation(); fn(); } }); b.innerHTML = svg(side); return b; };
    dlg.append(h('button', { class: 'media-close', type: 'button', 'aria-label': ui('motion.close'), onclick: () => dlg.close() }, '✕'),
      h('div', { class: 'media-body' }, imgA, imgB, cap),
      mk('lb-l', ui(rtlNext ? 'gallery.next' : 'gallery.prev'), 'l', () => show(cur + (rtlNext ? 1 : -1))), mk('lb-r', ui(rtlNext ? 'gallery.prev' : 'gallery.next'), 'r', () => show(cur + (rtlNext ? -1 : 1))));
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('media-body')) dlg.close(); });
    dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(cur + (rtlNext ? -1 : 1)); else if (e.key === 'ArrowLeft') show(cur + (rtlNext ? 1 : -1)); });
    dlg.addEventListener('close', () => { document.body.classList.remove('lock'); dlg.remove(); });
    document.body.append(dlg); show(cur); document.body.classList.add('lock'); dlg.showModal();
  }

  /* ---------- شريط أزواج الاستيكرات المتحرك: موك أب ثم تصميم بالتبادل، والضغط على أي منهما يفتح زوجه ---------- */
  function pairReel(items, fills) {
    const pairs = items.filter(it => it && it.src);
    const tilesData = [];
    pairs.forEach((p, pi) => {
      if (p.mock) tilesData.push({ p, pi, kind: 'mock' });
      tilesData.push({ p, pi, kind: 'design' });
    });
    const uid = ++reelSeq;
    let R;
    const opts = {
      tile: td => {
        const src = td.kind === 'mock' ? td.p.mock : td.p.src;
        const alt = (t(td.p.title) || ui('prints.title')) + ' — ' + ui(td.kind === 'mock' ? 'prints.mockup' : 'prints.design');
        const img = h('img', { src: safeSrc(src), alt, draggable: 'false', decoding: 'async', loading: 'lazy' });
        const tile = h('button', { class: 'g-tile', type: 'button', 'aria-label': alt, onclick: () => { if (!R.moved) pairLightbox(pairs, td.pi); } }, img);
        // بدون ratio في البيانات: نقرأ المقاس الحقيقي بعد التحميل فلا تتقص الصورة أبدا
        img.addEventListener('load', () => { if (img.naturalWidth) { tile.style.setProperty('--r', img.naturalWidth + ' / ' + img.naturalHeight); R.measure(); } });
        return tile;
      }
    };
    const wrap = h('div', { class: 'pr-reel' },
      h('div', { class: 'g-stage', id: 'prStage' + uid, role: 'group' }),
      h('div', { class: 'g-nav' },
        (() => { const b = h('button', { class: 'g-btn', id: 'prPrev' + uid, type: 'button', 'aria-label': ui('gallery.prev') }); b.innerHTML = svg('l'); return b; })(),
        (() => { const b = h('button', { class: 'g-btn', id: 'prNext' + uid, type: 'button', 'aria-label': ui('gallery.next') }); b.innerHTML = svg('r'); return b; })()));
    fills.push(() => { R = createReel('prStage' + uid, 'prPrev' + uid, 'prNext' + uid, 1, opts); R.fill(tilesData, 8); });
    return wrap;
  }
  function tileOf(it, i, plain, cls) {
    const base = cls + (it && it.href ? ' is-link' : '');
    if (!it) return h('div', { class: base + ' is-empty', style: '--i:' + i, 'aria-hidden': 'true' });
    const img = h('img', { src: safeSrc(it.src), alt: t(it.title) || '', draggable: 'false', loading: 'lazy', onerror: e => { const t2 = e.target.closest('.st-tile, .sc-tile, .fn-tile, .pg-tile'); (t2 || e.target).classList.add('is-broken'); } });
    const tag = it.href && (t(it.title) || t(it.client)) ? h('span', { class: 'g-tag' }, h('b', {}, t(it.title)), t(it.client) && h('small', {}, t(it.client))) : null;
    const el = it.href
      ? h('a', { class: base, href: it.href, 'aria-label': t(it.title) || '', draggable: 'false' }, img, tag)
      : h('button', { class: base, type: 'button', 'aria-label': t(it.title) || ui('gallery.item'), onclick: () => lightbox(plain, plain.indexOf(it)) }, img);
    el.style.setProperty('--r', it.ratio || '1 / 1');
    el.style.setProperty('--i', i);
    return el;
  }
  function modeBody(mode, items, slots, fills, books, catId) {
    const plain = items.filter(x => x && !x.href);
    const base = items.length ? items : Array.from({ length: slots }, () => null);
    if (mode === 'book') {
      const list = h('div', { class: 'bk-list' }, ...(books || []).map(bookEl).filter(Boolean));
      // صور بروشور مفردة (بدون كتاب) تظهر تحت الكتب كشبكة
      if (plain.length) { const g = h('div', { class: 'pgrid' }, plain.map((it, i) => tileOf(it, i, plain, 'pg-tile'))); return h('div', {}, list, g); }
      return list;
    }
    if (mode === 'duo') return h('div', { class: 'duo' }, base.map((it, i) => {
      if (!it) return h('div', { class: 'duo-tile is-empty', style: '--i:' + i, 'aria-hidden': 'true' });
      const kids = [h('img', { class: 'duo-a', src: safeSrc(it.src), alt: t(it.title) || '', draggable: 'false', loading: 'lazy' })];
      if (it.mock) kids.push(h('img', { class: 'duo-b', src: safeSrc(it.mock), alt: '', 'aria-hidden': 'true', draggable: 'false', loading: 'lazy' }));
      if (it.mock) kids.push(h('span', { class: 'duo-badge', 'aria-hidden': 'true' }, h('em', { class: 'duo-t1' }, ui('prints.design')), h('em', { class: 'duo-t2' }, ui('prints.mockup'))));
      const el = h('button', { class: 'duo-tile' + (it.mock ? ' has-mock' : ''), type: 'button', 'aria-label': t(it.title) || ui('gallery.item') }, ...kids);
      el.style.setProperty('--r', it.ratio || '1 / 1');
      el.style.setProperty('--i', i);
      el.addEventListener('click', () => { if (el.classList.contains('has-mock')) el.classList.toggle('show-mock'); });
      return el;
    }));
    if (mode === 'stand') return h('div', { class: 'stand' }, base.map((it, i) => tileOf(it, i, plain, 'st-tile')));
    if (mode === 'scatter') return h('div', { class: 'sct' }, base.map((it, i) => {
      const el = tileOf(it, i, plain, 'sc-tile');
      el.style.setProperty('--x', ((i * 29 + 6) % 76) + '%');
      el.style.setProperty('--y', ((i * 41 + 8) % 58) + '%');
      el.style.setProperty('--rot', (((i * 53) % 26) - 13) + 'deg');
      el.style.zIndex = (i * 7) % 4;
      return el;
    }));
    if (mode === 'fan') { const mid = (base.length - 1) / 2; return h('div', { class: 'fan' }, base.map((it, i) => { const el = tileOf(it, i, plain, 'fn-tile'); el.style.setProperty('--rot', ((i - mid) * 9) + 'deg'); el.style.zIndex = i; return el; })); }
    if (mode === 'reel') return subReel(items, slots, fills, catId === 'rollup' ? 1 : -1);   // الرول أب يتحرك مثل شريط السوشيال (يمينا)
    if (mode === 'pairs') return pairReel(items, fills);
    return h('div', { class: 'pgrid' }, base.map((it, i) => tileOf(it, i, plain, 'pg-tile')));
  }
  function renderPrints() {
    const d = D.prints, body = $('printsBody'); if (!body) return;
    teardownBooks();   // إيقاف تقليب الكتب القديمة قبل إعادة الرسم
    for (let i = reels.length - 1; i >= 0; i--) if (!reels[i].stage.isConnected) reels.splice(i, 1);   // أشرطة أقسام حُذفت عند إعادة الرسم
    const all = orderBy([...(d.items || []).filter(i => i.src), ...fromProjects('prints')]);
    const books = (d.books || []).filter(b => (b.pages || []).some(p => p && p.src));
    const slots = d.slots || 4, fills = [], secs = [], cats = [];
    (d.categories || []).forEach(cat => {
      const items = all.filter(i => i.category === cat.id);
      const mode = PRINT_MODES[cat.id] || 'grid';
      if (!items.length && !(cat.id === 'brochure' && books.length)) return;   // القسم الفاضي لا يظهر (بدون خانات فاضية)
      if (cat.id === 'other' && !items.length) return;        // "أخرى" تظهر فقط عند وجود أعمال
      if (cat.id === 'company' && !items.length) return;      // شغل الشركات يظهر عند إضافة مشاريع (section: "prints")
      if (cat.id === 'brochure' && !books.length && !items.length) return;   // لا كتب ولا صفحات: لا قسم
      const sec = h('section', { class: 'pr-sec mode-' + mode, id: 'pr-' + cat.id, 'aria-label': t(cat.label) },
        h('header', { class: 'pr-head' }, h('h3', { class: 'pr-title' }, t(cat.label)), (mode === 'book' && h('p', { class: 'pr-hint' }, ui('book.hint'))) || (cat.hint && h('p', { class: 'pr-hint' }, t(cat.hint)))),
        modeBody(mode, items, slots, fills, cat.id === 'brochure' ? books : null, cat.id));
      secs.push(sec); cats.push(cat);
    });
    // شريط أقسام فرعية أعلى المطبوعات: تاب واحد مفعّل دائما يعرض قسما واحدا في مكانه
    // دون أي تحريك للصفحة (ونفس الروابط في قائمة "المطبوعات" بشريط التنقل تفعّل تابها)
    const chips = h('div', { class: 'pr-chips', role: 'navigation', 'aria-label': ui('prints.title') },
      ...cats.map((cat, i) => h('a', { class: 'pr-chip' + (i ? '' : ' on'), href: '#pr-' + cat.id, 'data-pr': 'pr-' + cat.id }, t(cat.label))));
    const applyFilter = id => {   // id = cat.id (تاب واحد ظاهر دائما)
      if (!cats.some(c => c.id === id)) id = cats[0] && cats[0].id;
      secs.forEach(sec => { sec.hidden = (sec.id !== 'pr-' + id); });
      chips.querySelectorAll('.pr-chip').forEach(c => c.classList.toggle('on', c.dataset.pr === 'pr-' + id));
      // أشرطة التاب الظاهر: أعد قياسها، والتي امتلأت وهي مخفية أعد ملءها بعرضها الحقيقي
      const shown = secs.find(sec => sec.id === 'pr-' + id);
      requestAnimationFrame(() => reels.forEach(R => {
        if (!R.stage.isConnected || !shown || !shown.contains(R.stage)) return;
        if (R.deferred) { R.deferred = false; R.fill(R.list, R.empties); } else R.measure();
      }));
    };
    prFilterApply = applyFilter;
    chips.addEventListener('click', e => {
      const a = e.target.closest('.pr-chip'); if (!a) return;
      e.preventDefault(); e.stopPropagation();   // منع القفز: التبديل في مكانه فقط
      applyFilter(a.dataset.pr.replace(/^pr-/, ''));
    });
    body.replaceChildren(chips, ...secs);
    applyFilter(cats[0] && cats[0].id);   // الافتراضي: أول قسم فقط
    // تظليل شيب القسم الظاهر أثناء النزول
    const spy = new IntersectionObserver(es => {
      es.forEach(en => {
        if (!en.isIntersecting) return;
        body.querySelectorAll('.pr-chip.on').forEach(c => c.classList.remove('on'));
        const chip = body.querySelector('.pr-chip[data-pr="' + en.target.id + '"]');
        if (chip) chip.classList.add('on');
      });
    }, { rootMargin: '-30% 0px -55% 0px' });
    secs.forEach(sec => spy.observe(sec));
    bookTeardowns.push(() => spy.disconnect());
    fills.forEach(f => f());
    secs.forEach(arm);
  }
  addEventListener('resize', () => setTimeout(() => reels.forEach(R => R.measure()), 100));

  let prFilterApply = null;   // دالة تفعيل تاب المطبوعات الحالية (تُسند عند كل إعادة رسم)
  /* روابط أقسام المطبوعات الفرعية (#pr-...): قفز سلس حتى في وضع المشاهد */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#pr-"]'); if (!a) return;
    const el = $(a.getAttribute('href').slice(1)); if (!el) return;
    e.preventDefault();
    if (prFilterApply) prFilterApply(el.id.replace(/^pr-/, ''));   // إظهار القسم المطلوب لو كان مخفيًا بتاب آخر
    const jump = () => el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const band = $('prints');
    if (document.documentElement.classList.contains('stage-on') && band && !band.classList.contains('active')) {
      const navA = document.querySelector('.menu a[href="#prints"]');
      if (navA) navA.click();   // الانتقال لمشهد المطبوعات أولا ثم النزول للقسم
      setTimeout(jump, 700);
    } else jump();
    const burger = $('burger');
    if (burger && burger.getAttribute('aria-expanded') === 'true') burger.click();   // قفل قائمة الموبايل بعد الاختيار
  });

  /* ---------- قسم الهوية البصرية: كروت، الضغط يفتح صور الهوية ---------- */
  function renderIdentity() {
    const grid = $('idGrid'); if (!grid) return;
    const list = orderBy((D.gallery.identities || []).filter(i => i && (i.cover || (i.images || []).length)));
    const slots = D.gallery.identitySlots != null ? D.gallery.identitySlots : 3;
    const cards = list.map((it, i) => {
      const imgs = [{ src: it.cover }, ...(it.images || [])].filter(x => x && x.src);
      const behind = imgs.slice(1, 3);   // صورتان خلف الغلاف تتفتّحان عند الـ hover
      const stack = h('span', { class: 'id-stack' },
        ...behind.map(x => h('img', { src: safeSrc(x.src), alt: '', 'aria-hidden': 'true', draggable: 'false', loading: 'lazy', onerror: e => e.target.remove() })),
        h('img', { src: safeSrc(imgs[0].src), alt: t(it.title) || '', draggable: 'false', loading: 'lazy', onerror: e => e.target.closest('.id-card').classList.add('is-empty') }));
      return h('button', { class: 'id-card', type: 'button', style: '--i:' + i, 'aria-label': t(it.title) || ui('identity.item'), onclick: () => lightbox(imgs, 0) },
        stack,
        h('span', { class: 'id-cap' }, h('b', {}, t(it.title) || ''), t(it.client) && h('small', {}, t(it.client))));
    });
    const empties = list.length ? Math.max(0, slots - list.length) : slots;
    for (let i = 0; i < empties; i++) cards.push(h('div', { class: 'id-card is-empty', style: '--i:' + (cards.length + i), 'aria-hidden': 'true' }, h('span', { class: 'id-stack' })));
    grid.replaceChildren(...cards);
    arm(grid);
  }

  /* ---------- مشهد اللوجوهات ---------- */
  // متوسط لون كل لوجو (بدون الخلفية البيضاء) لترتيب اللوجوهات بحيث لا يتجاور لوجوهان متشابهان في اللون
  const colorOf = src => new Promise(res => {
    const im = new Image(); let done = false; const end = v => { if (!done) { done = true; res(v); } };
    im.onload = () => { try {
      const c = document.createElement('canvas'); c.width = c.height = 24; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 24, 24);
      const d = x.getImageData(0, 0, 24, 24).data; let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 40 || (d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235)) continue; r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
      end(n ? [r / n, g / n, b / n] : [210, 210, 210]);
    } catch (e) { end(null); } };
    im.onerror = () => end(null); im.src = src; setTimeout(() => end(null), 2500);
  });
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  function spread(list, cols) {   // كل لوجو يُختار الأبعد لونا عن اللي قبله
    const out = [list[0]], rest = list.slice(1);
    while (rest.length) { const last = cols.get(out[out.length - 1]); let bi = 0, bd = -1; rest.forEach((it, i) => { const d = dist(cols.get(it), last); if (d > bd) { bd = d; bi = i; } }); out.push(rest.splice(bi, 1)[0]); }
    return refine(out, cols);
  }
  // تحسين: نبدّل أماكن اللوجوهات حتى لا يكون في نفس الشاشة (3 جيران) لوجوهان متقاربان في اللون
  function refine(arr, cols) {
    const n = arr.length, cost = a => { let c = 0; for (let i = 0; i < n; i++) for (let j = 1; j <= 3; j++) c += (4 - j) / (1 + dist(cols.get(a[i]), cols.get(a[(i + j) % n])) / 40); return c; };
    let best = cost(arr);
    for (let pass = 0; pass < 6; pass++) { let moved = false;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { [arr[i], arr[j]] = [arr[j], arr[i]]; const c = cost(arr); if (c < best - 1e-9) { best = c; moved = true; } else [arr[i], arr[j]] = [arr[j], arr[i]]; }
      if (!moved) break; }
    return arr;
  }
  let logoKey = '';
  function drawLogos(list) {
    const box = $('logoRows'); if (!box) return;
    if (!box.dataset.errBound) { box.dataset.errBound = 1; box.addEventListener('error', e => { const tile = e.target.closest && e.target.closest('.lg-tile'); if (tile) tile.classList.add('is-broken'); }, true); }
    const n = list.length;
    // صف واحد متحرك يضم كل اللوجوهات على خط واحد (تعليمات المستخدم)، والترتيب اللوني
    // (spread) يعمل قبل العرض في تبقى الألوان مخلوطة على امتداد الصف.
    const rows = [list];
    const per = Math.max(10, D.gallery.logoSlots || 10);
    box.replaceChildren(...rows.map((r, k) => {
      const tiles = Array.from({ length: Math.max(per, r.length) }, (_, i) => r[i]
        ? h('button', { class: 'lg-tile', type: 'button', 'aria-label': t(r[i].title) || ui('logos.item'), onclick: () => lightbox(list, list.indexOf(r[i]), { white: 1 }) }, h('img', { src: safeSrc(r[i].src), alt: t(r[i].title) || '', draggable: 'false', loading: 'lazy' }))
        : h('div', { class: 'lg-tile is-empty', 'aria-hidden': 'true' }));
      const copies = Math.max(3, Math.ceil(2400 / (tiles.length * 260)) + 1);   /* v41: عرض الكارت الجديد بعد تكبير اللوجوهات */
      const track = h('div', { class: 'lg-track', style: '--c:' + copies + ';animation-duration:' + Math.round(tiles.length * 260 / 26) + 's' },
        ...Array.from({ length: copies }, (_, ci) => tiles.map(x => { const c = x.cloneNode(true); if (ci) { c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; } if (c.tagName === 'BUTTON') { const s = c.querySelector('img').getAttribute('src'); c.onclick = () => lightbox(list, Math.max(0, list.findIndex(l => safeSrc(l.src) === s)), { white: 1 }); } return c; })).flat());
      return h('div', { class: 'lg-row st' + (k ? ' rev' : '') }, track);
    }));
  }
  function renderLogos(list) {
    const key = list.map(i => i.src).join('|');
    drawLogos(list);                                   // أولا بالترتيب المكتوب (فوري)
    if (list.length < 8 || list.some(i => i.order != null) || key === logoKey) return;   // order يدوي = لا ترتيب تلقائي
    logoKey = key;
    Promise.all(list.map(i => colorOf(safeSrc(i.src)))).then(cols => {
      if (cols.some(c => !c)) return;                  // لو المتصفح منع قراءة الألوان نترك الترتيب كما هو
      const m = new Map(list.map((it, i) => [it, cols[i]])); drawLogos(spread(list, m));
    });
  }

  /* ---------- السوشيال: ترتيب عشوائي في كل تحميل (كل الشركات مختلطة) ---------- */
  let shuffled = null, shuffledKey = '';
  function socialShuffled() {
    const list = orderBy((D.gallery.social || []).filter(i => i.src));
    const key = list.map(i => i.src).join('|');
    if (key !== shuffledKey || !shuffled) {
      shuffledKey = key; shuffled = list.slice();
      for (let i = shuffled.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const tmp = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = tmp; }
    }
    return shuffled;
  }

  let socialKey = '';
  // بعد الخلط العشوائي: إعادة ترتيب بالألوان حتى لا تتجاور تصميمات متشابهة اللون (نفس فكرة اللوجوهات)
  function spreadSocial(list) {
    const key = list.map(i => i.src).join('|');
    if (key === socialKey || list.length < 6) return;
    socialKey = key;
    Promise.all(list.map(i => colorOf(safeSrc(i.src)))).then(cols => {
      if (cols.some(c => !c)) return;
      const m = new Map(list.map((it, i) => [it, cols[i]]));
      shuffled = spread(list, m); shuffledKey = key;   // ثبّت الترتيب اللوني
      if (social) social.fill(shuffled);
    });
  }

  /* v76: زرار "مشاهدة الكل" للسوشيال: شبكة بكل التصميمات الفريدة (window.SOCIAL_ALL)، والضغط على تصميم يفتح المكبّر الموجود بالتنقل السابق/التالي */
  // v79: التصاميم المستقلة (بدون حملات ولا مجموعات): هي اللي بتتفتح لوحدها في الشريط وفي "مشاهدة الكل"
  function standaloneSocial() { return (window.SOCIAL_ALL || []).filter(i => i && i.src); }
  function openSocialAll() {
    const list = standaloneSocial();
    if (!list.length) return;
    const dlg = h('dialog', { class: 'media sm-all', 'aria-label': ui('socialmedia.title') });
    const tiles = list.map((it, i) => h('button', { class: 'sm-all-tile', type: 'button', 'aria-label': t(it.alt) || ('' + (i + 1)), onclick: () => {
      const box = lightbox(list, i, { solo: 1 });
      box.addEventListener('close', () => document.body.classList.add('lock'));   // المكبّر يفكّ القفل، والشبكة لسه مفتوحة
    } }, h('img', { src: safeSrc(it.src), alt: '', loading: 'lazy', decoding: 'async' })));
    dlg.append(h('button', { class: 'media-close', type: 'button', 'aria-label': ui('motion.close'), onclick: () => dlg.close() }, '✕'),
      h('div', { class: 'sm-all-body' }, h('div', { class: 'sm-all-grid' }, ...tiles)));
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { document.body.classList.remove('lock'); dlg.remove(); });
    document.body.append(dlg); document.body.classList.add('lock'); dlg.showModal();
  }
  let smAllBound = false;

  let social = null, camp = null, sm = null;
  // رجوع من صفحة حملة: نرجع لنفس مكان الحملات اللي كنا فيه (sessionStorage، مرة واحدة)
  // v66: مكان الرجوع = سكرول الصفحة، أو سكرول قسم المشهد (.band) لو الموقع في وضع المشهد
  function returnY(el) { const b = el && el.closest ? el.closest('.band') : null; return Math.round(window.scrollY || (b ? b.scrollTop : 0)); }
  // v66: الرجوع يرجع لقسم الحملات مباشرة من غير ما يلف على الهيرو (الهاش يحدد المشهد، والسكرول يتطبق بعد الرسم)
  function restoreReturn() {
    let y = null;
    try { y = sessionStorage.getItem('hyvReturn'); sessionStorage.removeItem('hyvReturn'); } catch (x) {}
    const id = location.hash.slice(1);
    if (y === null || (id !== 'campaigns' && id !== 'socialmedia')) return;
    const apply = () => { const band = document.getElementById(id); if (band && band.classList.contains('band')) band.scrollTop = +y; window.scrollTo(0, +y); };
    requestAnimationFrame(() => requestAnimationFrame(apply));
    setTimeout(apply, 350);
  }
  // v69: لا يوجد معرض أعلى الصفحة (#gallery اتشال): الرندر ما بيقفش لو عنصر ناقص، وكل جزء يتملى لو موجود
  function render() {
    const list = socialShuffled();
    if (!social && $('gStage') && $('gPrev') && $('gNext')) social = createReel('gStage', 'gPrev', 'gNext', 1, { solo: 1 });
    if (!camp && $('cStage')) camp = createReel('cStage', null, null, -1, { grid: true, remember: true });
    if (!sm && $('smStage')) sm = createReel('smStage', 'smPrev', 'smNext', -1, { alwaysNav: true, remember: true, solo: 1 });
    // شبكة الحملات = الحملات الموجودة بس (لا خانات فاضية)
    if (camp) {
      const ct = campaignTiles(fromProjects('social'), 8); camp.fill(ct, 0);
      // عدد الصفوف حسب عدد الحملات الفعلي (على الموبايل عمودين) عشان الكروت ما تتصغرش على صفوف فاضية
      const cs = $('campaigns'); if (cs) { const cols = parseInt(getComputedStyle(cs).getPropertyValue('--cols')) || 4; cs.style.setProperty('--rows', Math.max(1, Math.ceil(ct.length / cols))); }
      restoreReturn();
      renderCampStrips(ct);
    }
    // v79: شريط السوشيال = التصاميم المستقلة، كل تصميم يتفتح لوحده (مش مجموعات عملاء فيها تصاميم عشوائية)
    if (sm) sm.fill(standaloneSocial(), 6);
    if (!smAllBound && $('smAll')) { smAllBound = true; $('smAll').addEventListener('click', openSocialAll); }
    if (social && list.length) { social.fill(list); spreadSocial(list); }
    renderLogos(orderBy((D.gallery.logos || []).filter(i => i.src)));
    renderIdentity();
    renderPrints();
    cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick);
  }
  window.Gallery = { render };
})();
