/* =====================================================================
   js/seo.js — يكمل الـ SEO اعتمادا على data/site.js:
   canonical وog:url وصورة OG بروابط مطلقة وTwitter Cards وبيانات Schema.org (JSON-LD).
   كل الروابط المطلقة تعتمد على DATA.site.url. لو فارغ: لا يُضاف canonical ولا روابط مطلقة (لا روابط وهمية).
   ===================================================================== */
(function () {
  'use strict';
  const { D, t, getLang, socialList, safeUrl } = App;
  const head = document.head;
  const base = () => { const u = safeUrl(D.site.url); return u ? u.replace(/[?#].*$/, '').replace(/\/?$/, '/') : ''; };
  const abs = p => !p ? '' : /^https?:\/\//i.test(p) ? p : base() ? base() + String(p).replace(/^\.?\//, '') : '';
  const meta = (attr, key, val) => { if (!val) return; let m = head.querySelector('meta[' + attr + '="' + key + '"]'); if (!m) { m = document.createElement('meta'); m.setAttribute(attr, key); head.append(m); } m.content = val; };
  const link = (rel, href) => { if (!href) return; let l = head.querySelector('link[rel="' + rel + '"]'); if (!l) { l = document.createElement('link'); l.rel = rel; head.append(l); } l.href = href; };

  function person(url, desc) {
    const lang = getLang(), np = (D.site.nameParts || {}), cur = (np[lang] || [D.site.name]).join(' '), other = (np[lang === 'ar' ? 'en' : 'ar'] || []).join(' ');
    const s = D.site.seo || {}, a = s.address || {};
    return {
      '@context': 'https://schema.org', '@type': 'Person', name: cur,
      alternateName: [...new Set([other, ...(s.alternateNames || [])].filter(n => n && n !== cur))],
      jobTitle: t(s.jobTitle) || t(D.site.role), description: desc, url: url || undefined, image: abs(D.site.images.hero) || undefined,
      knowsAbout: s.knowsAbout, sameAs: socialList(['behance', 'linkedin', 'instagram', 'facebook', 'youtube', 'tiktok', 'telegram']).map(l => l.href),
      address: a.locality || a.country ? { '@type': 'PostalAddress', addressLocality: a.locality, addressCountry: a.country } : undefined
    };
  }

  // o: { path, title, description, image, ld }   (project.js يستدعيها لكل مشروع)
  function apply(o) {
    o = o || {};
    const url = base() ? base() + (o.path || '') : '';
    const title = o.title || document.title, desc = o.description || (head.querySelector('meta[name="description"]') || {}).content || '';
    const img = abs(o.image !== undefined ? o.image : (D.site.images.cover || 'assets/cover.png'));
    if (url) { link('canonical', url); meta('property', 'og:url', url); }
    if (img) { meta('property', 'og:image', img); meta('name', 'twitter:image', img); }
    meta('name', 'twitter:title', title); meta('name', 'twitter:description', desc);
    let s = document.getElementById('ld');
    if (!s) { s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'ld'; head.append(s); }
    s.textContent = JSON.stringify(o.ld || person(url, desc));
  }

  App.seo = { apply, abs, base };
  if (!document.body.classList.contains('page-project')) App.use(() => apply({ path: '' }));
})();
