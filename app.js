/* ===== إيشو | منطق المتجر (نسخة تجريبية) ===== */
const DEMO_MODE = true; // Set false only after the store's real prices and shipping are confirmed.
const SHOP_PHONE = '201029220343';
const SHOP_PHONE_LOCAL = '01029220343';

/* ---------- الشحن حسب المحافظة (مبدئي) ---------- */
const TIERS = {
  1: { price: 50, days: '1 لـ 2 يوم عمل' },
  2: { price: 65, days: '2 لـ 3 أيام عمل' },
  3: { price: 80, days: '3 لـ 4 أيام عمل' },
  4: { price: 100, days: '4 لـ 6 أيام عمل' }
};
const FREE_SHIPPING_OVER = 1500; /* مبدئي */

const GOVERNORATES = [
  ['القاهرة', 1], ['الجيزة', 1], ['القليوبية', 1],
  ['الإسكندرية', 2], ['الدقهلية', 2], ['الشرقية', 2], ['الغربية', 2], ['المنوفية', 2],
  ['كفر الشيخ', 2], ['دمياط', 2], ['بورسعيد', 2], ['الإسماعيلية', 2], ['السويس', 2], ['البحيرة', 2],
  ['الفيوم', 3], ['بني سويف', 3], ['المنيا', 3], ['أسيوط', 3], ['سوهاج', 3], ['قنا', 3], ['الأقصر', 3], ['أسوان', 3],
  ['البحر الأحمر', 4], ['مطروح', 4], ['شمال سيناء', 4], ['جنوب سيناء', 4], ['الوادي الجديد', 4]
];

/* ---------- رسم المنتجات بالكود (بدل صور مؤقتة) ---------- */
function defs(p) {
  return `<defs>
    <linearGradient id="${p}g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F3DDB0"/><stop offset=".45" stop-color="#CBA773"/><stop offset="1" stop-color="#9A7743"/>
    </linearGradient>
    <linearGradient id="${p}s" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F4F5F7"/><stop offset=".5" stop-color="#C7CBD1"/><stop offset="1" stop-color="#989EA6"/>
    </linearGradient>
    <linearGradient id="${p}t" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3A7F64"/><stop offset="1" stop-color="#1B5340"/>
    </linearGradient>
    <radialGradient id="${p}b" cx=".5" cy=".35" r=".75">
      <stop offset="0" stop-color="#FFFBF2"/><stop offset="1" stop-color="#E8DECD"/>
    </radialGradient>
    <filter id="${p}f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
  </defs>`;
}

