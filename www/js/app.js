/* ============================================================
   ICONS — أيقونات SVG حقيقية بدل الإيموجي (شكل ثابت على كل الأجهزة)
============================================================ */
const ICONS = {
  market: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  starFilled: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  gem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M11 3 8 9l4 12 4-12-3-6"/><path d="M2 9h20"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  fileText: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  coins: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/></svg>'
};
function icon(name, cls) { return `<span class="svg-icon ${cls||''}">${ICONS[name] || ''}</span>`; }

/* ============================================================
   STATE
============================================================ */
let allCoins = [];
let previousPrices = {}; // id -> آخر سعر معروف، لعرض وميض عند التحديث
let currentFilter = 'all';
let favorites = JSON.parse(localStorage.getItem('cg_favorites') || '[]');
let currentUser = null; // بيتحدد فعلياً عبر Firebase onAuthStateChanged عند بدء التطبيق
let isSubscribed = localStorage.getItem('cg_subscribed') === 'true';
let currentDetailCoin = null;
let currentTF = '1H';
let historyCache = {}; // coinId -> {prices:[[ts,price]...]}
let currentChartCandles = [];
let chartViewOffset = 0; // كام شمعة نبعد عن آخر النطاق (0 = آخر شمعة ظاهرة)
let chartViewCount = 40; // عدد الشموع الظاهرة حالياً (يتغيّر بالزوم)

function getVisibleCandles() {
  if (!currentChartCandles.length) return [];
  const total = currentChartCandles.length;
  const count = Math.max(8, Math.min(chartViewCount, total));
  const end = total - chartViewOffset;
  const start = Math.max(0, end - count);
  return currentChartCandles.slice(start, end);
}

const TF_DAYS = { '1H': 1, '4H': 7, '1D': 30, '1W': 90 };
// ملاحظة: CoinGecko بيرجع دقة 5 دقائق لما days=1، وساعة كاملة لما days بين 2-90.
// فريم الساعة محتاج days=1 عشان يكون عندنا كذا نقطة سعر داخل كل ساعة، وإلا الشمعة بتطلع نقطة مسطحة بدون فتيلة حقيقية.

/* ============================================================
   THEME
============================================================ */
function toggleTheme() {
  const body = document.body;
  const isDark = body.getAttribute('data-theme') === 'dark';
  body.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('theme-toggle').classList.toggle('on', !isDark);
  localStorage.setItem('cg_theme', isDark ? 'light' : 'dark');
}
(function initTheme(){
  const saved = localStorage.getItem('cg_theme') || 'dark';
  document.body.setAttribute('data-theme', saved);
  document.getElementById('theme-toggle').classList.toggle('on', saved === 'dark');
})();

function changeLang(val) {
  localStorage.setItem('cg_lang', val);
  alert(val === 'en' ? 'English version coming soon 🚧' : 'دعم اللغات المتعددة قريباً 🚧');
}

/* ============================================================
   NAVIGATION
============================================================ */
const NAV_ORDER = ['market', 'favorites', 'chat', 'settings'];
let currentNavIndex = 0;

function moveNavIndicator(name) {
  const idx = NAV_ORDER.indexOf(name);
  const indicator = document.getElementById('nav-indicator');
  if (idx === -1 || !indicator) return;
  indicator.style.transform = `translateX(${idx * -100}%)`;
}

function goToScreen(name) {
  const isMainTab = NAV_ORDER.includes(name);
  const targetIdx = NAV_ORDER.indexOf(name);
  const direction = isMainTab && targetIdx > currentNavIndex ? 'slide-from-left' : 'slide-from-right';

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('screen-' + name);
  target.classList.add('active');
  if (isMainTab) {
    target.style.animation = 'none';
    void target.offsetWidth; // إعادة تشغيل الأنيميشن
    target.style.animation = `${direction} .25s cubic-bezier(.4,0,.2,1)`;
    currentNavIndex = targetIdx;
    moveNavIndicator(name);
  }

  document.querySelectorAll('.nav-btn').forEach(b => {
    const isActive = b.dataset.screen === name;
    b.classList.toggle('active', isActive);
    if (isActive) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  if (name === 'favorites') renderFavorites();
}
function goToAuth(which) { goToScreen(which); }

/* ============================================================
   MARKET DATA
============================================================ */
function renderTicker() {
  const track = document.getElementById('ticker-track');
  if (!track) return;
  const sorted = [...allCoins].sort((a,b) =>
    Math.abs(b.price_change_percentage_24h || 0) - Math.abs(a.price_change_percentage_24h || 0)
  ).slice(0, 15);
  const itemsHtml = sorted.map(c => {
    const change = c.price_change_percentage_24h || 0;
    const isUp = change >= 0;
    return `<span class="ticker-item"><b>${c.symbol.toUpperCase()}</b> ${formatPrice(c.current_price)} <span class="${isUp ? 't-up' : 't-down'}">${isUp ? '▲' : '▼'} ${Math.abs(change).toFixed(1)}%</span></span>`;
  }).join('');
  // نكرر المحتوى مرتين عشان الحركة تبقى متصلة بدون فراغ
  track.innerHTML = itemsHtml + itemsHtml;
}

function offlineAnimHtml(message, retryFn) {
  return `
    <div class="offline-anim">
      <div class="offline-ring"></div>
      <div class="offline-ring"></div>
      <div class="offline-ring"></div>
      <div class="offline-icon">📡</div>
    </div>
    <div>${message}</div>
    ${retryFn ? `<div style="margin-top:14px;"><button class="btn-primary" style="width:auto; padding:10px 24px;" onclick="${retryFn}">🔄 إعادة المحاولة</button></div>` : ''}
  `;
}

async function fetchCoins() {
  try {
    // نحفظ الأسعار الحالية قبل التحديث عشان نقارن ونعرض وميض عند التغيّر
    allCoins.forEach(c => { previousPrices[c.id] = c.current_price; });

    const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=24h');
    if (!res.ok) throw new Error('API error: ' + res.status);
    allCoins = await res.json();
    document.getElementById('skeleton-grid').style.display = 'none';
    document.getElementById('status').style.display = 'none';
    document.getElementById('grid').style.display = 'grid';
    renderCoins();
    renderTicker();
    renderMarketSummary();
    refreshTrends();
    setLiveStatus(true);
    // فحص التنبيهات السعرية بعد كل تحديث للبيانات
    if (priceAlertEnabled) {
      checkPriceAlerts();
      populateAlertCoinSelect();
    }
  } catch (err) {
    document.getElementById('skeleton-grid').style.display = 'none';
    document.getElementById('status').style.display = 'block';
    document.getElementById('status').innerHTML = offlineAnimHtml(
      `تعذر تحميل البيانات حالياً.<br>تحقق من الاتصال بالإنترنت.<br><small style="color:var(--muted)">${err.message}</small>`,
      'fetchCoins()'
    );
    setLiveStatus(false);
  }
}

function setLiveStatus(isLive) {
  const dot = document.getElementById('live-dot');
  const label = document.getElementById('live-label');
  if (!dot || !label) return;
  dot.classList.toggle('live-ok', isLive);
  dot.classList.toggle('live-off', !isLive);
  const now = new Date();
  label.textContent = isLive
    ? 'مباشر · آخر تحديث ' + now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    : 'غير متصل';
}

function formatPrice(p) {
  if (p >= 1) return '$' + p.toLocaleString('en-US', {maximumFractionDigits: 2});
  return '$' + p.toFixed(6);
}

function quickAnalyze(coin) {
  const change = coin.price_change_percentage_24h || 0;
  let trend = 'neutral', trendLabel = 'محايد';
  if (change > 5) { trend='bull'; trendLabel='زخم صاعد قوي'; }
  else if (change > 1) { trend='bull'; trendLabel='اتجاه صاعد'; }
  else if (change < -5) { trend='bear'; trendLabel='زخم هابط قوي'; }
  else if (change < -1) { trend='bear'; trendLabel='اتجاه هابط'; }
  return { trend, trendLabel };
}

let isFirstRender = true;

function renderCoins() {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';
  let filtered = allCoins;
  if (currentFilter === 'up') filtered = allCoins.filter(c => c.price_change_percentage_24h > 0);
  if (currentFilter === 'down') filtered = allCoins.filter(c => c.price_change_percentage_24h < 0);
  if (currentFilter === 'trend-up') filtered = allCoins.filter(c => trendStateNow(c) === 'up');
  if (currentFilter === 'trend-down') filtered = allCoins.filter(c => trendStateNow(c) === 'down');

  filtered.forEach((coin, idx) => {
    const card = buildCoinCard(coin, idx);
    if (isFirstRender) {
      card.style.animation = `fadeIn .35s ease both`;
      card.style.animationDelay = `${Math.min(idx * 35, 400)}ms`;
    }
    grid.appendChild(card);
  });
  isFirstRender = false;
}

function buildSparkline(sparklineData, isUp) {
  if (!sparklineData || sparklineData.length < 2) return '';
  const points = sparklineData.filter((v,i) => i % 3 === 0); // تبسيط الرسم
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = (max - min) || 1;
  const w = 100, h = 34;
  const coords = points.map((v, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const lastCoord = coords[coords.length - 1].split(',');
  const strokeColor = isUp ? 'var(--green)' : 'var(--red)';
  const glowColor = isUp ? 'var(--green-glow)' : 'var(--red-glow)';
  const gradId = 'grad_' + Math.random().toString(36).slice(2, 8);
  const fillCoords = `0,${h} ` + coords.join(' ') + ` ${w},${h}`;

  return `
    <svg class="sparkline" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <polygon points="${fillCoords}" fill="url(#${gradId})" />
      <polyline points="${coords.join(' ')}" fill="none" stroke="${strokeColor}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${lastCoord[0]}" cy="${lastCoord[1]}" r="2.4" fill="${strokeColor}">
        <animate attributeName="r" values="2.2;4;2.2" dur="2.2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="1;0.4;1" dur="2.2s" repeatCount="indefinite"/>
      </circle>
    </svg>
  `;
}

function buildCoinCard(coin, idx) {
  const change = coin.price_change_percentage_24h || 0;
  const isUp = change >= 0;
  const q = quickAnalyze(coin);
  const dotClass = q.trend === 'bull' ? 'dot-bull' : q.trend === 'bear' ? 'dot-bear' : 'dot-neutral';
  const isFav = favorites.includes(coin.id);
  const rank = coin.market_cap_rank || (idx + 1);
  const sparkSvg = buildSparkline(coin.sparkline_in_7d?.price, isUp);

  const prevPrice = previousPrices[coin.id];
  let flashClass = '';
  if (prevPrice !== undefined && prevPrice !== coin.current_price) {
    flashClass = coin.current_price > prevPrice ? 'price-flash-up' : 'price-flash-down';
  }

  const card = document.createElement('div');
  card.className = 'coin-card';
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `${coin.name}، السعر ${formatPrice(coin.current_price)}، ${isUp ? 'ارتفاع' : 'انخفاض'} ${Math.abs(change).toFixed(2)} بالمئة. اضغط لعرض التحليل الكامل`);
  card.addEventListener('click', () => openDetail(coin.id));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(coin.id); }
  });
  const sig = coinSignalPill(coin, idx);
  card.innerHTML = `
    <img class="coin-logo" src="${coin.image}" alt="" loading="lazy">
    <div class="coin-id">
      <div class="coin-name">${coin.name}</div>
      <div class="coin-meta"><span class="coin-sym">${coin.symbol.toUpperCase()}</span>${sig}</div>
    </div>
    <div class="spark-wrap" aria-hidden="true">${sparkSvg}</div>
    <div class="coin-price ${flashClass}">
      <span class="price-val">${formatPrice(coin.current_price)}</span>
      <span class="price-change ${isUp ? 'up' : 'down'}">${isUp ? '+' : '−'}${Math.abs(change).toFixed(2)}%</span>
    </div>
    <button class="star-btn ${isFav ? 'active' : ''}" aria-pressed="${isFav}" aria-label="${isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}" onclick="toggleFavorite(event, '${coin.id}')">${icon(isFav ? 'starFilled' : 'star')}</button>
  `;
  return card;
}

