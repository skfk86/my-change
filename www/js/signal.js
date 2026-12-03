/* ============================================================
   محرّك الإشارة — يختصر كل التحليل في قرار واحد: شراء / بيع / انتظار
   (تحليل فني آلي مبني على بيانات تاريخية، وليس نصيحة مالية)
============================================================ */
const SIGNAL_META = {
  buy:  { label: 'شراء',   cls: 'buy'  },
  sell: { label: 'بيع',    cls: 'sell' },
  hold: { label: 'انتظار', cls: 'hold' },
};

// إشارة سريعة للقائمة من بيانات 7 أيام المتاحة مسبقاً (بدون طلبات إضافية)
function quickSignal(coin) {
  const prices = coin.sparkline_in_7d?.price;
  if (!prices || prices.length < 20) return 'hold';
  const last = prices[prices.length - 1];
  const rsi = calcRSI(prices.slice(-60), 14);
  const sma = calcSMA(prices, 48);
  const ch7 = (last - prices[0]) / prices[0] * 100;
  const ch24 = coin.price_change_percentage_24h || 0;
  let s = 0;
  if (rsi !== null) { if (rsi < 32) s += 1; else if (rsi > 70) s -= 1; }
  if (sma) s += last > sma ? 1 : -1;
  if (ch7 > 3) s += 1; else if (ch7 < -3) s -= 1;
  if (ch24 > 2) s += 0.5; else if (ch24 < -2) s -= 0.5;
  if (s >= 2) return 'buy';
  if (s <= -2) return 'sell';
  return 'hold';
}

// إشارة كاملة: تدمج 4 فريمات بأوزان، وتحسب الدخول والوقف والهدف
const SIGNAL_WEIGHTS = { '1H': 0.5, '4H': 1, '1D': 1.25, '1W': 0.75 };

async function computeFullSignal(coin, getCandles) {
  const perTF = [];
  let weighted = 0, maxWeighted = 0;
  for (const [tf, w] of Object.entries(SIGNAL_WEIGHTS)) {
    const candles = await getCandles(tf);
    const a = buildStrategyAnalysis(candles, tf);
    perTF.push({ tf, a, candles });
    weighted += (a.score || 0) * w;
    maxWeighted += 3 * w;
  }
  const strength = weighted / maxWeighted;           // من -1 إلى 1
  const side = strength >= 0.2 ? 'buy' : strength <= -0.2 ? 'sell' : 'hold';
  const confidence = Math.round(50 + Math.min(1, Math.abs(strength) * 1.6) * 45);

  // المستويات من ATR فريم 4 ساعات
  const base = perTF.find(p => p.tf === '4H') || perTF[0];
  const atr = calcATR(base.candles, 14) || coin.current_price * 0.02;
  const entry = coin.current_price;
  const risk = atr * 1.5;
  const dir = side === 'sell' ? -1 : 1;
  const levels = side === 'hold' ? null : {
    entry,
    stop: entry - dir * risk,
    target: entry + dir * risk * 2,
  };

  // أهم 3 أسباب تدعم القرار
  const want = side === 'sell' ? 'bear' : side === 'buy' ? 'bull' : 'neutral';
  const tfName = { '1H': 'الساعة', '4H': '4 ساعات', '1D': 'اليومي', '1W': 'الأسبوعي' };
  const reasons = [];
  for (const p of [...perTF].sort((x, y) => SIGNAL_WEIGHTS[y.tf] - SIGNAL_WEIGHTS[x.tf])) {
    for (const b of p.a.breakdown || []) {
      if (b.type === want && reasons.length < 3) reasons.push(`${b.note} (فريم ${tfName[p.tf]})`);
    }
  }
  if (!reasons.length) reasons.push('المؤشرات متضاربة بين الفريمات — لا يوجد اتجاه واضح');

  const agree = perTF.filter(p => Math.sign(p.a.score || 0) === Math.sign(weighted || 0)).length;
  return { side, confidence, levels, reasons, agree, total: perTF.length };
}
