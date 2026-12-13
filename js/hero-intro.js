/* =====================================================================
   js/hero-intro.js — دخول الهيرو السينمائي (فقط عندما تكون الحركة مسموحة):
   - الصورة المقصوصة تطلع من تحت لفوق، ومعاها طبقة التوهج وظل الأرضية تظهر وراها (عمق).
   - الاسم يدخل من اليمين وينزلق لمكانه.
   - النبذة والوظيفة والشارة والأزرار والسوشيال والأرقام تدخل بالتتابع.
   كل الحركات WAAPI (transform و opacity بس) عشان تبقى 60 فريم.
   بعد ما تخلص بننضف الحركات ونشيل كلاس hintro، فالمشهد يرجع يتحكم فيه ستايج عادي
   (عشان لما المستخدم يسكرول ويرجع تطلع الحركات الخروج والدخول بتاعة المشاهد).
   عند تقليل الحركة أو توفير البيانات أو الأجهزة الضعيفة لا يعمل هذا الملف
   (لا يضاف كلاس hintro أصلا) ويبقى دخول rise العادي كما هو.
   ===================================================================== */
(function () {
  'use strict';
  const root = document.documentElement;
  if (!root.classList.contains('hintro')) return;   // الحركة غير مسموحة: دخول rise العادي قائم
  const hero = document.querySelector('.hero');
  const copy = document.querySelector('.hero-copy'), photo = document.querySelector('.hero-photo');
  const h1 = document.getElementById('heroName');
  if (!hero || !copy || !photo || !h1) { root.classList.remove('hintro'); return; }
  const halo = photo.querySelector('.hero-halo'), floor = photo.querySelector('.hero-floor');
  const role = copy.querySelector('.hero-role'), intro = copy.querySelector('.hero-intro');
  const badge = copy.querySelector('.badge'), actions = copy.querySelector('.actions');
  const social = copy.querySelector('.hero-social');
  const stats = [...document.querySelectorAll('.hero .stats li')];
  const ease = 'cubic-bezier(.16,.84,.24,1)';
  const anims = [];
  const sideOff = Math.round(Math.min(160, innerWidth * .12));   // الاسم يدخل من اليمين

  // كل عنصر: [العنصر، التأخير بالمللي ثانية، المدة، الحركة من/إلى]
  function play(el, delay, dur, from, to) {
    if (!el || el.hidden) return;
    anims.push(el.animate([from, to], { duration: dur, delay: delay, easing: ease, fill: 'both' }));
  }
  const up = { opacity: 0, transform: 'translate3d(0,18px,0)' }, none = { opacity: 1, transform: 'none' };

  function start() {
    // 1) الصورة تطلع من تحت لفوق، وبعدها التوهج ثم ظل الأرضية (عمق)
    play(photo, 0, 1500, { opacity: 0, transform: 'translate3d(0,22vh,0) scale(.96)' }, none);
    play(halo, 380, 1700, { opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'scale(1)' });
    play(floor, 700, 1300, { opacity: 0, transform: 'scaleX(.6)' }, { opacity: 1, transform: 'none' });
    // 2) الاسم يدخل من اليمين وينزلق لمكانه (الاسم العربي ثم الاسم الثاني)
    [...h1.children].forEach((el, i) => play(el, 320 + i * 120, 1150, { opacity: 0, transform: 'translate3d(' + sideOff + 'px,0,0)' }, none));
    // 3) باقي المحتوى بالتتابع من فوق لتحت
    play(badge, 480, 900, up, none);
    play(role, 600, 900, up, none);
    play(intro, 700, 900, up, none);
    if (actions) [...actions.children].forEach((el, i) => play(el, 820 + i * 90, 900, up, none));
    if (social) [...social.children].forEach((el, i) => play(el, 1000 + i * 70, 800, up, none));
    stats.forEach((el, i) => play(el, 1150 + i * 110, 900, up, none));
    // بعد آخر حركة: نرجع التحكم للستيدج (بنفس اللحظة نلغي حركات WAAPI حتى ما يحصلش وميض)
    const end = Math.max(...anims.map(a => (a.effect.getComputedTiming().endTime || 0))) + 120;
    setTimeout(finish, end);
  }
  function finish() {
    root.classList.remove('hintro');
    anims.forEach(a => a.cancel());
    anims.length = 0;
  }
  // الحركة تبدأ لما الهيرو يبقى ظاهر فعلا (الستيدج بيفعّل المشهد بعد تحميل الخطوط والصورة)
  function whenActive(cb) {
    if (hero.classList.contains('active')) return cb();
    const mo = new MutationObserver(() => { if (hero.classList.contains('active')) { mo.disconnect(); cb(); } });
    mo.observe(hero, { attributes: true, attributeFilter: ['class'] });
    setTimeout(() => { mo.disconnect(); if (root.classList.contains('hintro') && !anims.length) finish(); }, 4000);   // أمان: لو الستيدج ما اشتغلش نرجع لوضع عادي
  }

  // تبدأ بعد ما المتصفح يرسم الهيرو مرتين
  requestAnimationFrame(() => requestAnimationFrame(() => whenActive(start)));
})();