function toggleFavorite(e, coinId) {
  e.stopPropagation();
  const i = favorites.indexOf(coinId);
  if (i >= 0) favorites.splice(i, 1); else favorites.push(coinId);
  localStorage.setItem('cg_favorites', JSON.stringify(favorites));
  renderCoins();
  renderFavorites();
}

function renderFavorites() {
  const wrap = document.getElementById('favorites-grid');
  wrap.innerHTML = '';
  const favCoins = allCoins.filter(c => favorites.includes(c.id));
  if (favCoins.length === 0) {
    wrap.innerHTML = `<div class="empty-state"><div class="icon" style="display:flex; justify-content:center; width:42px; height:42px; margin:0 auto 12px; color:var(--muted);">${ICONS.star}</div><p>لسه ما ضفت أي عملة للمفضلة.<br>دوس على أيقونة النجمة جنب أي عملة في السوق عشان تتابعها هنا.</p></div>`;
    return;
  }
  favCoins.forEach((coin, idx) => wrap.appendChild(buildCoinCard(coin, idx)));
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderCoins();
  });
});

/* ============================================================
   MULTI-TIMEFRAME ANALYSIS
============================================================ */
async function fetchHistory(coinId, days, attempt = 1) {
  const cacheKey = coinId + '_' + days;
  if (historyCache[cacheKey]) return historyCache[cacheKey];

  const res = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`);

  if (!res.ok) {
    // 429 = تجاوز حد الطلبات في النسخة المجانية من CoinGecko — نعيد المحاولة بعد تأخير قصير
    if (res.status === 429 && attempt < 3) {
      await new Promise(r => setTimeout(r, attempt * 1200));
      return fetchHistory(coinId, days, attempt + 1);
    }
    throw new Error(res.status === 429 ? 'تجاوزنا حد الطلبات المجاني مؤقتاً' : 'فشل الاتصال بالخادم (' + res.status + ')');
  }

  const data = await res.json();
  if (!data.prices || data.prices.length === 0) throw new Error('لا توجد بيانات كافية لهذه العملة');
  historyCache[cacheKey] = data.prices; // [[ts, price], ...]
  return data.prices;
}

const BINANCE_INTERVAL = { '1H': '1h', '4H': '4h', '1D': '1d', '1W': '1w' };
const candlesCache = {}; // مفتاح: symbol_interval

// المصدر الأساسي: Binance — شموع OHLC حقيقية مباشرة، بدون تجميع يدوي، وحدود طلبات أسخى بكتير
async function fetchCandlesFromBinance(symbol, tf, limit = 100) {
  const cacheKey = symbol + '_' + tf;
  if (candlesCache[cacheKey]) return candlesCache[cacheKey];

  const interval = BINANCE_INTERVAL[tf];
  const pair = symbol.toUpperCase() + 'USDT';
  const res = await fetch(`https://api.binance.com/api/v3/klines?symbol=${pair}&interval=${interval}&limit=${limit}`);
  if (!res.ok) throw new Error('binance-unavailable');

  const raw = await res.json();
  if (!Array.isArray(raw) || raw.length === 0) throw new Error('binance-empty');

  const candles = raw.map(k => ({
    time: k[0], open: parseFloat(k[1]), high: parseFloat(k[2]), low: parseFloat(k[3]), close: parseFloat(k[4])
  }));
  candlesCache[cacheKey] = candles;
  return candles;
}

// المصدر الاحتياطي: CoinGecko + تجميع يدوي — يُستخدم فقط لو العملة مش مدرجة في Binance (USDT pair)
async function fetchCandlesFromCoinGecko(coinId, tf) {
  const prices = await fetchHistory(coinId, TF_DAYS[tf]);
  const bucketed = resample(prices, TF_BUCKET_HOURS[tf]);
  return bucketed.map((c, i) => ({ time: i, ...c }));
}

// نقطة الدخول الموحّدة لجلب الشموع — تجرب Binance أولاً، ولو فشلت (عملة غير مدرجة، شبكة، إلخ) ترجع لـ CoinGecko تلقائياً
async function fetchCandlesUnified(coin, tf) {
  try {
    return await fetchCandlesFromBinance(coin.symbol, tf);
  } catch (err) {
    return await fetchCandlesFromCoinGecko(coin.id, tf);
  }
}

function resample(prices, bucketHours) {
  if (!prices || prices.length === 0) return [];
  const bucketMs = bucketHours * 3600 * 1000;
  const buckets = [];
  let currentBucket = [];
  let bucketStart = Math.floor(prices[0][0] / bucketMs) * bucketMs;
  prices.forEach(([ts, price]) => {
    if (ts - bucketStart >= bucketMs) {
      if (currentBucket.length) buckets.push(currentBucket);
      currentBucket = [];
      bucketStart = Math.floor(ts / bucketMs) * bucketMs;
    }
    currentBucket.push(price);
  });
  if (currentBucket.length) buckets.push(currentBucket);
  return buckets.map(b => ({
    open: b[0], close: b[b.length-1], high: Math.max(...b), low: Math.min(...b)
  }));
}

function calcRSI(closes, period = 14) {
  if (closes.length < period + 1) return null;
  let gains = 0, losses = 0;
  for (let i = closes.length - period; i < closes.length; i++) {
    const diff = closes[i] - closes[i-1];
    if (diff >= 0) gains += diff; else losses -= diff;
  }
  const avgGain = gains / period, avgLoss = losses / period;
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}

function calcSMA(closes, period) {
  if (closes.length < period) return null;
  const slice = closes.slice(-period);
  return slice.reduce((a,b) => a+b, 0) / period;
}

function buildStrategyAnalysis(candles, tf) {
  const closes = candles.map(c => c.close);
  if (closes.length < 5) {
    return { trend:'neutral', trendLabel:'بيانات غير كافية', signal:'wait', signalLabel:'بيانات غير كافية',
      rsi:null, sma:null, volatility:null, breakdown: [],
      text: 'البيانات التاريخية لهذا الفريم غير كافية حالياً لتوليد تحليل دقيق.' };
  }
  const last = closes[closes.length - 1];
  const first = closes[Math.max(0, closes.length - 10)];
  const changePct = ((last - first) / first) * 100;
  const rsi = calcRSI(closes, Math.min(14, closes.length - 1));
  const sma = calcSMA(closes, Math.min(10, closes.length));
  const high = Math.max(...candles.map(c=>c.high));
  const low = Math.min(...candles.map(c=>c.low));
  const volatility = ((high - low) / low) * 100;

  let trend = 'neutral', trendLabel = 'محايد / تذبذب';
  if (changePct > 8) { trend='bull'; trendLabel='زخم صاعد قوي'; }
  else if (changePct > 3) { trend='bull'; trendLabel='اتجاه صاعد'; }
  else if (changePct < -8) { trend='bear'; trendLabel='زخم هابط قوي'; }
  else if (changePct < -3) { trend='bear'; trendLabel='اتجاه هابط'; }

  // --- نظام تسجيل نقاط بسيط لتحديد إشارة مباشرة (شراء/بيع/انتظار) ---
  // كل مؤشر يصوّت بنقطة في اتجاهه، والمجموع يحدد الإشارة النهائية. هذا تحليل آلي مبني على بيانات تاريخية، وليس توصية شخصية.
  let score = 0;
  const breakdown = [];

  if (rsi !== null) {
    if (rsi < 30) { score += 1; breakdown.push({ label: 'RSI', value: rsi.toFixed(0), type: 'bull', note: 'تشبع بيعي — احتمال ارتداد صاعد' }); }
    else if (rsi > 70) { score -= 1; breakdown.push({ label: 'RSI', value: rsi.toFixed(0), type: 'bear', note: 'تشبع شرائي — احتمال تصحيح هابط' }); }
    else { breakdown.push({ label: 'RSI', value: rsi.toFixed(0), type: 'neutral', note: 'ضمن النطاق المتوازن (30–70)' }); }
  }

  if (trend === 'bull') { score += 1; breakdown.push({ label: 'الاتجاه العام', value: (changePct>=0?'+':'')+changePct.toFixed(1)+'%', type: 'bull', note: trendLabel }); }
  else if (trend === 'bear') { score -= 1; breakdown.push({ label: 'الاتجاه العام', value: changePct.toFixed(1)+'%', type: 'bear', note: trendLabel }); }
  else { breakdown.push({ label: 'الاتجاه العام', value: (changePct>=0?'+':'')+changePct.toFixed(1)+'%', type: 'neutral', note: trendLabel }); }

  if (sma) {
    if (last > sma) { score += 1; breakdown.push({ label: 'مقارنة بالمتوسط', value: 'أعلى', type: 'bull', note: 'السعر فوق المتوسط المتحرك — دعم للاتجاه الصاعد' }); }
    else { score -= 1; breakdown.push({ label: 'مقارنة بالمتوسط', value: 'أقل', type: 'bear', note: 'السعر تحت المتوسط المتحرك — ضغط بيعي محتمل' }); }
  }

  const volType = volatility > 12 ? 'bear' : volatility > 5 ? 'neutral' : 'neutral';
  const volNote = volatility > 12 ? 'تقلبات عالية — حركة نشطة، مخاطرة أعلى' : volatility > 5 ? 'تقلبات متوسطة' : 'استقرار نسبي في السعر';
  breakdown.push({ label: 'التقلب', value: volatility.toFixed(1)+'%', type: volType, note: volNote });

  let signal = 'wait', signalLabel = '⚪ انتظار — لا توجد توصية واضحة حالياً';
  if (score >= 2) { signal = 'buy'; signalLabel = '✅ توصية: شراء'; }
  else if (score <= -2) { signal = 'sell'; signalLabel = '🔻 توصية: بيع'; }
  else if (score === 1) { signal = 'lean-buy'; signalLabel = '🟡 ميل طفيف نحو الشراء'; }
  else if (score === -1) { signal = 'lean-sell'; signalLabel = '🟡 ميل طفيف نحو البيع'; }

  return { trend, trendLabel, signal, signalLabel, score, rsi, sma, volatility, changePct, breakdown };
}