const ART = {
  bangles: p => `<svg viewBox="0 0 400 400" role="img" aria-label="طقم غوايش ستانلس على تراي أخضر">${defs(p)}
    <rect width="400" height="400" fill="url(#${p}b)"/>
    <ellipse cx="200" cy="322" rx="132" ry="22" fill="#C4B49B" opacity=".5" filter="url(#${p}f)"/>
    <rect x="72" y="196" width="256" height="118" rx="18" fill="url(#${p}t)"/>
    <rect x="72" y="196" width="256" height="118" rx="18" fill="none" stroke="url(#${p}g)" stroke-width="3"/>
    <rect x="84" y="208" width="232" height="94" rx="12" fill="#0E4433" opacity=".5"/>
    <ellipse cx="133" cy="240" rx="31" ry="10" fill="none" stroke="url(#${p}g)" stroke-width="7"/>
    <ellipse cx="201" cy="240" rx="31" ry="10" fill="none" stroke="url(#${p}s)" stroke-width="7"/>
    <ellipse cx="269" cy="240" rx="31" ry="10" fill="none" stroke="url(#${p}g)" stroke-width="7"/>
    <ellipse cx="167" cy="274" rx="31" ry="10" fill="none" stroke="url(#${p}s)" stroke-width="7"/>
    <ellipse cx="235" cy="274" rx="31" ry="10" fill="none" stroke="url(#${p}g)" stroke-width="7"/>
  </svg>`,

  stack: p => `<svg viewBox="0 0 400 400" role="img" aria-label="أساور ستانلس مكدسة">${defs(p)}
    <rect width="400" height="400" fill="url(#${p}b)"/>
    <ellipse cx="200" cy="336" rx="112" ry="19" fill="#C4B49B" opacity=".45" filter="url(#${p}f)"/>
    <g transform="translate(200 196)">
      <ellipse cx="-4" cy="-84" rx="58" ry="18" fill="none" stroke="url(#${p}g)" stroke-width="7"/>
      <ellipse cx="3" cy="-52" rx="63" ry="19" fill="none" stroke="url(#${p}s)" stroke-width="6"/>
      <ellipse cx="-3" cy="-20" rx="68" ry="20" fill="none" stroke="url(#${p}g)" stroke-width="8"/>
      <ellipse cx="2" cy="14" rx="66" ry="20" fill="none" stroke="url(#${p}s)" stroke-width="6"/>
      <ellipse cx="-2" cy="48" rx="62" ry="19" fill="none" stroke="url(#${p}g)" stroke-width="7"/>
      <circle cx="26" cy="6" r="7" fill="#EBD9B4" stroke="#B08D57" stroke-width="1.6"/>
      <path d="M-72 -40 C -88 6 -80 62 -52 84" fill="none" stroke="#C9A470" stroke-width="1.6" opacity=".28"/>
    </g>
  </svg>`,

  rings: p => `<svg viewBox="0 0 400 400" role="img" aria-label="خواتم ستانلس بمقاس مفتوح">${defs(p)}
    <rect width="400" height="400" fill="url(#${p}b)"/>
    <ellipse cx="200" cy="318" rx="120" ry="20" fill="#C4B49B" opacity=".45" filter="url(#${p}f)"/>
    <g transform="translate(140 232)">
      <circle cx="0" cy="0" r="52" fill="none" stroke="url(#${p}g)" stroke-width="10"/>
      <circle cx="0" cy="0" r="52" fill="none" stroke="#FFF6E4" stroke-width="2" opacity=".5"/>
      <circle cx="0" cy="-52" r="11" fill="none" stroke="url(#${p}g)" stroke-width="4"/>
    </g>
    <g transform="translate(240 250)">
      <circle cx="0" cy="0" r="40" fill="none" stroke="url(#${p}s)" stroke-width="9"/>
      <circle cx="0" cy="-40" r="8" fill="url(#${p}g)"/>
    </g>
    <g transform="translate(300 210) rotate(18)">
      <circle cx="0" cy="0" r="26" fill="none" stroke="url(#${p}g)" stroke-width="7"/>
      <circle cx="0" cy="-26" r="6" fill="#E9D7B2"/>
    </g>
  </svg>`,

  chain: p => `<svg viewBox="0 0 400 400" role="img" aria-label="سلسلة ستانلس">${defs(p)}
    <rect width="400" height="400" fill="url(#${p}b)"/>
    <ellipse cx="200" cy="330" rx="112" ry="18" fill="#C4B49B" opacity=".4" filter="url(#${p}f)"/>
    <path d="M118 96 C 118 96 96 240 200 262 C 304 240 282 96 282 96"
      fill="none" stroke="url(#${p}s)" stroke-width="9" stroke-linecap="round" stroke-dasharray="9 6"/>
    <path d="M118 96 C 118 96 96 240 200 262 C 304 240 282 96 282 96"
      fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".45" stroke-dasharray="9 6"/>
    <g transform="translate(200 272)">
      <circle cx="0" cy="0" r="8" fill="none" stroke="url(#${p}g)" stroke-width="3.5"/>
      <path d="M0 10 C 22 26 22 58 0 74 C -22 58 -22 26 0 10 Z" fill="url(#${p}g)" opacity=".92"/>
      <path d="M0 10 C 22 26 22 58 0 74 C -22 58 -22 26 0 10 Z" fill="none" stroke="#FFF3DA" stroke-width="1.6" opacity=".55"/>
    </g>
  </svg>`,

  ayat: p => `<svg viewBox="0 0 400 400" role="img" aria-label="طقم آية الكرسي ستانلس">${defs(p)}
    <rect width="400" height="400" fill="url(#${p}b)"/>
    <ellipse cx="200" cy="340" rx="104" ry="17" fill="#C4B49B" opacity=".4" filter="url(#${p}f)"/>
    <path d="M148 42 C 168 96 190 118 198 132" fill="none" stroke="url(#${p}s)" stroke-width="6.5" stroke-dasharray="8 5.5" stroke-linecap="round"/>
    <path d="M252 42 C 232 96 210 118 202 132" fill="none" stroke="url(#${p}s)" stroke-width="6.5" stroke-dasharray="8 5.5" stroke-linecap="round"/>
    <circle cx="200" cy="140" r="8" fill="none" stroke="url(#${p}g)" stroke-width="3.4"/>
    <rect x="122" y="152" width="156" height="132" rx="20" fill="url(#${p}s)"/>
    <rect x="122" y="152" width="156" height="132" rx="20" fill="none" stroke="url(#${p}g)" stroke-width="3.4"/>
    <rect x="134" y="164" width="132" height="108" rx="14" fill="none" stroke="#8E949B" stroke-width="1.2" opacity=".85"/>
    <path d="M150 188 h100 M150 206 h100 M150 224 h100 M150 242 h100 M170 260 h60"
      stroke="#6F757C" stroke-width="2.6" opacity=".5" stroke-linecap="round"/>
    <path d="M122 200 q-22 12 -4 40" fill="none" stroke="url(#${p}g)" stroke-width="2" opacity=".5"/>
  </svg>`,

  combo: p => `<svg viewBox="0 0 400 400" role="img" aria-label="عرض الكومبو: غوايش وسلسلة وخاتم">${defs(p)}
    <rect width="400" height="400" fill="url(#${p}b)"/>
    <ellipse cx="200" cy="336" rx="130" ry="21" fill="#C4B49B" opacity=".5" filter="url(#${p}f)"/>
    <rect x="64" y="222" width="272" height="104" rx="18" fill="url(#${p}t)"/>
    <rect x="64" y="222" width="272" height="104" rx="18" fill="none" stroke="url(#${p}g)" stroke-width="3"/>
    <rect x="76" y="234" width="248" height="80" rx="12" fill="#0E4433" opacity=".5"/>
    <ellipse cx="126" cy="258" rx="27" ry="9" fill="none" stroke="url(#${p}g)" stroke-width="7"/>
    <ellipse cx="190" cy="258" rx="27" ry="9" fill="none" stroke="url(#${p}s)" stroke-width="7"/>
    <ellipse cx="254" cy="258" rx="27" ry="9" fill="none" stroke="url(#${p}g)" stroke-width="7"/>
    <ellipse cx="158" cy="290" rx="27" ry="9" fill="none" stroke="url(#${p}s)" stroke-width="7"/>
    <ellipse cx="222" cy="290" rx="27" ry="9" fill="none" stroke="url(#${p}g)" stroke-width="7"/>
    <path d="M118 236 C 108 276 112 314 130 336" fill="none" stroke="url(#${p}s)" stroke-width="6" stroke-dasharray="8 5.5" stroke-linecap="round"/>
    <path d="M118 236 C 132 268 150 296 176 316" fill="none" stroke="url(#${p}s)" stroke-width="6" stroke-dasharray="8 5.5" stroke-linecap="round"/>
    <g transform="translate(292 196)">
      <circle cx="0" cy="0" r="26" fill="none" stroke="url(#${p}g)" stroke-width="8"/>
      <circle cx="0" cy="-26" r="7.5" fill="#EBD9B4" stroke="#B08D57" stroke-width="1.6"/>
    </g>
  </svg>`
};

