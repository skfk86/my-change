// اختبار نظام "حالة السوق": داخل السوق عندما الإغلاق اليومي فوق متوسط N يوماً، وخارجه تحته.
// يقارن العائد وأقصى تراجع مع الشراء والاحتفاظ. الاستخدام: node regime.js <dataDir>
const fs = require('fs'), path = require('path');
const dataDir = process.argv[2];
const SYMBOLS = [...new Set(fs.readdirSync(dataDir).map(f => f.split('-')[0]))].sort();
const COST = 0.001; // لكل عملية دخول أو خروج

function daily(sym) {
  const m = new Map();
  for (const f of fs.readdirSync(dataDir).filter(f => f.startsWith(sym + '-1h-'))) {
    for (const line of fs.readFileSync(path.join(dataDir, f), 'utf8').trim().split('\n')) {
      const c = line.split(','); let t = +c[0]; if (!t) continue;
      if (t > 1e14) t = Math.floor(t / 1000);
      const d = Math.floor(t / 864e5);
      m.set(d, { d, close: +c[4] }); // آخر ساعة في اليوم تغلب
    }
  }
  const all = [...m.values()].sort((a, b) => a.d - b.d);
  const segs = []; let cur = [];
  for (const x of all) { if (cur.length && x.d - cur.at(-1).d > 1) { segs.push(cur); cur = []; } cur.push(x); }
  if (cur.length) segs.push(cur);
  return segs.filter(s => s.length > 250);
}

function run(seg, N) {
  let eq = 1, bh = 1, inMkt = false, peak = 1, dd = 0, bhPeak = 1, bhDd = 0, trades = 0, daysIn = 0;
  for (let i = N; i < seg.length; i++) {
    const r = seg[i].close / seg[i - 1].close - 1;
    if (inMkt) { eq *= 1 + r; daysIn++; }
    bh *= 1 + r;
    const ma = seg.slice(i - N + 1, i + 1).reduce((a, x) => a + x.close, 0) / N;
    const want = seg[i].close > ma;
    if (want !== inMkt) { eq *= 1 - COST; inMkt = want; trades++; }
    peak = Math.max(peak, eq); dd = Math.max(dd, 1 - eq / peak);
    bhPeak = Math.max(bhPeak, bh); bhDd = Math.max(bhDd, 1 - bh / bhPeak);
  }
  return { eq, bh, dd, bhDd, trades, exposure: daysIn / (seg.length - N), days: seg.length - N };
}

const pct = x => (x >= 0 ? '+' : '') + (x * 100).toFixed(0) + '%';
for (const N of [50, 100]) {
  console.log(`\n=== فوق متوسط ${N} يوماً ===`);
  let wins = 0, ddBetter = 0, total = 0;
  for (const sym of SYMBOLS) for (const seg of daily(sym)) {
    const r = run(seg, N); total++;
    if (r.eq > r.bh) wins++;
    if (r.dd < r.bhDd) ddBetter++;
    const from = new Date(seg[N].d * 864e5).toISOString().slice(0, 7), to = new Date(seg.at(-1).d * 864e5).toISOString().slice(0, 7);
    console.log(`${sym.padEnd(9)} ${from}→${to}  النظام ${pct(r.eq - 1).padStart(6)} (تراجع ${pct(-r.dd)})  |  احتفاظ ${pct(r.bh - 1).padStart(6)} (تراجع ${pct(-r.bhDd)})  وقت في السوق ${(r.exposure * 100).toFixed(0)}%  عمليات ${r.trades}`);
  }
  console.log(`عائد أعلى من الاحتفاظ: ${wins}/${total}   تراجع أقل من الاحتفاظ: ${ddBetter}/${total}`);
}
