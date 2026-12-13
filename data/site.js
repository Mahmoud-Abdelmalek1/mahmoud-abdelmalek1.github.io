/* =====================================================================
   data/site.js — البيانات الأساسية للموقع (الاسم، الصور، الروابط، النموذج)
   • كل نص له نسختان: en للإنجليزية و ar للعربية.
   • اترك أي رابط فارغا ("") وسيختفي من الموقع تلقائيا. لا تضع روابط وهمية.
   ===================================================================== */
window.DATA = window.DATA || {};
DATA.site = {
  defaultLang: "ar",              // اللغة الافتراضية: "en" أو "ar"
  name: "Mahmoud Abdelmalek",
  // الاسم الكبير في الهيرو: كلمتان أو أكثر، السطر الثاني يظهر بتدرج الهوية
  nameParts: { en: ["Mahmoud", "Abdelmalek"], ar: ["محمود", "عبد المالك"] },
  since: 2023,                    // سنة بداية العمل (تُحسب منها سنوات الخبرة تلقائيا)
  cv: "assets/mahmoud-abdelmalek-cv.pdf",   // ملف السيرة الذاتية للتحميل. اتركه فارغا وسيختفي زر التحميل من الهيرو
  url: "https://mahmoud-abdelmalek1.github.io/",   // رابط الموقع النهائي (مع / في الآخر). يولّد canonical والروابط المطلقة. لو غيّرت الرابط غيّره هنا وفي index.html وsitemap.xml. التفاصيل في README

  // بيانات إضافية لمحركات البحث (Schema.org) — تظهر للزائر فقط عبر نتائج البحث
  seo: {
    alternateNames: ["Mahmoud Abdelmalek", "Mahmoud Abdel Malek", "محمود عبد الملك", "محمود عبد المالك جرافيك ديزاينر"],   // صيغ كتابة الاسم المحتملة
    jobTitle: { en: "Graphic Designer", ar: "جرافيك ديزاينر (مصمم جرافيك)" },
    knowsAbout: ["Graphic Design", "Branding", "Social Media Design", "Logo Design", "Print Design"],
    address: { country: "EG" }
  },

  // عنوان الصفحة والوصف لمحركات البحث (يجب أن يطابقا ما في <head> داخل index.html للغة الافتراضية)
  title: {
    en: "Mahmoud Abdelmalek | Graphic Designer",
    ar: "محمود عبد المالك | Mahmoud Abdelmalek – جرافيك ديزاينر (مصمم جرافيك)"
  },
  description: {
    en: "Graphic designer based in Egypt, working since 2023 on social media, brand identities and print.",
    ar: "محمود عبد المالك (Mahmoud Abdelmalek) جرافيك ديزاينر من مصر أعمل منذ 2023 في السوشيال ميديا والهويات البصرية والمطبوعات."
  },

  // نص الهيرو
  role: {
    en: "Graphic Designer",
    ar: "مصمم جرافيك"
  },
  intro: {
    en: "Content creator and graphic designer interested in art and creativity in every form, and in AI tools. I started early with simple means and have worked professionally since 2023 on social media, brand identities and print",
    ar: "صانع محتوى ومصمم جرافيك مهتم بالفن والإبداع في كل أشكاله وبأدوات الذكاء الاصطناعي بدأت من بدري بإمكانات بسيطة والعمل الاحترافي من 2023 في السوشيال ميديا والهويات البصرية والمطبوعات"
  },
  // كروت الأرقام تحت الهيرو. auto:"years" و auto:"companies" تُحسب تلقائيا من بياناتك الحقيقية.
  // لإضافة رقم: اكتب value مثل "25" ويظهر كـ +25. القيمة الفارغة "" تخفي الكرت (لا أرقام وهمية).
  stats: [
    { auto: "years",     label: { en: "Years of experience",  ar: "سنوات خبرة" } },
    { auto: "companies", label: { en: "Companies",            ar: "شركات" } },
    { auto: "projects", showZero: false, label: { en: "Projects", ar: "مشاريع" } },   // يُحسب تلقائيا من عدد المشاريع في data/projects.js (showZero:false يخفيه لحد أول مشروع)
    { value: "",         label: { en: "Clients",              ar: "عميل" } }
  ],
  availability: { show: true, label: { en: "Open to new work", ar: "متاح لفرص جديدة" } },

  // الصور — بدّل الملفات بنفس الأسماء أو غيّر المسار هنا
  images: {
    logo: "assets/logo.svg",
    hero: "assets/hero-cutout-v47.webp",   // صورة الهيرو: PNG/WebP مقصوصة بخلفية شفافة تذوب في الأسود
    profile: "assets/mahmoud.jpg",    // صورة البروفايل الصغيرة (قسم About)
    portrait: "",                     // صورة Portrait الكبيرة، مثال: "assets/images/portrait.jpg". فارغة = يظهر إطار جاهز
    portraitRatio: "4 / 5",           // مقاس الإطار: "4 / 5" أو "3 / 4" أو "1 / 1" أو "16 / 10"
    portraitFit: "cover",             // "cover" يملأ الإطار، "contain" يعرض الصورة كاملة
    portraitPosition: "center top"    // نقطة التركيز عند القص: "center", "center top", "30% 20%"
  },

  about: {
    // نص "عني" القصير: كل عنصر في القائمة فقرة مستقلة. يظهر تحت العنوان مباشرة
    text: {
      en: [
        "I'm Mahmoud Abdelmalek, a graphic designer and content creator from Egypt. I am interested in art, creativity and AI tools. I have worked professionally since 2023 on social media, brand identities and print."
      ],
      ar: [
        "أنا محمود عبد المالك جرافيك ديزاينر وصانع محتوى من مصر مهتم بالفن والإبداع في كل أشكاله وبأدوات الذكاء الاصطناعي أعمل بشكل احترافي منذ 2023 في السوشيال ميديا والهويات البصرية والمطبوعات"
      ]
    },
    facts: [
      { label: { en: "From", ar: "من" }, value: { en: "Egypt", ar: "مصر" } },
      { label: { en: "Working since", ar: "أعمل منذ" }, value: "2023" },
      { label: { en: "Native language", ar: "اللغة الأم" }, value: { en: "Arabic", ar: "العربية" } }
    ]
  },

  // روابط التواصل: الفارغ يختفي. واتساب: رقم بالصيغة الدولية بدون + (مثال: 20 ثم الرقم بدون الصفر الأول)
  social: {
    email: "abdelmalek.studio1@gmail.com",
    whatsapp: "201095851278",   // 01095851278 بصيغة دولية (مصر +20 بدون الصفر)
    behance: "https://www.behance.net/abdelmalek_studio",
    linkedin: "https://www.linkedin.com/in/abdelmalekstudio/",
    facebook: "https://www.facebook.com/abdelmalek.studio/",
    instagram: "https://www.instagram.com/abdelmalek.studio/",
    youtube: "",
    tiktok: "",
    telegram: ""
  },

  // نموذج التواصل: لا يعمل إلا بعد ربطه بخدمة استقبال (Formspree / Netlify Forms ...)
  // enabled:true + action = رابط الخدمة. شرح الربط في README.md
  contactForm: { enabled: false, action: "" }
};
