"""
نموذج تعلّم آلي للتنبؤ باتجاه العملة خلال الأيام القادمة، باختبار walk-forward صارم:
- كل شهر يُعاد تدريب النموذج على الماضي فقط (مع فجوة تمنع تسرّب المستقبل)، ثم يتنبأ بالشهر التالي.
- الرسوم محتسبة. المقارنة مع الشراء والاحتفاظ بنفس العملات.
الاستخدام: python3 tools/backtest/ml_walkforward.py <dataDir> [horizon_days]
"""
import sys, os, glob
import numpy as np, pandas as pd
import lightgbm as lgb

DATA = sys.argv[1]
H = int(sys.argv[2]) if len(sys.argv) > 2 else 7       # أفق التنبؤ بالأيام
COST = 0.002                                           # ذهاب وإياب
GAP = H + 1                                            # فجوة بين التدريب والتنبؤ

def load_daily(sym):
    rows = []
    for f in glob.glob(os.path.join(DATA, f"{sym}-1h-*.csv")):
        d = pd.read_csv(f, header=None, usecols=[0, 1, 2, 3, 4, 5])
        rows.append(d)
    d = pd.concat(rows)
    d = d[pd.to_numeric(d[0], errors="coerce").notna()].astype(float)
    d[0] = np.where(d[0] > 1e14, d[0] / 1000, d[0])
    d["t"] = pd.to_datetime(d[0], unit="ms")
    d = d.drop_duplicates("t").set_index("t").sort_index()
    day = d.resample("1D").agg({1: "first", 2: "max", 3: "min", 4: "last", 5: "sum"}).dropna()
    day.columns = ["open", "high", "low", "close", "vol"]
    # نُبقي الأيام المتصلة فقط (الفجوات تُعامل كـ NaN في المؤشرات)
    return day.asfreq("1D")

syms = sorted({os.path.basename(f).split("-")[0] for f in glob.glob(os.path.join(DATA, "*.csv"))})
daily = {s: load_daily(s) for s in syms}

def rsi(c, n=14):
    d = c.diff(); up = d.clip(lower=0).rolling(n).mean(); dn = (-d.clip(upper=0)).rolling(n).mean()
    return 100 - 100 / (1 + up / dn)

btc = daily["BTCUSDT"]["close"]
frames = []
for s, d in daily.items():
    c = d["close"]; f = pd.DataFrame(index=d.index)
    for k in [1, 3, 7, 14, 30, 60]:
        f[f"ret{k}"] = c.pct_change(k)
    for k in [20, 50, 100]:
        f[f"dist{k}"] = c / c.rolling(k).mean() - 1
    f["vol7"] = c.pct_change().rolling(7).std()
    f["vol30"] = c.pct_change().rolling(30).std()
    f["volratio"] = f["vol7"] / f["vol30"]
    f["rsi14"] = rsi(c)
    f["range"] = (d["high"] - d["low"]) / c
    f["volu"] = d["vol"].rolling(7).mean() / d["vol"].rolling(30).mean()
    f["hi30"] = c / d["high"].rolling(30).max() - 1
    f["lo30"] = c / d["low"].rolling(30).min() - 1
    f["btc7"] = btc.reindex(d.index).pct_change(7)
    f["btc30"] = btc.reindex(d.index).pct_change(30)
    f["btcdist50"] = (btc / btc.rolling(50).mean() - 1).reindex(d.index)
    f["dow"] = d.index.dayofweek
    f["y"] = c.shift(-H) / c - 1                       # العائد المستقبلي (الهدف)
    f["sym"] = s
    frames.append(f)
panel = pd.concat(frames).dropna(subset=["ret60", "dist100", "y"])
# ترتيب العملة بين العملات المتاحة في نفس اليوم (زخم مقطعي)
for k in ["ret7", "ret30"]:
    panel[f"rank_{k}"] = panel.groupby(level=0)[k].rank(pct=True)
feats = [c for c in panel.columns if c not in ("y", "sym")]