function calcATR(candles, period = 14) {
  if (!candles || candles.length < 2) return null;
  const slice = candles.slice(-period);
  const ranges = slice.map(c => c.high - c.low);
  return ranges.reduce((a, b) => a + b, 0) / ranges.length;
}

async function getCandlesForTF(tf) {
  if (tf === currentTF && currentChartCandles.length) return currentChartCandles;
  return await fetchCandlesUnified(currentDetailCoin, tf);
}

/* ============================================================
   بطاقة الاتجاه — مؤشر مختبَر تاريخياً، يُعرض بصدق
============================================================ */
function fmtLevel(p) {
  return p >= 1 ? '$' + p.toLocaleString('en-US', { maximumFractionDigits: 2 }) : '$' + p.toFixed(6);
}

function renderSignalCard(coin) {
  const box = document.getElementById('trade-setup-section');
  if (!box) return;
  if (Premium.canViewSignal(coin.id)) return loadTrendCard(coin);
  const left = Premium.remaining('signal');
  box.innerHTML = `
    <div class="signal-card signal-locked">
      <div class="signal-eyebrow">اتجاه ${coin.symbol.toUpperCase()}</div>
      <div class="signal-blur" aria-hidden="true"><span class="signal-word">صاعد</span></div>
      ${left > 0
        ? `<button class="btn-primary" onclick="revealSignal()">اعرض الاتجاه</button>
           <div class="signal-quota">متبقي لك اليوم ${left} من ${APP_CONFIG.free.signalsPerDay}</div>`
        : `<button class="btn-primary" onclick="showUpgrade('signal')">اتجاه كل العملات مع برو</button>
           <div class="signal-quota">انتهى رصيدك المجاني لليوم — يتجدد غداً</div>`}
    </div>`;
}

function revealSignal() {
  if (!currentDetailCoin) return;
  if (!Premium.consumeSignal(currentDetailCoin.id)) return showUpgrade('signal');
  loadTrendCard(currentDetailCoin);
}

async function loadTrendCard(coin) {
  const box = document.getElementById('trade-setup-section');
  box.innerHTML = `<div class="signal-card"><div class="signal-eyebrow">اتجاه ${coin.symbol.toUpperCase()}</div>
    <div class="sk sk-line" style="width:40%;height:44px;margin:10px auto;"></div></div>`;
  const t = await getTrend(coin);
  if (currentDetailCoin?.id !== coin.id) return;
  if (t.state === 'unknown') {
    box.innerHTML = `<div class="signal-card"><div class="signal-eyebrow">اتجاه ${coin.symbol.toUpperCase()}</div>
      <p class="signal-note">لا تتوفر بيانات يومية كافية لهذه العملة.</p></div>`;
    return;
  }
  const m = TREND_META[t.state];
  const pct = Math.abs(t.dist * 100).toFixed(1);
  box.innerHTML = `
    <div class="signal-card side-${t.state === 'up' ? 'buy' : 'sell'}">
      <div class="signal-eyebrow">اتجاه ${coin.symbol.toUpperCase()} · متوسط ${TREND_PERIOD} يوماً</div>
      <div class="signal-word">${m.label}</div>
      <div class="trend-facts">
        <div><span>السعر ${t.state === 'up' ? 'أعلى من' : 'أقل من'} المتوسط</span><b>${pct}%</b></div>
        <div><span>منذ</span><b dir="rtl">${t.since} يوم</b></div>
        <div><span>المتوسط</span><b>${fmtLevel(t.ma)}</b></div>
      </div>
      <p class="signal-note">${t.state === 'up'
        ? 'السعر فوق متوسطه طويل المدى. تاريخياً، البقاء في السوق خلال هذه الفترات والخروج عند كسر المتوسط قلّل الهبوط الكبير.'
        : 'السعر تحت متوسطه طويل المدى. تاريخياً، أكبر موجات الهبوط حدثت في هذه الحالة — الحذر مطلوب.'}</p>
      <a class="trend-perf-link" href="performance.html">كيف اختبرنا هذا المؤشر؟</a>
      <p class="signal-disclaimer">مؤشر اتجاه وليس توصية شراء أو بيع، ولا يضمن أي ربح.</p>
    </div>`;
}

/* ===== ملخص السوق أعلى القائمة ===== */
function renderMarketSummary() {
  const el = document.getElementById('market-summary');
  if (!el || !allCoins.length) return;
  const changes = allCoins.map(c => c.price_change_percentage_24h || 0);
  const up = changes.filter(c => c > 0).length;
  const down = allCoins.length - up;
  const avg = changes.reduce((a, b) => a + b, 0) / changes.length;
  const states = allCoins.map(trendStateNow);
  const tUp = states.filter(s => s === 'up').length, tDown = states.filter(s => s === 'down').length;
  const upPct = Math.round(up / allCoins.length * 100);
  el.innerHTML = `
    <div class="ms-top">
      <div>
        <div class="ms-label">حالة السوق اليوم</div>
        <div class="ms-value ${avg >= 0 ? 'up' : 'down'}">${avg >= 0 ? '+' : '−'}${Math.abs(avg).toFixed(2)}%</div>
      </div>
      <div class="ms-sentiment ${avg >= 1 ? 'up' : avg <= -1 ? 'down' : ''}">${avg >= 1 ? 'إيجابي' : avg <= -1 ? 'سلبي' : 'متوازن'}</div>
    </div>
    <div class="ms-bar"><span style="width:${upPct}%"></span></div>
    <div class="ms-legend"><span><i class="dot up"></i>${up} ارتفعت اليوم</span><span><i class="dot down"></i>${down} انخفضت</span></div>
    <div class="ms-signals" onclick="${isSubscribed ? "setFilter('trend-up')" : "showUpgrade('filter')"}">
      <div><b class="up">${isSubscribed ? tUp : '?'}</b><span>في اتجاه صاعد</span></div>
      <div><b class="down">${isSubscribed ? tDown : '?'}</b><span>في اتجاه هابط</span></div>
      ${isSubscribed ? '' : '<div class="ms-pro">برو</div>'}
    </div>`;
}

function setFilter(f) { document.querySelector(`.filter-btn[data-filter="${f}"]`)?.click(); }

function coinSignalPill(coin, idx) {
  const rank = allCoins.indexOf(coin);
  const visible = isSubscribed || (rank > -1 && rank < APP_CONFIG.free.listSignalsTopN);
  if (!visible) return `<span class="sig-pill sig-lock" title="متاح في برو">${icon('lock')}</span>`;
  const s = trendStateNow(coin);
  if (s === 'unknown') return '';
  return `<span class="sig-pill sig-${s === 'up' ? 'buy' : 'sell'}">${s === 'up' ? '↗' : '↘'} ${TREND_META[s].label}</span>`;
}

/* ===== تحميل الاتجاهات في الخلفية + تنبيه تغيّر الاتجاه للمفضلة (برو) ===== */
let trendsLoading = false;
async function refreshTrends() {
  if (trendsLoading || !allCoins.length) return;
  trendsLoading = true;
  try {
    const changed = await loadAllTrends(allCoins);
    renderCoins(); renderMarketSummary();
    if (isSubscribed) {
      for (const ch of changed.filter(x => favorites.includes(x.coin.id))) {
        sendLocalNotification(`تغيّر اتجاه ${ch.coin.symbol.toUpperCase()}`,
          `أصبح ${TREND_META[ch.to].long} — السعر ${ch.to === 'up' ? 'تجاوز' : 'كسر'} متوسط ${TREND_PERIOD} يوماً`);
      }
    }
  } finally { trendsLoading = false; }
}

let lastFocusedElement = null;

