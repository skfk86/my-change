// بديل: تتبّع اتجاه (يُضخ مكان computeFullSignal لمقارنة عادلة)
module.exports = function (ctx) {
  ctx.computeFullSignal = async (coin, get) => {
    const d = await get('1D'), h4 = await get('4H');
    const dc = d.map(c => c.close), c4 = h4.map(c => c.close);
    const s20 = ctx.calcSMA(dc, 20), s50 = ctx.calcSMA(dc, 50), last = dc[dc.length - 1];
    const rsi4 = ctx.calcRSI(c4, 14);
    let side = 'hold';
    if (last > s50 && s20 > s50 && rsi4 < 65) side = 'buy';
    else if (last < s50 && s20 < s50 && rsi4 > 35) side = 'sell';
    const atr = ctx.calcATR(h4, 14), e = coin.current_price, r = atr * 1.5, dir = side === 'sell' ? -1 : 1;
    return { side, confidence: 75, levels: side === 'hold' ? null : { entry: e, stop: e - dir * r, target: e + dir * r * 2 }, reasons: [], agree: 0, total: 0 };
  };
};
