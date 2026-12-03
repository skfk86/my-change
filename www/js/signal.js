/* ============================================================
   مؤشر الاتجاه — السعر مقارنة بمتوسط 50 يوماً
   لماذا هذا المؤشر؟ اختبرنا 8 محركات (منها تعلّم آلي) على 7 عملات 2019–2025:
   لا شيء يتنبأ بصفقات الشراء/البيع القصيرة. هذا المؤشر وحده أثبت أنه يقلّل
   أكبر هبوط في المحفظة (6 من 7 عملات). هو أداة إدارة مخاطر، وليس توصية.
   التفاصيل: tools/backtest و www/performance.html
============================================================ */
const TREND_PERIOD = 50;
const TREND_TTL = 6 * 3600 * 1000;

const TREND_META = {
  up:      { label: 'صاعد',  long: 'اتجاه صاعد', cls: 'up' },
  down:    { label: 'هابط',  long: 'اتجاه هابط', cls: 'down' },
  unknown: { label: '—',     long: 'غير متاح',   cls: 'hold' },
};

// حساب الاتجاه من شموع يومية (الأقدم أولاً)
function trendFromDaily(daily) {
  const closes = daily.map(c => c.close);
  if (closes.length < TREND_PERIOD + 1) return { state: 'unknown' };
  const ma = i => closes.slice(i - TREND_PERIOD + 1, i + 1).reduce((a, b) => a + b, 0) / TREND_PERIOD;
  const last = closes.length - 1;
  const state = closes[last] > ma(last) ? 'up' : 'down';
  let since = 0; // كم يوماً مضى على آخر تغيّر في الاتجاه
  for (let i = last - 1; i >= TREND_PERIOD - 1; i--) {
    if ((closes[i] > ma(i) ? 'up' : 'down') !== state) break;
    since++;
  }
  return { state, ma: ma(last), dist: closes[last] / ma(last) - 1, since: since + 1 };
}

/* ---- تخزين مؤقت حتى لا نطلب 50 عملة في كل فتح ---- */
const TrendStore = (() => {
  let mem = {};
  try { mem = JSON.parse(localStorage.getItem('nabd_trends') || '{}'); } catch {}
  const persist = () => { try { localStorage.setItem('nabd_trends', JSON.stringify(mem)); } catch {} };
  return {
    get(id) { const t = mem[id]; return t && Date.now() - t.at < TREND_TTL ? t : null; },
    last(id) { return mem[id] || null; },
    set(id, t) { mem[id] = { ...t, at: Date.now() }; persist(); },
  };
})();

async function getTrend(coin) {
  const cached = TrendStore.get(coin.id);
  if (cached) return cached;
  try {
    const daily = await fetchCandlesFromBinance(coin.symbol, '1D', 100);
    const t = trendFromDaily(daily);
    if (t.state !== 'unknown') TrendStore.set(coin.id, t);
    return t;
  } catch { return { state: 'unknown' }; }
}

// اتجاه متاح فوراً للقائمة (من الذاكرة) — يُحدَّث في الخلفية
function trendStateNow(coin) { return (TrendStore.get(coin.id) || TrendStore.last(coin.id))?.state || 'unknown'; }

// تحميل اتجاهات كل العملات بالتوازي المحدود، مع إرجاع العملات التي تغيّر اتجاهها
async function loadAllTrends(coins, concurrency = 6) {
  const changed = [];
  const queue = coins.filter(c => !TrendStore.get(c.id));
  async function worker() {
    while (queue.length) {
      const c = queue.shift();
      const before = TrendStore.last(c.id)?.state;
      const t = await getTrend(c);
      if (before && t.state !== 'unknown' && before !== t.state) changed.push({ coin: c, from: before, to: t.state });
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  return changed;
}
