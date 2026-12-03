// اختبار تاريخي لاستراتيجيات الإشارة على عدة عملات، مع رسوم وفصل تطوير/اختبار.
// الاستخدام: node tools/backtest/backtest.js <www> <dataDir> [strategy,...]
const fs = require('fs'), path = require('path'), vm = require('vm');
const [,, appDir, dataDir, only] = process.argv;

/* ---------- تحميل دوال المؤشرات الحقيقية من التطبيق ---------- */
const appSrc = fs.readFileSync(path.join(appDir, 'js/app.js'), 'utf8');
function extract(name) {
  const i = appSrc.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let depth = 0;
  for (let k = appSrc.indexOf('{', i); k < appSrc.length; k++) {
    if (appSrc[k] === '{') depth++;
    else if (appSrc[k] === '}' && --depth === 0) return appSrc.slice(i, k + 1);
  }
}
const ctx = {};
vm.createContext(ctx);
vm.runInContext(['calcRSI', 'calcSMA', 'calcATR', 'buildStrategyAnalysis'].map(extract).join('\n') + '\n' +
  fs.readFileSync(path.join(appDir, 'js/signal.js'), 'utf8') +
  '\nthis.computeFullSignal = computeFullSignal; this.computeSignalV2 = typeof computeSignalV2 !== "undefined" ? computeSignalV2 : null;', ctx);

/* ---------- البيانات: تقسيم إلى مقاطع متصلة ---------- */
function loadSymbol(sym) {
  const map = new Map();
  for (const f of fs.readdirSync(dataDir).filter(f => f.startsWith(sym + '-1h-'))) {
    for (const line of fs.readFileSync(path.join(dataDir, f), 'utf8').trim().split('\n')) {
      const c = line.split(',');
      let t = +c[0]; if (!t) continue;
      if (t > 1e14) t = Math.floor(t / 1000); // ملفات 2025 بالميكروثانية
      map.set(t, { t, open: +c[1], high: +c[2], low: +c[3], close: +c[4] });
    }
  }
  const all = [...map.values()].sort((a, b) => a.t - b.t);
  const segs = []; let cur = [];
  for (const c of all) {
    if (cur.length && c.t - cur[cur.length - 1].t !== 3600000) { segs.push(cur); cur = []; }
    cur.push(c);
  }
  if (cur.length) segs.push(cur);
  return segs;
}
const SYMBOLS = [...new Set(fs.readdirSync(dataDir).map(f => f.split('-')[0]))].sort();

function agg(arr, n) {
  const out = [];
  for (let i = 0; i + n <= arr.length; i += n) {
    const s = arr.slice(i, i + n);
    let hi = -Infinity, lo = Infinity;
    for (const x of s) { if (x.high > hi) hi = x.high; if (x.low < lo) lo = x.low; }
    out.push({ open: s[0].open, close: s[n - 1].close, high: hi, low: lo });
  }
  return out;
}
const TF_H = { '1H': 1, '4H': 4, '1D': 24, '1W': 168 };
function makeGetter(h, i) {
  const cache = {};
  return async tf => {
    if (cache[tf]) return cache[tf];
    const n = TF_H[tf], end = i + 1, start = Math.max(0, end - n * 100);
    const aligned = end - Math.floor((end - start) / n) * n;
    return (cache[tf] = agg(h.slice(aligned, end), n));
  };
}

/* ---------- الاستراتيجيات ---------- */
const STRATS = {
  // المحرك الحالي في التطبيق
  current: { warmup: 168 * 100, fn: (coin, get) => ctx.computeFullSignal(coin, get) },
  // المحرك الجديد إن وُجد في signal.js
  v2: { warmup: 24 * 100, fn: (coin, get) => ctx.computeSignalV2 ? ctx.computeSignalV2(coin, get) : { side: 'hold' } },
};
// بدائل مرشّحة (معرّفة مسبقاً قبل رؤية بيانات الاختبار)
function lv(side, e, atr, rr = 2, mult = 1.5) {
  const d = side === 'sell' ? -1 : 1, r = atr * mult;
  return { entry: e, stop: e - d * r, target: e + d * r * rr };
}
const sma = (a, n) => a.slice(-n).reduce((x, y) => x + y, 0) / n;
const cand = {
  trend:        async (c, g) => { const d = (await g('1D')).map(x => x.close), h4 = await g('4H'); const l = d.at(-1), s20 = sma(d, 20), s50 = sma(d, 50), r = ctx.calcRSI(h4.map(x => x.close), 14);
                  return l > s50 && s20 > s50 && r < 65 ? 'buy' : l < s50 && s20 < s50 && r > 35 ? 'sell' : 'hold'; },
  trendLong:    async (c, g) => { const d = (await g('1D')).map(x => x.close), h4 = await g('4H'); const l = d.at(-1), r = ctx.calcRSI(h4.map(x => x.close), 14);
                  return l > sma(d, 50) && sma(d, 20) > sma(d, 50) && r < 65 ? 'buy' : 'hold'; },
  breakout20:   async (c, g) => { const d = await g('1D'); const prev = d.slice(-21, -1), l = d.at(-1).close;
                  return l > Math.max(...prev.map(x => x.high)) ? 'buy' : l < Math.min(...prev.map(x => x.low)) ? 'sell' : 'hold'; },
  breakoutLong: async (c, g) => { const d = await g('1D'); const prev = d.slice(-21, -1);
                  return d.at(-1).close > Math.max(...prev.map(x => x.high)) && d.at(-1).close > sma(d.map(x => x.close), 50) ? 'buy' : 'hold'; },
  dipInTrend:   async (c, g) => { const d = (await g('1D')).map(x => x.close), h4 = (await g('4H')).map(x => x.close);
                  return d.at(-1) > sma(d, 50) && ctx.calcRSI(h4, 14) < 35 ? 'buy' : d.at(-1) < sma(d, 50) && ctx.calcRSI(h4, 14) > 65 ? 'sell' : 'hold'; },
  momentum30:   async (c, g) => { const d = (await g('1D')).map(x => x.close); const m = d.at(-1) / d.at(-31) - 1;
                  return m > 0.10 ? 'buy' : m < -0.10 ? 'sell' : 'hold'; },
};
for (const [k, f] of Object.entries(cand)) STRATS[k] = {
  warmup: 24 * 100,
  fn: async (coin, get) => { const side = await f(coin, get); if (side === 'hold') return { side };
    return { side, levels: lv(side, coin.current_price, ctx.calcATR(await get('4H'), 14)) }; },
};

