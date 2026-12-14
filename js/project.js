/* =====================================================================
   js/project.js — قالب صفحة المشروع (واحد لكل المشاريع).
   الرابط: project.html?s=projects&p=slug  (أو s=ailab لأعمال المعمل)
   أي حقل غير موجود في البيانات لا يظهر قسمه إطلاقا.
   ===================================================================== */
(function () {
  'use strict';
  const { D, t, ui, h, imgEl, safeUrl, fmtDate, videoNode, openLightbox, SOC } = App;
  const q = new URLSearchParams(location.search);
  const src = q.get('s') === 'ailab' ? 'ailab' : 'projects';
  const slug = q.get('p');
  const list = src === 'ailab' ? D.ailab.items : D.projects.items;
  const item = list.find(x => x.slug === slug);
  const sec = item && item.section;   // رجوع لنفس القسم الذي جاء منه (كامبين / مطبوعات / مشاريع)
  // صفحات الحملات وتصميمات السوشيال ميديا: شبكة ثابتة بمقاس واحد لكل تصميم (بدون غلاف كبير)
  const isCamp = sec === 'social' || sec === 'socialmedia';
  // v98: صفحات الحملات الإعلانية (قسم الحملات فقط): بدون اسم فوق، وكل تصميم بيتعرض كبير لوحده في الشاشة
  const isAd = sec === 'social';
  const parent = src === 'ailab' ? 'ailab' : sec === 'social' ? 'campaigns' : sec === 'socialmedia' ? 'socialmedia' : sec === 'prints' ? 'prints' : 'works';
  const backHref = 'index.html#' + parent;
  // v69: زر الرجوع رابط مباشر لقسم الحملات (index.html#campaigns) بدون history.back، فالرجوع يفتح القسم على طول بلا ومضة من الهيرو
  const backFab = h('a', { class: 'back-fab', href: backHref }, ui('project.floatBack'));
  // أعلى الصفحة الرئيسية (الهيرو) — الزر الأسفل يسار موجود في الـ HTML
  // قائمة الأقسام: نفس ترتيب الـ index، والرئيسية أولا، والقسم الحالي متميز، والأقسام الفاضية مخفية
  const P = D.projects.items, has = s => P.some(p => p.section === s);
  const studioOk = (D.studio.pillars || []).some(p => safeUrl(p.url)) || Object.values(D.studio.channels || {}).some(safeUrl);
  const emptyNav = { campaigns: !has('social'), socialmedia: !has('socialmedia'), identity: !(D.gallery.identities || []).length, prints: !((D.prints.items || []).some(i => i && i.src) || has('prints')), works: !P.some(p => !p.section || p.section === 'works'), ailab: !D.ailab.items.length, studio: !studioOk };
  const NAV = [['top', 'nav.home'], ['about', 'nav.about'], ['socialmedia', 'nav.socialmedia'], ['campaigns', 'nav.campaigns'], ['logos', 'nav.logos'], ['identity', 'nav.identity'], ['prints', 'nav.prints'], ['services', 'nav.services'], ['works', 'nav.works'], ['ailab', 'nav.ailab'], ['experience', 'nav.experience'], ['skills', 'nav.skills'], ['studio', 'nav.studio'], ['contact', 'nav.contact']];
  const menu = document.getElementById('menu');
  if (menu) menu.replaceChildren(...NAV.filter(([id]) => !emptyNav[id]).map(([id, key]) => {
    const on = id === parent;   // القسم اللي المشروع تابع له
    return h('a', { href: 'index.html#' + id, class: [id === 'contact' ? 'menu-cta' : '', on ? 'cur' : ''].filter(Boolean).join(' ') || null, 'aria-current': on ? 'true' : null, 'data-i18n': key }, ui(key));
  }));

  // صفحة غير موجودة: لا نريدها في نتائج البحث
  const noindex = () => { let m = document.querySelector('meta[name="robots"]'); if (!m) { m = document.createElement('meta'); m.name = 'robots'; document.head.append(m); } m.content = 'noindex'; };
  const section = (titleKey, ...content) => h('section', { class: 'pj-sec' }, h('h2', {}, ui(titleKey)), ...content);

  // مقارنة قبل/بعد بشريط سحب
  function beforeAfter(ba) {
    const wrap = h('div', { class: 'ba', style: '--pos:50%' });
    const range = h('input', { type: 'range', min: 0, max: 100, value: 50, 'aria-label': ui('project.slider'), oninput: e => wrap.style.setProperty('--pos', e.target.value + '%') });
    wrap.append(h('div', { class: 'ba-img' }, imgEl(ba.after, ui('project.after'))),
      h('div', { class: 'ba-img ba-top' }, imgEl(ba.before, ui('project.before'))),
      h('span', { class: 'ba-tag ba-l' }, ui('project.before')), h('span', { class: 'ba-tag ba-r' }, ui('project.after')),
      h('span', { class: 'ba-line', 'aria-hidden': 'true' }), range);
    return wrap;
  }

  // v73: مقارنة قبل/بعد بخط عمودي وزر دائري (سحب بالماوس أو اللمس، أو الأسهم من الكيبورد).
  // الخط على اليسار = تظهر صورة "بعد"، والخط على اليمين = تظهر صورة "قبل" (قبل على يسار الخط دائما).
  // الاتجاه ltr داخل المكون عشان منطق اليمين/اليسار يفضل ثابت في الصفحة العربية.
  function compareSlider(cmp) {
    const bi = k => { const v = D.ui[k] || {}; return (v.ar || '') + ' · ' + (v.en || ''); };
    const wrap = h('div', { class: 'cmp', dir: 'ltr', role: 'slider', tabindex: '0', 'aria-label': ui('project.slider'), 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '50', style: '--pos:50%' });
    if (cmp.ratio) wrap.style.setProperty('--ratio', cmp.ratio);
    { const m = /^\s*([\d.]+)\s*\/\s*([\d.]+)\s*$/.exec(cmp.ratio || ''); wrap.style.setProperty('--arn', m ? (m[1] / m[2]).toFixed(4) : '1.7778'); }
    let pos = 50, drag = false;
    const set = v => {
      pos = Math.max(0, Math.min(100, Math.round(v)));
      wrap.style.setProperty('--pos', pos + '%');
      wrap.setAttribute('aria-valuenow', String(pos));
    };
    const fromX = e => { const r = wrap.getBoundingClientRect(); if (r.width) set((e.clientX - r.left) / r.width * 100); };
    wrap.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = true;
      try { wrap.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      wrap.focus({ preventScroll: true });
      fromX(e);
      e.preventDefault();
    });
    wrap.addEventListener('pointermove', e => { if (drag) fromX(e); });
    const stop = () => { drag = false; };
    wrap.addEventListener('pointerup', stop);
    wrap.addEventListener('pointercancel', stop);
    wrap.addEventListener('lostpointercapture', stop);
    wrap.addEventListener('keydown', e => {
      const big = e.shiftKey ? 10 : 2;
      const v = { ArrowLeft: pos - big, ArrowDown: pos - big, ArrowRight: pos + big, ArrowUp: pos + big, PageDown: pos - 10, PageUp: pos + 10, Home: 0, End: 100 }[e.key];
      if (v == null) return;
      e.preventDefault();
      set(v);
    });
    const ns = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(ns, 'svg');
    icon.setAttribute('viewBox', '0 0 24 24'); icon.setAttribute('aria-hidden', 'true'); icon.setAttribute('focusable', 'false');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M9 6l-6 6 6 6M15 6l6 6-6 6');
    icon.append(path);
    wrap.append(
      h('div', { class: 'cmp-img' }, imgEl(cmp.after.src, t(cmp.after.alt) || ui('project.after'))),
      h('div', { class: 'cmp-img cmp-before' }, imgEl(cmp.before.src, t(cmp.before.alt) || ui('project.before'))),
      h('span', { class: 'cmp-line', 'aria-hidden': 'true' }),
      h('span', { class: 'cmp-handle', 'aria-hidden': 'true' }, icon),
      h('span', { class: 'cmp-tag cmp-l', 'aria-hidden': 'true' }, bi('project.before')),
      h('span', { class: 'cmp-tag cmp-r', 'aria-hidden': 'true' }, bi('project.after')));
    return wrap;
  }

  // كارت فيديو: يوتيوب/فيميو يفتح داخل الصفحة، وجوجل درايف وغيره يفتح الرابط في تبويب جديد
  function videoLink(v) {
    const p = App.parseVideo(v) || {}, title = t(v.title) || ui('project.video');
    const thumb = h('div', { class: 'vthumb', style: '--ratio:16 / 9' }, v.thumb ? imgEl(v.thumb, title) : null, h('span', { class: 'vplay', 'aria-hidden': 'true' }));
    if (!v.thumb) thumb.classList.add('no-img');
    const cap = h('div', { class: 'work-cap' }, h('h3', {}, title));
    if (['youtube', 'vimeo'].includes(p.kind)) return h('button', { class: 'video', type: 'button', 'aria-label': ui('motion.play') + ': ' + title, onclick: () => { const n = videoNode(p, title); if (n) App.openVideo(n, title); } }, thumb, cap);
    return h('a', { class: 'video', href: safeUrl(v.url), target: '_blank', rel: 'noopener noreferrer', 'aria-label': title + ' - ' + ui('motion.open') }, thumb, cap);
  }
  function render() {
    const root = document.getElementById('project');
    document.querySelectorAll('.back-fab').forEach(n => n.remove());
    document.body.append(backFab);
    document.body.classList.toggle('is-campaign', isCamp);
    document.body.classList.toggle('is-adcamp', isAd);
    document.documentElement.classList.toggle('adcamp-page', isAd);
    if (!item) { document.title = D.site.name || ''; noindex(); root.replaceChildren(h('div', { class: 'empty' }, h('p', { class: 'empty-title' }, ui('project.notFound')))); return; }

    const cats = src === 'ailab' ? D.ailab.labs : D.projects.categories;
    const cat = cats.find(c => c.id === (item.category || item.lab));
    const meta = [[ 'project.category', !isCamp && cat && t(cat.label) ], [ 'project.client', t(item.client) ], [ 'project.date', fmtDate(item.date) ], ['project.tool', item.tool]].filter(m => m[1]);
    const text = (k, v) => t(v) ? h('section', { class: 'pj-sec' }, h('h2', {}, ui(k)), h('p', {}, t(v))) : null;

    // v63: صفحات الحملات تعرض الصور بالترتيب المعتمد (الشعار أولا) وبلا تكرار
    if (isCamp && item && window.CAMP_ORDER && window.CAMP_ORDER[item.slug] && (item.images || []).length) {
      const bySrc = new Map(item.images.map(i => [i.src, i]));
      const seen = new Set();
      item.images = window.CAMP_ORDER[item.slug].filter(sr => bySrc.has(sr) && !seen.has(sr) && seen.add(sr)).map(sr => bySrc.get(sr));
    }
    // v76: compare.at = عدد الصور اللي تظهر قبل شريط قبل/بعد (الباقي بعده)
    const cmpAt = item.compare && Number.isInteger(item.compare.at) ? item.compare.at : null;
    const imgBlock = list => list.length > 0 && h('div', { class: 'pj-images' }, list.map(i => h('figure', { class: 'zoomable', onclick: () => openLightbox(i.src, t(i.alt) || t(item.title), (item.images || []).filter(x => x && x.src), (item.images || []).filter(x => x && x.src).indexOf(i)) }, imgEl(i.src, t(i.alt) || t(item.title), { eager: isCamp }), t(i.caption) && h('figcaption', {}, t(i.caption)))));
    const kids = [
      h('header', { class: 'pj-head' }, isAd ? h('h1', { class: 'hp' }, t(item.title)) : item.hideTitle ? h('h1', { class: 'hp' }, ui('campaigns.item')) : h('h1', {}, t(item.title)),
        meta.length > 0 && h('dl', { class: 'pj-meta' }, meta.map(m => h('div', {}, h('dt', {}, ui(m[0])), h('dd', {}, m[1]))))),
      !isCamp && item.cover && h('figure', { class: 'pj-cover' }, imgEl(item.cover, t(item.title), { eager: true })),
      !isCamp && h('div', { class: 'pj-text' }, text('project.overview', item.overview), text('project.concept', item.concept), text('project.role', item.role)),
      (item.process || []).length > 0 && section('project.process', h('ol', { class: 'pj-steps' }, item.process.map(x => h('li', {}, h('h3', {}, t(x.title)), t(x.text) && h('p', {}, t(x.text)), x.image && imgEl(x.image, t(x.title)))))),
      (item.tools || []).length > 0 && section('project.tools', h('ul', { class: 'pj-chips' }, item.tools.map(x => h('li', {}, t(x))))),
      (item.deliverables || []).length > 0 && section('project.deliverables', h('ul', { class: 'pj-list' }, item.deliverables.map(x => h('li', {}, t(x))))),
      (item.images || []).length > 0 && imgBlock(cmpAt == null ? item.images : item.images.slice(0, cmpAt)),
      // v73: شريط قبل/بعد في آخر تصميمات الصفحة (مش في الأول). v76: compare.at يحدد مكانه في نص الصفحة
      (item.compare && item.compare.before && item.compare.after) && h('section', { class: 'pj-sec cmp-sec' }, h('h2', {}, ui('project.beforeAfter')), compareSlider(item.compare)),
      // v76: بقية التصميمات بعد شريط قبل/بعد (لو compare.at محدد)
      cmpAt != null && (item.images || []).length > cmpAt && imgBlock(item.images.slice(cmpAt)),
      // مجموعات صور بعناوين (مطبوعات / سوشيال ...) — لشغل الشركة الكامل
      ...(item.groups || []).filter(g => g && (g.images || []).some(i => i && i.src)).map(g => h('section', { class: 'pj-sec' }, t(g.title) && h('h2', {}, t(g.title)), h('div', { class: 'pj-gallery' }, g.images.filter(i => i && i.src).map(i => {
        const alt = t(i.alt) || t(g.title) || t(item.title);
        return h('button', { type: 'button', class: 'pj-thumb', 'aria-label': alt, onclick: () => openLightbox(i.src, alt) }, imgEl(i.src, alt));
      })))),
      // فيديوهات بلينك خارجي (جوجل درايف / يوتيوب): كارت لكل فيديو
      (item.videos || []).some(v => v && safeUrl(v.url)) && section('project.videos', h('div', { class: 'pj-videos' }, item.videos.filter(v => v && safeUrl(v.url)).map(videoLink))),
      item.beforeAfter && item.beforeAfter.before && item.beforeAfter.after && section('project.beforeAfter', beforeAfter(item.beforeAfter)),
      t(item.prompt) && section('project.prompt', h('div', { class: 'pj-prompt' }, h('pre', {}, t(item.prompt)),
        h('button', { class: 'btn btn-line', type: 'button', onclick: e => { navigator.clipboard && navigator.clipboard.writeText(t(item.prompt)).then(() => { e.target.textContent = ui('project.copied'); }); } }, ui('project.copy')))),
      (() => { const v = videoNode(item.video, t(item.title)); return v && section('project.video', h('div', { class: 'player' }, v)); })(),
      (item.gallery || []).length > 0 && section('project.gallery', h('div', { class: 'pj-gallery' }, item.gallery.map(i => {
        const alt = t(i.alt) || t(item.title);
        return h('button', { type: 'button', class: 'pj-thumb', 'aria-label': alt, onclick: () => openLightbox(i.src, alt) }, imgEl(i.src, alt));
      }))),
    ];
    // الروابط الخارجية: تظهر فقط عند وجودها (ورابط الفيديو لو لم يكن قابلا للتضمين)
    const vExt = item.video && !videoNode(item.video, '') ? safeUrl(item.video.url) : '';
    const links = [...(item.links || []), ...(vExt ? [{ url: vExt, label: { en: 'Watch the video', ar: 'مشاهدة الفيديو' } }] : [])].map(l => {
      const href = safeUrl(l.url); if (!href) return null;
      return h('a', { class: 'ext', href, target: '_blank', rel: 'noopener noreferrer' }, t(l.label) || ui('link.' + (l.type || 'other')));
    }).filter(Boolean);
    if (links.length) kids.push(section('project.links', h('div', { class: 'job-links' }, links)));

    root.replaceChildren(...kids.filter(Boolean));
    // v99: صفحات الحملات الإعلانية — نسبة كل صورة (عشان الصغيرة تتكبّر لحجم الشاشة زي الباقي)
    if (isAd) root.querySelectorAll('.pj-images figure').forEach(f => {
      const im = f.querySelector('img'); if (!im) return;
      const set = () => { if (im.naturalWidth && im.naturalHeight) f.style.setProperty('--ar', (im.naturalWidth / im.naturalHeight).toFixed(4)); };
      if (im.complete) set(); else im.addEventListener('load', set, { once: true });
    });
    document.title = t(item.title) + ' | ' + D.site.name;
    const d = (t(item.overview) || t(D.site.description)).slice(0, 160);
    [['meta[name="description"]', d], ['meta[property="og:title"]', document.title], ['meta[property="og:description"]', d]].forEach(([s, v]) => { const m = document.querySelector(s); if (m) m.content = v; });
    if (item.cover) { let m = document.querySelector('meta[property="og:image"]'); if (!m) { m = document.createElement('meta'); m.setAttribute('property', 'og:image'); document.head.append(m); } m.content = item.cover; }
    const ld = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: t(item.title), description: d, image: App.seo.abs(item.cover) || undefined, dateCreated: item.date || undefined, inLanguage: App.getLang(), creator: { '@type': 'Person', name: D.site.name } };
    App.seo.apply({ path: 'project.html' + location.search, title: document.title, description: d, image: item.cover || '', ld });
  }

  // v98: صفحات الحملات الإعلانية — عجلة الماوس تنقلك للتصميم التالي/السابق مباشرة (تصميم واحد في كل شاشة).
  // لو الجزء الحالي أطول من الشاشة (شريط قبل/بعد مثلا) بنسيب السكرول العادي لحد ما ينتهي.
  function adPaging() {
    if (!isAd) return;
    let lock = 0, lastW = 0;
    const NAV = 72, targets = () => [...document.querySelectorAll('.pj-images figure, .pj-sec, .footer')];
    const topOf = e => e.getBoundingClientRect().top + scrollY;
    addEventListener('wheel', e => {
      if (e.ctrlKey || document.querySelector('dialog[open], [role="dialog"]') || document.body.classList.contains('lock')) return;
      const dy = e.deltaY; if (Math.abs(dy) < 4) return;
      const now = performance.now(), gap = now - lastW; lastW = now;
      if (now < lock || gap < 90) { e.preventDefault(); return; }   // نتجاهل ذيل حركة التراكباد
      const list = targets().map(el => ({ el, top: topOf(el) - NAV, bottom: topOf(el) + el.offsetHeight })), y = scrollY;
      const maxY = document.documentElement.scrollHeight - innerHeight;
      let k = -1; list.forEach((t, i) => { if (t.top <= y + 80) k = i; });
      const cur = list[Math.max(k, 0)];
      if (dy > 0) {
        if (cur && cur.bottom > y + innerHeight + 6 && cur.el.offsetHeight > innerHeight - NAV) return;   // داخل جزء طويل: سكرول عادي
        const nx = list[k + 1]; const to = nx ? Math.min(nx.top, maxY) : maxY;
        if (to <= y + 2) return;
        e.preventDefault(); lock = now + 650; scrollTo({ top: to, behavior: 'smooth' });
      } else {
        if (cur && y > cur.top + 6 && cur.el.offsetHeight > innerHeight - NAV) return;   // داخل جزء طويل: سكرول عادي
        const pv = y > cur.top + 6 ? cur : list[k - 1];
        if (!pv || y <= 2) return;
        e.preventDefault(); lock = now + 650; scrollTo({ top: Math.max(0, pv.top), behavior: 'smooth' });
      }
    }, { passive: false });
  }
  adPaging();
  App.start(render);
})();
