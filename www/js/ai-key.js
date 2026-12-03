/* ============================================================
   مفتاح الذكاء الاصطناعي الخاص بالمستخدم (Groq)
   - يُحفظ على جهاز المستخدم فقط (Capacitor Preferences في التطبيق)
   - الطلبات تذهب مباشرة من الجهاز إلى Groq — لا يمر المفتاح بأي خادم لنا
============================================================ */
const AIKey = (() => {
  const K = 'nabd_groq_key';
  const prefs = () => window.Capacitor?.Plugins?.Preferences;
  let cached = null;

  return {
    async get() {
      if (cached !== null) return cached;
      try {
        const p = prefs();
        cached = p ? ((await p.get({ key: K })).value || '') : (localStorage.getItem(K) || '');
      } catch { cached = ''; }
      return cached;
    },
    async set(v) {
      cached = v;
      const p = prefs();
      if (p) await p.set({ key: K, value: v }); else localStorage.setItem(K, v);
    },
    async clear() {
      cached = '';
      const p = prefs();
      if (p) await p.remove({ key: K }); else localStorage.removeItem(K);
    },
    // فحص سريع أن المفتاح صالح (طلب قائمة النماذج — لا يستهلك رصيداً يُذكر)
    async test(v) {
      const res = await fetch('https://api.groq.com/openai/v1/models', { headers: { Authorization: `Bearer ${v}` } });
      return res.ok;
    },
  };
})();

/* ---------- واجهة الإعدادات ---------- */
async function renderAIKeySettings() {
  const el = document.getElementById('ai-key-status');
  if (!el) return;
  const key = await AIKey.get();
  el.textContent = key ? `مفعّل · ينتهي بـ …${key.slice(-4)}` : 'غير مضاف — المساعد الذكي متوقف';
  document.getElementById('ai-key-remove').style.display = key ? 'block' : 'none';
}

async function saveAIKey() {
  const input = document.getElementById('ai-key-input');
  const msg = document.getElementById('ai-key-msg');
  const v = input.value.trim();
  if (!/^gsk_[A-Za-z0-9]{20,}$/.test(v)) {
    msg.className = 'ai-key-msg err'; msg.textContent = 'المفتاح يبدأ بـ gsk_ — تأكد من نسخه كاملاً.'; return;
  }
  msg.className = 'ai-key-msg'; msg.textContent = 'جاري التحقق...';
  try {
    if (!(await AIKey.test(v))) throw new Error('invalid');
    await AIKey.set(v);
    input.value = '';
    msg.className = 'ai-key-msg ok'; msg.textContent = 'تم الحفظ — المساعد الذكي جاهز.';
    renderAIKeySettings(); renderChatKeyBanner();
  } catch {
    msg.className = 'ai-key-msg err'; msg.textContent = 'المفتاح غير صالح أو لا يوجد اتصال.';
  }
}

async function removeAIKey() {
  await AIKey.clear();
  renderAIKeySettings(); renderChatKeyBanner();
}

/* ---------- تنبيه داخل الشات عند غياب المفتاح ---------- */
async function renderChatKeyBanner() {
  const b = document.getElementById('chat-key-banner');
  if (!b) return;
  b.style.display = (await AIKey.get()) ? 'none' : 'block';
}

document.addEventListener('DOMContentLoaded', () => { renderAIKeySettings(); renderChatKeyBanner(); });