/* ---------- المنتجات (أسعار مبدئية) ---------- */
const PRODUCTS = [
  {
    id: 'bangles', name: 'طقم غوايش ستانلس', cat: 'غوايش', price: 450, old: 550,
    short: '٥ غوايش بتلميع دهبي، مرصوصين على تراي أخضر.',
    desc: 'طقم من ٥ غوايش ستانلس ستيل بتلميع دهبي، بتترص مع بعض أو تتلبس كلها في إيد واحدة. الستانلس مش بيتغير لونه ومش بيسوّد مع العرق.',
    art: ART.bangles, badge: 'الأكثر طلباً', stock: 6,
    specs: ['ستانلس ستيل ٣١٦', '٥ قطع', 'مقاس متوسط يناسب أغلب الإيد']
  },
  {
    id: 'stack', name: 'أساور مكدّسة (ستاك)', cat: 'أساور', price: 320,
    short: '٣ أساور رفيعة بتتلبس مع بعض.',
    desc: 'طقم ٣ أساور رفيعة بسماكات مختلفة، الشكل المكدّس اللي بيتلبس مع بعض أو مع ساعة. لمعان هادي مش لامع أوي.',
    art: ART.stack, stock: 9,
    specs: ['ستانلس ستيل', '٣ قطع', 'قطر مرن']
  },
  {
    id: 'rings', name: 'خواتم فري سايز', cat: 'خواتم', price: 180,
    short: 'مقاس مفتوح يظبط على أي صباع.',
    desc: 'خاتم بمقاس مفتوح بيتظبط على أي صباع من غير ما تحتاج تعرف مقاسك. ستانلس ستيل مش بيسوّد الصباع.',
    art: ART.rings, stock: 12, options: ['دهبي', 'فضي'],
    specs: ['ستانلس ستيل', 'مقاس مفتوح', 'لونين']
  },
  {
    id: 'chain', name: 'سلسلة ستانلس', cat: 'سلاسل', price: 390,
    short: 'سلسلة بسماكة مريحة، بطولين تختار منهم.',
    desc: 'سلسلة ستانلس ستيل بحلقات مريحة مش بتبان رخيصة، بتتحمل الاستخدام اليومي ومش بتقطع. متوفرة بطولين حسب اللي تحبه.',
    art: ART.chain, stock: 7, options: ['45 سم', '50 سم', '60 سم'],
    specs: ['ستانلس ستيل', 'قفل آمن', '٣ أطوال']
  },
  {
    id: 'ayat', name: 'طقم آية الكرسي', cat: 'أطقم', price: 550,
    short: 'سلسلة وحلق بنفس التصميم، بنقش ناعم.',
    desc: 'طقم سلسلة وحلق ستانلس بنفس التصميم، وآية الكرسي محفورة بشكل ناعم على الاستانلس. مناسب كهدية.',
    art: ART.ayat, stock: 4,
    specs: ['ستانلس ستيل', 'سلسلة + حلق', 'نقش محفور']
  },
  {
    id: 'combo', name: 'عرض الكومبو', cat: 'أطقم', price: 999, old: 1340,
    short: 'غوايش + سلسلة + خاتم بسعر أقل.',
    desc: 'غوايش، سلسلة، وخاتم في أوردر واحد بسعر أقل من إنك تشتريهم كل واحد لوحده. العرض ده بيتغير حسب المتاح، وبنأكدلك القطع قبل الشحن.',
    art: ART.combo, badge: 'توفير 341 جنيه', stock: 3,
    specs: ['٣ قطع', 'توفير عن الشراء المنفصل', 'بيتأكد قبل الشحن']
  }
];

