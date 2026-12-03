// اختبار تاريخي لمحرك الإشارة بنفس كود التطبيق (signal.js + دوال التحليل من app.js)
const fs = require('fs'), path = require('path'), vm = require('vm');
const [,, appDir, dataDir, symbol = 'BTCUSDT'] = process.argv;

// --- تحميل الدوال الحقيقية من كود التطبيق ---
const appSrc = fs.readFileSync(path.join(appDir, 'js/app.js'), 'utf8');
function extract(name) {
  const i = appSrc.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let depth = 0, j = appSrc.indexOf('{', i);
  for (let k = j; k < appSrc.length; k++) {
    if (appSrc[k] === '{') depth++;
    else if (appSrc[k] === '}' && --depth === 0) return appSrc.slice(i, k + 1);
  }
}
const ctx = {};
vm.createContext(ctx);
vm.runInContext(['calcRSI', 'calcSMA', 'calcATR', 'buildStrategyAnalysis'].map(extract).join('\n') + '\n' +
  fs.readFileSync(path.join(appDir, 'js/signal.js'), 'utf8') +
  '\nthis.computeFullSignal = computeFullSignal; this.quickSignal = quickSignal;', ctx);
if (process.env.VARIANT) require(process.env.VARIANT)(ctx);

// --- البيانات ---
const files = fs.readdirSync(dataDir).filter(f => f.startsWith(symbol + '-1h')).sort();
const h = [];
for (const f of files) for (const line of fs.readFileSync(path.join(dataDir, f), 'utf8').trim().split('\n')) {
  const c = line.split(',');
  h.push({ t: +c[0], open: +c[1], high: +c[2], low: +c[3], close: +c[4] });
}
function agg(arr, n) { // تجميع شموع الساعة إلى n ساعة
  const out = [];
  for (let i = 0; i + n <= arr.length; i += n) {
    const s = arr.slice(i, i + n);
    out.push({ open: s[0].open, close: s[n - 1].close, high: Math.max(...s.map(x => x.high)), low: Math.min(...s.map(x => x.low)) });
  }
  return out;
}
const TF_H = { '1H': 1, '4H': 4, '1D': 24, '1W': 168 };
function candlesAt(i, tf) { // آخر 100 شمعة منتهية عند الساعة i (مثل التطبيق: limit=100)
  const n = TF_H[tf], end = i + 1, start = Math.max(0, end - n * 100);
  const aligned = end - Math.floor((end - start) / n) * n;
  return agg(h.slice(aligned, end), n);
}

// --- المحاكاة ---
const HORIZON = 24 * 14; // أقصى مدة للصفقة: 14 يوماً
function simulate(i, side, levels) {
  for (let k = i + 1; k < Math.min(h.length, i + 1 + HORIZON); k++) {
    const c = h[k];
    const hitStop = side === 'buy' ? c.low <= levels.stop : c.high >= levels.stop;
    const hitTgt = side === 'buy' ? c.high >= levels.target : c.low <= levels.target;
    if (hitStop) return { r: -1, outcome: 'loss' };          // متحفّظ: الوقف أولاً إذا ضُربا معاً
    if (hitTgt) return { r: 2, outcome: 'win' };
  }
  const last = h[Math.min(h.length - 1, i + HORIZON)].close;
  const risk = Math.abs(levels.entry - levels.stop);
  return { r: (side === 'buy' ? last - levels.entry : levels.entry - last) / risk, outcome: 'timeout' };
}

(async () => {
  const START = 24 * 7 * 100; // نحتاج 100 أسبوع تاريخ للفريم الأسبوعي
  const res = { buy: [], sell: [], hold: 0 }, base = { buy: [], sell: [] }, byConf = {};
  for (let i = START; i < h.length - HORIZON; i += 24) {
    const coin = { current_price: h[i].close };
    const sig = await ctx.computeFullSignal(coin, async tf => candlesAt(i, tf));
    // خط الأساس: نفس المستويات لكن باتجاه شراء دائماً وبيع دائماً
    const atr = ctx.calcATR(candlesAt(i, '4H'), 14), e = h[i].close, risk = atr * 1.5;
    base.buy.push(simulate(i, 'buy', { entry: e, stop: e - risk, target: e + 2 * risk }));
    base.sell.push(simulate(i, 'sell', { entry: e, stop: e + risk, target: e - 2 * risk }));
    if (sig.side === 'hold') { res.hold++; continue; }
    const r = simulate(i, sig.side, sig.levels);
    res[sig.side].push(r);
    const b = sig.confidence >= 80 ? '80+' : sig.confidence >= 70 ? '70-79' : '<70';
    (byConf[b] = byConf[b] || []).push(r);
  }
  const st = arr => {
    if (!arr.length) return 'لا صفقات';
    const w = arr.filter(x => x.outcome === 'win').length, l = arr.filter(x => x.outcome === 'loss').length;
    const avgR = arr.reduce((a, x) => a + x.r, 0) / arr.length;
    return `صفقات=${arr.length}  ربح=${w}  خسارة=${l}  مهلة=${arr.length - w - l}  نسبة الفوز=${(w / arr.length * 100).toFixed(1)}%  متوسط العائد=${avgR.toFixed(3)}R`;
  };
  const all = [...res.buy, ...res.sell];
  console.log(`${symbol}: ${new Date(h[START].t).toISOString().slice(0, 10)} → ${new Date(h[h.length - HORIZON].t).toISOString().slice(0, 10)}  (تقييم يومي)`);
  console.log('إشارات الشراء :', st(res.buy));
  console.log('إشارات البيع  :', st(res.sell));
  console.log('كل الإشارات   :', st(all));
  console.log('انتظار        :', res.hold);
  for (const k of ['<70', '70-79', '80+']) console.log(`ثقة ${k.padEnd(6)}:`, st(byConf[k] || []));
  console.log('أساس: شراء دائماً :', st(base.buy));
  console.log('أساس: بيع دائماً  :', st(base.sell));
  console.log('نقطة التعادل لنسبة فوز مع هدف 2R = 33.3%');
})();