async function openDetail(coinId) {
  const coin = allCoins.find(c => c.id === coinId);
  if (!coin) return;
  lastFocusedElement = document.activeElement;
  currentDetailCoin = coin;
  currentTF = '1H';
  document.querySelectorAll('.tf-tab').forEach(t => {
    const isActive = t.dataset.tf === '1H';
    t.classList.toggle('active', isActive);
    t.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  document.getElementById('detail-img').src = coin.image;
  document.getElementById('detail-name').textContent = coin.name + ' (' + coin.symbol.toUpperCase() + ')';
  document.getElementById('detail-price').textContent = formatPrice(coin.current_price);
  document.getElementById('detail-modal').classList.add('active');
  document.getElementById('modal-close-btn').focus();

  await renderTimeframeAnalysis();
}

function closeModal() {
  document.getElementById('detail-modal').classList.remove('active');
  if (lastFocusedElement) lastFocusedElement.focus();
}
function closeModalOnBg(e) { if (e.target.id === 'detail-modal') closeModal(); }

document.querySelectorAll('.tf-tab').forEach(tab => {
  tab.addEventListener('click', async () => {
    document.querySelectorAll('.tf-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    currentTF = tab.dataset.tf;
    await renderTimeframeAnalysis();
  });
});

const TF_BUCKET_HOURS = { '1H': 1, '4H': 4, '1D': 24, '1W': 168 };

let lastChartGeometry = null;

function drawCandleChart(candles, highlightIndex = -1) {
  const canvas = document.getElementById('candle-chart');
  const wrap = canvas.parentElement;
  const dpr = window.devicePixelRatio || 1;
  const cssW = wrap.clientWidth - 20;
  const cssH = wrap.clientHeight - 20;
  canvas.width = cssW * dpr;
  canvas.height = cssH * dpr;
  canvas.style.width = cssW + 'px';
  canvas.style.height = cssH + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssW, cssH);

  if (!candles || candles.length < 2) {
    ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--muted');
    ctx.font = '12px IBM Plex Sans Arabic';
    ctx.textAlign = 'center';
    ctx.fillText('بيانات غير كافية لعرض الشارت', cssW / 2, cssH / 2);
    lastChartGeometry = null;
    return;
  }

  const highs = candles.map(c => c.high);
  const lows = candles.map(c => c.low);
  const max = Math.max(...highs);
  const min = Math.min(...lows);
  const range = (max - min) || 1;
  const padding = { top: 8, bottom: 8, left: 4, right: 4 };
  const plotH = cssH - padding.top - padding.bottom;
  const slotW = cssW / candles.length;
  const bodyW = Math.max(2, slotW * 0.55);

  const green = getComputedStyle(document.body).getPropertyValue('--green').trim();
  const red = getComputedStyle(document.body).getPropertyValue('--red').trim();
  const muted = getComputedStyle(document.body).getPropertyValue('--muted').trim();
  const accent = getComputedStyle(document.body).getPropertyValue('--accent').trim();

  const yFor = (price) => padding.top + plotH - ((price - min) / range) * plotH;

  lastChartGeometry = { candles, slotW, cssW, cssH, min, max };

  // خطوط مرجعية خفيفة (أعلى/أقل سعر)
  ctx.strokeStyle = 'rgba(143,133,112,0.15)';
  ctx.lineWidth = 1;
  [min, max].forEach(p => {
    const y = yFor(p);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(cssW, y);
    ctx.stroke();
  });
  ctx.fillStyle = muted;
  ctx.font = '9px IBM Plex Mono';
  ctx.textAlign = 'left';
  ctx.fillText('$' + max.toLocaleString('en-US', {maximumFractionDigits: max < 1 ? 6 : 2}), 4, Math.max(yFor(max) - 3, 9));
  ctx.fillText('$' + min.toLocaleString('en-US', {maximumFractionDigits: min < 1 ? 6 : 2}), 4, Math.min(yFor(min) + 11, cssH - 3));

  candles.forEach((c, i) => {
    const x = i * slotW + slotW / 2;
    const isUp = c.close >= c.open;
    const color = isUp ? green : red;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;

    // الفتيلة (wick)
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, yFor(c.high));
    ctx.lineTo(x, yFor(c.low));
    ctx.stroke();

    // جسم الشمعة
    const yOpen = yFor(c.open);
    const yClose = yFor(c.close);
    const bodyTop = Math.min(yOpen, yClose);
    const bodyH = Math.max(1.5, Math.abs(yClose - yOpen));
    ctx.fillRect(x - bodyW / 2, bodyTop, bodyW, bodyH);
  });

  // خط تتبع اللمس (crosshair) على الشمعة المحددة
  if (highlightIndex >= 0 && highlightIndex < candles.length) {
    const c = candles[highlightIndex];
    const x = highlightIndex * slotW + slotW / 2;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, cssH);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(x, yFor(c.close), 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function formatTooltipPrice(p) {
  if (p >= 1) return '$' + p.toLocaleString('en-US', { maximumFractionDigits: 2 });
  return '$' + p.toFixed(6);
}

function showChartTooltip(index) {
  if (!lastChartGeometry) return;
  const c = lastChartGeometry.candles[index];
  if (!c) return;
  const tooltip = document.getElementById('chart-tooltip');
  const isUp = c.close >= c.open;
  tooltip.innerHTML = `
    <div class="tt-row"><span class="tt-label">O</span> ${formatTooltipPrice(c.open)} <span class="tt-label">H</span> ${formatTooltipPrice(c.high)}</div>
    <div class="tt-row"><span class="tt-label">L</span> ${formatTooltipPrice(c.low)} <span class="tt-label">C</span> <b style="color:${isUp ? 'var(--green)' : 'var(--red)'}">${formatTooltipPrice(c.close)}</b></div>
  `;
  tooltip.style.display = 'block';
  drawCandleChart(lastChartGeometry.candles, index);
}

function hideChartTooltip() {
  document.getElementById('chart-tooltip').style.display = 'none';
  if (lastChartGeometry) drawCandleChart(lastChartGeometry.candles, -1);
}

function resetChartView() {
  chartViewOffset = 0;
  chartViewCount = Math.min(40, currentChartCandles.length);
  document.getElementById('chart-reset-btn').style.display = 'none';
  hideChartTooltip();
  drawCandleChart(getVisibleCandles());
}

function updateResetBtnVisibility() {
  const total = currentChartCandles.length;
  const isZoomedOrPanned = chartViewOffset > 0 || chartViewCount < Math.min(40, total);
  document.getElementById('chart-reset-btn').style.display = isZoomedOrPanned ? 'flex' : 'none';
}

function attachChartInteractions() {
  const canvas = document.getElementById('candle-chart');
  let dragStartX = null;
  let dragStartOffset = 0;
  let pinchStartDist = null;
  let pinchStartCount = 40;
  let didDrag = false;

  function distanceBetween(t1, t2) {
    return Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
  }

  canvas.addEventListener('touchstart', (e) => {
    if (!currentChartCandles.length) return;
    if (e.touches.length === 1) {
      dragStartX = e.touches[0].clientX;
      dragStartOffset = chartViewOffset;
      didDrag = false;
    } else if (e.touches.length === 2) {
      pinchStartDist = distanceBetween(e.touches[0], e.touches[1]);
      pinchStartCount = chartViewCount;
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (!currentChartCandles.length || !lastChartGeometry) return;

    if (e.touches.length === 2 && pinchStartDist) {
      const newDist = distanceBetween(e.touches[0], e.touches[1]);
      const ratio = pinchStartDist / newDist; // اقتراب الإصبعين = تكبير = عدد شموع أقل
      const newCount = Math.round(pinchStartCount * ratio);
      chartViewCount = Math.max(10, Math.min(currentChartCandles.length, newCount));
      hideChartTooltip();
      drawCandleChart(getVisibleCandles());
      updateResetBtnVisibility();
    } else if (e.touches.length === 1 && dragStartX !== null) {
      const deltaX = e.touches[0].clientX - dragStartX;
      if (Math.abs(deltaX) > 4) didDrag = true;
      const slotW = lastChartGeometry.slotW || 10;
      const candleDelta = Math.round(deltaX / slotW);
      // سحب لليمين (deltaX موجب) = رجوع للخلف بالزمن = زيادة offset
      const maxOffset = Math.max(0, currentChartCandles.length - chartViewCount);
      chartViewOffset = Math.max(0, Math.min(maxOffset, dragStartOffset + candleDelta));
      document.getElementById('chart-tooltip').style.display = 'none';
      drawCandleChart(getVisibleCandles());
      updateResetBtnVisibility();
    }
  }, { passive: true });

  canvas.addEventListener('touchend', (e) => {
    if (e.touches.length === 0 && !didDrag && dragStartX !== null && lastChartGeometry) {
      // لمسة بدون سحب حقيقي = عرض تفاصيل أقرب شمعة
      const rect = canvas.getBoundingClientRect();
      const touchX = (e.changedTouches[0].clientX - rect.left);
      const idx = Math.max(0, Math.min(lastChartGeometry.candles.length - 1, Math.floor(touchX / lastChartGeometry.slotW)));
      showChartTooltip(idx);
    }
    dragStartX = null;
    pinchStartDist = null;
  });

  // دعم الماوس لمن يستخدم لوحة مفاتيح/فأرة خارجية (Termux على شاشة أكبر مثلاً)
  canvas.addEventListener('click', (e) => {
    if (!lastChartGeometry) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const idx = Math.max(0, Math.min(lastChartGeometry.candles.length - 1, Math.floor(clickX / lastChartGeometry.slotW)));
    showChartTooltip(idx);
  });
}

async function renderTimeframeAnalysis() {
  const indicatorsRow = document.getElementById('indicators-row');
  const strategyContent = document.getElementById('strategy-content');
  indicatorsRow.innerHTML = `
    <div class="indicator-chip"><div class="sk sk-line" style="width:60%;margin:0 auto;"></div></div>
    <div class="indicator-chip"><div class="sk sk-line" style="width:60%;margin:0 auto;"></div></div>
    <div class="indicator-chip"><div class="sk sk-line" style="width:60%;margin:0 auto;"></div></div>
  `;
  strategyContent.innerHTML = '';
  const chartCtx = document.getElementById('candle-chart').getContext('2d');
  chartCtx.clearRect(0, 0, 9999, 9999);

  const coinIndex = allCoins.findIndex(c => c.id === currentDetailCoin.id);
  const isLocked = false; // الشارت مجاني للجميع — القيمة المدفوعة في الإشارات

  try {
    const candles = await fetchCandlesUnified(currentDetailCoin, currentTF);
    currentChartCandles = candles;
    chartViewCount = Math.min(40, candles.length);
    chartViewOffset = 0;
    document.getElementById('chart-reset-btn').style.display = 'none';
    document.getElementById('chart-tooltip').style.display = 'none';

    const analysis = buildStrategyAnalysis(candles, currentTF);

    drawCandleChart(getVisibleCandles());
    document.getElementById('chart-locked-overlay').style.display = isLocked ? 'flex' : 'none';

    indicatorsRow.innerHTML = `
      <div class="indicator-chip"><div class="val">${analysis.rsi ? analysis.rsi.toFixed(0) : '—'}</div><div class="lbl">RSI</div></div>
      <div class="indicator-chip"><div class="val">${analysis.volatility ? analysis.volatility.toFixed(1)+'%' : '—'}</div><div class="lbl">التقلب</div></div>
      <div class="indicator-chip"><div class="val">${analysis.changePct ? (analysis.changePct>=0?'+':'')+analysis.changePct.toFixed(1)+'%' : '—'}</div><div class="lbl">التغير</div></div>
    `;

    strategyContent.innerHTML = '';
    renderSignalCard(currentDetailCoin);
  } catch (err) {
    strategyContent.innerHTML = `<div class="strategy-box" style="text-align:center;">${offlineAnimHtml(
      `تعذر تحميل بيانات هذا الفريم.<br><small style="color:var(--muted)">${err.message}</small>`,
      'renderTimeframeAnalysis()'
    )}</div>`;
    indicatorsRow.innerHTML = '';
    document.getElementById('trade-setup-section').innerHTML = '';
  }
}

/* ============================================================
/* ============================================================
   CHAT — Groq AI حقيقي مع context بيانات السوق الحالية
============================================================ */

// المساعد يعمل بمفتاح Groq الخاص بالمستخدم (انظر js/ai-key.js) — لا يوجد مفتاح داخل التطبيق

const chatHistory = [];

function buildMarketContext() {
  if (!allCoins || allCoins.length === 0) return 'بيانات السوق غير متوفرة حالياً.';
  const top10 = allCoins.slice(0, 10).map(c => {
    const change = (c.price_change_percentage_24h || 0).toFixed(2);
    return `${c.name} (${c.symbol.toUpperCase()}): $${c.current_price?.toLocaleString('en-US') || '?'} | 24h: ${change > 0 ? '+' : ''}${change}%`;
  }).join('\n');
  return `أهم 10 عملات حالياً:\n${top10}`;
}

function buildSystemPrompt() {
  return `أنت مساعد تحليل العملات الرقمية في تطبيق "نبض". تتحدث بالعربية السودانية/العربية العامية بأسلوب مباشر وثقيل الخبرة.

بياناتك الحالية (${new Date().toLocaleTimeString('ar-EG')}):
${buildMarketContext()}

قواعدك:
- أجب بإيجاز ووضوح — أقل من 150 كلمة في الغالب
- لما يسألك عن عملة بعينها، حللها من البيانات اللي عندك
- لما يسألك عن استراتيجية، اشرحها بأمثلة بسيطة
- لا تعطِ توصيات شراء أو بيع مؤكدة، ولا تَعِد بربح أو نسبة نجاح. اشرح الاحتمالات والمخاطر بدلاً من ذلك
- مؤشر الاتجاه في التطبيق (السعر مقارنة بمتوسط 50 يوماً) أداة لإدارة المخاطر وليس للتنبؤ
- أضف تنبيهاً مختصراً عند الحديث عن صفقة: "ليست نصيحة مالية"
- لا تنسخ بيانات نصاً — استخدمها في تحليلك`;
}

async function callGroqAPI(userMessage) {
  const apiKey = await AIKey.get();
  if (!apiKey) {
    renderChatKeyBanner();
    return 'لتشغيل المساعد أضف مفتاح Groq المجاني من الإعدادات ← المساعد الذكي.';
  }

  chatHistory.push({ role: 'user', content: userMessage });

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: APP_CONFIG.aiModel,
      max_tokens: 500,
      temperature: 0.7,
      messages: [
        { role: 'system', content: buildSystemPrompt() },
        ...chatHistory.slice(-10) // آخر 10 رسائل كـ context
      ]
    })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    if (res.status === 401) throw new Error('مفتاح Groq غير صالح — حدّثه من الإعدادات.');
    if (res.status === 429) throw new Error('وصلت لحد الاستخدام المجاني في Groq — حاول بعد قليل.');
    throw new Error(err?.error?.message || `خطأ ${res.status}`);
  }

  const data = await res.json();
  const reply = data.choices?.[0]?.message?.content || 'لم تصلني رسالة من الذكاء الاصطناعي.';
  chatHistory.push({ role: 'assistant', content: reply });
  return reply;
}

function nowTimeLabel() {
  return new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
}

function appendUserMessage(text) {
  const msgs = document.getElementById('chat-messages');
  const row = document.createElement('div');
  row.className = 'msg-row user-row';
  row.innerHTML = `
    <div class="msg-col">
      <div class="msg user">${escapeHtml(text)}</div>
      <span class="msg-time">${nowTimeLabel()}</span>
    </div>
  `;
  msgs.appendChild(row);
  msgs.scrollTop = msgs.scrollHeight;
}

function formatBotMessage(text) {
  // 1) عناوين ## و ###
  text = text.replace(/^### (.+)$/gm, '<div class="bot-h3">$1</div>');
  text = text.replace(/^## (.+)$/gm, '<div class="bot-h2">$1</div>');
  text = text.replace(/^# (.+)$/gm, '<div class="bot-h1">$1</div>');

  // 2) **نص عريض**
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // 3) نقاط القائمة (- أو •)
  text = text.replace(/^[-•]\s+(.+)$/gm, '<div class="bot-bullet"><span class="bot-bullet-dot"></span><span>$1</span></div>');

  // 4) قوائم مرقّمة
  text = text.replace(/^(\d+)\.\s+(.+)$/gm, '<div class="bot-numbered"><span class="bot-num">$1</span><span>$2</span></div>');

  // 5) تلوين الأرقام الإيجابية والسلبية تلقائياً
  text = text.replace(/(\+\d+\.?\d*%?)/g, '<span class="bot-pos">$1</span>');
  text = text.replace(/(-\d+\.?\d*%?)/g, '<span class="bot-neg">$1</span>');

  // 6) تمييز أسماء العملات المعروفة
  const coins = ['BTC','ETH','BNB','SOL','XRP','DOGE','ADA','AVAX','LINK','DOT','MATIC','TON','TRX','USDT','USDC'];
  coins.forEach(c => {
    text = text.replace(new RegExp(`\\b(${c})\\b`, 'g'), '<span class="bot-coin">$1</span>');
  });

  // 7) `كود` أو نص تقني
  text = text.replace(/`(.+?)`/g, '<code class="bot-code">$1</code>');

  // 8) سطور فاصلة --- أو ===
  text = text.replace(/^---+$/gm, '<hr class="bot-hr">');

  // 9) فقرات جديدة
  text = text.split('\n').map(line => {
    if (!line.trim()) return '<div class="bot-spacer"></div>';
    if (line.startsWith('<')) return line; // عناصر HTML موجودة
    return `<span class="bot-line">${line}</span>`;
  }).join('');

  return text;
}

function appendBotMessage(text) {
  const msgs = document.getElementById('chat-messages');
  const row = document.createElement('div');
  row.className = 'msg-row bot-row';
  row.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-col">
      <div class="msg bot bot-formatted">${formatBotMessage(text)}</div>
      <span class="msg-time">${nowTimeLabel()}</span>
    </div>
  `;
  msgs.appendChild(row);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTypingIndicator() {
  const msgs = document.getElementById('chat-messages');
  const row = document.createElement('div');
  row.className = 'typing-row';
  row.id = 'typing-indicator';
  row.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="typing-bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>
  `;
  msgs.appendChild(row);
  msgs.scrollTop = msgs.scrollHeight;
}
function hideTypingIndicator() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

function sendQuickChat(text) {
  document.getElementById('chat-input').value = text;
  sendChatMessage();
}

function handleChatInputChange() {
  const input = document.getElementById('chat-input');
  document.getElementById('chat-send-btn').disabled = input.value.trim().length === 0;
}

async function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;

  const chips = document.getElementById('quick-chips');
  if (chips) chips.remove();

  appendUserMessage(text);
  input.value = '';
  document.getElementById('chat-send-btn').disabled = true;
  showTypingIndicator();

  try {
    const reply = await callGroqAPI(text);
    hideTypingIndicator();
    appendBotMessage(reply);
  } catch (err) {
    hideTypingIndicator();
    appendBotMessage(`⚠️ تعذّر الاتصال بالذكاء الاصطناعي: ${err.message}`);
  } finally {
    document.getElementById('chat-send-btn').disabled = false;
  }
}
function escapeHtml(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
document.getElementById('chat-input').addEventListener('keypress', (e) => { if (e.key === 'Enter') sendChatMessage(); });
document.getElementById('chat-input').addEventListener('input', handleChatInputChange);

/* ============================================================
   SUBSCRIPTION — Google Play Billing (أندرويد) + OxaPay (ويب/كريبتو)
============================================================ */

// معرّفات المنتجات في Google Play Console — عدّلها بعد ما تضيفهم هناك
const GP_PRODUCT_IDS = Object.fromEntries(Object.entries(APP_CONFIG.plans).map(([k, p]) => [k, p.productId]));

// رابط Worker الخاص بـ OxaPay (بديل للمستخدمين خارج Google Play)
const WORKER_BASE_URL = 'https://crypto-ai-subscriptions.YOUR-SUBDOMAIN.workers.dev';

const PLAN_LABELS = Object.fromEntries(Object.entries(APP_CONFIG.plans).map(([k, p]) => [k, { name: 'نبض برو ' + p.name, price: p.price + p.unit }]));

let subPollInterval = null;
let paymentCountdownInterval = null;

// كشف هل التطبيق شغال داخل Capacitor (أندرويد) أو في المتصفح
const isNativeApp = () => !!(window.Capacitor?.isNativePlatform?.());

function getDeviceId() {
  let id = localStorage.getItem('cg_device_id');
  if (!id) {
    id = 'dev_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem('cg_device_id', id);
  }
  return id;
}

function setPaymentStatus(html) {
  document.getElementById('sub-payment-status').innerHTML = html;
}

function loadingSpinnerHtml(label) {
  return `
    <div class="offline-anim" style="width:64px; height:64px; margin-bottom:10px;">
      <div class="offline-ring"></div><div class="offline-ring"></div><div class="offline-ring"></div>
      <div class="offline-icon" style="font-size:24px;">💳</div>
    </div>
    <div>${label}</div>
  `;
}

function showUpgrade() {
  lastFocusedElement = document.activeElement;
  // لو شغال على أندرويد كـ Native App، نحدّث نص زر الدفع
  const payBtn = document.querySelector('.plan-pay-btn');
  if (payBtn) payBtn.textContent = isNativeApp() ? 'الدفع عبر Google Play' : 'الدفع بالعملات الرقمية';
  document.getElementById('sub-modal').classList.add('active');
  document.getElementById('sub-step-plans').style.display = 'block';
  document.getElementById('sub-step-payment').style.display = 'none';
  document.getElementById('sub-modal-close-btn').focus();
}
function closeSubModal() {
  document.getElementById('sub-modal').classList.remove('active');
  if (subPollInterval) { clearInterval(subPollInterval); subPollInterval = null; }
  if (paymentCountdownInterval) { clearInterval(paymentCountdownInterval); paymentCountdownInterval = null; }
  if (lastFocusedElement) lastFocusedElement.focus();
}
function closeSubModalOnBg(e) { if (e.target.id === 'sub-modal') closeSubModal(); }
function backToPlans() {
  document.getElementById('sub-step-plans').style.display = 'block';
  document.getElementById('sub-step-payment').style.display = 'none';
  if (subPollInterval) { clearInterval(subPollInterval); subPollInterval = null; }
  if (paymentCountdownInterval) { clearInterval(paymentCountdownInterval); paymentCountdownInterval = null; }
}

async function selectPlan(planId) {
  ['monthly', 'yearly'].forEach(id => {
    const card = document.getElementById('plan-card-' + id);
    const isSelected = id === planId;
    card.classList.toggle('selected', isSelected);
    card.setAttribute('aria-checked', String(isSelected));
  });

  document.getElementById('sub-step-plans').style.display = 'none';
  document.getElementById('sub-step-payment').style.display = 'block';
  document.getElementById('sub-payment-desc').textContent =
    `${PLAN_LABELS[planId].name} — ${PLAN_LABELS[planId].price}`;
  setPaymentStatus(loadingSpinnerHtml('جاري تجهيز الدفع...'));
  document.getElementById('sub-payment-link').style.display = 'none';
  document.getElementById('sub-payment-timer').style.display = 'none';
  if (paymentCountdownInterval) clearInterval(paymentCountdownInterval);

  if (isNativeApp()) {
    await purchaseViaGooglePlay(planId);
  } else {
    // OxaPay للمتصفح فقط — سياسة Google Play تمنع الدفع الخارجي داخل التطبيق
    await purchaseViaOxaPay(planId);
  }
}

/* إضافات Capacitor الأصلية تُحقن تلقائياً في التطبيق — لا تستوردها من CDN */
function getNativePlugin(name) {
  const plugin = window.Capacitor?.Plugins?.[name];
  if (!plugin) throw new Error('الإضافة ' + name + ' غير متاحة');
  return { [name]: plugin };
}

/* ======== Google Play Billing ======== */
async function purchaseViaGooglePlay(planId) {
  try {
    const { NativePurchases } = getNativePlugin('NativePurchases');
    const productId = GP_PRODUCT_IDS[planId];

    setPaymentStatus(loadingSpinnerHtml('جاري جلب بيانات المنتج من Google Play...'));

    // جلب تفاصيل المنتج من Google Play
    const { products } = await NativePurchases.getProducts({ productIdentifiers: [productId] });
    if (!products || products.length === 0) throw new Error('المنتج غير متوفر في Google Play — تأكد من إضافته في Google Play Console');

    setPaymentStatus(loadingSpinnerHtml('جاري فتح شاشة الدفع من Google Play...'));

    // فتح شاشة الدفع الأصلية من Google Play
    const purchase = await NativePurchases.purchaseProduct({ productIdentifier: productId, quantity: 1 });

    if (purchase && purchase.transactionState === 'purchased') {
      // تفعيل الاشتراك فوراً بعد النجاح
      activateSubscription();
    } else {
      setPaymentStatus('⚠️ تم إلغاء عملية الدفع.');
    }
  } catch (err) {
    console.error('Google Play purchase error:', err);
    const msg = err.message?.includes('USER_CANCELED') ? 'تم إلغاء الدفع.'
      : err.message?.includes('ITEM_ALREADY_OWNED') ? 'أنت مشترك بالفعل! جرّب استعادة الاشتراك.'
      : err.message || 'حصل خطأ في الدفع عبر Google Play';
    setPaymentStatus(`
      ❌ ${msg}
      <button class="btn-outline" style="margin-top:10px;" onclick="backToPlans()">← رجوع</button>
      ${err.message?.includes('ALREADY') ? '<button class="btn-primary" style="margin-top:8px;" onclick="restoreGooglePlayPurchases()">🔄 استعادة الاشتراك</button>' : ''}
    `);
  }
}

async function restoreGooglePlayPurchases() {
  try {
    setPaymentStatus(loadingSpinnerHtml('جاري استعادة الاشتراك من Google Play...'));
    const { NativePurchases } = getNativePlugin('NativePurchases');
    const { purchases } = await NativePurchases.restorePurchases();
    const active = purchases?.find(p => Object.values(GP_PRODUCT_IDS).includes(p.productIdentifier));
    if (active) { activateSubscription(); }
    else { setPaymentStatus('⚠️ لم يتم العثور على اشتراك نشط مرتبط بحسابك.'); }
  } catch (err) {
    setPaymentStatus('❌ فشلت استعادة الاشتراك: ' + err.message);
  }
}

function activateSubscription() {
  isSubscribed = true;
  localStorage.setItem('cg_subscribed', 'true');
  if (subPollInterval) { clearInterval(subPollInterval); subPollInterval = null; }
  if (paymentCountdownInterval) { clearInterval(paymentCountdownInterval); paymentCountdownInterval = null; }
  setPaymentStatus(`
    <div style="font-size:40px; margin-bottom:8px;">🎉</div>
    <div style="font-weight:700; color:var(--green);">تم تفعيل اشتراكك بنجاح!</div>
  `);
  applyAuthState();
  renderCoins();
  setTimeout(closeSubModal, 2200);
}

/* ======== OxaPay (للمتصفح أو خارج Google Play) ======== */
async function purchaseViaOxaPay(planId) {
  if (WORKER_BASE_URL.includes('YOUR-SUBDOMAIN')) {
    setPaymentStatus('⚠️ لسه ما تم نشر الـ Worker. راجع ملف oxapay-worker.js وعدّل WORKER_BASE_URL في الكود.');
    return;
  }
  try {
    const res = await fetch(`${WORKER_BASE_URL}/create-invoice`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deviceId: getDeviceId(), planId })
    });
    const data = await res.json();
    if (!res.ok || !data.paymentUrl) throw new Error(data.error || 'فشل إنشاء الفاتورة');
    setPaymentStatus('✅ الفاتورة جاهزة — اضغط للدفع بالأسفل');
    const linkBtn = document.getElementById('sub-payment-link');
    linkBtn.href = data.paymentUrl;
    linkBtn.style.display = 'block';
    if (data.expiresAt) startPaymentCountdown(data.expiresAt);
    startPollingSubscription();
  } catch (err) {
    setPaymentStatus(`❌ حصل خطأ: ${err.message}<br><button class="btn-outline" style="margin-top:10px;" onclick="selectPlan('${planId}')">🔄 إعادة المحاولة</button>`);
  }
}

function startPaymentCountdown(expiresAtISO) {
  const timerEl = document.getElementById('sub-payment-timer');
  timerEl.style.display = 'block';
  const expiresAt = new Date(expiresAtISO).getTime();
  function tick() {
    const remaining = expiresAt - Date.now();
    if (remaining <= 0) { timerEl.textContent = '⏱️ انتهت صلاحية الفاتورة — ارجع واختر الخطة تاني'; clearInterval(paymentCountdownInterval); return; }
    const mins = Math.floor(remaining / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);
    timerEl.textContent = `⏱️ صلاحية الفاتورة: ${mins}:${String(secs).padStart(2, '0')}`;
  }
  tick();
  paymentCountdownInterval = setInterval(tick, 1000);
}

function startPollingSubscription() {
  if (subPollInterval) clearInterval(subPollInterval);
  subPollInterval = setInterval(async () => {
    try {
      const res = await fetch(`${WORKER_BASE_URL}/check-status?deviceId=${getDeviceId()}`);
      const data = await res.json();
      if (data.subscribed) activateSubscription();
    } catch (e) {}
  }, 6000);
}

async function checkSubscriptionOnLoad() {
  // أولاً: جرّب استعادة اشتراك Google Play لو شغال على أندرويد
  if (isNativeApp()) {
    try {
      const { NativePurchases } = getNativePlugin('NativePurchases');
      const { purchases } = await NativePurchases.restorePurchases();
      const active = purchases?.find(p => Object.values(GP_PRODUCT_IDS).includes(p.productIdentifier) && p.transactionState === 'purchased');
      if (active) { isSubscribed = true; localStorage.setItem('cg_subscribed', 'true'); applyAuthState(); return; }
    } catch (e) { console.log('GP restore on load:', e.message); }
  }
  // ثانياً: تحقق من OxaPay Worker (المتصفح فقط)
  if (!isNativeApp() && !WORKER_BASE_URL.includes('YOUR-SUBDOMAIN')) {
    try {
      const res = await fetch(`${WORKER_BASE_URL}/check-status?deviceId=${getDeviceId()}`);
      const data = await res.json();
      isSubscribed = !!data.subscribed;
      localStorage.setItem('cg_subscribed', isSubscribed ? 'true' : 'false');
      applyAuthState();
    } catch (e) {}
  }
}

/* ============================================================
   AUTH (Firebase)
============================================================ */
/* ============================================================
   ربط الأزرار بـ Firebase الحقيقي (بدل الـ mock)
============================================================ */
function waitForFirebase() {
  if (window.firebaseAuthReady) return Promise.resolve();
  if (window.firebaseInitError) return Promise.reject({ code: 'app/firebase-init-failed' });
  return new Promise((resolve, reject) => {
    window.addEventListener('firebase-ready', () => resolve(), { once: true });
    // أمان إضافي: لو الحدث فات قبل ما نضيف المستمع
    setTimeout(() => { if (window.firebaseAuthReady) resolve(); }, 50);
    // حد أقصى: لو Firebase ما جهزش خلال 8 ثواني، منسيبش الزرار يلف للأبد
    setTimeout(() => {
      if (!window.firebaseAuthReady) reject({ code: 'app/firebase-timeout' });
    }, 8000);
  });
}

const FIREBASE_ERROR_MESSAGES = {
  'app/firebase-timeout': 'تعذر الاتصال بخدمة تسجيل الدخول. تأكد إنك بتفتح التطبيق عبر رابط http/https مش بفتح الملف مباشرة، وتحقق من الإنترنت.',
  'app/firebase-init-failed': 'فشل تهيئة خدمة تسجيل الدخول. راجع إعدادات Firebase أو افتح Console للتفاصيل.',
  'auth/email-already-in-use': 'البريد الإلكتروني ده مستخدم بالفعل — جرّب تسجيل الدخول بدل إنشاء حساب.',
  'auth/invalid-email': 'صيغة البريد الإلكتروني غير صحيحة.',
  'auth/weak-password': 'كلمة المرور ضعيفة — لازم تكون 6 أحرف على الأقل.',
  'auth/user-not-found': 'مفيش حساب مسجّل بهذا البريد الإلكتروني.',
  'auth/wrong-password': 'كلمة المرور غير صحيحة.',
  'auth/invalid-credential': 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
  'auth/too-many-requests': 'محاولات كتيرة فاشلة — استنى شوية وجرّب تاني.',
  'auth/network-request-failed': 'مشكلة في الاتصال بالإنترنت — تحقق من الشبكة.',
  'auth/no-current-user': 'محتاج تسجّل دخولك الأول.'
};
function fbErrorMessage(err) {
  return FIREBASE_ERROR_MESSAGES[err?.code] || 'حصل خطأ غير متوقع، حاول تاني.';
}

function setBtnLoading(btnId, isLoading) {
  document.getElementById(btnId).classList.toggle('loading', isLoading);
}
function setBtnSuccess(btnId, label) {
  const btn = document.getElementById(btnId);
  btn.classList.remove('loading');
  btn.classList.add('success');
  btn.querySelector('.btn-label').textContent = label;
}
function showAuthMessage(elId, type, html) {
  const el = document.getElementById(elId);
  el.className = 'auth-message ' + type;
  el.innerHTML = html;
  el.style.display = 'block';
}
function hideAuthMessage(elId) {
  document.getElementById(elId).style.display = 'none';
}

async function mockLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-password').value;
  hideAuthMessage('login-message');
  if (!email || !pass) { showAuthMessage('login-message', 'error', 'من فضلك أدخل البريد وكلمة المرور'); return; }

  setBtnLoading('login-btn', true);
  try {
    await waitForFirebase();
    currentUser = await window.fbSignIn(email, pass);
    applyAuthState();
    setBtnSuccess('login-btn', '✓ تم تسجيل الدخول');
    setTimeout(() => goToScreen('settings'), 500);
  } catch (err) {
    console.error('Firebase login error:', err);
    setBtnLoading('login-btn', false);
    showAuthMessage('login-message', 'error', fbErrorMessage(err));
  }
}

