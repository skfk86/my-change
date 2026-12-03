/* ============================================================
   إعدادات التطبيق — كل الأرقام القابلة للتعديل في مكان واحد
============================================================ */
const APP_CONFIG = {
  coinsPerPage: 50,

  // ما يحصل عليه المستخدم المجاني يومياً
  free: {
    signalsPerDay: 3,        // كشف إشارة شراء/بيع كاملة لعملة
    chatPerDay: 5,           // رسائل المساعد الذكي
    maxPriceAlerts: 1,       // تنبيهات سعرية نشطة
    listSignalsTopN: 3,      // أول N عملات تظهر إشارتها في القائمة
  },

  plans: {
    monthly: { productId: 'nabd_monthly', name: 'شهري', price: '$4.99', unit: '/شهر' },
    yearly:  { productId: 'nabd_yearly',  name: 'سنوي', price: '$39.99', unit: '/سنة', note: 'وفّر 33%' },
  },

  // مقارنة الخطط (تظهر في شاشة الاشتراك)
  features: [
    { label: 'أسعار حيّة ورسوم شموع',           free: true,  pro: true },
    { label: 'إشارات شراء/بيع',                  free: '3 يومياً', pro: 'غير محدودة' },
    { label: 'إشارات كل العملات في القائمة',      free: false, pro: true },
    { label: 'فلترة السوق حسب الإشارة',           free: false, pro: true },
    { label: 'تحليل متعدد الفريمات + أهداف',      free: false, pro: true },
    { label: 'المساعد الذكي',                     free: '5 رسائل', pro: 'غير محدود' },
    { label: 'تنبيهات سعرية',                     free: '1',     pro: 'غير محدودة' },
    { label: 'ملخص صباحي يومي',                   free: false, pro: true },
  ],
};