const CATS = ['الكل', ...Array.from(new Set(PRODUCTS.map(p => p.cat)))];

/* ---------- أدوات ---------- */
const $ = sel => document.querySelector(sel);
const money = n => n.toLocaleString('en-US') + ' جنيه';
const byId = id => PRODUCTS.find(p => p.id === id);

function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------- السلة ---------- */
let cart = [];
try {
  const saved = JSON.parse(localStorage.getItem('isho-cart-v1') || '[]');
  if (Array.isArray(saved)) cart = saved.filter(l => byId(l.id) && l.qty > 0);
} catch (e) { cart = []; }

function saveCart() {
  try { localStorage.setItem('isho-cart-v1', JSON.stringify(cart)); } catch (e) {}
}

const lineKey = (id, variant) => id + '|' + (variant || '');
const cartCount = () => cart.reduce((n, l) => n + l.qty, 0);
const cartSubtotal = () => cart.reduce((n, l) => n + byId(l.id).price * l.qty, 0);

function addToCart(id, variant, qty) {
  const key = lineKey(id, variant);
  const found = cart.find(l => lineKey(l.id, l.variant) === key);
  if (found) found.qty = Math.min(10, found.qty + qty);
  else cart.push({ id, variant: variant || null, qty });
  saveCart();
  syncCart();
  toast('اتضاف للسلة');
}

function setQty(id, variant, qty) {
  const key = lineKey(id, variant);
  const line = cart.find(l => lineKey(l.id, l.variant) === key);
  if (!line) return;
  line.qty = qty;
  if (line.qty <= 0) cart = cart.filter(l => lineKey(l.id, l.variant) !== key);
  saveCart();
  syncCart();
}

function syncCart() {
  $('#cartCount').textContent = cartCount();
  $('#cartSubtotal').textContent = money(cartSubtotal());
  renderDrawer();
  if (!$('#viewCheckout').hidden) renderCheckout();
}

/* ---------- شبكة المنتجات ---------- */
let activeCat = 'الكل';

function renderChips() {
  $('#chips').innerHTML = CATS.map(c =>
    `<button class="chip" type="button" data-cat="${c}" aria-pressed="${c === activeCat}">${c}</button>`
  ).join('');
}

