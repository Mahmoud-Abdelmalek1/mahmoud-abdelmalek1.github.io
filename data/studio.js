/* =====================================================================
   data/studio.js — قسم Abdelmalek Studio
   pillars: محاور الاستوديو. أضف url عندما يصبح المحتوى جاهزا (يتحول العنوان لرابط).
   channels: روابط القنوات. الفارغ منها يختفي.
   ===================================================================== */
window.DATA = window.DATA || {};
DATA.studio = {
  pillars: [
    { title: { en: "Personal projects", ar: "المشاريع الخاصة" },
      text: { en: "Work I make for myself, outside client briefs.", ar: "أعمال أنفذها لنفسي بعيداً عن طلبات العملاء" }, url: "" },
    { title: { en: "Tools", ar: "الأدوات" },
      text: { en: "Small tools I build to speed up creative work.", ar: "أدوات صغيرة أطورها لتسريع العمل الإبداعي" }, url: "" },
    { title: { en: "Learning content", ar: "المحتوى التعليمي" },
      text: { en: "Tutorials and notes on design, video and AI.", ar: "شروحات وملاحظات عن التصميم والفيديو والذكاء الاصطناعي" }, url: "" },
    { title: { en: "AI experiments", ar: "تجارب الذكاء الاصطناعي" },
      text: { en: "What works, what doesn't, and how I got there.", ar: "ما ينجح وما لا ينجح وكيف وصلت إليه" }, url: "" },
    { title: { en: "Prompts", ar: "البرومبتات" },
      text: { en: "Prompts I use, shared with context.", ar: "برومبتات أستخدمها مشاركة مع سياقها" }, url: "" },
    { title: { en: "Free resources", ar: "الموارد المجانية" },
      text: { en: "Files and assets you can use for free.", ar: "ملفات وموارد يمكن استخدامها مجاناً" }, url: "" }
  ],
  channels: { telegram: "", youtube: "", tiktok: "", facebook: "", instagram: "" }
};