async function mockSignup() {
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const pass = document.getElementById('signup-password').value;
  hideAuthMessage('signup-message');
  if (!name || !email || !pass) { showAuthMessage('signup-message', 'error', 'من فضلك أكمل كل الحقول'); return; }

  setBtnLoading('signup-btn', true);
  try {
    await waitForFirebase();
    currentUser = await window.fbSignUp(name, email, pass);
    applyAuthState();
    setBtnSuccess('signup-btn', '✓ تم إنشاء الحساب');
    setTimeout(() => goToScreen('settings'), 500);
  } catch (err) {
    console.error('Firebase signup error:', err);
    setBtnLoading('signup-btn', false);
    if (err?.code === 'auth/email-already-in-use') {
      showAuthMessage('signup-message', 'error',
        `البريد ده مسجّل بحساب بالفعل. <b onclick="prefillLoginEmail('${email.replace(/'/g,"")}')">سجّل دخولك من هنا →</b>`);
    } else {
      showAuthMessage('signup-message', 'error', fbErrorMessage(err));
    }
  }
}

function prefillLoginEmail(email) {
  goToScreen('login');
  setTimeout(() => { document.getElementById('login-email').value = email; document.getElementById('login-password').focus(); }, 260);
}

async function mockForgotPassword() {
  const email = document.getElementById('forgot-email').value.trim();
  hideAuthMessage('forgot-message');
  if (!email) { showAuthMessage('forgot-message', 'error', 'أدخل بريدك الإلكتروني أولاً'); return; }

  setBtnLoading('forgot-btn', true);
  try {
    await waitForFirebase();
    await window.fbResetPassword(email);
    setBtnSuccess('forgot-btn', '✓ تم الإرسال');
    showAuthMessage('forgot-message', 'success', `تم إرسال رابط استعادة كلمة المرور إلى <b style="text-decoration:none;">${email}</b> — تحقق من بريدك.`);
  } catch (err) {
    console.error('Firebase reset password error:', err);
    setBtnLoading('forgot-btn', false);
    showAuthMessage('forgot-message', 'error', fbErrorMessage(err));
  }
}