function renderGrid() {
  const list = activeCat === 'الكل' ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeCat);
  $('#grid').innerHTML = list.map(p => `
    <article class="card">
      <button class="card-art" type="button" data-open="${p.id}" aria-label="شوف ${p.name}">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        ${p.art('a' + p.id)}
      </button>
      <div class="card-body">
        <h3 class="card-name"><button type="button" data-open="${p.id}">${p.name}</button></h3>
        <p class="card-meta">${p.cat}</p>
        <div class="card-price">
          <span class="price-now">${money(p.price)}</span>
          ${p.old ? `<span class="price-old"><s>${p.old.toLocaleString('en-US')}</s> جنيه</span>` : ''}
        </div>
        <button class="card-add" type="button" data-open="${p.id}">اختار وأضف</button>
      </div>
    </article>`).join('');
}

/* ---------- شيت المنتج ---------- */
let sheetState = { id: null, variant: null, qty: 1 };

function openSheet(id) {
  const p = byId(id);
  if (!p) return;
  sheetState = { id, variant: p.options ? p.options[0] : null, qty: 1 };
  drawSheet();
  $('#sheetBack').classList.add('open');
  document.body.style.overflow = 'hidden';
  $('#sheet').scrollTop = 0;
}

function drawSheet() {
  const p = byId(sheetState.id);
  const total = p.price * sheetState.qty;
  $('#sheet').innerHTML = `
    <div class="sheet-art">
      ${p.art('s' + p.id)}
      <button class="sheet-close" id="sheetClose" aria-label="اقفل">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="sheet-body">
      <h3 id="sheetTitle">${p.name}</h3>
      <div class="card-price">
        <span class="price-now" style="font-size:19px">${money(p.price)}</span>
        ${p.old ? `<span class="price-old"><s>${p.old.toLocaleString('en-US')}</s> جنيه</span>` : ''}
      </div>
      <p class="sheet-desc">${p.desc}</p>
      ${p.options ? `
        <span class="opt-label">اختار ${p.id === 'rings' ? 'اللون' : p.id === 'chain' ? 'الطول' : 'النوع'}</span>
        <div class="opt-row" id="optRow">
          ${p.options.map(o => `<button class="opt" type="button" data-opt="${o}" aria-pressed="${o === sheetState.variant}">${o}</button>`).join('')}
        </div>` : ''}
      <div class="qty-row">
        <span class="opt-label" style="margin:0">الكمية</span>
        <div class="stepper">
          <button type="button" id="qMinus" aria-label="قلل الكمية" ${sheetState.qty <= 1 ? 'disabled' : ''}>−</button>
          <span id="qVal">${sheetState.qty}</span>
          <button type="button" id="qPlus" aria-label="زود الكمية" ${sheetState.qty >= 10 ? 'disabled' : ''}>+</button>
        </div>
      </div>
      <div class="sheet-total">
        <span class="lbl">الإجمالي</span>
        <span class="val">${money(total)}</span>
      </div>
      <button class="btn btn-primary btn-block" type="button" id="sheetAdd">أضف للسلة</button>
      <p class="note">${p.specs.join(' · ')}<br>المتوفر حاليًا (مبدئي): ${p.stock} قطع. الأسعار مبدئية للعرض.</p>
    </div>`;
}