/* ---------- محاكاة صفقة ---------- */
const HORIZON = 24 * 14;
const COST = 0.002; // 0.1% رسوم لكل جهة (دخول وخروج) — تقريبية شاملة الانزلاق
function simulate(h, i, side, L) {
  const risk = Math.abs(L.entry - L.stop);
  const costR = COST * L.entry / risk;
  for (let k = i + 1; k < Math.min(h.length, i + 1 + HORIZON); k++) {
    const c = h[k];
    const hitStop = side === 'buy' ? c.low <= L.stop : c.high >= L.stop;
    const hitTgt = side === 'buy' ? c.high >= L.target : c.low <= L.target;
    if (hitStop) return { r: -1 - costR, o: 'loss' };
    if (hitTgt) return { r: Math.abs(L.target - L.entry) / risk - costR, o: 'win' };
  }
  const last = h[Math.min(h.length - 1, i + HORIZON)].close;
  return { r: (side === 'buy' ? last - L.entry : L.entry - last) / risk - costR, o: 'timeout' };
}

/* ---------- التشغيل ---------- */
const SPLIT = Date.UTC(2023, 0, 1);
// التطوير: BTC و ETH قبل 2023 فقط. كل ما عداه اختبار خارج العيّنة.
const isDev = (sym, t) => (sym === 'BTCUSDT' || sym === 'ETHUSDT') && t < SPLIT;

function stats(arr) {
  if (!arr.length) return { n: 0 };
  const n = arr.length, w = arr.filter(x => x.o === 'win').length;
  const m = arr.reduce((a, x) => a + x.r, 0) / n;
  const sd = Math.sqrt(arr.reduce((a, x) => a + (x.r - m) ** 2, 0) / (n - 1));
  // التقييم يومي وصفقات حتى 14 يوماً تتداخل: نصحّح الخطأ المعياري تقريبياً بعامل √(متوسط مدة الصفقة بالأيام)
  const se = sd / Math.sqrt(n) * Math.sqrt(5);
  return { n, win: w / n, avgR: m, t: m / se };
}
const fmt = s => s.n ? `n=${String(s.n).padStart(4)}  فوز=${(s.win * 100).toFixed(1).padStart(5)}%  متوسط=${(s.avgR >= 0 ? '+' : '') + s.avgR.toFixed(3)}R  t=${s.t.toFixed(2)}` : 'لا صفقات';

(async () => {
  const names = only ? only.split(',') : Object.keys(STRATS);
  const data = Object.fromEntries(SYMBOLS.map(s => [s, loadSymbol(s)]));
  for (const name of names) {
    const S = STRATS[name];
    const dev = [], test = [], perSym = {};
    for (const sym of SYMBOLS) for (const h of data[sym]) {
      for (let i = S.warmup; i < h.length - 24; i += 24) {
        const sig = await S.fn({ current_price: h[i].close }, makeGetter(h, i));
        if (!sig || sig.side === 'hold' || !sig.levels) continue;
        const r = simulate(h, i, sig.side, sig.levels);
        r.side = sig.side;
        if (isDev(sym, h[i].t)) dev.push(r);
        else { test.push(r); (perSym[sym] = perSym[sym] || []).push(r); }
      }
    }
    console.log(`\n=== ${name} ===`);
    console.log('تطوير (BTC/ETH قبل 2023):', fmt(stats(dev)));
    console.log('اختبار خارج العيّنة       :', fmt(stats(test)));
    console.log('   شراء فقط:', fmt(stats(test.filter(x => x.side === 'buy'))), ' | بيع فقط:', fmt(stats(test.filter(x => x.side === 'sell'))));
    for (const [s, a] of Object.entries(perSym)) console.log('   ' + s.padEnd(9), fmt(stats(a)));
  }
  console.log('\nالرسوم محتسبة (0.2% ذهاباً وإياباً). t>2 تقريباً = نتيجة يُحتمل ألا تكون صدفة.');
})();