async function logout() {
  try {
    await waitForFirebase();
    await window.fbSignOut();
  } catch (err) { /* حتى لو فشل الاتصال، نمسح الحالة محلياً */ }
  currentUser = null;
  applyAuthState();
}

async function saveProfile() {
  const name = document.getElementById('edit-name').value.trim();
  const email = document.getElementById('edit-email').value.trim();
  if (!name) { alert('أدخل اسمك'); return; }
  try {
    await waitForFirebase();
    currentUser = await window.fbUpdateDisplayName(name);
    applyAuthState();
    alert('تم حفظ التغييرات ✅');
  } catch (err) {
    alert(fbErrorMessage(err));
  }
}

async function changePassword() {
  const cur = document.getElementById('current-password').value;
  const next = document.getElementById('new-password').value;
  if (!cur || !next) { alert('أكمل الحقلين'); return; }
  if (next.length < 6) { alert('كلمة المرور الجديدة لازم تكون 6 أحرف على الأقل'); return; }
  try {
    await waitForFirebase();
    await window.fbChangePassword(cur, next);
    alert('تم تغيير كلمة المرور ✅');
    document.getElementById('current-password').value = '';
    document.getElementById('new-password').value = '';
  } catch (err) {
    alert(fbErrorMessage(err));
  }
}

