# اختبار محرك الإشارة تاريخياً

يشغّل نفس كود الإشارة الموجود في التطبيق (`www/js/signal.js` + دوال التحليل من `www/js/app.js`) على بيانات شموع ساعة تاريخية.

```
node tools/backtest/backtest.js www <مجلد-البيانات> BTCUSDT
VARIANT=$PWD/tools/backtest/variant.js node tools/backtest/backtest.js www <مجلد-البيانات>
```

البيانات: ملفات Binance الشهرية بصيغة `BTCUSDT-1h-YYYY-MM.csv` (من data.binance.vision).
الصفقة: دخول عند الإغلاق، وقف 1.5×ATR(4H)، هدف 2R، مهلة 14 يوماً، بدون رسوم.
