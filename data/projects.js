/* =====================================================================
   data/projects.js — المشاريع الكاملة (Full projects). الأعمال السريعة (صور فقط) مكانها data/gallery.js
   الآن فارغ عمدا: لا توجد مشاريع وهمية. لإضافة مشروع انسخ القالب بالأسفل
   إلى داخل items ثم احذف علامات التعليق. كل صفحة مشروع تُنشأ تلقائيا.

   ┌─ قالب مشروع جاهز للنسخ ──────────────────────────────────────────┐
   {
     slug: "my-first-project",            // اسم قصير بالإنجليزية بدون مسافات (يظهر في الرابط) — إلزامي وغير مكرر
     title: { en: "Project name", ar: "اسم المشروع" },
     category: "branding",                // أحد معرّفات categories بالأسفل
     featured: true,                      // true = يظهر أولا مع علامة "مميز"
     order: 1,                            // ترتيب يدوي (الأصغر أولا). اختياري
     client: { en: "Client name", ar: "اسم العميل" },   // اختياري — اكتب اسما حقيقيا فقط
     date: "2026-05",                     // "YYYY-MM" أو "YYYY" — اختياري
     cover: "assets/projects/my-first-project/cover.jpg",
     coverRatio: "4 / 5",                 // مقاس الصورة في الشبكة: "4 / 5" أو "1 / 1" أو "16 / 10" ...
     overview: { en: "What the project was.", ar: "ما هو المشروع." },
     concept:  { en: "The idea behind it.",   ar: "الفكرة وراءه." },
     role:     { en: "What I did.",           ar: "ما قمت به." },
     process: [                           // اختياري: إزاي اتعمل المشروع خطوة بخطوة
       { title: { en: "Research", ar: "البحث" }, text: { en: "What I studied first.", ar: "ما درسته أولا." }, image: "assets/projects/my-first-project/p1.jpg" },
       { title: { en: "Sketches", ar: "الاسكتشات" }, text: { en: "Early ideas.", ar: "الأفكار الأولى." } }
     ],
     tools: ["Adobe Illustrator", "Adobe Photoshop"],
     deliverables: [{ en: "Logo", ar: "الشعار" }, { en: "Brand guidelines", ar: "دليل الهوية" }],
     images:  [{ src: "assets/projects/my-first-project/01.jpg", alt: { en: "Logo on packaging", ar: "الشعار على العبوة" } }],  // الصور الرئيسية (عرض كامل)
     gallery: [{ src: "assets/projects/my-first-project/g1.jpg" }],                                                          // صور إضافية (شبكة)
     section: "social",                    // اختياري. "social" = كامبين سوشيال: يظهر غلافه في قسم الحملات الإعلانية | "prints" = شغل شركة كامل: يظهر في المطبوعات | بدونها = يظهر في قسم المشاريع
     groups: [                             // اختياري: مجموعات صور بعناوين (مناسبة لشغل الشركة الكامل: مطبوعات / سوشيال ...)
       { title: { en: "Print work", ar: "المطبوعات" }, images: [{ src: "assets/projects/my-first-project/print-1.jpg" }] }
     ],
     videos: [                             // اختياري: فيديوهات بلينك خارجي (جوجل درايف أو يوتيوب). كل واحد يظهر ككارت يفتح الفيديو
       { title: { en: "Promo video", ar: "فيديو ترويجي" }, url: "https://drive.google.com/file/d/FILE_ID/view", thumb: "assets/projects/my-first-project/v1.jpg" }
     ],
     video: { kind: "youtube", id: "VIDEO_ID" },      // أو { kind:"vimeo", id:"123" } أو { kind:"file", src:"assets/videos/a.mp4", poster:"..." }
     links: [                                          // اختيارية: تظهر فقط عند وجودها
       { type: "behance",   url: "https://www.behance.net/gallery/..." },   // رابط المشروع على بيهانس
       { type: "website",   url: "https://client-site.com" },
       { type: "facebook",  url: "https://facebook.com/clientpage" },
       { type: "instagram", url: "https://instagram.com/client" },
       { type: "linkedin",  url: "https://linkedin.com/company/client" }
     ]
   }
   └──────────────────────────────────────────────────────────────────┘
   ===================================================================== */