function applyAuthState() {
  const loggedOutCard = document.getElementById('profile-card-logged-out');
  const loggedInCard = document.getElementById('profile-card-logged-in');
  const accountGroup = document.getElementById('account-group');

  if (currentUser) {
    loggedOutCard.style.display = 'none';
    loggedInCard.style.display = 'flex';
    accountGroup.style.display = 'block';
    document.getElementById('profile-name-display').textContent = currentUser.name;
    document.getElementById('profile-email-display').textContent = currentUser.email;
    document.getElementById('profile-avatar-letter').textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById('profile-sub-badge').textContent = isSubscribed ? '💎 مشترك' : 'خطة مجانية';
    document.getElementById('edit-name').value = currentUser.name;
    document.getElementById('edit-email').value = currentUser.email;
  } else {
    loggedOutCard.style.display = 'flex';
    loggedInCard.style.display = 'none';
    accountGroup.style.display = 'none';
  }
  document.getElementById('sub-status-text').textContent = isSubscribed
    ? 'نبض برو — كل الميزات مفتوحة'
    : `مجانية — ${APP_CONFIG.free.signalsPerDay} إشارات يومياً`;
  document.body.classList.toggle('is-pro', !!isSubscribed);
}

function toggleAccordion(panelId) {
  const panel = document.getElementById(panelId);
  const btn = document.querySelector(`[aria-controls="${panelId}"]`);
  const isOpen = panel.classList.contains('open');
  // نقفل أي أكورديون تاني مفتوح عشان القائمة تفضل مرتبة
  document.querySelectorAll('.accordion-panel.open').forEach(p => {
    if (p !== panel) {
      p.classList.remove('open');
      const otherBtn = document.querySelector(`[aria-controls="${p.id}"]`);
      if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
    }
  });
  panel.classList.toggle('open', !isOpen);
  btn.setAttribute('aria-expanded', String(!isOpen));
}

