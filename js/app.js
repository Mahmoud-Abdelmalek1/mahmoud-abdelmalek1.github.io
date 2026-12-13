/* =====================================================================
   js/app.js — يرسم أقسام الصفحة الرئيسية من ملفات data/.
   لا تحتاج لتعديله عند إضافة محتوى.
   ===================================================================== */
(function () {
  'use strict';
  const { D, t, ui, h, imgEl, safeUrl, fmtDate, projectUrl, sortItems, socialList, videoNode, openVideo } = App;
  const $ = id => document.getElementById(id);

  // حالة الفلاتر (تبقى عند تبديل اللغة)
  const state = { work: 'all', lab: 'all', video: 'all' };

  /* شريط الفلاتر العام: يخفي التصنيفات الفارغة عندما توجد مشاريع */
  function chips(list, items, key, onChange, keyOf) {
    const counts = {}; items.forEach(i => { counts[keyOf(i)] = (counts[keyOf(i)] || 0) + 1; });
    const visible = list.filter(c => counts[c.id]);
    if (!items.length || visible.length < 2) return null;
    const mk = (id, label) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(state[key] === id), onclick: () => { state[key] = id; onChange(); } }, label);
    return h('div', { class: 'chips', role: 'group' }, mk('all', ui('works.all')), visible.map(c => mk(c.id, t(c.label))));
  }
  /* حالة فارغة أنيقة: عنوان + نص + قائمة التصنيفات الجاهزة */
  const empty = (titleKey, textKey, labels) => h('div', { class: 'empty' },
    h('p', { class: 'empty-title' }, ui(titleKey)),
    h('p', { class: 'empty-text' }, ui(textKey)),
    labels && h('ul', { class: 'empty-tags' }, labels.map(l => h('li', {}, t(l)))));

  /* ---------- الهيرو ---------- */
  function renderHero() {
    const av = D.site.availability;
    $('avail').hidden = !(av && av.show); $('avail').textContent = av ? t(av.label) : '';
    const np = (D.site.nameParts || {})[App.getLang()] || String(D.site.name || '').split(' ');
    $('nameA').textContent = np[0] || ''; $('nameB').textContent = np.slice(1).join(' ');
    const years = new Date().getFullYear() - (D.site.since || new Date().getFullYear());
    const companies = D.experience.items.filter(x => !x.freelance).length;
    const stats = (D.site.stats || []).map(x => {
      const v = x.auto === 'years' ? years : x.auto === 'companies' ? companies : x.auto === 'projects' ? ((D.projects || {}).items || []).length : x.value;
      if (!v && !x.showZero) return null;
      const txt = /^\d+$/.test(String(v)) ? (+v ? '+' + String(+v) : '0') : String(v);
      return h('li', {}, h('strong', {}, txt), h('span', {}, t(x.label)));
    }).filter(Boolean);
    $('heroStats').hidden = !stats.length; $('heroStats').replaceChildren(...stats);
    const links = socialList(['behance', 'linkedin', 'instagram', 'facebook', 'youtube', 'tiktok', 'telegram']);
    $('heroSocial').replaceChildren(...links.map(l => {
      // أيقونة فقط بدون نص: صف واحد ثابت لا يلتف على أي عرض شاشة
      const a = h('a', { class: 'soc soc-' + l.key, href: l.href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': l.label, title: l.label });
      if (App.SOC_ICONS[l.key]) a.insertAdjacentHTML('afterbegin', App.SOC_ICONS[l.key]);
      return h('li', {}, a);
    }));
  }

  /* ---------- عني ---------- */
  function renderAbout() {
    const im = D.site.images, p = $('portrait');
    p.style.display = im.portrait ? '' : 'none'; // بدون صورة لا يظهر الإطار الفاضي
    p.style.setProperty('--ratio', im.portraitRatio || '4 / 5');
    p.style.setProperty('--fit', im.portraitFit || 'cover');
    p.style.setProperty('--pos', im.portraitPosition || 'center top');
    // نص "عني" القصير: كل عنصر في القائمة فقرة مستقلة (data/site.js)
    const paras = v => [].concat(t(v) || []).filter(Boolean);
    const intro = paras(D.site.about.text);
    $('aboutBody').hidden = !intro.length;
    $('aboutBody').replaceChildren(...intro.map(x => h('p', { class: 'about-p' }, x)));
    $('aboutFacts').replaceChildren(...(D.site.about.facts || []).map(f => h('div', {}, h('dt', {}, t(f.label)), h('dd', {}, t(f.value)))));
  }

  /* ---------- الخدمات ---------- */
  function renderServices() {
    $('servicesList').replaceChildren(...D.services.items.map(s => h('li', {}, h('h3', {}, t(s.title)), h('p', {}, t(s.text)))));
  }

  /* ---------- الأعمال ---------- */
  function workCard(p, src, showFeatured) {
    const media = h('div', { class: 'work-media', style: '--ratio:' + (p.coverRatio || '4 / 5') });
    if (p.cover) media.append(imgEl(p.cover, t(p.title), { w: 800, h: 1000 })); else media.classList.add('no-img');
    const cat = (src === 'projects' ? D.projects.categories : D.ailab.labs).find(c => c.id === (p.category || p.lab));
    return h(p.slug ? 'a' : 'div', { class: 'work', href: p.slug ? projectUrl(src, p.slug) : null }, media,
      h('div', { class: 'work-cap' },
        h('h3', {}, t(p.title)),
        h('p', {}, [cat && t(cat.label), t(p.client)].filter(Boolean).join(' / ')),
        showFeatured && p.featured && h('span', { class: 'tag' }, ui('works.featured'))));
  }
  function renderWorks() {
    const all = D.projects.items.filter(p => !p.section || p.section === 'works'), root = $('worksBody');
    const bar = chips(D.projects.categories, all, 'work', renderWorks, i => i.category);
    const shown = sortItems(all.filter(p => state.work === 'all' || p.category === state.work));
    let body;
    if (!all.length) body = empty('works.emptyTitle', 'works.emptyText', D.projects.categories.map(c => c.label));
    else if (!shown.length) body = empty('works.emptyCat', 'works.emptyText');
    else body = h('div', { class: 'masonry' }, shown.map(p => workCard(p, 'projects', true)));
    root.replaceChildren(...[bar, body].filter(Boolean));
    const b = socialList(['behance'])[0];
    $('worksMore').replaceChildren(...(b ? [h('a', { class: 'btn btn-line', href: b.href, target: '_blank', rel: 'noopener noreferrer' }, ui('works.more'))] : []));
  }

  /* ---------- معمل الذكاء الاصطناعي ---------- */
  function renderLab() {
    const all = D.ailab.items, root = $('labBody');
    const bar = chips(D.ailab.labs, all, 'lab', renderLab, i => i.lab);
    const shown = sortItems(all.filter(p => state.lab === 'all' || p.lab === state.lab));
    let body;
    if (!all.length) body = h('div', { class: 'empty' },
      h('p', { class: 'empty-title' }, ui('ailab.emptyTitle')), h('p', { class: 'empty-text' }, ui('ailab.emptyText')),
      h('ul', { class: 'empty-tags' }, D.ailab.labs.map(l => h('li', {}, t(l.label)))));
    else body = h('div', { class: 'lab-grid' }, shown.map(p => workCard(p, 'ailab', false)));
    root.replaceChildren(...[bar, body].filter(Boolean));
  }

  /* ---------- الفيديو ---------- */
  function videoCard(v) {
    const ratio = v.ratio || '16 / 9';
    const thumb = h('div', { class: 'vthumb', style: '--ratio:' + ratio }, v.thumb ? imgEl(v.thumb, t(v.title), { w: 640, h: 360 }) : null, h('span', { class: 'vplay', 'aria-hidden': 'true' }));
    if (!v.thumb) thumb.classList.add('no-img');
    const type = D.videos.types.find(x => x.id === v.type);
    const cap = h('div', { class: 'work-cap' }, h('h3', {}, t(v.title)), h('p', {}, [type && t(type.label), t(v.client)].filter(Boolean).join(' / ')));
    const s0 = v.source || {}, s = App.parseVideo(s0) || {};
    if (!['youtube', 'vimeo', 'file'].includes(s.kind)) {   // جوجل درايف وأي رابط آخر يُفتح في تبويب جديد
      const href = safeUrl(s0.url);
      return href ? h('a', { class: 'video', href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': t(v.title) + ' - ' + ui('motion.open') }, thumb, cap) : null;
    }
    return h('button', { class: 'video', type: 'button', 'aria-label': ui('motion.play') + ': ' + t(v.title),
      onclick: () => { const n = videoNode(s, t(v.title)); if (n) openVideo(n, t(v.title)); } }, thumb, cap);
  }
  function renderMotion() {
    const all = D.videos.items, root = $('motionBody');
    if (!root) return;   // قسم الموشن محذوف من الصفحة حاليا (بانتظار الداتا، راجع README)
    const bar = chips(D.videos.types, all, 'video', renderMotion, i => i.type);
    const shown = sortItems(all.filter(v => state.video === 'all' || v.type === state.video));
    const body = !all.length ? empty('motion.emptyTitle', 'motion.emptyText', D.videos.types.map(c => c.label))
      : h('div', { class: 'video-grid' }, shown.map(videoCard).filter(Boolean));
    root.replaceChildren(...[bar, body].filter(Boolean));
  }

  /* ---------- الخبرات ---------- */
  function renderExperience() {
    const items = D.experience.items, root = $('experienceBody');
    if (!items.length) { root.replaceChildren(empty('experience.emptyTitle', 'works.emptyText')); return; }
    const jobEl = x => {
      // v46: التاريخ يُعرض من اليسار لليمين دائما (بداية - نهاية) حتى لو الصفحة عربي RTL
      const ym = s => { const m = /^(\d{4})(?:-(\d{2}))?/.exec(s || ''); return !m ? (s || '') : (m[2] ? m[2] + '/' + m[1] : m[1]); };
      const end = x.current ? ui('experience.present') : ym(x.end);
      const links = ['website', 'facebook', 'linkedin', 'instagram'].map(k => {
        const href = safeUrl((x.links || {})[k]);
        return href ? h('a', { class: 'ext', href, target: '_blank', rel: 'noopener noreferrer' }, ui('link.' + k)) : null;
      }).filter(Boolean);
      return h('li', { class: 'job' + (x.current ? ' is-current' : '') },
        h('p', { class: 'job-date' }, h('span', { class: 'job-range', dir: 'ltr' }, ym(x.start) + (end ? ' - ' + end : '')), x.current && h('span', { class: 'tag' }, ui('experience.current'))),
        h('div', { class: 'job-body' },
          /^(assets\/|https?:\/\/)/i.test((x.logo || '').trim()) && h('img', { class: 'job-logo', src: x.logo.trim(), alt: t(x.company) + ' logo', loading: 'lazy', onerror: e => e.target.remove() }),
          h('h3', {}, t(x.company)), x.companyNote && h('p', { class: 'job-note' }, x.companyNote),
          h('p', { class: 'job-role' }, t(x.role)),
          t(x.description) && h('p', {}, t(x.description)),
          (x.highlights || []).length > 0 && h('ul', { class: 'job-hl', 'aria-label': ui('experience.highlights') }, x.highlights.map(i => h('li', {}, t(i)))),
          links.length > 0 && h('div', { class: 'job-links' }, links)));
    };
    // كل الخبرات (الشركات والعمل الحر) في شبكة واحدة من عمودين بالترتيب الزمني (الأحدث أولا)، فلا يبقى فراغ ولا إزاحة
    root.replaceChildren(h('ol', { class: 'timeline' + (items.length > 1 ? ' exp-grid' : '') }, items.map(jobEl)));
  }

  /* ---------- التعليم ---------- */
  // v51: التعليم بيتعرض بنفس شكل بطاقة الخبرة بالظبط (نفس الخط الزمني والنقطة والخطوط)، في نفس الشبكة جنب "عمل حر"
  function renderEducation() {
    const e = D.experience.education, root = $('educationBody');
    if (!e) { root.replaceChildren(); return; }
    // v78: كل سطر جملة كاملة في سطره (بدون فواصل)
    const lines = [t(e.year), t(e.graduation)].filter(Boolean);
    const item = h('li', { class: 'job job-edu' },
      h('p', { class: 'job-date' }, ui('education.title')),
      h('div', { class: 'job-body' },
        h('h3', {}, t(e.school)),
        t(e.major) && h('p', { class: 'job-role' }, t(e.major)),
        ...lines.map(line => h('p', {}, line))));
    const grid = document.querySelector('#experienceBody .timeline');
    if (grid) {
      grid.classList.add('exp-grid');
      grid.append(item);   // v83: بطاقة الدراسة آخر كارت (آخر عمود تاني)
      root.replaceChildren();
      return;
    }
    root.replaceChildren(h('ol', { class: 'timeline' }, item));
  }

  /* ---------- المهارات ---------- */
  function renderSkills() {
    // v78: level رقمي = شريط تقدم تحت الأداة بنسبة الاستخدام، وnote اختياري
    $('skillsBody').replaceChildren(...D.skills.groups.map(g => h('section', { class: 'skill-group' + (g.exploring ? ' is-exploring' : '') },
      h('h3', {}, t(g.title)),
      g.exploring && h('p', { class: 'skill-note' }, ui('skills.exploringNote')),
      h('ul', {}, g.tools.map(x => {
        const pct = parseInt(String(x.level), 10);
        const hasBar = !isNaN(pct) && pct > 0;
        return h('li', {},
          h('span', { class: 'mark', 'aria-hidden': 'true' }, x.mark || t(x.name).slice(0, 2)),
          h('span', { class: 'tool' }, h('b', {}, t(x.name)),
            x.note && h('small', {}, t(x.note)),
            hasBar && h('span', { class: 'pbar', 'aria-hidden': 'true' }, h('i', { style: 'width:' + Math.max(0, Math.min(100, pct)) + '%' }))));
      })))));
  }

  /* ---------- الاستوديو ---------- */
  function renderStudio() {
    $('studioPillars').replaceChildren(...D.studio.pillars.map(p => {
      const href = safeUrl(p.url);
      const title = href ? h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, t(p.title)) : t(p.title);
      return h('li', {}, h('h3', {}, title), h('p', {}, t(p.text)), !href && h('span', { class: 'soon' }, ui('studio.soon')));
    }));
    const ch = ['telegram', 'youtube', 'tiktok', 'facebook', 'instagram'].map(k => {
      const href = safeUrl((D.studio.channels || {})[k]);
      return href ? h('li', {}, h('a', { class: 'btn btn-line', href, target: '_blank', rel: 'noopener noreferrer' }, App.SOC[k])) : null;
    }).filter(Boolean);
    $('studioChannels').hidden = !ch.length;
    $('studioChannelList').replaceChildren(...ch);
  }

  /* ---------- التواصل ---------- */
  function renderContact() {
    // أيقونات كبيرة تشرح نفسها: كل أيقونة لينك يشتغل بالضغط، والاسم تحتها صغير فقط
    // كل الكروت تفتح في تبويب جديد. الإيميل يفتح Gmail على الويب (مش mailto)
    $('contactLinks').replaceChildren(...socialList(['email', 'whatsapp', 'facebook', 'instagram', 'behance', 'linkedin']).map(l => {
      const a = h('a', { class: 'c-link', href: l.href, target: '_blank', rel: 'noopener', 'aria-label': l.label + ': ' + l.text, title: l.text });
      if (App.SOC_ICONS[l.key]) a.insertAdjacentHTML('afterbegin', App.SOC_ICONS[l.key]);
      a.append(h('span', {}, l.key === 'email' ? 'Email' : l.label));
      return h('li', {}, a);
    }));
  }

  /* ---------- إخفاء الأقسام التي لا يوجد لها محتوى حقيقي بعد (تظهر تلقائيا عند إضافة محتوى) ---------- */
  function syncSections() {
    const hasStudio = D.studio.pillars.some(p => safeUrl(p.url)) || Object.values(D.studio.channels || {}).some(safeUrl);
    const empty = { works: !D.projects.items.filter(p => !p.section || p.section === 'works').length, ailab: !D.ailab.items.length, motion: !D.videos.items.length, studio: !hasStudio, campaigns: !D.projects.items.some(p => p.section === 'social'), socialmedia: !D.projects.items.some(p => p.section === 'socialmedia'), identity: !(D.gallery.identities || []).length };
    Object.keys(empty).forEach(id => {
      const s = $(id); if (s) s.hidden = empty[id];
      const m = document.querySelector('.menu a[href="#' + id + '"]'); if (m) m.hidden = empty[id];
    });
    // زر الهيرو الأول يشير لأول قسم أعمال ظاهر
    const cta = document.querySelector('.hero .btn-hot'), first = ['socialmedia', 'works', 'logos', 'prints'].find(id => $(id) && !$(id).hidden);
    if (cta && first) cta.setAttribute('href', '#' + first);
  }

  App.start(renderHero, Gallery.render, renderAbout, renderServices, renderWorks, renderLab, renderMotion, renderExperience, renderEducation, renderSkills, renderStudio, renderContact, syncSections);
})();
