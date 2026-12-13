/* =====================================================================
   js/common.js — النواة المشتركة بين كل الصفحات.
   لا تحتاج لتعديل هذا الملف عند إضافة محتوى: كل المحتوى في مجلد data/.
   ===================================================================== */
(function () {
  'use strict';
  const D = window.DATA;
  const SOC = { email: 'البريد الإلكتروني', whatsapp: 'WhatsApp', behance: 'Behance', linkedin: 'LinkedIn', facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube', tiktok: 'TikTok', telegram: 'Telegram' };
  // أيقونات SVG (viewBox 0 0 24 24) تُحقن قبل اسم المنصة في الهيرو وقسم التواصل
  const SOC_ICONS = {
    email: '<svg class="soc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>',
    whatsapp: '<svg class="soc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>',
    behance: '<svg class="soc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/></svg>',
    linkedin: '<svg class="soc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    facebook: '<svg class="soc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    instagram: '<svg class="soc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.779-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>'
  };

  /* ---------- تطبيع البيانات: أي ملف بيانات ناقص أو حقل مفقود لا يكسر الموقع ---------- */
  (function normalize() {
    const defs = { site: { images: {}, social: {}, about: {}, stats: [], seo: {} }, ui: {}, services: { items: [] }, projects: { categories: [], items: [] },
      gallery: { social: [], logos: [] }, prints: { categories: [], items: [], slots: 8 }, ailab: { labs: [], items: [] }, videos: { types: [], items: [] },
      experience: { items: [] }, skills: { groups: [] }, studio: { pillars: [], channels: {} } };
    Object.keys(defs).forEach(k => {
      if (!D[k] || typeof D[k] !== 'object') D[k] = {};
      Object.keys(defs[k]).forEach(f => { const d = defs[k][f]; if (D[k][f] == null || (Array.isArray(d) && !Array.isArray(D[k][f]))) D[k][f] = d; });
    });
    if (!Array.isArray(D.site.about.facts)) D.site.about.facts = [];
    // أي عنصر فارغ أو غير صالح داخل القوائم يُتجاهل
    [['services', 'items'], ['projects', 'items'], ['projects', 'categories'], ['gallery', 'social'], ['gallery', 'logos'], ['prints', 'items'], ['prints', 'categories'],
      ['ailab', 'items'], ['ailab', 'labs'], ['videos', 'items'], ['videos', 'types'], ['experience', 'items'], ['skills', 'groups'], ['studio', 'pillars']]
      .forEach(([k, f]) => { D[k][f] = D[k][f].filter(x => x && typeof x === 'object'); });
    D.skills.groups.forEach(g => { g.tools = (Array.isArray(g.tools) ? g.tools : []).filter(x => x && x.name); });
  })();

  /* ---------- اللغة ---------- */
  let lang = D.site.defaultLang || 'en';
  try { lang = localStorage.getItem('lang') || lang; } catch (e) { /* التخزين غير متاح */ }
  if (lang !== 'en' && lang !== 'ar') lang = 'en';
  const t = v => v == null ? '' : (typeof v === 'object' ? (v[lang] || v.en || v.ar || '') : String(v));
  const ui = k => t(D.ui[k]) || k;
  const get = path => path.split('.').reduce((o, k) => (o == null ? o : o[k]), D);

  /* ---------- مساعدات ---------- */
  // الروابط المسموحة فقط: http(s) و mailto و tel
  const safeUrl = u => /^(https?:\/\/|mailto:|tel:)/i.test((u || '').trim()) ? u.trim() : '';
  // مسارات الصور والفيديو من ملفات البيانات: مسارات نسبية أو http(s) فقط (يمنع javascript: وما شابه)
  const safeSrc = u => { u = String(u || '').trim(); return /^(javascript|vbscript|file):/i.test(u) ? '' : u; };
  // ترتيب ثابت: الحقل order (اختياري) أولا من الأصغر، والباقي بترتيب كتابتها في الملف
  const orderBy = list => list.map((x, i) => [x, i]).sort((a, b) => ((a[0].order ?? 1e9) - (b[0].order ?? 1e9)) || a[1] - b[1]).map(p => p[0]);
  // إنشاء عنصر DOM: h('div', {class:'x'}, 'نص', childNode)
  const h = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'style') n.style.cssText = v;
      else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    (function add(list) {
      list.forEach(c => { if (c == null || c === false) return; if (Array.isArray(c)) add(c); else n.append(c.nodeType ? c : document.createTextNode(c)); });
    })(kids);
    return n;
  };
  const fmtDate = s => {
    const m = /^(\d{4})(?:-(\d{2}))?/.exec(s || '');
    if (!m) return s || '';
    if (!m[2]) return m[1];
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-u-nu-latn' : 'en', { month: 'long', year: 'numeric' }).format(new Date(+m[1], +m[2] - 1, 1));
  };
  const projectUrl = (src, slug) => 'project.html?s=' + src + '&p=' + encodeURIComponent(slug);
  // المميز أولا، ثم order، ثم الأحدث
  const sortItems = a => [...a].sort((x, y) => (!!y.featured - !!x.featured) || ((x.order ?? 999) - (y.order ?? 999)) || String(y.date || '').localeCompare(String(x.date || '')));
  const socialList = keys => (keys || Object.keys(SOC)).map(k => {
    const v = ((D.site.social || {})[k] || '').trim();
    if (!v) return null;
    // الإيميل يفتح Gmail على الويب مباشرة (على الموبايل mailto بيتقفل ومبيعملش حاجة)
    if (k === 'email') return { key: k, label: SOC[k], href: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + v, text: v };
    if (k === 'whatsapp') { const d = v.replace(/\D/g, ''); return d ? { key: k, label: SOC[k], href: 'https://wa.me/' + d, text: '+' + d } : null; }
    const href = safeUrl(v);
    // لا يُعرض أي رابط يشير للموقع نفسه (يحصل لو اتلصق رابط الموقع بالغلط مكان حساب)
    const selfUrl = String((D.site || {}).url || '').trim().replace(/\/+$/, '').toLowerCase();
    if (!href || (selfUrl && href.replace(/\/+$/, '').toLowerCase() === selfUrl)) return null;
    return { key: k, label: SOC[k], href, text: href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') };
  }).filter(Boolean);

  /* ---------- الصور: إن لم تُحدد أو فشل تحميلها يظهر إطار جاهز بدل صورة مكسورة ---------- */
  const imgEl = (src, alt, opts = {}) => {
    const img = h('img', { alt: alt || '', loading: opts.eager ? 'eager' : 'lazy', decoding: 'async', width: opts.w, height: opts.h });
    img.addEventListener('error', () => img.parentElement && img.parentElement.classList.add('no-img'));
    const s = safeSrc(src); if (s) img.src = s; else setTimeout(() => img.parentElement && img.parentElement.classList.add('no-img'));
    return img;
  };
  function bindImages(root) {
    (root || document).querySelectorAll('[data-img]').forEach(img => {
      const src = safeSrc(get(img.dataset.img));
      img.parentElement.classList.remove('no-img');
      if (!src) { img.parentElement.classList.add('no-img'); img.removeAttribute('src'); return; }
      if (!img.dataset.bound) { img.addEventListener('error', () => img.parentElement.classList.add('no-img')); img.dataset.bound = 1; }
      if (img.getAttribute('src') !== src) img.src = src;
    });
  }

  /* ---------- مشغل الفيديو: لا تشغيل تلقائي أبدا ---------- */
  const SAFE_ID = /^[\w-]+$/;
  // يقبل { kind, id } أو { url } وهو يتعرف على رابط يوتيوب/فيميو/جوجل درايف تلقائيا
  function parseVideo(v) {
    if (!v) return null;
    const u = String(v.url || '').trim(); let m;
    if (u) {
      if ((m = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{6,})/.exec(u))) return { kind: 'youtube', id: m[1] };
      if ((m = /vimeo\.com\/(?:video\/)?(\d+)/.exec(u))) return { kind: 'vimeo', id: m[1] };
      if ((m = /drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/.exec(u))) return { kind: 'drive', id: m[1] };
    }
    return v;
  }
  function videoNode(v, title) {
    v = parseVideo(v); if (!v) return null;
    if (v.kind === 'drive' && SAFE_ID.test(v.id || '')) return h('iframe', { src: 'https://drive.google.com/file/d/' + v.id + '/preview', title: title || 'Video', allow: 'fullscreen', allowfullscreen: true, loading: 'lazy' });
    if (v.kind === 'youtube' && SAFE_ID.test(v.id || '')) return h('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + v.id + '?rel=0', title: title || 'Video', allow: 'encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, loading: 'lazy', referrerpolicy: 'strict-origin-when-cross-origin' });
    if (v.kind === 'vimeo' && SAFE_ID.test(v.id || '')) return h('iframe', { src: 'https://player.vimeo.com/video/' + v.id, title: title || 'Video', allow: 'picture-in-picture; fullscreen', allowfullscreen: true, loading: 'lazy' });
    if (v.kind === 'file' && safeSrc(v.src)) return h('video', { src: safeSrc(v.src), poster: safeSrc(v.poster), controls: true, preload: 'metadata', playsinline: true });
    return null;
  }

  /* ---------- نوافذ الوسائط (فيديو / صورة مكبرة) ---------- */
  function mediaDialog(label, cls) {
    const dlg = h('dialog', { class: 'media' + (cls ? ' ' + cls : ''), 'aria-label': label });
    const close = h('button', { class: 'media-close', type: 'button', 'aria-label': ui('motion.close'), onclick: () => dlg.close() }, '✕');
    const body = h('div', { class: 'media-body' });
    dlg.append(close, body);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { body.replaceChildren(); document.body.classList.remove('lock'); dlg.remove(); });
    document.body.append(dlg);
    return { dlg, body };
  }
  /* v93: صورة الحملة المكبّرة: كل التصاميم في عمود طويل، كل تصميم على الإطار كله، والعجلة أو السحب أو شريط التمرير تنقل للتصميم اللي بعده */
  function openLightbox(src, alt, list, idx) {
    const items = Array.isArray(list) && list.length ? list : null;
    if (!items) {
      const { dlg, body } = mediaDialog(alt || 'Image', '');
      body.append(h('img', { src: safeSrc(src), alt: alt || '' }));
      document.body.classList.add('lock'); dlg.showModal();
      return;
    }
    const { dlg, body } = mediaDialog(alt || 'Image', 'lb-camp');
    const slides = items.map(it => h('div', { class: 'lb-slide' }, h('img', { src: safeSrc(it.src), alt: t(it.alt) || alt || '', loading: 'lazy', decoding: 'async' })));
    body.append(...slides);
    const last = slides.length - 1;
    const cur = () => Math.round(body.scrollTop / Math.max(1, body.clientHeight));
    const go = i => { const n = Math.min(last, Math.max(0, i)); body.scrollTo({ top: slides[n].offsetTop, behavior: 'auto' }); };
    dlg.addEventListener('keydown', e => {
      if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); go(cur() + 1); }
      else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(cur() - 1); }
    });
    document.body.classList.add('lock'); dlg.showModal();
    go(idx | 0);
  }
  function openVideo(node, label) {
    const { dlg, body } = mediaDialog(label);
    body.append(h('div', { class: 'player' }, node));
    document.body.classList.add('lock'); dlg.showModal();
  }
  /* ---------- v77: عارض السيرة الذاتية — يعرض الـ PDF الأول وزرار التحميل جواه ---------- */
  function openCvViewer(src) {
    const { dlg, body } = mediaDialog(ui('cv.title'));
    body.append(
      h('iframe', { class: 'cv-frame', src, title: ui('cv.title'), loading: 'lazy' }),
      h('div', { class: 'cv-actions' }, h('a', { class: 'btn btn-hot', href: src, download: true, target: '_blank', rel: 'noopener' }, ui('cv.download'))));
    document.body.classList.add('lock'); dlg.showModal();
  }

  /* ---------- تطبيق اللغة على النصوص الثابتة ---------- */
  function applyStatic() {
    const root = document.documentElement;
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = ui(n.dataset.i18n); });
    document.querySelectorAll('[data-d]').forEach(n => { n.textContent = t(get(n.dataset.d)); });
    document.querySelectorAll('[data-i18n-alt]').forEach(n => { n.alt = ui(n.dataset.i18nAlt); });
    document.querySelectorAll('[data-i18n-aria]').forEach(n => { n.setAttribute('aria-label', ui(n.dataset.i18nAria)); });
    const btn = document.getElementById('langBtn');
    if (btn) { btn.textContent = ui('lang.switch'); btn.setAttribute('aria-label', ui('lang.label')); btn.lang = lang === 'ar' ? 'en' : 'ar'; }
    if (!document.body.dataset.noMeta) {
      document.title = t(D.site.title);
      const desc = document.querySelector('meta[name="description"]'); if (desc) desc.content = t(D.site.description);
      [['og:title', t(D.site.title)], ['og:description', t(D.site.description)]].forEach(([p, v]) => { const m = document.querySelector('meta[property="' + p + '"]'); if (m) m.content = v; });
    }
    const bn = document.getElementById('brandName');
    if (bn) bn.textContent = ((D.site.nameParts || {})[lang] || String(D.site.name || '').split(' ')).join(' ');
    // زر السيرة الذاتية: يظهر فقط عندما يُضبط مسار الملف في data/site.js (cv) — v77: الضغط يفتح العارض، والتحميل زرار جواه
    const cvA = document.getElementById('cvBtn');
    if (cvA) { const cv = safeSrc(D.site.cv || ''); cvA.hidden = !cv; if (cv) { cvA.href = cv; cvA.removeAttribute('download'); cvA.onclick = e => { e.preventDefault(); openCvViewer(cv); }; } }
    bindImages();
  }

  /* ---------- فحص البيانات: تحذيرات في الـ Console فقط (لا تكسر الموقع) ---------- */
  function validate() {
    const warn = (...m) => console.warn('[data]', ...m), slugRe = /^[a-z0-9][a-z0-9-]*$/i;
    [['projects', D.projects.items, D.projects.categories, 'category'], ['ailab', D.ailab.items, D.ailab.labs, 'lab'], ['videos', D.videos.items, D.videos.types, 'type']].forEach(([name, items, cats, key]) => {
      const seen = new Set();
      items.forEach((it, i) => {
        const id = name + '[' + i + ']';
        if (!it.slug) warn(id, 'بدون slug: لن يكون له رابط');
        else { if (!slugRe.test(it.slug)) warn(id, 'slug غير صالح (حروف إنجليزية وأرقام وشرطة فقط):', it.slug); if (seen.has(it.slug)) warn(id, 'slug مكرر:', it.slug); seen.add(it.slug); }
        if (!t(it.title)) warn(id, 'بدون عنوان');
        if (it[key] && !cats.some(c => c.id === it[key])) warn(id, 'تصنيف غير موجود في القائمة:', it[key]);
      });
    });
    ['social', 'logos'].forEach(k => D.gallery[k].forEach((it, i) => { if (!it.src) warn('gallery.' + k + '[' + i + ']', 'بدون src'); }));
    D.prints.items.forEach((it, i) => { if (!it.src) warn('prints[' + i + ']', 'بدون src'); else if (it.category && !D.prints.categories.some(c => c.id === it.category)) warn('prints[' + i + ']', 'تصنيف غير معروف:', it.category); });
  }

  /* ---------- التشغيل ---------- */
  const renderers = [], pending = [];
  // كل جزء من الصفحة يُرسم بمعزل: فشل جزء لا يوقف باقي الموقع
  const safe = fn => () => { try { fn(); } catch (e) { console.error('[portfolio] فشل رسم جزء من الصفحة:', fn.name || '(anonymous)', e); } };
  function setLang(l) {
    lang = l;
    try { localStorage.setItem('lang', l); } catch (e) { /* تجاهل */ }
    applyStatic(); renderers.forEach(fn => fn());
  }
  function start(...fns) {
    renderers.push(...[...pending, ...fns].map(safe));
    try { validate(); } catch (e) { /* الفحص اختياري */ }
    // الشعار والسنة في كل الصفحات
    document.querySelectorAll('[data-year]').forEach(n => { n.textContent = new Date().getFullYear(); });
    applyStatic(); renderers.forEach(fn => fn());

    const btn = document.getElementById('langBtn');
    if (btn) btn.addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));

    // قائمة الموبايل
    const nav = document.getElementById('nav'), burger = document.getElementById('burger'), menu = document.getElementById('menu');
    if (burger && menu) {
      const set = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); document.body.classList.toggle('lock', open); };
      burger.addEventListener('click', () => set(!nav.classList.contains('open')));
      menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
      window.matchMedia('(min-width: 861px)').addEventListener('change', () => set(false));
    }
    // لون الشريط العلوي عند النزول
    if (nav) { const f = () => nav.classList.toggle('scrolled', window.scrollY > 24); f(); addEventListener('scroll', f, { passive: true }); }
  }

  window.App = { D, t, ui, get, h, imgEl, safeSrc, orderBy, parseVideo, use: fn => pending.push(fn), bindImages, safeUrl, fmtDate, projectUrl, sortItems, socialList, videoNode, openLightbox, openVideo, start, getLang: () => lang, SOC, SOC_ICONS };
})();
