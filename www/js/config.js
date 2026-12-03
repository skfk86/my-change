/* ============================================================
   إعدادات التطبيق — كل الأرقام القابلة للتعديل في مكان واحد
============================================================ */
const APP_CONFIG = {
  coinsPerPage: 50,
  aiModel: 'llama-3.3-70b-versatile', // نموذج Groq — غيّره هنا إن أوقفته Groq

  // إعلانات Unity Ads — ضع معرّفاتك من لوحة Unity (Monetization → Ad Units)
  ads: {
    gameId: '800485698',                 // Android Game ID
    interstitialPlacement: 'BP_Interstitial_Android',
    testMode: true,                         // اجعلها false عند الرفع للمتجر
    everyNDetails: 3,                       // إعلان بعد كل 3 مرات إغلاق لصفحة عملة
    minGapSec: 120,                         // أقل مدة بين إعلانين
    graceSec: 60,                           // لا إعلانات في أول دقيقة من فتح التطبيق
  },
};
