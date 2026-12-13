/* =====================================================================
   data/ailab.js — معمل الذكاء الاصطناعي الإبداعي
   labs = المحاور. items = الأعمال (فارغة الآن). كل عمل يفتح صفحة تفاصيل.
   الحقول هي نفس حقول المشروع (انظر data/projects.js) مع إضافات اختيارية:
     lab: "image-gen"                          // أحد معرّفات labs
     tool: "Gemini"                            // الأداة المستخدمة
     prompt: { en:"...", ar:"..." } أو نص عادي  // البرومبت (يظهر مع زر نسخ)
     beforeAfter: { before:"assets/ai-lab/b.jpg", after:"assets/ai-lab/a.jpg" }  // مقارنة بشريط سحب
   ===================================================================== */
window.DATA = window.DATA || {};
DATA.ailab = {
  labs: [
    { id: "image-gen",  label: { en: "AI Image Generation",  ar: "توليد الصور" } },
    { id: "video",      label: { en: "AI Video Creation",    ar: "فيديو بالذكاء الاصطناعي" } },
    { id: "ad-concepts",label: { en: "Advertising Concepts", ar: "أفكار إعلانية" } },
    { id: "experiments",label: { en: "Creative Experiments", ar: "تجارب إبداعية" } },
    { id: "img2img",    label: { en: "Image-to-Image",       ar: "من صورة إلى صورة" } },
    { id: "before-after",label:{ en: "Before & After",       ar: "قبل وبعد" } },
    { id: "prompts",    label: { en: "Prompt Engineering",   ar: "هندسة البرومبت" } }
  ],
  items: [
    // ← أضف أعمال المعمل هنا
  ]
};