months = pd.date_range(panel.index.min() + pd.DateOffset(months=12), panel.index.max(), freq="MS")
preds = []
for m in months:
    train = panel[panel.index < m - pd.Timedelta(days=GAP)]
    test = panel[(panel.index >= m) & (panel.index < m + pd.DateOffset(months=1))]
    if len(train) < 500 or test.empty:
        continue
    model = lgb.LGBMRegressor(n_estimators=200, learning_rate=0.03, num_leaves=15, min_child_samples=50,
                              subsample=0.8, subsample_freq=1, colsample_bytree=0.8, reg_lambda=1.0, verbose=-1)
    yt = train["y"].clip(train["y"].quantile(0.02), train["y"].quantile(0.98))
    model.fit(train[feats], yt)
    t = test.copy(); t["pred"] = model.predict(test[feats]); preds.append(t)
P = pd.concat(preds)

# --- المقاييس ---
ic = P.groupby(level=0).apply(lambda g: g["pred"].corr(g["y"], method="spearman") if len(g) >= 3 else np.nan).dropna()
ic_pool = P["pred"].corr(P["y"], method="spearman")
print(f"أفق {H} أيام | فترة الاختبار {P.index.min().date()} → {P.index.max().date()} | {len(P)} عينة | {P['sym'].nunique()} عملات")
print(f"ارتباط التنبؤ بالواقع (Spearman IC) المجمّع: {ic_pool:+.3f}")
if len(ic):
    print(f"متوسط IC اليومي بين العملات: {ic.mean():+.3f}  (t≈{ic.mean() / ic.std() * np.sqrt(len(ic) / H):.2f}, {len(ic)} يوم)")

def evaluate(name, pos):
    """pos: مركز لكل (يوم، عملة) بين -1 و1. صفقات متداخلة: نوزّع على H شرائح."""
    r = (pos * P["y"] - pos.abs() * COST) / H         # عائد يومي تقريبي لكل شريحة
    daily_r = r.groupby(level=0).mean()
    ann = daily_r.mean() * 365; vol = daily_r.std() * np.sqrt(365)
    hit = (np.sign(pos[pos != 0]) == np.sign(P["y"][pos != 0])).mean()
    print(f"  {name:<28} عائد سنوي≈{ann * 100:+6.1f}%  شارب≈{ann / vol if vol else 0:+.2f}  دقة الاتجاه={hit * 100:5.1f}%  نسبة الأيام في صفقة={(pos != 0).mean() * 100:4.0f}%")
    return daily_r

print("\nالاستراتيجيات (بعد الرسوم):")
bh = evaluate("شراء واحتفاظ (مرجع)", pd.Series(1.0, index=P.index))
q = P["pred"]
evaluate("النموذج: شراء/بيع حسب الإشارة", np.sign(q).astype(float))
evaluate("النموذج: شراء فقط إذا متوقع>0", (q > 0).astype(float))
thr = q.abs().quantile(0.7)
evaluate("النموذج: أقوى 30% فقط", np.where(q > thr, 1.0, np.where(q < -thr, -1.0, 0.0)) * 1 + pd.Series(0, index=P.index))
rk = P.groupby(level=0)["pred"].rank(pct=True); n = P.groupby(level=0)["pred"].transform("count")
evaluate("مقطعي: أعلى ثلث شراء/أدنى بيع", pd.Series(np.where(n >= 3, np.where(rk > 2 / 3, 1.0, np.where(rk <= 1 / 3, -1.0, 0.0)), 0.0), index=P.index))

print("\nحسب العملة (شراء/بيع حسب الإشارة):")
for s, g in P.groupby("sym"):
    hit = (np.sign(g["pred"]) == np.sign(g["y"])).mean()
    pnl = (np.sign(g["pred"]) * g["y"] - COST).mean()
    print(f"  {s:<9} دقة={hit * 100:5.1f}%  متوسط عائد الصفقة={pnl * 100:+.2f}%  n={len(g)}")
