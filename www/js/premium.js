/* ============================================================
   نبض برو — حدود الخطة المجانية وبوابة الاشتراك
   ملاحظة: الحدود محلية على الجهاز. للحماية الكاملة اربطها لاحقاً
   بالتحقق من الاشتراك عبر الخادم (Google Play Developer API).
============================================================ */
const Premium = (() => {
  const today = () => new Date().toISOString().slice(0, 10);
  const key = () => 'nabd_usage_' + today();

  function load() {
    try { return JSON.parse(localStorage.getItem(key())) || { signal: [], chat: 0 }; }
    catch { return { signal: [], chat: 0 }; }
  }
  function save(u) {
    try {
      localStorage.setItem(key(), JSON.stringify(u));
      // تنظيف أيام سابقة
      Object.keys(localStorage).filter(k => k.startsWith('nabd_usage_') && k !== key()).forEach(k => localStorage.removeItem(k));
    } catch {}
  }

  return {
    isPro: () => !!isSubscribed,
    remaining(kind) {
      const u = load();
      if (kind === 'signal') return Math.max(0, APP_CONFIG.free.signalsPerDay - u.signal.length);
      if (kind === 'chat') return Math.max(0, APP_CONFIG.free.chatPerDay - u.chat);
      return 0;
    },
    // هل كُشفت إشارة هذه العملة اليوم (أو المستخدم برو)؟
    canViewSignal(coinId) { return this.isPro() || load().signal.includes(coinId); },
    consumeSignal(coinId) {
      if (this.canViewSignal(coinId)) return true;
      const u = load();
      if (u.signal.length >= APP_CONFIG.free.signalsPerDay) return false;
      u.signal.push(coinId); save(u); return true;
    },
    consumeChat() {
      if (this.isPro()) return true;
      const u = load();
      if (u.chat >= APP_CONFIG.free.chatPerDay) return false;
      u.chat++; save(u); return true;
    },
  };
})();

/* ===== بوابة الاشتراك: عنوان مخصّص حسب الميزة المطلوبة ===== */
const UPGRADE_REASONS = {
  signal: 'انتهت إشاراتك المجانية لليوم',
  levels: 'اعرف نقطة الدخول والهدف ووقف الخسارة',
  filter: 'اكتشف كل فرص الشراء والبيع في السوق',
  chat:   'انتهت رسائلك المجانية لليوم',
  alerts: 'تنبيهات سعرية غير محدودة',
  daily:  'ملخص صباحي بأهم تحركات السوق',
};

function renderPaywall(reason) {
  const el = document.getElementById('sub-step-plans');
  if (!el) return;
  const cell = v => v === true ? '<span class="pw-yes">✓</span>' : v === false ? '<span class="pw-no">—</span>' : `<span class="pw-txt">${v}</span>`;
  const plans = APP_CONFIG.plans;
  el.innerHTML = `
    <div class="pw-hero">
      <div class="pw-badge">نبض برو</div>
      <h2>${UPGRADE_REASONS[reason] || 'قرارات أوضح، في كل صفقة'}</h2>
      <p>إشارات شراء وبيع غير محدودة لكل العملات، مع الأهداف ووقف الخسارة.</p>
    </div>
    <div class="pw-table">
      <div class="pw-row pw-head"><span></span><span>مجاني</span><span>برو</span></div>
      ${APP_CONFIG.features.map(f => `<div class="pw-row"><span>${f.label}</span>${cell(f.free)}${cell(f.pro)}</div>`).join('')}
    </div>
    <div class="pw-plans">
      <button class="pw-plan featured" id="plan-card-yearly" onclick="selectPlan('yearly')">
        ${plans.yearly.note ? `<span class="pw-save">${plans.yearly.note}</span>` : ''}
        <span class="pw-plan-name">${plans.yearly.name}</span>
        <span class="pw-plan-price">${plans.yearly.price}<small>${plans.yearly.unit}</small></span>
      </button>
      <button class="pw-plan" id="plan-card-monthly" onclick="selectPlan('monthly')">
        <span class="pw-plan-name">${plans.monthly.name}</span>
        <span class="pw-plan-price">${plans.monthly.price}<small>${plans.monthly.unit}</small></span>
      </button>
    </div>
    <div class="trust-row"><span>${isNativeApp() ? 'دفع آمن عبر Google Play' : 'دفع آمن'}</span><span class="trust-dot">·</span><span>إلغاء في أي وقت</span></div>
    ${isNativeApp() ? '<button class="pw-restore" onclick="restoreGooglePlayPurchases()">استعادة الاشتراك</button>' : ''}
  `;
}

/* ===== ربط الحدود بالميزات الموجودة (بدون تعديل منطقها الداخلي) ===== */
(() => {
  const _showUpgrade = showUpgrade;
  showUpgrade = function (reason) { renderPaywall(typeof reason === 'string' ? reason : ''); _showUpgrade(); };

  const _send = sendChatMessage;
  sendChatMessage = async function () {
    const input = document.getElementById('chat-input');
    if (!input?.value.trim()) return;
    if (!Premium.consumeChat()) return showUpgrade('chat');
    return _send();
  };

  const _addAlert = addPriceAlert;
  addPriceAlert = function () {
    if (!Premium.isPro() && priceAlerts.length >= APP_CONFIG.free.maxPriceAlerts) return showUpgrade('alerts');
    return _addAlert();
  };

  const _daily = toggleDailySummary;
  toggleDailySummary = async function () {
    if (!Premium.isPro() && !dailySummaryEnabled) return showUpgrade('daily');
    return _daily();
  };

  // فلاتر الإشارة للمشتركين فقط
  document.querySelectorAll('.filter-btn[data-filter="buy"], .filter-btn[data-filter="sell"]').forEach(btn => {
    btn.addEventListener('click', e => {
      if (Premium.isPro()) return;
      e.stopImmediatePropagation();
      showUpgrade('filter');
    }, true);
  });

  // إعادة رسم الإشارات عند تغيّر حالة الاشتراك
  const _activate = activateSubscription;
  activateSubscription = function () { _activate(); Object.keys(signalCache).forEach(k => delete signalCache[k]); renderMarketSummary(); };
})();