/* ============================================================
   الإشعارات — Local Notifications عبر Capacitor
   + Web Notifications كـ fallback في المتصفح
============================================================ */
let priceAlerts = JSON.parse(localStorage.getItem('nabd_price_alerts') || '[]');
let priceAlertEnabled = localStorage.getItem('nabd_price_alerts_on') === 'true';
let dailySummaryEnabled = localStorage.getItem('nabd_daily_summary_on') === 'true';
let alertCheckInterval = null;

async function requestNotificationPermission() {
  if (isNativeApp()) {
    try {
      const { LocalNotifications } = getNativePlugin('LocalNotifications');
      const perm = await LocalNotifications.requestPermissions();
      return perm.display === 'granted';
    } catch (e) { return false; }
  } else if ('Notification' in window) {
    const perm = await Notification.requestPermission();
    return perm === 'granted';
  }
  return false;
}

async function sendLocalNotification(title, body, id = Date.now()) {
  if (isNativeApp()) {
    try {
      const { LocalNotifications } = getNativePlugin('LocalNotifications');
      await LocalNotifications.schedule({ notifications: [{ title, body, id, schedule: { at: new Date(Date.now() + 500) }, iconColor: '#22d3ee' }] });
    } catch (e) { console.error('Local notification error:', e); }
  } else if (Notification.permission === 'granted') {
    new Notification(title, { body, icon: '/favicon.ico' });
  }
}

async function togglePriceAlerts() {
  const toggle = document.getElementById('price-alert-toggle');
  const panel = document.getElementById('price-alerts-panel');
  if (!priceAlertEnabled) {
    const granted = await requestNotificationPermission();
    if (!granted) { alert('محتاج تسمح بالإشعارات أولاً من إعدادات الجهاز'); return; }
    priceAlertEnabled = true;
    toggle.classList.add('on');
    panel.style.display = 'block';
    populateAlertCoinSelect();
    startAlertMonitoring();
    localStorage.setItem('nabd_price_alerts_on', 'true');
  } else {
    priceAlertEnabled = false;
    toggle.classList.remove('on');
    panel.style.display = 'none';
    stopAlertMonitoring();
    localStorage.setItem('nabd_price_alerts_on', 'false');
  }
}

async function toggleDailySummary() {
  const toggle = document.getElementById('daily-summary-toggle');
  if (!dailySummaryEnabled) {
    const granted = await requestNotificationPermission();
    if (!granted) { alert('محتاج تسمح بالإشعارات أولاً من إعدادات الجهاز'); return; }
    dailySummaryEnabled = true;
    toggle.classList.add('on');
    scheduleDailySummary();
    localStorage.setItem('nabd_daily_summary_on', 'true');
    await sendLocalNotification('🌅 ملخص السوق', 'هيوصلك كل صباح الساعة 8 إشعار بأبرز تحركات السوق.');
  } else {
    dailySummaryEnabled = false;
    toggle.classList.remove('on');
    localStorage.setItem('nabd_daily_summary_on', 'false');
  }
}

function populateAlertCoinSelect() {
  const sel = document.getElementById('alert-coin-select');
  if (!sel || !allCoins.length) return;
  sel.innerHTML = allCoins.map(c =>
    `<option value="${c.id}" data-price="${c.current_price}">${c.name} (${c.symbol.toUpperCase()}) — $${c.current_price?.toLocaleString('en-US') || '?'}</option>`
  ).join('');
}

function addPriceAlert() {
  const sel = document.getElementById('alert-coin-select');
  const priceInput = document.getElementById('alert-price');
  const coinId = sel.value;
  const coinName = sel.options[sel.selectedIndex]?.text?.split(' (')[0] || coinId;
  const symbol = sel.options[sel.selectedIndex]?.text?.match(/\(([^)]+)\)/)?.[1] || '';
  const targetPrice = parseFloat(priceInput.value);
  const currentPrice = parseFloat(sel.options[sel.selectedIndex]?.dataset?.price || 0);

  if (!coinId || !targetPrice || targetPrice <= 0) { alert('اختار عملة وأدخل سعر صحيح'); return; }

  const direction = targetPrice > currentPrice ? 'up' : 'down';
  const alert_obj = { id: Date.now(), coinId, coinName, symbol, targetPrice, direction, triggered: false };
  priceAlerts.push(alert_obj);
  localStorage.setItem('nabd_price_alerts', JSON.stringify(priceAlerts));
  priceInput.value = '';
  renderAlertsList();
  startAlertMonitoring();
}

function removePriceAlert(id) {
  priceAlerts = priceAlerts.filter(a => a.id !== id);
  localStorage.setItem('nabd_price_alerts', JSON.stringify(priceAlerts));
  renderAlertsList();
}

function renderAlertsList() {
  const container = document.getElementById('active-alerts-list');
  if (!container) return;
  if (!priceAlerts.length) { container.innerHTML = '<p style="font-size:12px;color:var(--muted);text-align:center;">لا توجد تنبيهات مضافة بعد</p>'; return; }
  container.innerHTML = priceAlerts.map(a => `
    <div class="alert-item ${a.triggered ? 'alert-triggered' : ''}">
      <div class="alert-info">
        <span class="bot-coin">${a.symbol}</span>
        <span class="alert-direction">${a.direction === 'up' ? '📈 يرتفع لـ' : '📉 ينخفض لـ'}</span>
        <span class="alert-price">$${a.targetPrice.toLocaleString('en-US')}</span>
        ${a.triggered ? '<span class="alert-badge">✅ تحقّق</span>' : ''}
      </div>
      <button class="alert-remove" onclick="removePriceAlert(${a.id})">✕</button>
    </div>
  `).join('');
}

function startAlertMonitoring() {
  if (alertCheckInterval) return;
  alertCheckInterval = setInterval(checkPriceAlerts, 30000); // كل 30 ثانية
}

function stopAlertMonitoring() {
  if (alertCheckInterval) { clearInterval(alertCheckInterval); alertCheckInterval = null; }
}

async function checkPriceAlerts() {
  if (!priceAlerts.length || !allCoins.length) return;
  let changed = false;
  for (const alert of priceAlerts) {
    if (alert.triggered) continue;
    const coin = allCoins.find(c => c.id === alert.coinId);
    if (!coin) continue;
    const current = coin.current_price;
    const hit = alert.direction === 'up' ? current >= alert.targetPrice : current <= alert.targetPrice;
    if (hit) {
      alert.triggered = true;
      changed = true;
      await sendLocalNotification(
        `🔔 تنبيه سعري — ${alert.coinName}`,
        `${alert.coinName} وصل $${current.toLocaleString('en-US')} (الهدف: $${alert.targetPrice.toLocaleString('en-US')})`
      );
    }
  }
  if (changed) {
    localStorage.setItem('nabd_price_alerts', JSON.stringify(priceAlerts));
    renderAlertsList();
  }
}

async function scheduleDailySummary() {
  if (!dailySummaryEnabled || !isNativeApp()) return;
  try {
    const { LocalNotifications } = getNativePlugin('LocalNotifications');
    const tomorrow8am = new Date();
    tomorrow8am.setDate(tomorrow8am.getDate() + 1);
    tomorrow8am.setHours(8, 0, 0, 0);
    const top = allCoins.slice(0, 3).map(c => `${c.symbol.toUpperCase()} ${c.price_change_percentage_24h >= 0 ? '+' : ''}${c.price_change_percentage_24h?.toFixed(1)}%`).join(' | ');
    await LocalNotifications.schedule({ notifications: [{
      title: '🌅 ملخص السوق الصباحي — نبض',
      body: top || 'افتح التطبيق لمتابعة أحدث الأسعار',
      id: 888, schedule: { at: tomorrow8am, repeats: true, every: 'day' },
      iconColor: '#22d3ee'
    }]});
  } catch (e) { console.error('Daily summary schedule error:', e); }
}

function initNotificationsUI() {
  const priceToggle = document.getElementById('price-alert-toggle');
  const dailyToggle = document.getElementById('daily-summary-toggle');
  if (priceAlertEnabled) {
    priceToggle?.classList.add('on');
    const panel = document.getElementById('price-alerts-panel');
    if (panel) panel.style.display = 'block';
    renderAlertsList();
    startAlertMonitoring();
  }
  if (dailySummaryEnabled) dailyToggle?.classList.add('on');
}

function showAboutInfo(type) {
  if (type === 'privacy') { window.open('privacy.html', '_self'); return; }
  const messages = {
    terms: 'شروط الاستخدام قيد الإعداد — هتُضاف قبل إطلاق التطبيق رسمياً على المتجر.',
    support: 'للدعم والمساعدة، تقدر تتواصل معانا قريباً عبر قسم الشات داخل التطبيق.'
  };
  alert(messages[type] || '');
}

/* ============================================================
   دعم لوحة المفاتيح: Escape يقفل أي مودال مفتوح
============================================================ */
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (document.getElementById('detail-modal').classList.contains('active')) closeModal();
  else if (document.getElementById('sub-modal').classList.contains('active')) closeSubModal();
});

/* ============================================================
   INIT
============================================================ */
applyAuthState();
moveNavIndicator('market');
attachChartInteractions();
checkSubscriptionOnLoad();
initNotificationsUI();

// نستمع لحالة الجلسة الحقيقية من Firebase — بيشتغل أول ما الموديول يجهز، وبيتحدّث تلقائياً مع أي تغيير (دخول/خروج)
waitForFirebase().then(() => {
  window.fbOnAuthStateChanged((user) => {
    currentUser = user ? { name: user.displayName || user.email.split('@')[0], email: user.email } : null;
    applyAuthState();
  });
});

function hideSplash() {
  const splash = document.getElementById('splash-screen');
  if (splash) splash.classList.add('hidden');
}

const splashMinTime = new Promise(resolve => setTimeout(resolve, 700));
// حد أقصى أمان: لو الشبكة عملت تعليق غير متوقع، الشاشة متتقفلش على المستخدم للأبد
const splashMaxTime = new Promise(resolve => setTimeout(resolve, 6000));

Promise.race([
  Promise.all([fetchCoins(), splashMinTime]),
  splashMaxTime
]).then(hideSplash);

setInterval(fetchCoins, 60000);
