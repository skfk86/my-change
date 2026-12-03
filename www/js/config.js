/* ============================================================
   إعدادات التطبيق — كل الأرقام القابلة للتعديل في مكان واحد
============================================================ */
const APP_CONFIG = {
  coinsPerPage: 50,
  aiModel: 'llama-3.3-70b-versatile', // نموذج Groq — غيّره هنا إن أوقفته Groq

  // ما يحصل عليه المستخدم المجاني يومياً
  free: {
    signalsPerDay: 3,        // عرض بطاقة الاتجاه لعملة في صفحتها
    maxPriceAlerts: 1,       // تنبيهات سعرية نشطة
    listSignalsTopN: 3,      // أول N عملات يظهر اتجاهها في القائمة
  },

  plans: {
    monthly: { productId: 'nabd_monthly', name: 'شهري', price: '$4.99', unit: '/شهر' },
    yearly:  { productId: 'nabd_yearly',  name: 'سنوي', price: '$39.99', unit: '/سنة', note: 'وفّر 33%' },
  },

  // مقارنة الخطط (تظهر في شاشة الاشتراك)
  features: [
    { label: 'أسعار حيّة ورسوم شموع',          free: true,      pro: true },
    { label: 'اتجاه العملة (متوسط 50 يوماً)',   free: '3 يومياً', pro: 'غير محدود' },
    { label: 'الاتجاه لكل العملات في القائمة',   free: false,     pro: true },
    { label: 'تنبيه عند تغيّر اتجاه المفضلة',    free: false,     pro: true },
    { label: 'فلترة السوق حسب الاتجاه',          free: false,     pro: true },
    { label: 'تنبيهات سعرية',                    free: '1',       pro: 'غير محدودة' },
    { label: 'ملخص صباحي يومي',                  free: false,     pro: true },
  ],

};
