/* =====================================================================
   كشيدة: تنسيق الفقرات العربية الطويلة (توزيع كامل بالكشيدة بدل فراغات الكلمات)
   - الفقرة الطويلة (3 أسطر فأكثر) بتتقسّم لأسطر، وكل سطر ناقص عرضه بيتكمّل بحرف الكشيدة (ـ)
   - آخر سطر: لو قصير يفضل زي ما هو، ولو قريب من طول اللي قبله (≥ 86%) بيتكمّل هو كمان
   - بيتعاد الحساب عند تغيير المقاس أو اللغة أو تحميل الخطوط
   ===================================================================== */
(function () {
  'use strict';
  const MIN_CHARS = 70;
  const NOJOIN = 'ادذرزوؤةءأإآى';
  const LAMALEF = 'اأإآ';
  const WEIGHT = { 'س': 6, 'ش': 6, 'ص': 6, 'ض': 6, 'ب': 4, 'ت': 4, 'ث': 4, 'ن': 4, 'ي': 4, 'ئ': 3, 'ف': 4, 'ق': 4, 'ك': 3, 'م': 3, 'ع': 3, 'غ': 3, 'ج': 3, 'ح': 3, 'خ': 3, 'ه': 2, 'ط': 2, 'ظ': 2, 'ل': 2 };
  const isLetter = c => c >= '\u0621' && c <= '\u064A';
  const cv = document.createElement('canvas').getContext('2d');
  const CAND = 'p, li, dd, blockquote, .hero-intro, .g-sub, .section-lead, [data-i18n]';
  const ioPending = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { ioPending.unobserve(e.target); build(e.target); } })) : null;
  let busy = false;

  function gaps(word) {            // مواضع الكشيدة الممكنة داخل الكلمة (بعد الحرف i) مرتبة بالأفضلية
    const out = [];
    for (let i = 0; i < word.length - 1; i++) {
      const a = word[i], b = word[i + 1];
      if (!isLetter(a) || !isLetter(b) || NOJOIN.includes(a)) continue;
      if (a === 'ل' && LAMALEF.includes(b)) continue;
      if (i === 0 && word.length <= 3) continue;
      out.push({ i, w: (WEIGHT[a] || 1) + (i >= 1 && i <= word.length - 3 ? 1 : 0) });
    }
    return out.sort((x, y) => y.w - x.w);
  }

  function isTarget(el) {
    if (el.children.length || el.closest('a, button, nav, .menu, h1, h2, h3, h4, [contenteditable], .kl')) return false;
    const t = el.textContent.trim();
    if (t.length < MIN_CHARS) return false;
    const ar = (t.match(/[\u0600-\u06FF]/g) || []).length;
    return ar / t.length > .6;
  }

  function lineText(words, extra) {   // extra: Map(index -> {pos:n})
    return words.map((w, k) => {
      const ex = extra.get(k); if (!ex) return w;
      let s = '', prev = 0; const pos = [...ex.keys()].sort((a, b) => a - b);
      pos.forEach(p => { s += w.slice(prev, p + 1) + 'ـ'.repeat(ex.get(p)); prev = p + 1; });
      return s + w.slice(prev);
    }).join(' ');
  }

  function build(el) {
    if (busy || !el.isConnected) return;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') { ioPending && ioPending.observe(el); return; }
    const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const W = el.clientWidth - padX;
    if (W < 120) { ioPending && ioPending.observe(el); return; }
    const hasKl = el.firstElementChild && el.firstElementChild.classList.contains('kl');
    if (!hasKl) el._ksrc = el.textContent.replace(/\s+/g, ' ').trim();
    const src = el._ksrc; if (!src) return;
    const key = W.toFixed(1) + '|' + cs.font + '|' + src.length;
    if (hasKl && el._kkey === key) return;

    cv.font = cs.font; try { cv.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing; } catch (e) { /* قديم */ }
    const words = src.split(' ');
    const sp = cv.measureText(' ').width, T = cv.measureText('ـ').width || 4;
    const ww = words.map(w => cv.measureText(w).width);
    // تقسيم جشع للأسطر
    const lines = []; let cur = [], cw = 0;
    words.forEach((w, k) => {
      const add = cur.length ? sp + ww[k] : ww[k];
      if (cur.length && cw + add > W) { lines.push({ idx: cur, w: cw }); cur = [k]; cw = ww[k]; } else { cur.push(k); cw += add; }
    });
    if (cur.length) lines.push({ idx: cur, w: cw });
    if (lines.length < 3) { restore(el, src, key); return; }       // نص صغير: يفضل زي ما هو

    busy = true;
    const frag = document.createDocumentFragment(); const last = lines.length - 1;
    lines.forEach((ln, li) => {
      const lw = ln.idx.map(k => words[k]);
      const full = li < last || ln.w >= W * .86;
      const span = document.createElement('span'); span.className = 'kl' + (full ? '' : ' kl-last');
      let slack = W - ln.w - 1, n = Math.floor(slack / T);
      const extra = new Map();
      if (full && n > 0 && lw.length > 0) {
        const per = lw.map(w => gaps(w)); const cnt = new Array(lw.length).fill(0);
        let rounds = 0, placed = 0;
        while (placed < n && rounds < 3) {
          const order = lw.map((w, k) => k).sort((a, b) => lw[b].length - lw[a].length);
          let any = false;
          for (const k of order) {
            if (placed >= n) break;
            const g = per[k][cnt[k]]; if (!g) continue;
            if (!extra.has(k)) extra.set(k, new Map());
            extra.get(k).set(g.i, (extra.get(k).get(g.i) || 0) + 1); cnt[k]++; placed++; any = true;
          }
          rounds++; if (!any) break;
        }
      }
      span.textContent = lineText(lw, extra);
      frag.appendChild(span);
      span._extra = extra; span._lw = lw;
    });
    el.textContent = ''; el.appendChild(frag); el.classList.add('k-on');
    // تصحيح: أي سطر زاد عن العرض الفعلي نشيل منه كشيدة لحد ما يتظبط
    el.querySelectorAll('.kl:not(.kl-last)').forEach(s => {
      let guard = 40;
      while (s.scrollWidth > s.clientWidth + .5 && guard-- > 0) {
        const t = s.textContent; const i = t.lastIndexOf('ـ'); if (i < 0) break; s.textContent = t.slice(0, i) + t.slice(i + 1);
      }
    });
    el._kkey = key; el.setAttribute('aria-label', src); busy = false;
  }

  function restore(el, src, key) {
    if (el.firstElementChild && el.firstElementChild.classList.contains('kl')) { busy = true; el.textContent = src; el.classList.remove('k-on'); busy = false; }
    el._kkey = key;
  }

  let timer;
  function scan() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      document.querySelectorAll(CAND).forEach(el => {
        if (el.firstElementChild && el.firstElementChild.classList.contains('kl')) { build(el); return; }
        if (isTarget(el)) build(el);
      });
    }, 90);
  }
  const mo = new MutationObserver(() => { if (!busy) scan(); });
  function start() {
    scan();
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    window.addEventListener('resize', scan);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scan);
    window.addEventListener('load', scan);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
