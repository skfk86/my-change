/* ============================================================
   إعلانات Unity Ads (إعلان بين الشاشات فقط)
   - تعمل داخل تطبيق أندرويد فقط؛ في المتصفح لا شيء يحدث
   - تظهر بعد إغلاق صفحة عملة، بحد أقصى معقول حتى لا تزعج المستخدم
   الإضافة: capacitor-unity-ads (اسمها في الجسر: Unityads)
============================================================ */
const Ads = (() => {
  const cfg = APP_CONFIG.ads;
  const startedAt = Date.now();
  let ready = false, loading = false, lastShown = 0, closes = 0;
  const plugin = () => window.Capacitor?.Plugins?.Unityads;
  const enabled = () => isNativeApp() && plugin() && cfg.gameId && !cfg.gameId.startsWith('YOUR_');

  async function load() {
    if (loading || ready) return;
    loading = true;
    try { await plugin().loadInterstitial({ placementId: cfg.interstitialPlacement }); ready = true; }
    catch (e) { console.log('Unity Ads load failed:', e?.message || e); setTimeout(load, 60000); }
    finally { loading = false; }
  }

  return {
    async init() {
      if (!enabled()) return;
      try {
        await plugin().initialize({ gameId: cfg.gameId, testMode: cfg.testMode });
        load();
      } catch (e) { console.log('Unity Ads init failed:', e?.message || e); }
    },
    // يُستدعى عند نقاط انتقال طبيعية (إغلاق صفحة عملة)
    async maybeShow() {
      if (!enabled()) return;
      closes++;
      const now = Date.now();
      if (closes % cfg.everyNDetails !== 0) return;
      if (now - startedAt < cfg.graceSec * 1000 || now - lastShown < cfg.minGapSec * 1000) return;
      if (!ready) return load();
      ready = false;
      try { await plugin().showInterstitial(); lastShown = Date.now(); }
      catch (e) { console.log('Unity Ads show failed:', e?.message || e); }
      load();
    },
  };
})();

(() => {
  const _close = closeModal;
  closeModal = function () { _close(); Ads.maybeShow(); };
  Ads.init();
})();