window.DATA = window.DATA || {};
DATA.projects = {
  // التصنيفات (id يُستخدم داخل المشاريع). يمكنك إضافة تصنيف جديد بنفس الشكل.
  categories: [
    { id: "branding",    label: { en: "Branding & Visual Identity", ar: "الهوية البصرية والعلامات التجارية" } },
    { id: "graphic",     label: { en: "Graphic Design",             ar: "التصميم الجرافيكي" } },
    { id: "social",      label: { en: "Social Media Design",        ar: "تصميم السوشيال ميديا" } },
    { id: "company",     label: { en: "Full company work",          ar: "شغل شركة كاملة" } },
    { id: "advertising", label: { en: "Advertising Campaigns",      ar: "الحملات الإعلانية" } },
    { id: "print",       label: { en: "Print Design",               ar: "التصميم المطبوع" } },
    { id: "ai",          label: { en: "AI Creative Projects",       ar: "مشاريع الذكاء الاصطناعي" } },
    { id: "video",       label: { en: "Video & Motion",             ar: "فيديو وموشن" } }
  ],
  items: [
    // ← أضف مشاريعك هنا
    {
      slug: "najma-group",
      section: "social",
      order: 6,   // v90: ترتيب الحملات في الشريط (الأصغر أولا)
      category: "advertising",
      title: { en: "Al Najma Group", ar: "النجمة جروب" },
      cover: "assets/projects/najma/najma-cover-2026-12-12.jpg",
      coverRatio: "1 / 1",
      overview: {
        en: "Al Najma Group offers household cleaning and personal care products, such as Kinga washing powder and a 7x1 multi-purpose cleaner. The campaign includes posts that show the products with short taglines, posts that introduce the company, its production line and its distribution to local and export markets, and posts about expansion, partnerships and a job opening.",
        ar: "النجمة جروب شركة تقدم منتجات تنظيف منزلي وعناية شخصية، مثل مسحوق الغسيل كينجا ومنظف 7x1 متعدد الاستخدام. تضم الحملة منشورات تعرض المنتجات بعبارات قصيرة، ومنشورات تعرّف بالشركة وخط الإنتاج والوصول إلى الأسواق المحلية والخارجية، إلى جانب منشورات عن التوسع والشراكات وإعلان وظيفة."
      },
      images: [
      { src: "assets/projects/najma/najma-cover-2026-12-12.jpg", alt: { en: "Al Najma Group design 1", ar: "تصميم النجمة جروب 1" } },
      { src: "assets/projects/najma/najma-04.webp", alt: { en: "Al Najma Group design 4", ar: "تصميم النجمة جروب 4" } },
      { src: "assets/projects/najma/najma-05.webp", alt: { en: "Al Najma Group design 5", ar: "تصميم النجمة جروب 5" } },
      { src: "assets/projects/najma/najma-06.webp", alt: { en: "Al Najma Group design 8", ar: "تصميم النجمة جروب 8" } },
      { src: "assets/projects/najma/najma-15.webp", alt: { en: "Al Najma Group design 13", ar: "تصميم النجمة جروب 13" } },
      { src: "assets/projects/najma/najma-13.webp", alt: { en: "Al Najma Group design 14", ar: "تصميم النجمة جروب 14" } },
      { src: "assets/projects/najma/najma-03.webp", alt: { en: "Al Najma Group design 15", ar: "تصميم النجمة جروب 15" } },
      { src: "assets/projects/najma/najma-16.webp", alt: { en: "Al Najma Group design 16", ar: "تصميم النجمة جروب 16" } },
      { src: "assets/projects/najma/najma-17.webp", alt: { en: "Al Najma Group design 17", ar: "تصميم النجمة جروب 17" } },
      { src: "assets/projects/najma/najma-18.webp", alt: { en: "Al Najma Group design 18", ar: "تصميم النجمة جروب 18" } },
      { src: "assets/projects/najma/najma-19.webp", alt: { en: "Al Najma Group design 19", ar: "تصميم النجمة جروب 19" } },
      { src: "assets/projects/najma/najma-20.webp", alt: { en: "Al Najma Group design 20", ar: "تصميم النجمة جروب 20" } },
      { src: "assets/projects/najma/najma-21.webp", alt: { en: "Al Najma Group design 21", ar: "تصميم النجمة جروب 21" } },
      { src: "assets/projects/najma/najma-22.webp", alt: { en: "Al Najma Group design 22", ar: "تصميم النجمة جروب 22" } },
      { src: "assets/projects/najma/najma-23.webp", alt: { en: "Al Najma Group design 23", ar: "تصميم النجمة جروب 23" } },
      { src: "assets/projects/najma/najma-24.webp", alt: { en: "Al Najma Group design 24", ar: "تصميم النجمة جروب 24" } },
      { src: "assets/gallery/social/social-024.webp", alt: { en: "Al Najma Group design 25", ar: "تصميم النجمة جروب 25" } },
      { src: "assets/projects/najma/najma-15.webp", alt: { en: "Al Najma Group design 26", ar: "تصميم النجمة جروب 26" } },
      { src: "assets/gallery/social/social-026.webp", alt: { en: "Al Najma Group design 27", ar: "تصميم النجمة جروب 27" } },
      { src: "assets/gallery/social/social-027.webp", alt: { en: "Al Najma Group design 28", ar: "تصميم النجمة جروب 28" } },
      { src: "assets/gallery/social/social-028.webp", alt: { en: "Al Najma Group design 29", ar: "تصميم النجمة جروب 29" } },
      { src: "assets/gallery/social/social-029.webp", alt: { en: "Al Najma Group design 30", ar: "تصميم النجمة جروب 30" } },
      { src: "assets/gallery/social/social-030.webp", alt: { en: "Al Najma Group design 31", ar: "تصميم النجمة جروب 31" } },
      { src: "assets/gallery/social/social-032.webp", alt: { en: "Al Najma Group design 33", ar: "تصميم النجمة جروب 33" } },
      { src: "assets/gallery/social/social-040.webp", alt: { en: "Al Najma Group design 41", ar: "تصميم النجمة جروب 41" } },
      { src: "assets/gallery/social/social-041.webp", alt: { en: "Al Najma Group design 42", ar: "تصميم النجمة جروب 42" } },
      { src: "assets/projects/najma/najma-13.webp", alt: { en: "Al Najma Group design 43", ar: "تصميم النجمة جروب 43" } },
      { src: "assets/gallery/social/social-083.webp", alt: { en: "Al Najma Group design 44", ar: "تصميم النجمة جروب 44" } },
      { src: "assets/projects/najma/najma-03.webp", alt: { en: "Al Najma Group design 45", ar: "تصميم النجمة جروب 45" } },
      { src: "assets/projects/najma/najma-04.webp", alt: { en: "Al Najma Group design 46", ar: "تصميم النجمة جروب 46" } },
      { src: "assets/projects/najma/najma-05.webp", alt: { en: "Al Najma Group design 47", ar: "تصميم النجمة جروب 47" } },
      { src: "assets/projects/najma/najma-06.webp", alt: { en: "Al Najma Group design 48", ar: "تصميم النجمة جروب 48" } },
      { src: "assets/gallery/social/social-107.webp", alt: { en: "Al Najma Group design 49", ar: "تصميم النجمة جروب 49" } },
      { src: "assets/gallery/social/social-108.webp", alt: { en: "Al Najma Group design 50", ar: "تصميم النجمة جروب 50" } }
      ]
    },
    {
      slug: "spero",
      section: "social",
      order: 5,   // v90: ترتيب الحملات في الشريط (الأصغر أولا)
      category: "advertising",
      title: { en: "Spero Spots", ar: "سبيرو سبوتس" },
      cover: "assets/projects/spero/spero-01.webp",
      coverRatio: "1 / 1",
      overview: {
        en: "Spero, from Spiro Spathis, is an Egyptian drinks brand, and this campaign promotes its product in amber bottles. The designs are social media posts with short summer taglines, Facebook feed mockups, beach and Egyptian-heritage backgrounds, and a 'Made in Egypt' badge that highlights the Egyptian product.",
        ar: "سبيرو، من سبيرو سباتس، علامة مشروبات مصرية، والحملة تروّج لمنتجها في عبوات كهرمانية ضمن تصاميم سوشيال ميديا تبرز قوة المنتج المصري وتقدمه بروح عصرية. تضم التصاميم منشورات بعبارات قصيرة عن الصيف، ومحاكاة لشكل المنشور على فيسبوك، وخلفيات شاطئية وأخرى مستوحاة من التراث المصري، مع شارة صنع في مصر."
      },
      images: [
      { src: "assets/projects/spero/spero-01.webp", alt: { en: "Spero design 1", ar: "تصميم سبيرو 1" } },
      { src: "assets/projects/spero/spero-04.webp", alt: { en: "Spero design 2", ar: "تصميم سبيرو 2" } },
      { src: "assets/projects/spero/spero-06.webp", alt: { en: "Spero design 3", ar: "تصميم سبيرو 3" } },
      { src: "assets/projects/spero/spero-03.webp", alt: { en: "Spero design 4", ar: "تصميم سبيرو 4" } },
      { src: "assets/projects/spero/spero-05.webp", alt: { en: "Spero design 5", ar: "تصميم سبيرو 5" } },
      { src: "assets/projects/spero/spero-08.webp", alt: { en: "Spero design 6", ar: "تصميم سبيرو 6" } },
      { src: "assets/projects/spero/spero-07.webp", alt: { en: "Spero design 7", ar: "تصميم سبيرو 7" } },
      { src: "assets/projects/spero/spero-09.webp", alt: { en: "Spero design 9", ar: "تصميم سبيرو 9" } },
      { src: "assets/projects/spero/spero-07.webp", alt: { en: "Spero design 10", ar: "تصميم سبيرو 10" } },
      { src: "assets/projects/spero/spero-08.webp", alt: { en: "Spero design 11", ar: "تصميم سبيرو 11" } },
      { src: "assets/projects/spero/spero-04.webp", alt: { en: "Spero design 12", ar: "تصميم سبيرو 12" } }
      ]
    },
    {
      slug: "noor-center",
      section: "social",
      order: 2,   // v90: ترتيب الحملات في الشريط (الأصغر أولا)
      category: "advertising",
      title: { en: "Noor Center", ar: "مركز نور" },
      cover: "assets/projects/noor/noor-09.webp",   // v89: غلاف الشريط = صورة الإيدين (العروسة والعريس)
      coverRatio: "1 / 1",
      overview: {
        en: "Noor Center offers mental health sessions. The campaign is a series of posts, each on a different topic such as anxiety, phobia, post-traumatic stress, depression, childhood trauma and online gambling addiction. Each design pairs a short headline with a striking photo and ends with a call to book a session on WhatsApp.",
        ar: "مركز نور يقدّم جلسات للصحة النفسية، والحملة سلسلة منشورات، كل تصميم فيها عن موضوع نفسي مختلف، مثل القلق والفوبيا واضطراب ما بعد الصدمة والاكتئاب وإدمان المراهنات الإلكترونية. يعتمد كل منشور على عنوان قصير فوق صورة معبّرة، وينتهي بدعوة لحجز جلسة عبر واتساب."
      },
      images: [
      { src: "assets/projects/noor/noor-02.webp", alt: { en: "Noor Center design 1", ar: "تصميم مركز نور 1" } },
      { src: "assets/projects/noor/noor-03.webp", alt: { en: "Noor Center design 2", ar: "تصميم مركز نور 2" } },
      { src: "assets/projects/noor/noor-04.webp", alt: { en: "Noor Center design 3", ar: "تصميم مركز نور 3" } },
      { src: "assets/projects/noor/noor-10.webp", alt: { en: "Noor Center design 4", ar: "تصميم مركز نور 4" } },
      { src: "assets/projects/noor/noor-09.webp", alt: { en: "Noor Center design 5", ar: "تصميم مركز نور 5" } },
      { src: "assets/projects/noor/noor-05.webp", alt: { en: "Noor Center design 6", ar: "تصميم مركز نور 6" } },
      { src: "assets/projects/noor/noor-06.webp", alt: { en: "Noor Center design 7", ar: "تصميم مركز نور 7" } },
      { src: "assets/projects/noor/noor-07.webp", alt: { en: "Noor Center design 8", ar: "تصميم مركز نور 8" } },
      { src: "assets/projects/noor/noor-11.webp", alt: { en: "Noor Center design 9", ar: "تصميم مركز نور 9" } },
      { src: "assets/projects/noor/noor-08.webp", alt: { en: "Noor Center design 10", ar: "تصميم مركز نور 10" } },
      { src: "assets/projects/noor/noor-12.webp", alt: { en: "Noor Center design 11", ar: "تصميم مركز نور 11" } },
      { src: "assets/projects/noor/noor-01.webp", alt: { en: "Noor Center design 12", ar: "تصميم مركز نور 12" } },
      { src: "assets/projects/noor/noor-08.webp", alt: { en: "Noor Center design 13", ar: "تصميم نور سنتر 13" } },
      { src: "assets/projects/noor/noor-03.webp", alt: { en: "Noor Center design 15", ar: "تصميم نور سنتر 15" } },
      { src: "assets/projects/noor/noor-12.webp", alt: { en: "Noor Center design 16", ar: "تصميم نور سنتر 16" } },
      { src: "assets/projects/noor/noor-09.webp", alt: { en: "Noor Center design 17", ar: "تصميم نور سنتر 17" } },
      { src: "assets/projects/noor/noor-06.webp", alt: { en: "Noor Center design 18", ar: "تصميم نور سنتر 18" } }
      ]
    },
    {
      slug: "volvo",
      section: "social",
      order: 3,   // v90: ترتيب الحملات في الشريط (الأصغر أولا)
      category: "advertising",
      title: { en: "Volvo", ar: "فولفو" },
      cover: "assets/projects/volvo/volvo-cover-v779.webp",
      coverRatio: "1 / 1",
      overview: {
        en: "This campaign promotes the Volvo XC90, shown as a blue car on a glowing road under a purple and sunset sky. The designs are social posts and billboard mockups, with an Arabic headline that reads 'where luxury meets distinction' and 'a car that speaks for itself'.",
        ar: "تروّج هذه الحملة لسيارة فولفو XC90 بلونها الأزرق على طريق مضيء تحت سماء بنفسجية ووردية. التصاميم منشورات سوشيال ميديا ومحاكاة للوحات إعلانية، بعنوان عربي يقول: حيث تلتقي الفخامة مع التميز، وسيارة تتحدث عن نفسها."
      },
      images: [
      { src: "assets/projects/volvo/volvo-01.webp", alt: { en: "Volvo logo card", ar: "كارت شعار فولفو" } },
      { src: "assets/projects/volvo/volvo-02.webp", alt: { en: "Volvo main design", ar: "التصميم الرئيسي لفولفو" } },
      { src: "assets/projects/volvo/volvo-03.webp", alt: { en: "Volvo design 3", ar: "تصميم فولفو 3" } },
      { src: "assets/projects/volvo/volvo-04.webp", alt: { en: "Volvo design 4", ar: "تصميم فولفو 4" } }
      ],
      // v76: شريط قبل/بعد في نص الصفحة (at = عدد التصاميم قبله)، وتفاصيل السيارة في آخر الصفحة
      compare: {
        at: 4,
        ratio: "1400 / 799",
        before: { src: "assets/projects/volvo/volvo-ba-before.webp", alt: { en: "Before: raw car image", ar: "قبل: صورة السيارة الأصلية" } },
        after: { src: "assets/projects/volvo/volvo-ba-after.webp", alt: { en: "After: finished design", ar: "بعد: التصميم النهائي" } }
      }
    },
    {
      slug: "lancraft",
      section: "social",
      order: 4,   // v90: ترتيب الحملات في الشريط (الأصغر أولا)
      category: "advertising",
      title: { en: "LanCraft Company", ar: "شركة لانكرافت" },
      cover: "assets/projects/lancraft/lancraft-02.webp",
      coverRatio: "1 / 1",
      overview: {
        en: "LAN KRAFT is an Egyptian company that provides information technology services and solutions, as its logo card describes. The campaign is a series of social posts on dark blue, tech-style backgrounds, each with a bold Arabic headline about topics such as data backup, guest Wi-Fi, the cost of a full IT department and remote work, and a contact email at the bottom.",
        ar: "لان كرافت شركة مصرية تقدم خدمات وحلول تكنولوجيا المعلومات، كما يوضح كارت الشعار. الحملة سلسلة منشورات سوشيال ميديا على خلفيات زرقاء داكنة بطابع تقني، كل منشور فيه عنوان عربي عريض عن موضوع مثل النسخ الاحتياطي للبيانات، وشبكة الضيوف Wi-Fi، وتكلفة قسم تكنولوجيا المعلومات الكامل، والعمل عن بُعد، مع بريد تواصل في أسفل كل تصميم."
      },
      images: [
      { src: "assets/projects/lancraft/lancraft-01.webp", alt: { en: "LAN KRAFT logo card", ar: "كارت شعار لان كرافت" } },
      { src: "assets/projects/lancraft/lancraft-02.webp", alt: { en: "LAN KRAFT design 1", ar: "تصميم لان كرافت 1" } },
      { src: "assets/projects/lancraft/lancraft-04.webp", alt: { en: "LAN KRAFT design 2", ar: "تصميم لان كرافت 2" } },
      { src: "assets/projects/lancraft/lancraft-03.webp", alt: { en: "LAN KRAFT design 3", ar: "تصميم لان كرافت 3" } },
      { src: "assets/projects/lancraft/lancraft-05.webp", alt: { en: "LAN KRAFT design 4", ar: "تصميم لان كرافت 4" } },
      { src: "assets/projects/lancraft/lancraft-06.webp", alt: { en: "LAN KRAFT design 5", ar: "تصميم لان كرافت 5" } },
      { src: "assets/projects/lancraft/lancraft-07.webp", alt: { en: "LAN KRAFT design 6", ar: "تصميم لان كرافت 6" } },
      { src: "assets/projects/lancraft/lancraft-10.webp", alt: { en: "LAN KRAFT design 7", ar: "تصميم لان كرافت 7" } },
      { src: "assets/projects/lancraft/lancraft-08.webp", alt: { en: "LAN KRAFT design 8", ar: "تصميم لان كرافت 8" } },
      { src: "assets/projects/lancraft/lancraft-09.webp", alt: { en: "LAN KRAFT design 9", ar: "تصميم لان كرافت 9" } },
      { src: "assets/projects/lancraft/lancraft-11.webp", alt: { en: "LAN KRAFT design 10", ar: "تصميم لان كرافت 10" } },
      { src: "assets/projects/lancraft/lancraft-12.webp", alt: { en: "LAN KRAFT design 11", ar: "تصميم لان كرافت 11" } },
      { src: "assets/projects/lancraft/lancraft-13.webp", alt: { en: "LAN KRAFT design 12", ar: "تصميم لان كرافت 12" } },
      { src: "assets/projects/lancraft/lancraft-14.webp", alt: { en: "LAN KRAFT design 13", ar: "تصميم لان كرافت 13" } },
      { src: "assets/projects/lancraft/lancraft-18.webp", alt: { en: "LAN KRAFT design 14", ar: "تصميم لان كرافت 14" } },
      { src: "assets/projects/lancraft/lancraft-17.webp", alt: { en: "LAN KRAFT design 15", ar: "تصميم لان كرافت 15" } },
      { src: "assets/projects/lancraft/lancraft-15.webp", alt: { en: "LAN KRAFT design 16", ar: "تصميم لان كرافت 16" } },
      { src: "assets/projects/lancraft/lancraft-16.webp", alt: { en: "LAN KRAFT design 17", ar: "تصميم لان كرافت 17" } },
      { src: "assets/projects/lancraft/lancraft-11.webp", alt: { en: "LAN KRAFT design 19", ar: "تصميم لان كرافت 19" } },
      { src: "assets/projects/lancraft/lancraft-12.webp", alt: { en: "LAN KRAFT design 20", ar: "تصميم لان كرافت 20" } },
      { src: "assets/projects/lancraft/lancraft-06.webp", alt: { en: "LAN KRAFT design 21", ar: "تصميم لان كرافت 21" } },
      { src: "assets/projects/lancraft/lancraft-14.webp", alt: { en: "LAN KRAFT design 22", ar: "تصميم لان كرافت 22" } },
      { src: "assets/projects/lancraft/lancraft-07.webp", alt: { en: "LAN KRAFT design 23", ar: "تصميم لان كرافت 23" } },
      { src: "assets/projects/lancraft/lancraft-17.webp", alt: { en: "LAN KRAFT design 24", ar: "تصميم لان كرافت 24" } },
      { src: "assets/gallery/social/social-057.webp", alt: { en: "LAN KRAFT design 25", ar: "تصميم لان كرافت 25" } },
      { src: "assets/gallery/social/social-058.webp", alt: { en: "LAN KRAFT design 26", ar: "تصميم لان كرافت 26" } },
      { src: "assets/projects/lancraft/lancraft-13.webp", alt: { en: "LAN KRAFT design 27", ar: "تصميم لان كرافت 27" } },
      { src: "assets/projects/lancraft/lancraft-08.webp", alt: { en: "LAN KRAFT design 28", ar: "تصميم لان كرافت 28" } },
      { src: "assets/projects/lancraft/lancraft-09.webp", alt: { en: "LAN KRAFT design 29", ar: "تصميم لان كرافت 29" } },
      { src: "assets/projects/lancraft/lancraft-02.webp", alt: { en: "LAN KRAFT design 30", ar: "تصميم لان كرافت 30" } },
      { src: "assets/projects/lancraft/lancraft-05.webp", alt: { en: "LAN KRAFT design 31", ar: "تصميم لان كرافت 31" } },
      { src: "assets/projects/lancraft/lancraft-04.webp", alt: { en: "LAN KRAFT design 32", ar: "تصميم لان كرافت 32" } },
      { src: "assets/socialmedia/lancraft-new-01.webp", alt: { en: "LAN KRAFT design 33", ar: "تصميم لان كرافت 33" } },
      { src: "assets/projects/lancraft/lancraft-10.webp", alt: { en: "LAN KRAFT design 34", ar: "تصميم لان كرافت 34" } },
      { src: "assets/projects/lancraft/lancraft-03.webp", alt: { en: "LAN KRAFT design 35", ar: "تصميم لان كرافت 35" } }
      ]
    },
    {
      slug: "bino-joy",
      section: "social",
      order: 1,   // v90: ترتيب الحملات في الشريط (الأصغر أولا)
      hideTitle: true,   // v86: الاسم ما يظهرش كنص داخل صفحة الحملة (الصور زي ما هي)
      title: { en: "Bino Joy", ar: "بينو جوي" },
      cover: "assets/gallery/social/social-053.webp",
      coverRatio: "1 / 1",
      images: [
      { src: "assets/campaigns/binojoy/binojoy-01.webp", alt: { en: "Bino Joy campaign banner", ar: "بانر حملة بينو جوي" } },
      { src: "assets/gallery/social/social-053.webp", alt: { en: "Bino Joy design 1", ar: "تصميم بينو جوي 1" } },
      { src: "assets/gallery/social/social-054.webp", alt: { en: "Bino Joy design 2", ar: "تصميم بينو جوي 2" } },
      { src: "assets/gallery/social/social-055.webp", alt: { en: "Bino Joy design 3", ar: "تصميم بينو جوي 3" } },
      { src: "assets/gallery/social/social-056.webp", alt: { en: "Bino Joy design 4", ar: "تصميم بينو جوي 4" } },
      { src: "assets/gallery/social/social-065.webp", alt: { en: "Bino Joy design 5", ar: "تصميم بينو جوي 5" } },
      { src: "assets/gallery/social/social-066.webp", alt: { en: "Bino Joy design 6", ar: "تصميم بينو جوي 6" } },
      { src: "assets/campaigns/binojoy/binojoy-03.webp", alt: { en: "Bino Joy design 7", ar: "تصميم بينو جوي 7" } },
      { src: "assets/campaigns/binojoy/binojoy-04.webp", alt: { en: "Bino Joy design 8", ar: "تصميم بينو جوي 8" } }
      ]
    },
    {
      slug: "social-tmg",
      section: "socialmedia",
      category: "advertising",
      order: 1,
      title: { en: "TMG", ar: "TMG" },
      cover: "assets/socialmedia/sm-new-01.webp",
      coverRatio: "1 / 1",
      images: [
      { src: "assets/socialmedia/sm-new-01.webp", alt: { en: "TMG design 1", ar: "تصميم TMG 1" } },
      { src: "assets/gallery/social/social-109.webp", alt: { en: "TMG design 2", ar: "تصميم TMG 2" } },
      { src: "assets/gallery/social/social-116.webp", alt: { en: "TMG design 3", ar: "تصميم TMG 3" } }
      ]
    },
    {
      slug: "social-binojoy",
      section: "socialmedia",
      category: "advertising",
      order: 2,
      title: { en: "Bino Joy", ar: "بينو جوي" },
      cover: "assets/gallery/social/social-053.webp",
      coverRatio: "1 / 1",
      images: [
      { src: "assets/gallery/social/social-053.webp", alt: { en: "Bino Joy design 1", ar: "تصميم بينو جوي 1" } },
      { src: "assets/gallery/social/social-054.webp", alt: { en: "Bino Joy design 2", ar: "تصميم بينو جوي 2" } },
      { src: "assets/gallery/social/social-055.webp", alt: { en: "Bino Joy design 3", ar: "تصميم بينو جوي 3" } },
      { src: "assets/gallery/social/social-056.webp", alt: { en: "Bino Joy design 4", ar: "تصميم بينو جوي 4" } },
      { src: "assets/gallery/social/social-065.webp", alt: { en: "Bino Joy design 5", ar: "تصميم بينو جوي 5" } },
      { src: "assets/gallery/social/social-066.webp", alt: { en: "Bino Joy design 6", ar: "تصميم بينو جوي 6" } },
      { src: "assets/gallery/social/social-117.webp", alt: { en: "Bino Joy design 7", ar: "تصميم بينو جوي 7" } },
      { src: "assets/gallery/social/social-118.webp", alt: { en: "Bino Joy design 8", ar: "تصميم بينو جوي 8" } }
      ]
    },
    {
      slug: "social-mmplast",
      section: "socialmedia",
      category: "advertising",
      order: 3,
      title: { en: "MM Plast", ar: "إم إم بلاست" },
      cover: "assets/gallery/social/social-008.webp",
      coverRatio: "1 / 1",
      images: [
      { src: "assets/gallery/social/social-008.webp", alt: { en: "MM Plast design 1", ar: "تصميم إم إم بلاست 1" } },
      { src: "assets/gallery/social/social-009.webp", alt: { en: "MM Plast design 2", ar: "تصميم إم إم بلاست 2" } }
      ]
    },
    {
      slug: "social-seasonal",
      section: "socialmedia",
      category: "advertising",
      order: 4,
      title: { en: "Seasonal Posts", ar: "مناسبات" },
      cover: "assets/gallery/social/social-005.webp",
      coverRatio: "1 / 1",
      images: [
      { src: "assets/gallery/social/social-005.webp", alt: { en: "Seasonal Posts design 1", ar: "تصميم مناسبات 1" } },
      { src: "assets/gallery/social/social-021.webp", alt: { en: "Seasonal Posts design 2", ar: "تصميم مناسبات 2" } },
      { src: "assets/gallery/social/social-023.webp", alt: { en: "Seasonal Posts design 3", ar: "تصميم مناسبات 3" } },
      { src: "assets/gallery/social/social-045.webp", alt: { en: "Seasonal Posts design 4", ar: "تصميم مناسبات 4" } },
      { src: "assets/gallery/social/social-051.webp", alt: { en: "Seasonal Posts design 5", ar: "تصميم مناسبات 5" } },
      { src: "assets/gallery/social/social-067.webp", alt: { en: "Seasonal Posts design 6", ar: "تصميم مناسبات 6" } },
      { src: "assets/gallery/social/social-068.webp", alt: { en: "Seasonal Posts design 7", ar: "تصميم مناسبات 7" } },
      { src: "assets/gallery/social/social-072.webp", alt: { en: "Seasonal Posts design 8", ar: "تصميم مناسبات 8" } },
      { src: "assets/gallery/social/social-073.webp", alt: { en: "Seasonal Posts design 9", ar: "تصميم مناسبات 9" } },
      { src: "assets/gallery/social/social-074.webp", alt: { en: "Seasonal Posts design 10", ar: "تصميم مناسبات 10" } },
      { src: "assets/gallery/social/social-086.webp", alt: { en: "Seasonal Posts design 11", ar: "تصميم مناسبات 11" } },
      { src: "assets/gallery/social/social-087.webp", alt: { en: "Seasonal Posts design 12", ar: "تصميم مناسبات 12" } },
      { src: "assets/gallery/social/social-088.webp", alt: { en: "Seasonal Posts design 13", ar: "تصميم مناسبات 13" } },
      { src: "assets/gallery/social/social-119.webp", alt: { en: "Seasonal Posts design 14", ar: "تصميم مناسبات 14" } }
      ]
    },
    {
      slug: "social-other",
      section: "socialmedia",
      category: "advertising",
      order: 5,
      title: { en: "Other Designs", ar: "تصاميم أخرى" },
      cover: "assets/gallery/social/social-007.webp",
      coverRatio: "1 / 1",
      images: [
      { src: "assets/gallery/social/social-006.webp", alt: { en: "Other Designs design 14", ar: "تصميم تصاميم أخرى 14" } },
      { src: "assets/gallery/social/social-007.webp", alt: { en: "Other Designs design 1", ar: "تصميم تصاميم أخرى 1" } },
      { src: "assets/gallery/social/social-010.webp", alt: { en: "Other Designs design 2", ar: "تصميم تصاميم أخرى 2" } },
      { src: "assets/gallery/social/social-011.webp", alt: { en: "Other Designs design 3", ar: "تصميم تصاميم أخرى 3" } },
      { src: "assets/gallery/social/social-012.webp", alt: { en: "Other Designs design 4", ar: "تصميم تصاميم أخرى 4" } },
      { src: "assets/gallery/social/social-013.webp", alt: { en: "Other Designs design 5", ar: "تصميم تصاميم أخرى 5" } },
      { src: "assets/gallery/social/social-016.webp", alt: { en: "Other Designs design 6", ar: "تصميم تصاميم أخرى 6" } },
      { src: "assets/gallery/social/social-018.webp", alt: { en: "Other Designs design 7", ar: "تصميم تصاميم أخرى 7" } },
      { src: "assets/gallery/social/social-019.webp", alt: { en: "Other Designs design 8", ar: "تصميم تصاميم أخرى 8" } },
      { src: "assets/gallery/social/social-042.webp", alt: { en: "Other Designs design 9", ar: "تصميم تصاميم أخرى 9" } },
      { src: "assets/gallery/social/social-043.webp", alt: { en: "Other Designs design 10", ar: "تصميم تصاميم أخرى 10" } },
      { src: "assets/gallery/social/social-044.webp", alt: { en: "Other Designs design 11", ar: "تصميم تصاميم أخرى 11" } },
      { src: "assets/gallery/social/social-046.webp", alt: { en: "Other Designs design 12", ar: "تصميم تصاميم أخرى 12" } },
      { src: "assets/gallery/social/social-047.webp", alt: { en: "Other Designs design 13", ar: "تصميم تصاميم أخرى 13" } },
      { src: "assets/socialmedia/sm-new-02.webp", alt: { en: "Other Designs design 16", ar: "تصميم تصاميم أخرى 16" } },
      { src: "assets/gallery/social/social-060.webp", alt: { en: "Other Designs design 17", ar: "تصميم تصاميم أخرى 17" } },
      { src: "assets/gallery/social/social-061.webp", alt: { en: "Other Designs design 18", ar: "تصميم تصاميم أخرى 18" } },
      { src: "assets/gallery/social/social-062.webp", alt: { en: "Other Designs design 19", ar: "تصميم تصاميم أخرى 19" } },
      { src: "assets/gallery/social/social-063.webp", alt: { en: "Other Designs design 20", ar: "تصميم تصاميم أخرى 20" } },
      { src: "assets/gallery/social/social-064.webp", alt: { en: "Other Designs design 21", ar: "تصميم تصاميم أخرى 21" } },
      { src: "assets/gallery/social/social-069.webp", alt: { en: "Other Designs design 22", ar: "تصميم تصاميم أخرى 22" } },
      { src: "assets/gallery/social/social-075.webp", alt: { en: "Other Designs design 23", ar: "تصميم تصاميم أخرى 23" } },
      { src: "assets/gallery/social/social-079.webp", alt: { en: "Other Designs design 24", ar: "تصميم تصاميم أخرى 24" } },
      { src: "assets/gallery/social/social-080.webp", alt: { en: "Other Designs design 25", ar: "تصميم تصاميم أخرى 25" } },
      { src: "assets/gallery/social/social-081.webp", alt: { en: "Other Designs design 26", ar: "تصميم تصاميم أخرى 26" } },
      { src: "assets/gallery/social/social-082.webp", alt: { en: "Other Designs design 27", ar: "تصميم تصاميم أخرى 27" } },
      { src: "assets/gallery/social/social-084.webp", alt: { en: "Other Designs design 28", ar: "تصميم تصاميم أخرى 28" } },
      { src: "assets/gallery/social/social-085.webp", alt: { en: "Other Designs design 29", ar: "تصميم تصاميم أخرى 29" } },
      { src: "assets/gallery/social/social-089.webp", alt: { en: "Other Designs design 30", ar: "تصميم تصاميم أخرى 30" } },
      { src: "assets/gallery/social/social-090.webp", alt: { en: "Other Designs design 31", ar: "تصميم تصاميم أخرى 31" } },
      { src: "assets/gallery/social/social-091.webp", alt: { en: "Other Designs design 32", ar: "تصميم تصاميم أخرى 32" } },
      { src: "assets/socialmedia/sm-new-03.webp", alt: { en: "Other Designs design 33", ar: "تصميم تصاميم أخرى 33" } },
      { src: "assets/gallery/social/social-097.webp", alt: { en: "Other Designs design 34", ar: "تصميم تصاميم أخرى 34" } },
      { src: "assets/gallery/social/social-098.webp", alt: { en: "Other Designs design 35", ar: "تصميم تصاميم أخرى 35" } },
      { src: "assets/socialmedia/sm-new-04.webp", alt: { en: "Other Designs design 36", ar: "تصميم تصاميم أخرى 36" } },
      { src: "assets/gallery/social/social-110.webp", alt: { en: "Other Designs design 37", ar: "تصميم تصاميم أخرى 37" } },
      { src: "assets/gallery/social/social-111.webp", alt: { en: "Other Designs design 38", ar: "تصميم تصاميم أخرى 38" } },
      { src: "assets/gallery/social/social-112.webp", alt: { en: "Other Designs design 39", ar: "تصميم تصاميم أخرى 39" } },
      { src: "assets/gallery/social/social-113.webp", alt: { en: "Other Designs design 40", ar: "تصميم تصاميم أخرى 40" } }
      ]
    }
  ]
};
