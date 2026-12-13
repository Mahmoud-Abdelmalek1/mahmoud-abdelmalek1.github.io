/* =====================================================================
   data/videos.js — معرض الفيديو والموشن (فارغ الآن)
   قالب فيديو (انسخه داخل items):
   {
     slug: "my-video",
     title: { en: "Video title", ar: "عنوان الفيديو" },
     type: "reels",                       // أحد معرّفات types
     thumb: "assets/videos/my-video.jpg", // صورة مصغرة
     ratio: "16 / 9",                     // "16 / 9" للعرضي، "9 / 16" للريلز
     source: { kind: "youtube", id: "VIDEO_ID" },
              // kind: "youtube" | "vimeo" | "file" (src:"assets/videos/a.mp4") | "external" (url:"https://...")
     client: { en: "Client", ar: "العميل" }   // اختياري
   }
   لا يتم تشغيل أي فيديو تلقائيا. الفيديو يبدأ فقط عند ضغط الزائر.
   ===================================================================== */
window.DATA = window.DATA || {};
DATA.videos = {
  types: [
    { id: "ai",       label: { en: "AI Videos",        ar: "فيديوهات ذكاء اصطناعي" } },
    { id: "ads",      label: { en: "Commercial Ads",   ar: "إعلانات تجارية" } },
    { id: "reels",    label: { en: "Social Media Reels", ar: "ريلز السوشيال ميديا" } },
    { id: "editing",  label: { en: "Video Editing",    ar: "مونتاج" } },
    { id: "motion",   label: { en: "Motion Graphics",  ar: "موشن جرافيك" } }
  ],
  items: [
    // ← أضف فيديوهاتك هنا
  ]
};
