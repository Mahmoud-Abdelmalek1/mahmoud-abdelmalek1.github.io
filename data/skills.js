/* =====================================================================
   data/skills.js — المهارات والبرامج
   لكل أداة: name (نص، أو {en, ar} لو محتاج لغتين)، mark (حرفان على الأيقونة).
   level: نسبة الاستخدام من 100 — لو اتحطت بتظهر كشريط تقدم تحت الأداة (v78).
   note اختياري. مجموعة بexploring: true = مجموعة "لسه بتعلمها" (شكل متقطع بدون نسب).
   ===================================================================== */
window.DATA = window.DATA || {};
DATA.skills = {
  groups: [
    { id: "software", title: { en: "Software", ar: "البرامج" }, tools: [
      { name: "Adobe Photoshop",    mark: "Ps", level: "85", note: "" },
      { name: "Adobe Illustrator",  mark: "Ai", level: "80", note: "" },
      { name: "Adobe InDesign",     mark: "Id", level: "50", note: "" },
      { name: "Adobe Premiere Pro", mark: "Pr", level: "65", note: "" }
    ]},
    { id: "ai", title: { en: "AI creative tools", ar: "أدوات الذكاء الاصطناعي" }, tools: [
      { name: { en: "Images made with AI",       ar: "صور بالذكاء الاصطناعي" },        mark: "AI" },
      { name: { en: "Videos made with AI",       ar: "فيديو بالذكاء الاصطناعي" },       mark: "AI" },
      { name: { en: "Image animation with AI",   ar: "تحريك الصور بالذكاء الاصطناعي" }, mark: "AI" },
      { name: { en: "Product visuals with AI",   ar: "منتجات بالذكاء الاصطناعي" },      mark: "AI" }
    ]},
    { id: "learning", title: { en: "Programs I'm exploring", ar: "برامج بكتشفها" }, exploring: true, tools: [
      { name: "Adobe After Effects", mark: "Ae" },
      { name: "Blender",             mark: "Bl" },
      { name: "DaVinci Resolve",     mark: "DR" }
    ]}
  ]
};
