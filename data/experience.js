/* =====================================================================
   data/experience.js — الخبرات العملية (الترتيب هنا = ترتيب العرض: العمود الأول من فوق لتحت ثم الثاني) + التعليم
   لإضافة خبرة: انسخ كتلة { ... } كاملة وضعها في أول القائمة.
   start / end سنة فقط ("2026"). current:true = "الآن" (ويتجاهل end).
   الوصف والروابط والشعار اختيارية وغير مستخدمة حاليا (اتركها فارغة).
   ===================================================================== */
window.DATA = window.DATA || {};
const GD = { en: "Graphic Designer", ar: "مصمم جرافيك" };
DATA.experience = {
  items: [
    { company: "TMG Group",              role: GD, start: "2026", end: "",     current: true,
      description: { en: "I work remotely on a part-time basis", ar: "أعمل عن بعد بدوام جزئي" } },
    { company: { en: "Najma Group", ar: "النجمة جروب" }, role: GD, start: "2025", end: "2026", current: false,
      description: { en: "I worked full-time on site", ar: "عملت بدوام كامل داخل الشركة" } },
    { company: { en: "Dawar El Laban El Asly", ar: "دوار اللبن الأصلي" }, role: GD, start: "2026", end: "2026-10", current: false,
      description: { en: "I worked remotely on a part-time basis", ar: "عملت عن بعد بدوام جزئي" } },
    { company: "AHS Group",              role: GD, start: "2024", end: "2025", current: false,
      description: { en: "I worked full-time on site", ar: "عملت بدوام كامل داخل الشركة" } },
    { company: { en: "Freelance", ar: "عمل حر" }, freelance: true, role: GD, start: "2023", end: "2024", current: false }
  ],
  education: {
    school:   { en: "Taiba Higher Institute", ar: "Taiba Higher Institute" },
    major:    { en: "Accounting & Auditing",  ar: "المحاسبة والمراجعة" },
    year:     { en: "I am in my fourth year", ar: "أنا في السنة الرابعة" },
    graduation: { en: "I expect to graduate in 2027", ar: "من المتوقع أن أتخرج سنة 2027" }
  }
};