function closeSheet() {
  $('#sheetBack').classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- الدرج (السلة) ---------- */
function renderDrawer() {
  const body = $('#drawerBody');
  if (!cart.length) {
    body.innerHTML = `<div class="empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
      <p>السلة فاضية لسه</p>
      <p style="font-size:12.5px;margin-top:6px">اختار قطعة من المنتجات وهتلاقيها هنا</p>
    </div>`;
    $('#goCheckout').disabled = true;
    $('#goCheckout').style.opacity = '.45';
    return;
  }
  $('#goCheckout').disabled = false;
  $('#goCheckout').style.opacity = '1';
  body.innerHTML = cart.map(l => {
    const p = byId(l.id);
    return `<div class="line-item">
      <div class="li-art">${p.art('c' + p.id)}</div>
      <div class="li-main">
        <div class="li-name">${p.name}</div>
        ${l.variant ? `<div class="li-variant">${l.variant}</div>` : ''}
        <div class="li-foot">
          <span class="li-price">${money(p.price * l.qty)}</span>
          <div style="display:flex;align-items:center;gap:6px">
            <div class="mini-stepper">
              <button type="button" data-dec="${l.id}" data-var="${l.variant || ''}" aria-label="قلل">−</button>
              <span>${l.qty}</span>
              <button type="button" data-inc="${l.id}" data-var="${l.variant || ''}" aria-label="زود">+</button>
            </div>
            <button class="li-remove" type="button" data-del="${l.id}" data-var="${l.variant || ''}">امسح</button>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
}

/* ---------- صفحة الأوردر ---------- */
function shipFor(gov) {
  const g = GOVERNORATES.find(x => x[0] === gov);
  if (!g) return null;
  return TIERS[g[1]];
}

function renderCheckout() {
  const gov = $('#fGov').value;
  const tier = shipFor(gov);
  const sub = cartSubtotal();
  const freeShip = sub >= FREE_SHIPPING_OVER;
  const ship = tier ? (freeShip ? 0 : tier.price) : null;

  $('#orderLines').innerHTML = cart.length
    ? cart.map(l => {
        const p = byId(l.id);
        return `<div class="order-line"><span>${p.name}${l.variant ? ` <span class="q">(${l.variant})</span>` : ''} <span class="q">عدد ${l.qty}</span></span><span>${money(p.price * l.qty)}</span></div>`;
      }).join('')
    : `<p class="note" style="margin:0 0 8px">السلة فاضية. ارجع للمنتجات واختار حاجة الأول.</p>`;

  $('#orderTotals').innerHTML = `
    <div class="sum-row"><span>الإجمالي الفرعي</span><span>${money(sub)}</span></div>
    <div class="sum-row"><span>الشحن${tier ? ` (${gov})` : ''}</span><span>${ship === null ? '—' : ship === 0 ? 'مجاني' : money(ship)}</span></div>
    <div class="sum-row total"><span>الإجمالي</span><span>${ship === null ? money(sub) : money(sub + ship)}</span></div>`;

  $('#shipNote').textContent = tier
    ? `${tier.days} · التوصيل لـ${gov}.${freeShip ? ' الشحن مجاني لأن الأوردر فوق ' + money(FREE_SHIPPING_OVER) + '.' : ''}`
    : 'اختار المحافظة عشان نحسب الشحن.';
}

/* ---------- التحقق ---------- */
function setErr(field, msg) {
  const err = $('#e' + field);
  const input = $('#f' + field);
  if (msg) {
    err.textContent = msg;
    err.classList.add('show');
    input.setAttribute('aria-invalid', 'true');
  } else {
    err.textContent = '';
    err.classList.remove('show');
    input.removeAttribute('aria-invalid');
  }
}

function normPhone(raw) {
  return raw.replace(/[\s\-()]/g, '').replace(/^\+?20/, '0');
}

function validate() {
  let ok = true;
  const name = $('#fName').value.trim();
  const phone = normPhone($('#fPhone').value);
  const gov = $('#fGov').value;
  const addr = $('#fAddr').value.trim();

  if (name.length < 3 || !/[ء-يa-zA-Z]/.test(name)) {
    setErr('Name', 'اكتب الاسم بالكامل (٣ حروف على الأقل).'); ok = false;
  } else setErr('Name', '');

  if (!/^01[0125][0-9]{8}$/.test(phone)) {
    setErr('Phone', 'رقم الموبايل مش مظبوط، راجع الـ 11 رقم.'); ok = false;
  } else setErr('Phone', '');

  if (!gov) {
    setErr('Gov', 'اختار المحافظة عشان نحسب الشحن.'); ok = false;
  } else setErr('Gov', '');

  const addrWords = addr.replace(/[0-9]/g, '').trim();
  if (addr.length < 12 || addrWords.length < 6) {
    setErr('Addr', 'العنوان ناقص. اكتب الشارع ورقم العمارة والدور وأقرب علامة.'); ok = false;
  } else setErr('Addr', '');

  return ok;
}

/* ---------- رسالة واتساب ---------- */
function orderRef() {
  const d = new Date();
  const ymd = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  return 'ISHO-' + ymd + '-' + Math.floor(1000 + Math.random() * 9000);
}

function buildMessage(ref) {
  const name = $('#fName').value.trim();
  const phone = normPhone($('#fPhone').value);
  const gov = $('#fGov').value;
  const addr = $('#fAddr').value.trim();
  const notes = $('#fNotes').value.trim();
  const tier = shipFor(gov);
  const sub = cartSubtotal();
  const ship = sub >= FREE_SHIPPING_OVER ? 0 : tier.price;

  const items = cart.map((l, i) => {
    const p = byId(l.id);
    return `${i + 1}) ${p.name}${l.variant ? ' - ' + l.variant : ''} (عدد ${l.qty}): ${money(p.price * l.qty)}`;
  }).join('\n');

  return [
    'أوردر جديد من موقع إيشو',
    'رقم الأوردر: ' + ref,
    '────────────',
    items,
    '────────────',
    'الإجمالي الفرعي: ' + money(sub),
    'الشحن (' + gov + '): ' + (ship === 0 ? 'مجاني' : money(ship)),
    'الإجمالي: ' + money(sub + ship),
    'الدفع: عند الاستلام',
    '────────────',
    'الاسم: ' + name,
    'الموبايل: ' + phone,
    'المحافظة: ' + gov,
    'العنوان: ' + addr,
    notes ? 'ملاحظات: ' + notes : 'ملاحظات: مفيش'
  ].join('\n');
}

/* ---------- التنقل ---------- */
function showView(which) {
  $('#viewHome').hidden = which !== 'home';
  $('#viewCheckout').hidden = which !== 'checkout';
  $('#viewConfirm').hidden = which !== 'confirm';
  window.scrollTo({ top: 0, behavior: 'auto' });
}

/* ---------- ربط الأحداث ---------- */
function init() {
  renderChips();
  renderGrid();
  renderDrawer();
  syncCart();

  $('#fGov').insertAdjacentHTML('beforeend',
    GOVERNORATES.map(([g]) => `<option value="${g}">${g}</option>`).join(''));

  $('#shipGrid').innerHTML = Object.entries(TIERS).map(([k, t]) => {
    const govs = GOVERNORATES.filter(g => g[1] === Number(k)).map(g => g[0]);
    const title = k === '1' ? 'القاهرة والجيزة والقليوبية' : k === '2' ? 'الإسكندرية والدلتا والقناة' : k === '3' ? 'الصعيد' : 'المحافظات البعيدة وسيناء';
    return `<div class="ship-card">
      <div><b>${title}</b><small>${govs.join('، ')} · ${t.days}</small></div>
      <span class="ship-price">${t.price} جنيه</span>
    </div>`;
  }).join('');

  const waMsg = encodeURIComponent('مرحبًا إيشو، عايز أستفسر عن منتجاتكم.');
  ['#heroWa', '#footWa'].forEach(s => $(s).href = `https://wa.me/${SHOP_PHONE}?text=${waMsg}`);

  $('#checkoutTitle').textContent = DEMO_MODE ? 'معاينة الأوردر' : 'أكد أوردرك';
  $('#checkoutLede').textContent = DEMO_MODE
    ? 'استخدم بيانات تجريبية فقط. معاينة الطلب هتظهر هنا، ومش هتتبعت لأي حد.'
    : 'املأ البيانات، والأوردر هيتحول لرسالة واتساب جاهزة على رقم المحل. الدفع كاش عند الاستلام.';
  $('#submitOrderLabel').textContent = DEMO_MODE ? 'اعرض معاينة الأوردر' : 'ابعت الأوردر على واتساب';
  $('#checkoutNote').textContent = DEMO_MODE
    ? 'نسخة تجريبية: هنعرض الرسالة هنا فقط، من غير ما تتبعت لأي حد.'
    : 'الزرار بيفتح واتساب برسالة فيها كل تفاصيل الأوردر. مفيش دفع أونلاين.';
  $('#confirmTitle').textContent = DEMO_MODE ? 'معاينة الأوردر' : 'أوردرك جاهز';
  $('#confirmLede').textContent = DEMO_MODE
    ? 'دي نسخة تجريبية. الرسالة جاهزة للمراجعة أو النسخ، لكن الأوردر لم يُرسل لأي حد.'
    : 'دوس على الزرار الأخضر عشان تبعته على واتساب المحل، أو انسخ الرسالة وابعتها بنفسك.';
  $('#confirmNote').textContent = DEMO_MODE
    ? 'نسخة تجريبية: الطلب لم يُرسل لأي حد. استخدم بيانات تجريبية فقط، فالأسعار والشحن مبدئيين.'
    : 'مفيش أوردر بيتسجل على سيرفر.';
  $('#waSend').hidden = DEMO_MODE;
  if (DEMO_MODE) $('#waSend').removeAttribute('href');
  $('#newOrder').textContent = DEMO_MODE ? 'ارجع للمتجر' : 'أوردر جديد';

  /* chips */
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    activeCat = b.dataset.cat;
    renderChips();
    renderGrid();
  });

  /* grid open */
  $('#grid').addEventListener('click', e => {
    const b = e.target.closest('[data-open]');
    if (b) openSheet(b.dataset.open);
  });

  /* sheet */
  $('#sheetBack').addEventListener('click', e => {
    if (e.target.id === 'sheetBack' || e.target.closest('#sheetClose')) return closeSheet();
    const opt = e.target.closest('[data-opt]');
    if (opt) { sheetState.variant = opt.dataset.opt; drawSheet(); return; }
    if (e.target.closest('#qPlus')) { sheetState.qty = Math.min(10, sheetState.qty + 1); drawSheet(); return; }
    if (e.target.closest('#qMinus')) { sheetState.qty = Math.max(1, sheetState.qty - 1); drawSheet(); return; }
    if (e.target.closest('#sheetAdd')) {
      addToCart(sheetState.id, sheetState.variant, sheetState.qty);
      closeSheet();
      return;
    }
  });

  /* drawer */
  const openDrawer = () => { $('#drawerBack').classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeDrawer = () => { $('#drawerBack').classList.remove('open'); document.body.style.overflow = ''; };
  $('#cartBtn').addEventListener('click', openDrawer);
  $('#drawerClose').addEventListener('click', closeDrawer);
  $('#drawerBack').addEventListener('click', e => { if (e.target.id === 'drawerBack') closeDrawer(); });

  $('#drawerBody').addEventListener('click', e => {
    const inc = e.target.closest('[data-inc]');
    const dec = e.target.closest('[data-dec]');
    const del = e.target.closest('[data-del]');
    if (inc) { const l = cart.find(x => lineKey(x.id, x.variant) === lineKey(inc.dataset.inc, inc.dataset.var)); if (l) setQty(l.id, l.variant, Math.min(10, l.qty + 1)); }
    if (dec) { const l = cart.find(x => lineKey(x.id, x.variant) === lineKey(dec.dataset.dec, dec.dataset.var)); if (l) setQty(l.id, l.variant, l.qty - 1); }
    if (del) { setQty(del.dataset.del, del.dataset.var || null, 0); toast('اتمسح من السلة'); }
  });

  $('#goCheckout').addEventListener('click', () => {
    if (!cart.length) return;
    closeDrawer();
    showView('checkout');
    renderCheckout();
  });

  $('#backToShop').addEventListener('click', e => { e.preventDefault(); showView('home'); });
  $('#newOrder').addEventListener('click', e => {
    e.preventDefault();
    if (!DEMO_MODE && cart.length) {
      if (!window.confirm('هل أرسلت الأوردر فعلًا على واتساب؟ موافقتك هتمسح محتويات السلة.')) return;
      cart = [];
      saveCart();
      syncCart();
    }
    showView('home');
  });

  /* checkout live totals */
  $('#fGov').addEventListener('change', renderCheckout);
  ['#fName', '#fPhone', '#fAddr'].forEach(s => {
    $(s).addEventListener('input', () => setErr(s.slice(2), ''));
  });

  /* submit */
  $('#submitOrder').addEventListener('click', () => {
    if (!cart.length) { toast('السلة فاضية، اختار قطعة الأول'); return; }
    if (!validate()) {
      const first = document.querySelector('.err.show');
      if (first) {
        const field = first.closest('.field');
        field.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = field.querySelector('input,select,textarea');
        if (input) input.focus({ preventScroll: true });
      }
      return;
    }
    const ref = orderRef();
    const msg = buildMessage(ref);
    $('#finalMsg').textContent = msg;
    if (DEMO_MODE) {
      $('#waSend').hidden = true;
      $('#waSend').removeAttribute('href');
    } else {
      $('#waSend').hidden = false;
      $('#waSend').href = `https://wa.me/${SHOP_PHONE}?text=${encodeURIComponent(msg)}`;
    }
    showView('confirm');
  });

  /* copy */
  $('#copyMsg').addEventListener('click', async () => {
    const text = $('#finalMsg').textContent;
    try {
      await navigator.clipboard.writeText(text);
      toast('اتنسخت');
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast('اتنسخت'); }
      catch (err) { toast('مقدرتش أنسخ، اختار النص بإيدك'); }
      ta.remove();
    }
  });

  /* keyboard */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if ($('#sheetBack').classList.contains('open')) closeSheet();
      else if ($('#drawerBack').classList.contains('open')) closeDrawer();
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
