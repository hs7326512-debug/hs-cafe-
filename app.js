/* ==========================================================================
   HS Café & Roastery — Interactive Application Script
   ========================================================================== */

const MENU_ITEMS = [
  {
    id: "m1",
    category: "espresso",
    name: "Single-Origin Pour-Over (V60)",
    desc: "Washed Ratnagiri Estate — notes of jasmine, bergamot, and white peach.",
    tag: "Signature",
    price: 280,
  },
  {
    id: "m2",
    category: "espresso",
    name: "Oat Milk Flat White",
    desc: "Double ristretto paired with velvety steamed barista oat milk.",
    tag: "Oat Included",
    price: 260,
  },
  {
    id: "m3",
    category: "espresso",
    name: "Cardamom Cortado",
    desc: "Equal parts rich espresso and micro-foam infused with green cardamom.",
    tag: "House Classic",
    price: 240,
  },
  {
    id: "m4",
    category: "espresso",
    name: "Slow-Bar Tasting Flight",
    desc: "Two seasonal filter coffees brewed side by side to compare terroir.",
    tag: "Roaster's Pick",
    price: 420,
  },
  {
    id: "m5",
    category: "cold",
    name: "Iced Ceremonial Uji Matcha",
    desc: "First-harvest Kyoto matcha whisked over crystal ice and almond-oat milk.",
    tag: "Vegan",
    price: 320,
  },
  {
    id: "m6",
    category: "cold",
    name: "18-Hour Yuzu Cold Brew",
    desc: "Clean, chocolatey cold steep lifted with bright Japanese yuzu peel.",
    tag: "Refreshing",
    price: 270,
  },
  {
    id: "m7",
    category: "cold",
    name: "Espresso Tonic",
    desc: "Chilled Ethiopian espresso layered over botanical tonic and rosemary.",
    tag: "Seasonal",
    price: 290,
  },
  {
    id: "m8",
    category: "bakery",
    name: "Cultured Butter Croissant",
    desc: "72-hour laminated pastry baked golden each morning at 07:00.",
    tag: "Fresh 07:00",
    price: 210,
  },
  {
    id: "m9",
    category: "bakery",
    name: "Roasted Pistachio Frangipane Tart",
    desc: "Crisp almond shortcrust filled with crushed Iranian pistachios and vanilla bean.",
    tag: "Vegetarian",
    price: 290,
  },
  {
    id: "m10",
    category: "bakery",
    name: "Whipped Ricotta & Fig Toast",
    desc: "Country sourdough topped with lemon-thyme ricotta, figs, and wild honey.",
    tag: "All-Day",
    price: 360,
  },
];

const CAFE_PLANS = [
  {
    id: "plan1",
    tag: "Day Pass",
    title: "Work-from-Café Pass",
    price: 490,
    unit: "/ day",
    image: "assets/hero-cafe.jpg",
    defaultVariant: "Window Desk · Single Day",
    perks: [
      "Reserved sunlit window desk with power",
      "2 handcrafted coffees or ceremonial matcha",
      "1 morning croissant or sourdough toast",
      "Dedicated high-speed fiber Wi-Fi",
    ],
  },
  {
    id: "plan2",
    tag: "Most Popular",
    featured: true,
    title: "Weekly Roast Club",
    price: 1950,
    unit: "/ month",
    image: "assets/product-beans.jpg",
    defaultVariant: "4 × 250g · Custom Grind",
    perks: [
      "Four 250g seasonal bags roasted every Tuesday",
      "Choice of Whole Bean or custom grind size",
      "Complimentary doorstep shipping all month",
      "Early access to limited micro-lots",
    ],
  },
  {
    id: "plan3",
    tag: "Membership",
    title: "Slow-Bar Tasting Circle",
    price: 1200,
    unit: "/ month",
    image: "assets/product-ceramic.jpg",
    defaultVariant: "Monthly Member Pass",
    perks: [
      "4 weekend slow-bar pour-over flights",
      "15% off all stoneware & roastery bags",
      "Priority weekend table reservations",
      "Monthly cupping session invite",
    ],
  },
];

const STORE_PRODUCTS = [
  {
    id: "p1",
    category: "beans",
    categoryLabel: "Coffee Beans",
    title: "Ratnagiri Estate — Light Roast",
    meta: "Whole Bean / Custom Grind · Jasmine, Peach, Honey",
    description:
      "Washed high-altitude Arabica from Chikmagalur. Bright floral aromatics with white peach sweetness and a silky tea-like body.",
    price: 680,
    image: "assets/product-beans.jpg",
    weights: [
      { label: "250g", delta: 0 },
      { label: "500g", delta: 540 },
    ],
    options: ["Whole Bean", "Pour-Over (V60)", "French Press", "Espresso"],
    optionLabel: "Grind Size",
  },
  {
    id: "p2",
    category: "beans",
    categoryLabel: "Coffee Beans",
    title: "HS House Espresso Blend",
    meta: "Whole Bean / Custom Grind · Dark Cocoa, Roasted Almond",
    description:
      "Medium-dark comforting blend crafted for syrupy espresso shots and creamy oat flat whites with lingering dark chocolate notes.",
    price: 620,
    image: "assets/product-espresso.jpg",
    weights: [
      { label: "250g", delta: 0 },
      { label: "500g", delta: 480 },
    ],
    options: ["Whole Bean", "Espresso", "Moka Pot", "French Press"],
    optionLabel: "Grind Size",
  },
  {
    id: "p3",
    category: "gear",
    categoryLabel: "Brew Gear",
    title: "Speckled Stoneware Mug & Dripper",
    meta: "Hand-thrown Ceramic Set · 280ml + V02 Dripper",
    description:
      "Wheel-thrown matte speckled stoneware glazed in pale ivory. Includes thermal-retaining V02 ribbed dripper and tasting mug.",
    price: 1450,
    image: "assets/product-ceramic.jpg",
    weights: [{ label: "Standard Set", delta: 0 }],
    options: ["Standard Box", "Gift Wrapped"],
    optionLabel: "Packaging",
  },
  {
    id: "p4",
    category: "pantry",
    categoryLabel: "Matcha & Cold Brew",
    title: "Amber Cold Brew Concentrate",
    meta: "500ml Glass Bottle · Yields 6 Iced Servings",
    description:
      "18-hour slow cold steep bottled fresh in reusable UV-amber glass. Dilute 1:1 with chilled water, tonic, or oat milk.",
    price: 540,
    image: "assets/product-brew.jpg",
    weights: [
      { label: "500ml", delta: 0 },
      { label: "1 Litre", delta: 420 },
    ],
    options: ["Classic Smooth", "Yuzu Infused"],
    optionLabel: "Flavor",
  },
  {
    id: "p5",
    category: "pantry",
    categoryLabel: "Matcha & Cold Brew",
    title: "Kyoto Uji Matcha Tin (30g)",
    meta: "Ceremonial Grade · Stone-Milled First Harvest",
    description:
      "Vibrant shade-grown spring harvest from Uji, Kyoto. Sweet umami with zero bitterness — ideal for lattes or usucha.",
    price: 890,
    image: "assets/gallery-drinks.jpg",
    weights: [
      { label: "30g Tin", delta: 0 },
      { label: "60g Refill", delta: 740 },
    ],
    options: ["Standard Tin", "With Bamboo Scoop"],
    optionLabel: "Edition",
  },
  {
    id: "p6",
    category: "gear",
    categoryLabel: "Brew Gear",
    title: "Morning Ritual Gift Box",
    meta: "250g Beans + Pastry Voucher + Ceramic Cup",
    description:
      "Our signature minimalist gift hamper tucked in linen-textured Kraft packaging with a handwritten tasting card.",
    price: 1850,
    image: "assets/gallery-bakery.jpg",
    weights: [{ label: "Gift Hamper", delta: 0 }],
    options: ["Light Roast + Cup", "Espresso + Cup"],
    optionLabel: "Roast Pairing",
  },
];

const BREW_METHODS = {
  v60: {
    title: "V60 Pour-Over",
    subtitle: "Clean, aromatic & tea-like clarity",
    dose: "15g (Med-Fine)",
    water: "250ml",
    temp: "93°C",
    ratio: "1 : 16.5",
    seconds: 150,
    steps: [
      "Rinse paper filter with hot water and add 15g medium-fine coffee.",
      "Pour 45ml water gently to saturate grounds and let bloom for 35 seconds.",
      "Pour in slow concentric spirals up to 150ml by 01:15.",
      "Top up to 250ml by 01:45 and allow a calm drawdown until 02:30.",
    ],
    phases: [
      { from: 0, cue: "Bloom — pour 45ml gently and swirl." },
      { from: 35, cue: "First pour — spiral steadily up to 150ml." },
      { from: 75, cue: "Final pour — bring total water to 250ml." },
      { from: 110, cue: "Drawdown — let the bed flatten cleanly." },
    ],
  },
  french: {
    title: "French Press",
    subtitle: "Full-bodied, rich & forgiving",
    dose: "20g (Coarse)",
    water: "300ml",
    temp: "95°C",
    ratio: "1 : 15",
    seconds: 240,
    steps: [
      "Add 20g coarse ground coffee to a pre-warmed carafe.",
      "Pour 300ml hot water evenly and stir once gently at 00:30.",
      "Place lid on top (do not plunge yet) and steep quietly until 03:45.",
      "Press the plunger slowly down and serve immediately.",
    ],
    phases: [
      { from: 0, cue: "Saturate all 20g coarse grounds with 300ml water." },
      { from: 30, cue: "Give one gentle stir, then rest the lid on top." },
      { from: 120, cue: "Steeping — let aromatics settle naturally." },
      { from: 220, cue: "Press plunger slowly and pour into warm cups." },
    ],
  },
  matcha: {
    title: "Iced Ceremonial Matcha",
    subtitle: "Velvety umami over crystal ice",
    dose: "3g Matcha",
    water: "40ml + 140ml Milk",
    temp: "78°C",
    ratio: "Whisk + Layer",
    seconds: 90,
    steps: [
      "Sift 3g Uji matcha into a chawan bowl to remove any clumps.",
      "Add 40ml warm water (78°C) and whisk briskly in a W-motion for 30 seconds.",
      "Fill a glass with large clear ice cubes and 140ml chilled oat milk.",
      "Pour bright green micro-foamed matcha slowly over the milk.",
    ],
    phases: [
      { from: 0, cue: "Sift 3g matcha and add 40ml water at 78°C." },
      { from: 20, cue: "Whisk briskly in a W-motion until micro-foam forms." },
      { from: 60, cue: "Pour gently over iced oat milk and enjoy." },
    ],
  },
};

const GALLERY_ITEMS = [
  { src: "assets/hero-cafe.jpg", caption: "Morning light at the HS slow bar" },
  { src: "assets/gallery-drinks.jpg", caption: "Iced ceremonial matcha & oat latte" },
  { src: "assets/gallery-bakery.jpg", caption: "Fresh laminated pastries & pistachio tart" },
  { src: "assets/product-beans.jpg", caption: "Small-batch seasonal single-origin roasts" },
  { src: "assets/product-ceramic.jpg", caption: "Studio stoneware mug & pour-over dripper" },
];

const EVENTS_DATA = [
  {
    id: "ev1",
    date: "Sat, Dec 19 · 11:00 AM",
    title: "Latte Art Pouring Workshop",
    meta: "90 mins · Hands-on micro-foam & rosetta basics · 6 seats left",
    price: 750,
    image: "assets/gallery-drinks.jpg",
  },
  {
    id: "ev2",
    date: "Sun, Dec 20 · 04:00 PM",
    title: "Single-Origin Cupping Flight",
    meta: "60 mins · Taste 5 micro-lots from Chikmagalur & Ethiopia · 8 seats left",
    price: 500,
    image: "assets/product-beans.jpg",
  },
  {
    id: "ev3",
    date: "Fri, Dec 25 · 07:00 PM",
    title: "Acoustic Vinyl & Slow Pour",
    meta: "2 hours · Warm lo-fi records & complimentary filter pour · 10 spots",
    price: 0,
    image: "assets/hero-cafe.jpg",
  },
];

const DEFAULT_REVIEWS = [
  {
    stars: 5,
    quote:
      "“The Ratnagiri V60 has the cleanest jasmine finish I’ve tasted in Bengaluru, and the Work-from-Café pass is my favorite Friday ritual.”",
    author: "Meera Nair · Architect & Regular",
  },
  {
    stars: 5,
    quote:
      "“Ordered the House Espresso Blend ground for my home espresso machine — arrived two days after roasting with unbelievable crema.”",
    author: "Kabir Malhotra · Home Barista",
  },
  {
    stars: 5,
    quote:
      "“Calmest interior in Indiranagar. The pistachio tart and iced ceremonial matcha are unbeatable.”",
    author: "Tanya Deshmukh · Food Writer",
  },
];

const I18N = {
  en: {
    navMenu: "Menu",
    navPlans: "Plans",
    navStore: "Store",
    navEvents: "Events",
    navGift: "Gift Card",
    navReserve: "Reserve",
    heroEyebrow: "Specialty Coffee · Small-Batch Roastery",
    heroTitle: "Quiet mornings,<br /><em>intentional</em> coffee.",
    heroLead:
      "A calm space for single-origin pour-overs, ceremonial Uji matcha, and warm laminated pastries. Dine in with us or bring our seasonal roasts home.",
    heroBtnMenu: "Explore Menu",
    heroBtnStore: "Shop Roastery",
  },
  hi: {
    navMenu: "मेनू / Menu",
    navPlans: "प्लान्स",
    navStore: "स्टोर",
    navEvents: "इवेंट्स",
    navGift: "गिफ्ट कार्ड",
    navReserve: "बुक टेबल",
    heroEyebrow: "स्पेशलिटी कॉफी · स्मॉल-बैच रोस्टरी",
    heroTitle: "Sukoon bhari subah,<br /><em>intentional</em> coffee.",
    heroLead:
      "Single-origin pour-over, Uji matcha aur fresh pastries ke liye ek shaant jagah. Café me baith kar enjoy karein ya beans ghar le jayein.",
    heroBtnMenu: "Menu Dekhein",
    heroBtnStore: "Roastery Store",
  },
};

const FREE_SHIPPING_THRESHOLD = 1500;
const SHIPPING_FEE = 90;
const STORAGE_KEYS = {
  cart: "hs_cart_v1",
  theme: "hs_theme_v1",
  lang: "hs_lang_v1",
  orders: "hs_orders_v1",
  bookings: "hs_bookings_v1",
  stamps: "hs_stamps_v1",
  reviews: "hs_reviews_v1",
  customMenu: "hs_custom_menu_v1",
  customProducts: "hs_custom_products_v1",
  analytics: "hs_analytics_v1",
  whatsapp: "hs_cafe_whatsapp_v1",
  webhook: "hs_notify_webhook_v1",
  upi: "hs_cafe_upi_v1",
};

const state = {
  menuCategory: "all",
  storeCategory: "all",
  storeSearch: "",
  storeSort: "featured",
  brewMethod: "v60",
  timerRemaining: BREW_METHODS.v60.seconds,
  timerRunning: false,
  timerInterval: null,
  cart: loadJSON(STORAGE_KEYS.cart, []),
  orders: loadJSON(STORAGE_KEYS.orders, []),
  bookings: loadJSON(STORAGE_KEYS.bookings, []),
  reviews: loadJSON(STORAGE_KEYS.reviews, DEFAULT_REVIEWS),
  customMenu: loadJSON(STORAGE_KEYS.customMenu, []),
  customProducts: loadJSON(STORAGE_KEYS.customProducts, []),
  stamps: Number(loadJSON(STORAGE_KEYS.stamps, 0)) || 0,
  loyaltyRedeemed: false,
  historyTab: "orders",
  promoApplied: false,
  lightboxIndex: 0,
  qvProductId: null,
  qvWeightIdx: 0,
  qvOptionIdx: 0,
  menuModalId: null,
  menuTempIdx: 0,
  menuMilkIdx: 0,
  quiz: { brew: "pourover", flavor: "floral", temp: "hot" },
  giftAmount: 1000,
  paymentMethod: "UPI / QR",
  reviewStars: 5,
  lang: loadJSON(STORAGE_KEYS.lang, "en"),
  tableNumber: null,
  lastOrder: null,
  lastPdfUrl: null,
  trackerTimer: null,
  audioCtx: null,
  audioGain: null,
  audioEcho: null,
  chordTimer: null,
  melodyTimer: null,
  chordIdx: 0,
  melodyIdx: 0,
  soundPlaying: false,
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues cleanly
  }
}

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function getAllMenuItems() {
  return [...MENU_ITEMS, ...state.customMenu];
}

function getAllStoreProducts() {
  return [...STORE_PRODUCTS, ...state.customProducts];
}

function findCatalogItem(id) {
  return (
    getAllStoreProducts().find((p) => p.id === id) ||
    CAFE_PLANS.find((pl) => pl.id === id) ||
    EVENTS_DATA.find((ev) => ev.id === id)
  );
}

/* Language Switcher (EN / Hinglish)
   -------------------------------------------------------------------------- */
function applyLanguage(lang) {
  state.lang = lang === "hi" ? "hi" : "en";
  saveJSON(STORAGE_KEYS.lang, state.lang);
  const dict = I18N[state.lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.innerHTML = dict[key];
  });
  const btn = document.getElementById("lang-toggle-btn");
  if (btn) {
    btn.textContent = state.lang === "hi" ? "HI" : "EN";
    btn.classList.toggle("is-hi", state.lang === "hi");
  }
}

/* Theme Handling
   -------------------------------------------------------------------------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  saveJSON(STORAGE_KEYS.theme, theme);
}

function initTheme() {
  const saved = loadJSON(STORAGE_KEYS.theme, "light");
  applyTheme(saved === "dark" ? "dark" : "light");
}

/* Menu Rendering
   -------------------------------------------------------------------------- */
function renderMenu() {
  const menuGrid = document.getElementById("menu-grid");
  const allMenu = getAllMenuItems();
  const filtered =
    state.menuCategory === "all"
      ? allMenu
      : allMenu.filter((item) => item.category === state.menuCategory);

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-item">
        <div>
          <div class="menu-item-title-row">
            <h3 class="menu-item-name">${item.name}</h3>
            <span class="menu-tag">${item.tag}</span>
          </div>
          <p class="menu-item-desc">${item.desc}</p>
        </div>
        <div class="menu-item-right">
          <span class="menu-item-price">${formatINR(item.price)}</span>
          <button type="button" class="btn btn-outline menu-order-btn" data-menu-order="${item.id}">
            Order
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

/* Café Plans Rendering
   -------------------------------------------------------------------------- */
function renderPlans() {
  const plansGrid = document.getElementById("plans-grid");
  plansGrid.innerHTML = CAFE_PLANS.map(
    (plan) => `
      <article class="plan-card ${plan.featured ? "plan-featured" : ""}">
        <span class="plan-tag">${plan.tag}</span>
        <h3 class="plan-title">${plan.title}</h3>
        <div class="plan-price">${formatINR(plan.price)} <span>${plan.unit}</span></div>
        <ul class="plan-perks">
          ${plan.perks.map((perk) => `<li>${perk}</li>`).join("")}
        </ul>
        <button type="button" class="btn ${plan.featured ? "btn-primary" : "btn-outline"} btn-full" data-add-plan="${plan.id}">
          Add to Bag
        </button>
      </article>
    `
  ).join("");
}

/* Store Filtering, Sorting & Rendering
   -------------------------------------------------------------------------- */
function getFilteredProducts() {
  const query = state.storeSearch.trim().toLowerCase();
  const list = getAllStoreProducts().filter((product) => {
    const matchesCat =
      state.storeCategory === "all" || product.category === state.storeCategory;
    const matchesQuery =
      !query ||
      product.title.toLowerCase().includes(query) ||
      product.meta.toLowerCase().includes(query) ||
      product.categoryLabel.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (state.storeSort === "price-asc") {
    return [...list].sort((a, b) => a.price - b.price);
  }
  if (state.storeSort === "price-desc") {
    return [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderStore() {
  const productGrid = document.getElementById("product-grid");
  const products = getFilteredProducts();

  if (products.length === 0) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <p>No roastery items match your current filter. Try clearing your search.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card">
        <div class="product-media" data-qv-id="${product.id}" role="button" tabindex="0" aria-label="View options for ${product.title}">
          <img src="${product.image}" alt="${product.title}" loading="lazy" />
          <span class="product-category-pill">${product.categoryLabel}</span>
        </div>
        <div class="product-body">
          <h3 class="product-title">${product.title}</h3>
          <p class="product-meta">${product.meta}</p>
          <div class="product-footer">
            <span class="product-price">${formatINR(product.price)}</span>
            <div class="product-actions">
              <button type="button" class="btn btn-outline btn-ghost-sm" data-qv-id="${product.id}">
                Options
              </button>
              <button type="button" class="btn btn-primary btn-add" data-add-id="${product.id}">
                Add
              </button>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  attach3DTilt(productGrid.querySelectorAll(".product-card"), 6.5);
}

/* Quick-View & Variant Modal
   -------------------------------------------------------------------------- */
function openQuickView(productId) {
  const product = getAllStoreProducts().find((p) => p.id === productId);
  if (!product) return;

  state.qvProductId = productId;
  state.qvWeightIdx = 0;
  state.qvOptionIdx = 0;

  document.getElementById("qv-img").src = product.image;
  document.getElementById("qv-img").alt = product.title;
  document.getElementById("qv-category").textContent = product.categoryLabel;
  document.getElementById("qv-title").textContent = product.title;
  document.getElementById("qv-desc").textContent = product.description;

  renderQuickViewOptions();
  document.getElementById("product-modal").hidden = false;
}

function renderQuickViewOptions() {
  const product = getAllStoreProducts().find((p) => p.id === state.qvProductId);
  if (!product) return;

  const weightObj = product.weights[state.qvWeightIdx] || product.weights[0];
  const finalPrice = product.price + (weightObj ? weightObj.delta : 0);
  document.getElementById("qv-price").textContent = formatINR(finalPrice);

  const weightsHTML =
    product.weights.length > 1
      ? `
      <div class="variant-group">
        <span class="variant-label">Size / Weight</span>
        <div class="variant-chips">
          ${product.weights
            .map(
              (w, idx) => `
            <button type="button" class="variant-chip ${idx === state.qvWeightIdx ? "active" : ""}" data-qv-weight="${idx}">
              ${w.label}${w.delta > 0 ? ` (+${formatINR(w.delta)})` : ""}
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `
      : "";

  const optionsHTML = `
    <div class="variant-group">
      <span class="variant-label">${product.optionLabel}</span>
      <div class="variant-chips">
        ${product.options
          .map(
            (opt, idx) => `
          <button type="button" class="variant-chip ${idx === state.qvOptionIdx ? "active" : ""}" data-qv-opt="${idx}">
            ${opt}
          </button>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  document.getElementById("qv-options").innerHTML = weightsHTML + optionsHTML;
}

function closeQuickView() {
  document.getElementById("product-modal").hidden = true;
}

/* Brew Guide & Live Timer
   -------------------------------------------------------------------------- */
function renderBrewGuide() {
  const method = BREW_METHODS[state.brewMethod];
  const card = document.getElementById("brew-recipe-card");

  card.innerHTML = `
    <h3>${method.title}</h3>
    <p class="qv-desc">${method.subtitle}</p>
    <div class="brew-specs">
      <div><span>Dose</span><strong>${method.dose}</strong></div>
      <div><span>Water</span><strong>${method.water}</strong></div>
      <div><span>Temp</span><strong>${method.temp}</strong></div>
      <div><span>Ratio</span><strong>${method.ratio}</strong></div>
    </div>
    <ol class="brew-steps">
      ${method.steps.map((step) => `<li>${step}</li>`).join("")}
    </ol>
  `;
}

function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function updateTimerUI() {
  const method = BREW_METHODS[state.brewMethod];
  const display = document.getElementById("timer-display");
  const cueEl = document.getElementById("timer-cue");
  const fill = document.getElementById("timer-progress-fill");
  const startBtn = document.getElementById("timer-start-btn");

  display.textContent = formatTime(state.timerRemaining);
  const elapsed = method.seconds - state.timerRemaining;
  const pct = Math.min(100, Math.round((elapsed / method.seconds) * 100));
  fill.style.width = `${pct}%`;

  const stage = document.getElementById("timer-3d-stage");
  if (stage) {
    stage.classList.toggle("is-running", state.timerRunning);
  }

  if (state.timerRemaining === 0) {
    cueEl.textContent = "Brew complete — swirl gently and enjoy your cup.";
    startBtn.textContent = "Start Timer";
  } else if (!state.timerRunning && elapsed === 0) {
    cueEl.textContent = "Ready — press Start Timer as your first drop hits.";
    startBtn.textContent = "Start Timer";
  } else {
    const activePhase = [...method.phases]
      .reverse()
      .find((phase) => elapsed >= phase.from);
    cueEl.textContent = activePhase ? activePhase.cue : method.phases[0].cue;
    startBtn.textContent = state.timerRunning ? "Pause" : "Resume";
  }
}

function stopBrewTimer() {
  clearInterval(state.timerInterval);
  state.timerInterval = null;
  state.timerRunning = false;
}

function resetBrewTimer() {
  stopBrewTimer();
  state.timerRemaining = BREW_METHODS[state.brewMethod].seconds;
  updateTimerUI();
}

function toggleBrewTimer() {
  if (state.timerRunning) {
    stopBrewTimer();
    updateTimerUI();
    return;
  }

  if (state.timerRemaining <= 0) {
    state.timerRemaining = BREW_METHODS[state.brewMethod].seconds;
  }

  state.timerRunning = true;
  updateTimerUI();
  state.timerInterval = setInterval(() => {
    state.timerRemaining -= 1;
    if (state.timerRemaining <= 0) {
      state.timerRemaining = 0;
      stopBrewTimer();
      showToast(`${BREW_METHODS[state.brewMethod].title} brew timer complete!`);
    }
    updateTimerUI();
  }, 1000);
}

/* Cart Logic & Drawer UI
   -------------------------------------------------------------------------- */
function trackAnalytics(eventType, itemTitle = null) {
  const data = loadJSON(STORAGE_KEYS.analytics, {
    views: 0,
    cartAdds: 0,
    items: {},
  });
  if (eventType === "view") {
    data.views += 1;
  } else if (eventType === "cart") {
    data.cartAdds += 1;
    if (itemTitle) {
      data.items[itemTitle] = (data.items[itemTitle] || 0) + 1;
    }
  }
  saveJSON(STORAGE_KEYS.analytics, data);
}

function addCustomCartEntry(entryData) {
  const existing = state.cart.find((entry) => (entry.key || entry.id) === entryData.key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...entryData, qty: 1 });
  }

  trackAnalytics("cart", entryData.title);
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
  showToast(`Added "${entryData.title}" to your bag`);
}

function addToCart(catalogId, variantLabel = null, unitPrice = null) {
  const item = findCatalogItem(catalogId);
  if (!item) return;

  const resolvedVariant =
    variantLabel ||
    item.defaultVariant ||
    `${item.weights[0].label} · ${item.options[0]}`;
  const resolvedPrice = unitPrice !== null ? unitPrice : item.price;

  addCustomCartEntry({
    key: `${catalogId}::${resolvedVariant}`,
    id: catalogId,
    title: item.title,
    image: item.image,
    variant: resolvedVariant,
    unitPrice: resolvedPrice,
  });
}

function updateCartQty(cartKey, delta) {
  const entry = state.cart.find((item) => (item.key || item.id) === cartKey);
  if (!entry) return;

  entry.qty += delta;
  if (entry.qty <= 0) {
    state.cart = state.cart.filter((item) => (item.key || item.id) !== cartKey);
  }

  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
}

function removeFromCart(cartKey) {
  state.cart = state.cart.filter((item) => (item.key || item.id) !== cartKey);
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
}

function calculateCartTotals() {
  const subtotal = state.cart.reduce((sum, entry) => {
    const fallback = findCatalogItem(entry.id);
    const price =
      typeof entry.unitPrice === "number"
        ? entry.unitPrice
        : fallback
        ? fallback.price
        : 0;
    return sum + price * entry.qty;
  }, 0);

  const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
  const loyaltyDiscount =
    state.loyaltyRedeemed && state.stamps >= 5 && subtotal > 0
      ? Math.min(250, Math.max(0, subtotal - discount))
      : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount - loyaltyDiscount);
  const shipping =
    subtotal === 0 || state.tableNumber || subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : SHIPPING_FEE;
  const total = discountedSubtotal + shipping;

  return { subtotal, discount, loyaltyDiscount, discountedSubtotal, shipping, total };
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, entry) => sum + entry.qty, 0);
  document.getElementById("cart-count").textContent = String(totalCount);

  const cartBody = document.getElementById("cart-body");
  const cartFooter = document.getElementById("cart-footer");
  const shippingText = document.getElementById("shipping-text");
  const shippingFill = document.getElementById("shipping-fill");
  const loyaltyText = document.getElementById("loyalty-cart-text");
  const loyaltyRedeemBtn = document.getElementById("loyalty-redeem-btn");

  const { subtotal, discount, loyaltyDiscount, shipping, total } = calculateCartTotals();

  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  shippingFill.style.width = `${progress}%`;

  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    shippingText.textContent = "Complimentary shipping unlocked.";
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
    shippingText.textContent = `Add ${formatINR(remaining)} more for complimentary shipping.`;
  }

  loyaltyText.textContent =
    state.stamps >= 5
      ? "HS Stamps: 5 / 5 — Free Coffee Ready!"
      : `HS Stamps: ${state.stamps} / 5`;

  if (state.stamps >= 5 && subtotal > 0) {
    loyaltyRedeemBtn.hidden = false;
    loyaltyRedeemBtn.textContent = state.loyaltyRedeemed
      ? "Remove Reward"
      : "Redeem Free Coffee (-₹250)";
  } else {
    loyaltyRedeemBtn.hidden = true;
  }

  if (state.cart.length === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty">
        <p>Your bag is currently empty.</p>
        <p>Explore our seasonal beans, menu pickups, gift cards, or café passes to begin.</p>
      </div>
    `;
    cartFooter.hidden = true;
    return;
  }

  cartFooter.hidden = false;
  cartBody.innerHTML = state.cart
    .map((entry) => {
      const fallback = findCatalogItem(entry.id);
      const title = entry.title || (fallback ? fallback.title : "HS Item");
      const image = entry.image || (fallback ? fallback.image : "assets/hero-cafe.jpg");
      const cartKey = entry.key || entry.id;
      const unitPrice =
        typeof entry.unitPrice === "number"
          ? entry.unitPrice
          : fallback
          ? fallback.price
          : 0;
      const variantText = entry.variant ? `${entry.variant} · ` : "";
      return `
        <div class="cart-item">
          <img src="${image}" alt="${title}" />
          <div>
            <div class="cart-item-top">
              <span class="cart-item-title">${title}</span>
              <button type="button" class="cart-remove" data-remove-key="${cartKey}">Remove</button>
            </div>
            <p class="cart-item-meta">${variantText}${formatINR(unitPrice)} each</p>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" data-qty-key="${cartKey}" data-delta="-1" aria-label="Decrease quantity">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-qty-key="${cartKey}" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <strong>${formatINR(unitPrice * entry.qty)}</strong>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  document.getElementById("cart-subtotal").textContent = formatINR(subtotal);
  document.getElementById("cart-shipping").textContent =
    shipping === 0 ? "Free" : formatINR(shipping);
  document.getElementById("cart-total").textContent = formatINR(total);

  const discountRow = document.getElementById("discount-row");
  if (state.promoApplied && discount > 0) {
    discountRow.hidden = false;
    document.getElementById("cart-discount").textContent = `-${formatINR(discount)}`;
  } else {
    discountRow.hidden = true;
  }

  const loyaltyRow = document.getElementById("loyalty-discount-row");
  if (loyaltyDiscount > 0) {
    loyaltyRow.hidden = false;
    document.getElementById("cart-loyalty-discount").textContent = `-${formatINR(loyaltyDiscount)}`;
  } else {
    loyaltyRow.hidden = true;
  }
}

function openCartDrawer() {
  document.getElementById("cart-backdrop").hidden = false;
  document.getElementById("cart-drawer").hidden = false;
  document.getElementById("open-cart-btn").setAttribute("aria-expanded", "true");
  document.getElementById("close-cart-btn").focus();
}

function closeCartDrawer() {
  document.getElementById("cart-backdrop").hidden = true;
  document.getElementById("cart-drawer").hidden = true;
  document.getElementById("open-cart-btn").setAttribute("aria-expanded", "false");
}

/* History Modal (Orders, Bookings & Loyalty)
   -------------------------------------------------------------------------- */
function renderHistory() {
  const container = document.getElementById("history-list");
  const clearBtn = document.getElementById("clear-history-btn");

  if (state.historyTab === "loyalty") {
    clearBtn.hidden = true;
    const slots = Array.from({ length: 5 }, (_, idx) => {
      const filled = idx < state.stamps;
      return `<div class="stamp-slot ${filled ? "filled" : ""}">${filled ? "☕" : idx + 1}</div>`;
    }).join("");
    container.innerHTML = `
      <div class="loyalty-stamp-card">
        <div class="history-card-top">
          <span>HS Regulars Loyalty Card</span>
          <span>${state.stamps} / 5 Stamps</span>
        </div>
        <p>Collect 1 stamp with every checkout order. At 5 stamps, redeem ₹250 off (1 free specialty coffee) directly inside your Bag.</p>
        <div class="stamp-grid">${slots}</div>
        <p>${
          state.stamps >= 5
            ? "Reward unlocked! Open your Cart to apply -₹250."
            : `${5 - state.stamps} more order${5 - state.stamps > 1 ? "s" : ""} to unlock a free coffee.`
        }</p>
      </div>
    `;
    return;
  }

  clearBtn.hidden = false;
  if (state.historyTab === "orders") {
    if (state.orders.length === 0) {
      container.innerHTML = `<div class="empty-state"><p>No store orders placed yet.</p></div>`;
      return;
    }
    container.innerHTML = state.orders
      .map(
        (order) => `
        <div class="history-card">
          <div class="history-card-top">
            <span>${order.id} · ${order.name}</span>
            <span>${formatINR(order.total)}</span>
          </div>
          <div class="history-card-top" style="margin-bottom:0; font-weight:400;">
            <p>${order.summary} · ${order.payment || "UPI / QR"} · <strong>${order.status || "Confirmed"}</strong> · ${order.date}</p>
            <div class="product-actions">
              <button type="button" class="btn btn-outline btn-ghost-sm" data-history-pdf="${state.orders.indexOf(order)}">PDF</button>
              <button type="button" class="btn btn-primary btn-ghost-sm" data-history-send="${state.orders.indexOf(order)}">PDF Send</button>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  } else {
    if (state.bookings.length === 0) {
      container.innerHTML = `<div class="empty-state"><p>No table reservations saved yet.</p></div>`;
      return;
    }
    container.innerHTML = state.bookings
      .map(
        (b) => `
        <div class="history-card">
          <div class="history-card-top">
            <span>${b.date} · ${b.time}</span>
            <span>${b.guests} Guests</span>
          </div>
          <p>${b.name} · ${b.seating} (${b.contact})</p>
        </div>
      `
      )
      .join("");
  }
}

/* Menu Pickup Customizer Modal
   -------------------------------------------------------------------------- */
const DRINK_TEMPS = ["Hot", "Iced"];
const DRINK_MILKS = [
  { label: "Regular / Black", delta: 0 },
  { label: "Barista Oat Milk", delta: 40 },
  { label: "Almond Milk", delta: 40 },
];
const BAKERY_SERVINGS = ["Warmed at Pickup", "Room Temperature"];

function openMenuModal(menuId) {
  const item = getAllMenuItems().find((m) => m.id === menuId);
  if (!item) return;

  state.menuModalId = menuId;
  state.menuTempIdx = 0;
  state.menuMilkIdx = 0;

  document.getElementById("menu-modal-title").textContent = item.name;
  document.getElementById("menu-modal-desc").textContent = item.desc;
  renderMenuModalOptions();
  document.getElementById("menu-modal").hidden = false;
}

function renderMenuModalOptions() {
  const item = getAllMenuItems().find((m) => m.id === state.menuModalId);
  if (!item) return;

  const isBakery = item.category === "bakery";
  const optionsEl = document.getElementById("menu-modal-options");
  const priceEl = document.getElementById("menu-modal-price");

  if (isBakery) {
    priceEl.textContent = formatINR(item.price);
    optionsEl.innerHTML = `
      <div class="variant-group">
        <span class="variant-label">Preparation</span>
        <div class="variant-chips">
          ${BAKERY_SERVINGS.map(
            (s, idx) => `
            <button type="button" class="variant-chip ${idx === state.menuTempIdx ? "active" : ""}" data-menu-temp="${idx}">
              ${s}
            </button>
          `
          ).join("")}
        </div>
      </div>
    `;
  } else {
    const milk = DRINK_MILKS[state.menuMilkIdx] || DRINK_MILKS[0];
    priceEl.textContent = formatINR(item.price + milk.delta);
    optionsEl.innerHTML = `
      <div class="variant-group">
        <span class="variant-label">Serving Style</span>
        <div class="variant-chips">
          ${DRINK_TEMPS.map(
            (t, idx) => `
            <button type="button" class="variant-chip ${idx === state.menuTempIdx ? "active" : ""}" data-menu-temp="${idx}">
              ${t}
            </button>
          `
          ).join("")}
        </div>
      </div>
      <div class="variant-group">
        <span class="variant-label">Milk Preference</span>
        <div class="variant-chips">
          ${DRINK_MILKS.map(
            (m, idx) => `
            <button type="button" class="variant-chip ${idx === state.menuMilkIdx ? "active" : ""}" data-menu-milk="${idx}">
              ${m.label}${m.delta > 0 ? ` (+${formatINR(m.delta)})` : ""}
            </button>
          `
          ).join("")}
        </div>
      </div>
    `;
  }
}

function closeMenuModal() {
  document.getElementById("menu-modal").hidden = true;
}

/* Roast Finder Quiz
   -------------------------------------------------------------------------- */
function getQuizRecommendation() {
  const { brew, flavor, temp } = state.quiz;

  if (flavor === "matcha") {
    return {
      productId: "p5",
      badge: "Tea Pairing",
      title: "Kyoto Uji Matcha Tin (30g)",
      reason:
        "Vibrant first-harvest umami that shines cleanly in both warm usucha bowls and iced oat lattes.",
      drink: temp === "iced" ? "Iced Ceremonial Uji Matcha" : "Warm Matcha Oat Latte",
    };
  }

  if (brew === "ready" && temp === "iced") {
    return {
      productId: "p4",
      badge: "Ready to Pour",
      title: "Amber Cold Brew Concentrate",
      reason:
        "Zero gear required — pour straight over ice with water, oat milk, or botanical tonic in 10 seconds.",
      drink: "18-Hour Yuzu Cold Brew",
    };
  }

  if (brew === "espresso" || flavor === "cocoa") {
    return {
      productId: "p2",
      badge: "Bold & Velvety",
      title: "HS House Espresso Blend",
      reason:
        "Medium-dark profile bursting with roasted almond and dark cocoa — built for rich crema and milk drinks.",
      drink: temp === "iced" ? "Iced Oat Flat White" : "Cardamom Cortado",
    };
  }

  return {
    productId: "p1",
    badge: "Filter Favorite",
    title: "Ratnagiri Estate — Light Roast",
    reason:
      "Delicate jasmine aromatics, white peach sweetness, and clean honey finish tailored for manual pour-overs.",
    drink: temp === "iced" ? "Espresso Tonic" : "Single-Origin Pour-Over (V60)",
  };
}

function renderQuizResult() {
  const rec = getQuizRecommendation();
  const product = getAllStoreProducts().find((p) => p.id === rec.productId) || STORE_PRODUCTS[0];
  const el = document.getElementById("quiz-result");
  if (!el || !product) return;

  el.innerHTML = `
    <span class="plan-tag">${rec.badge}</span>
    <h3>${rec.title}</h3>
    <p>${rec.reason}</p>
    <div class="quiz-pairing-meta">
      <span><strong>In-Café Drink Match:</strong> ${rec.drink}</span>
      <span><strong>Store Price:</strong> ${formatINR(product.price)}</span>
    </div>
    <button type="button" class="btn btn-primary btn-full" data-add-id="${product.id}">
      Add Recommended Bag to Cart
    </button>
  `;
}

/* Digital Gift Card Preview
   -------------------------------------------------------------------------- */
function updateGiftPreview() {
  const toVal = document.getElementById("gift-to").value.trim() || "Aarav";
  const noteVal =
    document.getElementById("gift-note").value.trim() ||
    "Quiet mornings & good coffee on me.";

  document.getElementById("gift-preview-amount").textContent = formatINR(state.giftAmount);
  document.getElementById("gift-preview-to").textContent = toVal;
  document.getElementById("gift-preview-note").textContent = `“${noteVal}”`;
}

/* Peaceful Lo-Fi Café Background Music (Pure Web Audio Piano + Reverb)
   -------------------------------------------------------------------------- */
const CAFE_CHORDS = [
  [130.81, 246.94, 293.66, 329.63, 392.0], // Cmaj9
  [110.0, 220.0, 246.94, 261.63, 329.63],  // Am9
  [174.61, 220.0, 261.63, 329.63, 392.0],  // Fmaj9
  [196.0, 246.94, 293.66, 329.63, 440.0],  // G6
];

const CAFE_MELODY = [
  523.25, 493.88, 392.0, null,
  440.0, 523.25, 587.33, null,
  659.25, 587.33, 523.25, null,
  440.0, 392.0, 329.63, null,
];

function playPianoNote(ctx, dryDest, wetDest, freq, startOffset, duration, peakGain) {
  const start = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const noteFilter = ctx.createBiquadFilter();
  const noteGain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, start);

  harmonic.type = "triangle";
  harmonic.frequency.setValueAtTime(freq * 2, start);

  const harmGain = ctx.createGain();
  harmGain.gain.value = 0.14;

  noteFilter.type = "lowpass";
  noteFilter.frequency.setValueAtTime(1750, start);
  noteFilter.frequency.exponentialRampToValueAtTime(680, start + duration);

  noteGain.gain.setValueAtTime(0.0001, start);
  noteGain.gain.linearRampToValueAtTime(peakGain, start + 0.045);
  noteGain.gain.exponentialRampToValueAtTime(0.0006, start + duration);

  osc.connect(noteFilter);
  harmonic.connect(harmGain);
  harmGain.connect(noteFilter);
  noteFilter.connect(noteGain);

  noteGain.connect(dryDest);
  if (wetDest) noteGain.connect(wetDest);

  osc.start(start);
  harmonic.start(start);
  osc.stop(start + duration + 0.05);
  harmonic.stop(start + duration + 0.05);
}

function playSoftChord(ctx, dryDest, wetDest, freqs) {
  freqs.forEach((freq, idx) => {
    playPianoNote(ctx, dryDest, wetDest, freq, idx * 0.085, 3.4, idx === 0 ? 0.095 : 0.065);
  });
}

async function toggleAmbientAudio() {
  const btn = document.getElementById("sound-toggle-btn");
  const label = document.getElementById("sound-label");

  if (state.soundPlaying && state.audioCtx && state.audioGain) {
    clearInterval(state.chordTimer);
    clearInterval(state.melodyTimer);
    state.chordTimer = null;
    state.melodyTimer = null;
    state.audioGain.gain.cancelScheduledValues(state.audioCtx.currentTime);
    state.audioGain.gain.setTargetAtTime(0, state.audioCtx.currentTime, 0.16);
    state.soundPlaying = false;
    btn.classList.remove("is-playing");
    btn.setAttribute("aria-pressed", "false");
    if (label) label.textContent = "Music";
    showToast("Café music paused");
    return;
  }

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    showToast("Web Audio is not supported in this browser");
    return;
  }

  if (!state.audioCtx) {
    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(ctx.destination);

    // Warm acoustic room echo bus
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.42;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.34;
    const echoFilter = ctx.createBiquadFilter();
    echoFilter.type = "lowpass";
    echoFilter.frequency.value = 1150;
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.42;

    delay.connect(echoFilter);
    echoFilter.connect(feedback);
    feedback.connect(delay);
    echoFilter.connect(wetGain);
    wetGain.connect(masterGain);

    // Subtle warm room vinyl/rain whisper beneath music
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let maxAmp = 0.01;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.996 * b0 + white * 0.03;
      b1 = 0.97 * b1 + white * 0.04;
      data[i] = b0 + b1;
      if (Math.abs(data[i]) > maxAmp) maxAmp = Math.abs(data[i]);
    }
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (data[i] / maxAmp) * 0.35;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;
    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = "lowpass";
    rainFilter.frequency.value = 950;
    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.065;

    noiseSource.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(masterGain);
    noiseSource.start(0);

    state.audioCtx = ctx;
    state.audioGain = masterGain;
    state.audioEcho = delay;
    state.chordIdx = 0;
    state.melodyIdx = 0;
  }

  if (state.audioCtx.state === "suspended") {
    await state.audioCtx.resume();
  }

  const now = state.audioCtx.currentTime;
  state.audioGain.gain.cancelScheduledValues(now);
  state.audioGain.gain.setValueAtTime(Math.max(0.01, state.audioGain.gain.value), now);
  state.audioGain.gain.linearRampToValueAtTime(0.85, now + 0.45);

  playSoftChord(
    state.audioCtx,
    state.audioGain,
    state.audioEcho,
    CAFE_CHORDS[state.chordIdx % CAFE_CHORDS.length]
  );
  state.chordIdx += 1;

  clearInterval(state.chordTimer);
  clearInterval(state.melodyTimer);

  state.chordTimer = setInterval(() => {
    if (state.soundPlaying && state.audioCtx && state.audioGain) {
      playSoftChord(
        state.audioCtx,
        state.audioGain,
        state.audioEcho,
        CAFE_CHORDS[state.chordIdx % CAFE_CHORDS.length]
      );
      state.chordIdx += 1;
    }
  }, 3200);

  state.melodyTimer = setInterval(() => {
    if (state.soundPlaying && state.audioCtx && state.audioGain) {
      const note = CAFE_MELODY[state.melodyIdx % CAFE_MELODY.length];
      if (note) {
        playPianoNote(state.audioCtx, state.audioGain, state.audioEcho, note, 0.02, 1.55, 0.07);
      }
      state.melodyIdx += 1;
    }
  }, 800);

  state.soundPlaying = true;
  btn.classList.add("is-playing");
  btn.setAttribute("aria-pressed", "true");
  if (label) label.textContent = "Playing";
  showToast("Playing peaceful HS café music");
}

function openHistoryModal() {
  renderHistory();
  document.getElementById("history-modal").hidden = false;
}

function closeHistoryModal() {
  document.getElementById("history-modal").hidden = true;
}

/* Workshops, Reviews, QR Pass & Live Order Tracker
   -------------------------------------------------------------------------- */
function renderEvents() {
  const grid = document.getElementById("events-grid");
  if (!grid) return;

  grid.innerHTML = EVENTS_DATA.map(
    (ev) => `
      <article class="event-card tilt-3d">
        <span class="event-date-pill">${ev.date}</span>
        <h3>${ev.title}</h3>
        <p class="event-meta">${ev.meta}</p>
        <div class="event-footer">
          <strong>${ev.price === 0 ? "Free RSVP" : `${formatINR(ev.price)} / seat`}</strong>
          <button type="button" class="btn btn-outline btn-ghost-sm" data-event-id="${ev.id}">
            ${ev.price === 0 ? "Reserve Spot" : "Book Seat"}
          </button>
        </div>
      </article>
    `
  ).join("");
}

function renderReviews() {
  const stack = document.getElementById("reviews-stack");
  if (!stack) return;

  stack.innerHTML = state.reviews
    .map((rev) => {
      const stars = "&#9733;".repeat(Math.max(1, Math.min(5, rev.stars || 5)));
      return `
        <article class="review-card">
          <p class="review-stars" aria-label="${rev.stars || 5} out of 5 stars">${stars}</p>
          <p class="review-quote">${rev.quote}</p>
          <p class="review-author">— ${rev.author}</p>
        </article>
      `;
    })
    .join("");
}

function renderQRSVG(seedText) {
  const size = 9;
  let hash = 0;
  for (let i = 0; i < seedText.length; i += 1) {
    hash = (hash * 31 + seedText.charCodeAt(i)) >>> 0;
  }

  let rects = "";
  const isFinder = (r, c) =>
    (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      let filled = false;
      if (isFinder(r, c)) {
        const lr = r < 3 ? r : r - (size - 3);
        const lc = c < 3 ? c : c - (size - 3);
        filled = lr === 0 || lr === 2 || lc === 0 || lc === 2 || (lr === 1 && lc === 1);
      } else {
        hash = (hash * 1664525 + 1013904223) >>> 0;
        filled = (hash & 1) === 1;
      }
      if (filled) {
        rects += `<rect x="${c * 10 + 4}" y="${r * 10 + 4}" width="8" height="8" rx="1.2" fill="#1c1b18"/>`;
      }
    }
  }

  return `<svg viewBox="0 0 98 98" width="92" height="92" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
}

function buildOrderItemsSnapshot() {
  return state.cart.map((entry) => {
    const fallback = findCatalogItem(entry.id);
    const title = entry.title || (fallback ? fallback.title : "HS Item");
    const unitPrice =
      typeof entry.unitPrice === "number"
        ? entry.unitPrice
        : fallback
        ? fallback.price
        : 0;
    return {
      title,
      variant: entry.variant || "",
      qty: entry.qty,
      unitPrice,
      lineTotal: unitPrice * entry.qty,
    };
  });
}

function renderInvoiceHTML(order) {
  const rowsHTML = (order.items || [])
    .map(
      (it) => `
      <tr>
        <td>
          ${it.title}
          ${it.variant ? `<span class="invoice-item-sub">${it.variant}</span>` : ""}
        </td>
        <td>${it.qty}</td>
        <td>${formatINR(it.lineTotal)}</td>
      </tr>
    `
    )
    .join("");

  return `
    <div class="invoice-head">
      <div>
        <strong>HS CAFÉ &amp; ROASTERY</strong>
        <span>14, 12th Main Rd, Indiranagar · GSTIN: 29AABCH1234F1Z5</span>
      </div>
      <div>
        <span>Bill: <strong>${order.id}</strong></span>
        <span>${order.date} · ${order.time || ""}</span>
      </div>
    </div>
    <div class="invoice-meta">
      <p><strong>Customer:</strong> ${order.name}${order.phone ? ` (${order.phone})` : ""}</p>
      <p><strong>Address / Table:</strong> ${order.address || "In-Café Pickup"}</p>
      <p><strong>Payment:</strong> ${order.payment || "UPI / QR"}${order.utr ? ` (UTR: ${order.utr})` : ""}</p>
    </div>
    <table class="invoice-table">
      <thead>
        <tr>
          <th>Item</th>
          <th>Qty</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>${rowsHTML}</tbody>
    </table>
    <div class="invoice-totals">
      <div class="invoice-row"><span>Subtotal</span><span>${formatINR(order.subtotal || order.total)}</span></div>
      ${order.discount ? `<div class="invoice-row"><span>Promo (HS10)</span><span>-${formatINR(order.discount)}</span></div>` : ""}
      ${order.loyaltyDiscount ? `<div class="invoice-row"><span>Loyalty Reward</span><span>-${formatINR(order.loyaltyDiscount)}</span></div>` : ""}
      <div class="invoice-row"><span>Taxable Value</span><span>${formatINR(order.taxableAmount || order.total)}</span></div>
      <div class="invoice-row"><span>CGST (2.5%) + SGST (2.5%)</span><span>${formatINR((order.cgst || 0) + (order.sgst || 0))}</span></div>
      <div class="invoice-row"><span>Shipping / Service</span><span>${order.shipping ? formatINR(order.shipping) : "Free"}</span></div>
      <div class="invoice-row invoice-grand"><span>Grand Total</span><span>${formatINR(order.total)}</span></div>
    </div>
  `;
}

function buildWhatsAppOrderURL(order) {
  const cafePhone = String(loadJSON(STORAGE_KEYS.whatsapp, "918485907789")).replace(/\D/g, "") || "918485907789";
  const lines = [
    `*HS CAFÉ & ROASTERY — NEW ORDER BILL*`,
    `Bill No: ${order.id} (${order.date} ${order.time || ""})`,
    `Customer: ${order.name}${order.phone ? ` (${order.phone})` : ""}`,
    `Location/Table: ${order.address}`,
    `Payment: ${order.payment}${order.utr ? ` (UTR: ${order.utr})` : ""}`,
    `---`,
    ...(order.items || []).map(
      (i) => `• ${i.qty}x ${i.title}${i.variant ? ` (${i.variant})` : ""} = ${formatINR(i.lineTotal)}`
    ),
    `---`,
    `Subtotal: ${formatINR(order.subtotal || order.total)}`,
    ...(order.discount ? [`Promo (HS10): -${formatINR(order.discount)}`] : []),
    ...(order.loyaltyDiscount ? [`Loyalty Reward: -${formatINR(order.loyaltyDiscount)}`] : []),
    `GST (5% incl.): ${formatINR((order.cgst || 0) + (order.sgst || 0))}`,
    `Shipping: ${order.shipping ? formatINR(order.shipping) : "Free"}`,
    `*Grand Total: ${formatINR(order.total)}*`,
    `PDF Bill: HS-Bill-${order.id}.pdf`,
  ];
  return `https://wa.me/${cafePhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function pdfAscii(str) {
  return String(str || "")
    .replace(/₹/g, "Rs. ")
    .replace(/[—–]/g, "-")
    .replace(/[·•]/g, "|")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function buildInvoicePDFBlob(order) {
  if (!order) return null;
  const lines = [];
  let y = 785;

  const pushText = (text, x, size = 10, bold = false) => {
    lines.push(`BT /${bold ? "F2" : "F1"} ${size} Tf ${x} ${y} Td (${pdfAscii(text)}) Tj ET`);
  };
  const drawLine = (yPos) => {
    lines.push(`0.7 w 42 ${yPos} m 553 ${yPos} l S`);
  };

  pushText("HS CAFE & ROASTERY", 42, 18, true);
  y -= 18;
  pushText("14, 12th Main Rd, Indiranagar, Bengaluru 560038 | GSTIN: 29AABCH1234F1Z5", 42, 9);
  y -= 10;
  drawLine(y);
  y -= 20;

  pushText(`TAX INVOICE / ORDER BILL: ${order.id}`, 42, 12, true);
  pushText(`Date: ${order.date} ${order.time || ""}`, 395, 9);
  y -= 16;
  pushText(`Customer: ${order.name}${order.phone ? ` (${order.phone})` : ""}`, 42, 10);
  y -= 15;
  pushText(`Address / Table: ${String(order.address || "In-Cafe Pickup").slice(0, 72)}`, 42, 10);
  y -= 15;
  pushText(`Payment Mode: ${order.payment || "UPI / QR"}${order.utr ? ` (UTR: ${order.utr})` : ""}   |   Status: ${order.status || "Confirmed"}`, 42, 10);
  y -= 12;
  drawLine(y);
  y -= 18;

  pushText("ITEM", 42, 9, true);
  pushText("QTY", 395, 9, true);
  pushText("AMOUNT", 470, 9, true);
  y -= 8;
  drawLine(y);
  y -= 16;

  (order.items || []).forEach((it) => {
    if (y < 140) return;
    const label = `${it.title}${it.variant ? ` (${it.variant})` : ""}`.slice(0, 58);
    pushText(label, 42, 10);
    pushText(String(it.qty), 400, 10);
    pushText(`Rs. ${Number(it.lineTotal || 0).toLocaleString("en-IN")}`, 470, 10);
    y -= 17;
  });

  y -= 4;
  drawLine(y);
  y -= 18;

  const pushTotalRow = (label, val, bold = false) => {
    pushText(label, 330, bold ? 11 : 10, bold);
    pushText(val, 470, bold ? 11 : 10, bold);
    y -= 16;
  };

  pushTotalRow("Subtotal:", `Rs. ${Number(order.subtotal || order.total).toLocaleString("en-IN")}`);
  if (order.discount) pushTotalRow("Promo (HS10):", `-Rs. ${order.discount.toLocaleString("en-IN")}`);
  if (order.loyaltyDiscount) pushTotalRow("Loyalty Reward:", `-Rs. ${order.loyaltyDiscount.toLocaleString("en-IN")}`);
  pushTotalRow("Taxable Value:", `Rs. ${Number(order.taxableAmount || order.total).toLocaleString("en-IN")}`);
  pushTotalRow("CGST (2.5%) + SGST (2.5%):", `Rs. ${((order.cgst || 0) + (order.sgst || 0)).toLocaleString("en-IN")}`);
  pushTotalRow("Shipping / Service:", order.shipping ? `Rs. ${order.shipping.toLocaleString("en-IN")}` : "Free");
  y -= 2;
  drawLine(y + 10);
  pushTotalRow("GRAND TOTAL:", `Rs. ${Number(order.total || 0).toLocaleString("en-IN")}`, true);

  y -= 18;
  pushText("Thank you for visiting HS Cafe & Roastery! Support / WhatsApp: +91 84859 07789", 42, 9);

  const stream = lines.join("\n");
  const encoder = new TextEncoder();
  const streamLen = encoder.encode(stream).length;

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${streamLen} >>\nstream\n${stream}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((obj) => {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  });

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return {
    blob: new Blob([encoder.encode(pdf)], { type: "application/pdf" }),
    fileName: `HS-Bill-${order.id}.pdf`,
  };
}

function downloadInvoicePDF(order) {
  const built = buildInvoicePDFBlob(order);
  if (!built) return null;
  if (state.lastPdfUrl) URL.revokeObjectURL(state.lastPdfUrl);
  const url = URL.createObjectURL(built.blob);
  state.lastPdfUrl = url;

  const a = document.createElement("a");
  a.href = url;
  a.download = built.fileName;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => a.remove(), 1500);
  return url;
}

async function shareInvoicePDF(order) {
  const built = buildInvoicePDFBlob(order);
  if (!built) return;
  const pdfFile = new File([built.blob], built.fileName, { type: "application/pdf" });

  if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
    try {
      await navigator.share({
        title: `HS Café Bill ${order.id}`,
        text: `HS Café & Roastery Bill ${order.id} — Total ${formatINR(order.total)}`,
        files: [pdfFile],
      });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }

  downloadInvoicePDF(order);
  const waUrl = buildWhatsAppOrderURL(order);
  window.open(waUrl, "_blank", "noopener,noreferrer");
  showToast(`Saved ${built.fileName} & opened WhatsApp — attach the PDF file in chat`);
}

function notifyOwnerWebhook(order) {
  const webhookUrl = String(loadJSON(STORAGE_KEYS.webhook, "")).trim();
  if (!webhookUrl) return;
  fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      event: "new_cafe_order",
      billId: order.id,
      customer: order.name,
      phone: order.phone,
      address: order.address,
      payment: order.payment,
      totalINR: order.total,
      items: order.items,
      timestamp: new Date().toISOString(),
    }),
  }).catch(() => {
    // Non-blocking background alert
  });
}

function startLiveOrderTracker() {
  clearInterval(state.trackerTimer);
  const steps = document.querySelectorAll("#order-tracker .tracker-step");
  let activeIdx = 0;
  steps.forEach((s, idx) => s.classList.toggle("is-active", idx === 0));

  state.trackerTimer = setInterval(() => {
    activeIdx += 1;
    if (activeIdx >= steps.length) {
      clearInterval(state.trackerTimer);
      return;
    }
    steps.forEach((s, idx) => s.classList.toggle("is-active", idx <= activeIdx));
  }, 2200);
}

/* Lightbox Viewer
   -------------------------------------------------------------------------- */
function openLightbox(index) {
  state.lightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  const item = GALLERY_ITEMS[state.lightboxIndex];
  document.getElementById("lightbox-img").src = item.src;
  document.getElementById("lightbox-img").alt = item.caption;
  document.getElementById("lightbox-caption").textContent = item.caption;
  document.getElementById("lightbox").hidden = false;
}

function closeLightbox() {
  document.getElementById("lightbox").hidden = true;
}

function printOnly(modeClass) {
  let title = "HS Café & Roastery — Receipt";
  let contentHTML = "";

  if (modeClass === "print-order-bill") {
    title = "HS Café & Roastery — Order Bill";
    const invoice = document.getElementById("invoice-box")?.innerHTML || "";
    const qr = document.getElementById("order-qr")?.innerHTML || "";
    const code = document.getElementById("order-pass-code")?.textContent || "";
    contentHTML = `
      <div class="print-sheet">
        ${invoice}
        <div class="print-qr-row">
          <div>${qr}</div>
          <div class="print-qr-code">${code}</div>
        </div>
      </div>
    `;
  } else if (modeClass === "print-booking-pass") {
    title = "HS Café & Roastery — Table Pass";
    const summary = document.getElementById("booking-summary")?.textContent || "";
    const qr = document.getElementById("booking-qr")?.innerHTML || "";
    const code = document.getElementById("booking-pass-code")?.textContent || "";
    contentHTML = `
      <div class="print-sheet" style="text-align:center;">
        <h2 style="margin:0 0 6px;font-family:Georgia,serif;">HS CAFÉ &amp; ROASTERY</h2>
        <p style="margin:0 0 14px;color:#555;font-size:12px;">TABLE RESERVATION PASS</p>
        <p style="margin:0 0 18px;font-size:14px;line-height:1.5;">${summary}</p>
        <div style="display:inline-block;padding:12px;border:1px dashed #999;border-radius:8px;">
          ${qr}
          <div style="margin-top:6px;font-weight:700;letter-spacing:2px;font-size:12px;">${code}</div>
        </div>
      </div>
    `;
  }

  if (!contentHTML) {
    window.print();
    return;
  }

  const htmlDoc = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <style>
    @page { size: auto; margin: 12mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #1c1b18; margin: 0; background: #fff; }
    .print-sheet { max-width: 560px; margin: 0 auto; border: 1px solid #bbb; border-radius: 10px; padding: 20px; }
    .invoice-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; border-bottom: 1px dashed #bbb; padding-bottom: 10px; margin-bottom: 10px; }
    .invoice-head strong { font-family: Georgia, serif; font-size: 16px; letter-spacing: 1px; display: block; }
    .invoice-head span, .invoice-meta p { font-size: 12px; color: #555; margin: 2px 0; display: block; }
    .invoice-meta { border-bottom: 1px dashed #bbb; padding-bottom: 10px; margin-bottom: 10px; }
    .invoice-table { width: 100%; border-collapse: collapse; margin-bottom: 10px; font-size: 13px; }
    .invoice-table th { text-align: left; font-size: 11px; text-transform: uppercase; border-bottom: 1px solid #bbb; padding-bottom: 4px; color: #555; }
    .invoice-table td { padding: 6px 0; border-bottom: 1px solid #eee; vertical-align: top; }
    .invoice-table th:last-child, .invoice-table td:last-child { text-align: right; }
    .invoice-item-sub { display: block; font-size: 11px; color: #666; }
    .invoice-totals { display: grid; gap: 4px; font-size: 13px; }
    .invoice-row { display: flex; justify-content: space-between; color: #444; }
    .invoice-grand { margin-top: 6px; padding-top: 6px; border-top: 1px solid #999; font-weight: 700; font-size: 15px; color: #000; }
    .print-qr-row { margin-top: 16px; padding-top: 12px; border-top: 1px dashed #bbb; display: flex; align-items: center; gap: 12px; }
    .print-qr-code { font-weight: 700; letter-spacing: 2px; font-size: 13px; }
  </style>
</head>
<body>
  ${contentHTML}
  <script>
    window.addEventListener("load", function () {
      setTimeout(function () { window.print(); }, 120);
    });
  <\/script>
</body>
</html>`;

  const blob = new Blob([htmlDoc], { type: "text/html" });
  const blobUrl = URL.createObjectURL(blob);
  const printWin = window.open(blobUrl, "_blank", "width=720,height=860");
  if (printWin) {
    setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
    return;
  }

  URL.revokeObjectURL(blobUrl);
  document.body.classList.add(modeClass);
  const cleanup = () => {
    document.body.classList.remove(modeClass);
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  window.print();
}

/* Toast Helper
   -------------------------------------------------------------------------- */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

/* Event Wiring
   -------------------------------------------------------------------------- */
function initEvents() {
  // Theme toggle
  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Menu category tabs
  document.querySelectorAll("[data-menu-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-menu-cat]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      state.menuCategory = btn.dataset.menuCat;
      renderMenu();
    });
  });

  // Plans add to bag
  document.getElementById("plans-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-plan]");
    if (!btn) return;
    addToCart(btn.dataset.addPlan);
  });

  // Store category pills
  document.querySelectorAll("[data-store-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll("[data-store-cat]")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.storeCategory = btn.dataset.storeCat;
      renderStore();
    });
  });

  // Store search & sort
  document.getElementById("store-search").addEventListener("input", (e) => {
    state.storeSearch = e.target.value;
    renderStore();
  });

  document.getElementById("store-sort").addEventListener("change", (e) => {
    state.storeSort = e.target.value;
    renderStore();
  });

  // Product grid: Quick View & Quick Add
  const productGrid = document.getElementById("product-grid");
  productGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(addBtn.dataset.addId);
      return;
    }
    const qvTarget = e.target.closest("[data-qv-id]");
    if (qvTarget) {
      openQuickView(qvTarget.dataset.qvId);
    }
  });

  productGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const qvTarget = e.target.closest("[data-qv-id]");
      if (qvTarget) {
        e.preventDefault();
        openQuickView(qvTarget.dataset.qvId);
      }
    }
  });

  // Quick-view modal controls
  document.getElementById("close-qv-btn").addEventListener("click", closeQuickView);
  document.getElementById("qv-options").addEventListener("click", (e) => {
    const wBtn = e.target.closest("[data-qv-weight]");
    if (wBtn) {
      state.qvWeightIdx = Number(wBtn.dataset.qvWeight);
      renderQuickViewOptions();
      return;
    }
    const oBtn = e.target.closest("[data-qv-opt]");
    if (oBtn) {
      state.qvOptionIdx = Number(oBtn.dataset.qvOpt);
      renderQuickViewOptions();
    }
  });

  document.getElementById("qv-add-btn").addEventListener("click", () => {
    const product = STORE_PRODUCTS.find((p) => p.id === state.qvProductId);
    if (!product) return;
    const weightObj = product.weights[state.qvWeightIdx] || product.weights[0];
    const optLabel = product.options[state.qvOptionIdx] || product.options[0];
    const variantLabel = `${weightObj.label} · ${optLabel}`;
    const unitPrice = product.price + weightObj.delta;

    addToCart(product.id, variantLabel, unitPrice);
    closeQuickView();
  });

  // Brew Guide tabs & timer controls
  document.querySelectorAll("[data-brew-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-brew-id]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      state.brewMethod = btn.dataset.brewId;
      renderBrewGuide();
      resetBrewTimer();
    });
  });

  document.getElementById("timer-start-btn").addEventListener("click", toggleBrewTimer);
  document.getElementById("timer-reset-btn").addEventListener("click", resetBrewTimer);

  // Cart drawer controls
  document.getElementById("open-cart-btn").addEventListener("click", openCartDrawer);
  document.getElementById("close-cart-btn").addEventListener("click", closeCartDrawer);
  document.getElementById("cart-backdrop").addEventListener("click", closeCartDrawer);

  document.getElementById("cart-body").addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty-key]");
    if (qtyBtn) {
      updateCartQty(qtyBtn.dataset.qtyKey, Number(qtyBtn.dataset.delta));
      return;
    }
    const removeBtn = e.target.closest("[data-remove-key]");
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.removeKey);
    }
  });

  // Promo code
  document.getElementById("promo-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = document.getElementById("promo-input").value.trim().toUpperCase();
    const feedback = document.getElementById("promo-feedback");
    if (code === "HS10") {
      state.promoApplied = true;
      feedback.textContent = `${code} applied — 10% off your order.`;
      feedback.style.color = "var(--sage-dark)";
      renderCart();
    } else {
      state.promoApplied = false;
      feedback.textContent = "Invalid code. Try HS10 for 10% off.";
      feedback.style.color = "var(--danger)";
      renderCart();
    }
  });

  // Checkout modal flow
  const checkoutModal = document.getElementById("checkout-modal");
  const checkoutForm = document.getElementById("checkout-form");
  const checkoutDone = document.getElementById("checkout-done");

  function renderCheckoutUPIBox() {
    const upiBox = document.getElementById("checkout-upi-box");
    if (!upiBox) return;
    if (state.paymentMethod !== "UPI / QR") {
      upiBox.hidden = true;
      return;
    }
    upiBox.hidden = false;
    const { total } = calculateCartTotals();
    const upiId = String(loadJSON(STORAGE_KEYS.upi, "8485907789@upi")).trim() || "8485907789@upi";
    const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent("HS Cafe & Roastery")}&am=${total}&cu=INR`;

    document.getElementById("checkout-upi-id").textContent = upiId;
    document.getElementById("checkout-upi-qr").innerHTML = renderQRSVG(upiUri);
    document.getElementById("upi-deep-link").href = upiUri;
  }

  document.getElementById("checkout-btn").addEventListener("click", () => {
    const { total } = calculateCartTotals();
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById("checkout-summary-line").textContent =
      `${count} item${count > 1 ? "s" : ""} · Total payable: ${formatINR(total)}`;
    renderCheckoutUPIBox();
    checkoutForm.hidden = false;
    checkoutDone.hidden = true;
    closeCartDrawer();
    checkoutModal.hidden = false;
  });

  document.getElementById("copy-upi-btn").addEventListener("click", () => {
    const upiId = document.getElementById("checkout-upi-id").textContent;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(upiId).then(() => showToast(`Copied UPI ID: ${upiId}`)).catch(() => {});
    } else {
      showToast(`UPI ID: ${upiId}`);
    }
  });

  document.getElementById("close-checkout-btn").addEventListener("click", () => {
    checkoutModal.hidden = true;
  });

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("checkout-name").value.trim();
    const phone = document.getElementById("checkout-phone").value.trim();
    const address = document.getElementById("checkout-address").value.trim();
    const utr = document.getElementById("checkout-utr").value.trim();
    if (!name || !address) return;

    const { subtotal, discount, loyaltyDiscount, discountedSubtotal, shipping, total } =
      calculateCartTotals();
    const items = buildOrderItemsSnapshot();
    const count = items.reduce((s, i) => s + i.qty, 0);
    const orderId = `HS-${Math.floor(10000 + Math.random() * 90000)}`;

    const gstTotal = Math.round((discountedSubtotal * 5) / 105);
    const cgst = Math.floor(gstTotal / 2);
    const sgst = gstTotal - cgst;
    const taxableAmount = Math.max(0, discountedSubtotal - gstTotal);

    const now = new Date();
    const orderObj = {
      id: orderId,
      name,
      phone,
      address,
      payment: state.paymentMethod,
      utr,
      status: "Confirmed",
      summary: `${count} item${count > 1 ? "s" : ""}`,
      items,
      subtotal,
      discount,
      loyaltyDiscount,
      taxableAmount,
      cgst,
      sgst,
      shipping,
      total,
      date: now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      time: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
    };

    state.orders.unshift(orderObj);
    state.lastOrder = orderObj;
    saveJSON(STORAGE_KEYS.orders, state.orders);
    notifyOwnerWebhook(orderObj);

    if (state.loyaltyRedeemed && state.stamps >= 5) {
      state.stamps = 0;
    } else {
      state.stamps = Math.min(5, state.stamps + 1);
    }
    state.loyaltyRedeemed = false;
    saveJSON(STORAGE_KEYS.stamps, state.stamps);

    const waUrl = buildWhatsAppOrderURL(orderObj);
    const pdfUrl = downloadInvoicePDF(orderObj);
    document.getElementById("checkout-done-msg").textContent =
      `Order ${orderId} (${state.paymentMethod}) confirmed! Your PDF bill (HS-Bill-${orderId}.pdf) has been downloaded.`;
    document.getElementById("invoice-box").innerHTML = renderInvoiceHTML(orderObj);
    if (pdfUrl) document.getElementById("view-pdf-link").href = pdfUrl;
    document.getElementById("wa-order-link").href = waUrl;
    document.getElementById("order-qr").innerHTML = renderQRSVG(orderId);
    document.getElementById("order-pass-code").textContent = orderId;
    startLiveOrderTracker();

    checkoutForm.hidden = true;
    checkoutDone.hidden = false;
    showToast(`Downloaded HS-Bill-${orderId}.pdf`);

    state.cart = [];
    state.promoApplied = false;
    saveJSON(STORAGE_KEYS.cart, state.cart);
    renderCart();
    checkoutForm.reset();
    initTableQRMode();
  });

  document.getElementById("payment-methods").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-pay-method]");
    if (!chip) return;
    document
      .querySelectorAll("#payment-methods .variant-chip")
      .forEach((b) => b.classList.remove("active"));
    chip.classList.add("active");
    state.paymentMethod = chip.dataset.payMethod;
    renderCheckoutUPIBox();
  });

  document.getElementById("download-pdf-btn").addEventListener("click", () => {
    if (state.lastOrder) {
      downloadInvoicePDF(state.lastOrder);
      showToast(`Saved HS-Bill-${state.lastOrder.id}.pdf`);
    }
  });

  document.getElementById("share-pdf-btn").addEventListener("click", () => {
    if (state.lastOrder) shareInvoicePDF(state.lastOrder);
  });

  document.getElementById("print-order-btn").addEventListener("click", () => {
    printOnly("print-order-bill");
  });

  document.getElementById("finish-checkout-btn").addEventListener("click", () => {
    checkoutModal.hidden = true;
  });

  // History Modal
  document.getElementById("open-history-btn").addEventListener("click", openHistoryModal);
  document.getElementById("close-history-btn").addEventListener("click", closeHistoryModal);
  document.getElementById("history-list").addEventListener("click", (e) => {
    const sendBtn = e.target.closest("[data-history-send]");
    if (sendBtn) {
      const order = state.orders[Number(sendBtn.dataset.historySend)];
      if (order) shareInvoicePDF(order);
      return;
    }
    const pdfBtn = e.target.closest("[data-history-pdf]");
    if (!pdfBtn) return;
    const order = state.orders[Number(pdfBtn.dataset.historyPdf)];
    if (order) {
      downloadInvoicePDF(order);
      showToast(`Downloaded HS-Bill-${order.id}.pdf`);
    }
  });
  document.querySelectorAll("[data-history-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-history-tab]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      state.historyTab = btn.dataset.historyTab;
      renderHistory();
    });
  });

  document.getElementById("clear-history-btn").addEventListener("click", () => {
    if (state.historyTab === "orders") {
      state.orders = [];
      saveJSON(STORAGE_KEYS.orders, state.orders);
    } else {
      state.bookings = [];
      saveJSON(STORAGE_KEYS.bookings, state.bookings);
    }
    renderHistory();
    showToast("Saved history cleared");
  });

  // Gallery Lightbox
  document.getElementById("gallery-grid").addEventListener("click", (e) => {
    const item = e.target.closest("[data-lightbox-index]");
    if (!item) return;
    openLightbox(Number(item.dataset.lightboxIndex));
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => {
    openLightbox(state.lightboxIndex - 1);
  });
  document.getElementById("lightbox-next").addEventListener("click", () => {
    openLightbox(state.lightboxIndex + 1);
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCartDrawer();
      closeLightbox();
      closeQuickView();
      closeMenuModal();
      closeHistoryModal();
      checkoutModal.hidden = true;
    }
    if (!document.getElementById("lightbox").hidden) {
      if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
    }
  });

  // Ambient Café Sound Toggle
  document.getElementById("sound-toggle-btn").addEventListener("click", toggleAmbientAudio);

  // Menu Item Pickup Customizer
  document.getElementById("menu-grid").addEventListener("click", (e) => {
    const orderBtn = e.target.closest("[data-menu-order]");
    if (orderBtn) openMenuModal(orderBtn.dataset.menuOrder);
  });

  document.getElementById("close-menu-modal-btn").addEventListener("click", closeMenuModal);
  document.getElementById("menu-modal-options").addEventListener("click", (e) => {
    const tempBtn = e.target.closest("[data-menu-temp]");
    if (tempBtn) {
      state.menuTempIdx = Number(tempBtn.dataset.menuTemp);
      renderMenuModalOptions();
      return;
    }
    const milkBtn = e.target.closest("[data-menu-milk]");
    if (milkBtn) {
      state.menuMilkIdx = Number(milkBtn.dataset.menuMilk);
      renderMenuModalOptions();
    }
  });

  document.getElementById("menu-modal-add-btn").addEventListener("click", () => {
    const item = getAllMenuItems().find((m) => m.id === state.menuModalId);
    if (!item) return;

    const isBakery = item.category === "bakery";
    let variant = "";
    let unitPrice = item.price;
    if (isBakery) {
      variant = `Pickup · ${BAKERY_SERVINGS[state.menuTempIdx] || BAKERY_SERVINGS[0]}`;
    } else {
      const milk = DRINK_MILKS[state.menuMilkIdx] || DRINK_MILKS[0];
      const temp = DRINK_TEMPS[state.menuTempIdx] || DRINK_TEMPS[0];
      variant = `Pickup · ${temp} · ${milk.label}`;
      unitPrice += milk.delta;
    }

    addCustomCartEntry({
      key: `menu::${item.id}::${variant}`,
      id: item.id,
      title: item.name,
      image: isBakery ? "assets/gallery-bakery.jpg" : "assets/gallery-drinks.jpg",
      variant,
      unitPrice,
    });
    closeMenuModal();
  });

  // Loyalty Reward Toggle in Cart
  document.getElementById("loyalty-redeem-btn").addEventListener("click", () => {
    state.loyaltyRedeemed = !state.loyaltyRedeemed;
    renderCart();
  });

  // Roast Finder Quiz
  document.getElementById("quiz-questions").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-quiz-val]");
    if (!chip) return;
    const group = chip.closest("[data-quiz-group]");
    if (!group) return;
    group.querySelectorAll(".variant-chip").forEach((b) => b.classList.remove("active"));
    chip.classList.add("active");
    state.quiz[group.dataset.quizGroup] = chip.dataset.quizVal;
    renderQuizResult();
  });

  document.getElementById("quiz-result").addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) addToCart(addBtn.dataset.addId);
  });

  // Gift Card Builder
  document.getElementById("gift-amounts").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-gift-amt]");
    if (!chip) return;
    document
      .querySelectorAll("#gift-amounts .variant-chip")
      .forEach((b) => b.classList.remove("active"));
    chip.classList.add("active");
    state.giftAmount = Number(chip.dataset.giftAmt);
    updateGiftPreview();
  });

  document.getElementById("gift-to").addEventListener("input", updateGiftPreview);
  document.getElementById("gift-note").addEventListener("input", updateGiftPreview);

  document.getElementById("gift-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const toName = document.getElementById("gift-to").value.trim() || "Friend";
    const fromName = document.getElementById("gift-from").value.trim() || "You";
    const note =
      document.getElementById("gift-note").value.trim() ||
      "Quiet mornings & good coffee on me.";

    addCustomCartEntry({
      key: `gift::${state.giftAmount}::${toName}::${note}`,
      id: "gift",
      title: `HS Digital Gift Card (${formatINR(state.giftAmount)})`,
      image: "assets/hero-cafe.jpg",
      variant: `For ${toName} from ${fromName}`,
      unitPrice: state.giftAmount,
    });
  });

  // Language Switcher
  document.getElementById("lang-toggle-btn").addEventListener("click", () => {
    applyLanguage(state.lang === "en" ? "hi" : "en");
  });

  // Guest Review Form & Star Picker
  document.getElementById("star-picker").addEventListener("click", (e) => {
    const starBtn = e.target.closest("[data-star]");
    if (!starBtn) return;
    state.reviewStars = Number(starBtn.dataset.star);
    document.querySelectorAll("#star-picker .star-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.star) <= state.reviewStars);
    });
  });

  document.getElementById("review-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rev-name").value.trim();
    const role = document.getElementById("rev-role").value.trim() || "Verified Guest";
    const quote = document.getElementById("rev-quote").value.trim();
    if (!name || !quote) return;

    state.reviews.unshift({
      stars: state.reviewStars,
      quote: `“${quote.replace(/^[“"]|[”"]$/g, "")}”`,
      author: `${name} · ${role}`,
    });
    saveJSON(STORAGE_KEYS.reviews, state.reviews);
    renderReviews();
    e.target.reset();
    showToast("Thank you — your review is now live!");
  });

  // Workshops & Events Booking
  document.getElementById("events-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-event-id]");
    if (!btn) return;
    const ev = EVENTS_DATA.find((item) => item.id === btn.dataset.eventId);
    if (!ev) return;

    if (ev.price === 0) {
      state.bookings.unshift({
        name: "Workshop RSVP",
        contact: "Confirmed Pass",
        date: ev.date,
        time: "Event",
        guests: "1",
        seating: ev.title,
      });
      saveJSON(STORAGE_KEYS.bookings, state.bookings);
      showToast(`Reserved your free spot for "${ev.title}"`);
    } else {
      addCustomCartEntry({
        key: `event::${ev.id}`,
        id: ev.id,
        title: ev.title,
        image: ev.image,
        variant: ev.date,
        unitPrice: ev.price,
      });
    }
  });

  // Live Seating Quick-Pick
  document.getElementById("seating-pulse-grid").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-seat-pick]");
    if (!chip) return;
    document
      .querySelectorAll(".seat-chip")
      .forEach((b) => b.classList.remove("active"));
    chip.classList.add("active");
    document.getElementById("book-seating").value = chip.dataset.seatPick;
    showToast(`Selected "${chip.dataset.seatPick}" in reservation form`);
  });

  // Table booking form
  const dateInput = document.getElementById("book-date");
  const todayISO = new Date().toISOString().split("T")[0];
  dateInput.min = todayISO;
  dateInput.value = todayISO;

  const bookingForm = document.getElementById("booking-form");
  const bookingError = document.getElementById("booking-error");
  const bookingConfirm = document.getElementById("booking-confirmation");

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("book-name").value.trim();
    const contact = document.getElementById("book-phone").value.trim();
    const date = dateInput.value;
    const time = document.getElementById("book-time").value;
    const guests = document.getElementById("book-guests").value;
    const seating = document.getElementById("book-seating").value;

    if (!name || !contact || !date || !time) {
      bookingError.textContent = "Please fill in your name, contact, date, and preferred time slot.";
      bookingError.hidden = false;
      return;
    }

    const passCode = `TB-${Math.floor(1000 + Math.random() * 9000)}`;
    state.bookings.unshift({ name, contact, date, time, guests, seating, passCode });
    saveJSON(STORAGE_KEYS.bookings, state.bookings);

    bookingError.hidden = true;
    document.getElementById("booking-summary").textContent =
      `Table for ${guests} (${seating}) reserved under ${name} on ${date} at ${time}. Confirmation details sent to ${contact}.`;
    document.getElementById("booking-qr").innerHTML = renderQRSVG(passCode);
    document.getElementById("booking-pass-code").textContent = passCode;
    bookingForm.hidden = true;
    bookingConfirm.hidden = false;
    showToast("Table reservation confirmed");
  });

  document.getElementById("print-booking-btn").addEventListener("click", () => {
    printOnly("print-booking-pass");
  });

  document.getElementById("new-booking-btn").addEventListener("click", () => {
    bookingForm.reset();
    dateInput.value = todayISO;
    bookingForm.hidden = false;
    bookingConfirm.hidden = true;
  });

  // Newsletter form
  document.getElementById("newsletter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletter-email");
    if (!emailInput.value.trim()) return;
    document.getElementById("newsletter-msg").textContent =
      "Thank you — you’re on the monthly Roast Dispatch list.";
    emailInput.value = "";
  });

  // Mobile nav toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  mobileBtn.addEventListener("click", () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    mobileBtn.setAttribute("aria-expanded", String(isHidden));
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* 3D Interactive Tilt & Scroll Reveal
   -------------------------------------------------------------------------- */
function attach3DTilt(elements, maxTilt = 7) {
  const canHover = window.matchMedia("(pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reducedMotion) return;

  elements.forEach((el) => {
    if (el.dataset.tiltBound === "true") return;
    el.dataset.tiltBound = "true";
    el.classList.add("tilt-3d");

    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - y) * (maxTilt * 2);

      el.classList.add("is-tilting");
      if (el.classList.contains("hero-frame")) {
        el.style.animation = "none";
      }
      el.style.setProperty("--glare-x", `${Math.round(x * 100)}%`);
      el.style.setProperty("--glare-y", `${Math.round(y * 100)}%`);
      el.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(8px)`;
    });

    el.addEventListener("pointerleave", () => {
      el.classList.remove("is-tilting");
      el.style.transform = "";
      if (el.classList.contains("hero-frame")) {
        el.style.animation = "";
      }
    });
  });
}

function init3DEffects() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const tiltTargets = document.querySelectorAll(
    ".hero-frame, .product-card, .plan-card, .gallery-item, .review-card, .brew-timer-card, .gift-card-visual, .event-card"
  );
  attach3DTilt(tiltTargets, 6.5);

  if (reducedMotion || !("IntersectionObserver" in window)) return;

  const revealTargets = document.querySelectorAll(
    ".section-header, .plan-card, .product-card, .gallery-item, .review-card, .brew-recipe-card, .brew-timer-card, .reserve-card, .quiz-card, .gift-card-visual, .event-card"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => {
    if (!el.classList.contains("is-visible")) {
      el.classList.add("reveal-3d");
      observer.observe(el);
    }
  });
}

/* Ambient 3D Background Particles
   -------------------------------------------------------------------------- */
function initBackgroundAnimation() {
  const canvas = document.getElementById("bg-particles");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canvas || reducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let mouseX = 0;
  let mouseY = 0;
  const particleCount = 36;
  const motes = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createMote(randomY = true) {
    return {
      x: (Math.random() - 0.5) * width * 1.15,
      y: randomY ? (Math.random() - 0.5) * height * 1.15 : height * 0.65,
      z: Math.random() * 500 + 120,
      radius: Math.random() * 2.1 + 0.9,
      speedY: Math.random() * 0.28 + 0.12,
      driftX: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.35 + 0.14,
    };
  }

  resize();
  for (let i = 0; i < particleCount; i += 1) {
    motes.push(createMote(true));
  }

  window.addEventListener("resize", resize);
  window.addEventListener(
    "pointermove",
    (e) => {
      mouseX = (e.clientX / width - 0.5) * 28;
      mouseY = (e.clientY / height - 0.5) * 28;
    },
    { passive: true }
  );

  function frame() {
    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const baseRGB = isDark ? "214, 198, 170" : "88, 108, 86";
    const focal = 420;

    for (let i = 0; i < motes.length; i += 1) {
      const m = motes[i];
      m.y -= m.speedY;
      m.x += m.driftX;
      m.z -= 0.18;

      if (m.y < -height * 0.65 || m.z < 60) {
        motes[i] = createMote(false);
        continue;
      }

      const scale = focal / (focal + m.z);
      const px = width * 0.5 + (m.x - mouseX * (1 - scale)) * scale;
      const py = height * 0.5 + (m.y - mouseY * (1 - scale)) * scale;
      const r = Math.max(0.7, m.radius * scale * 1.6);

      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${baseRGB}, ${(m.alpha * scale).toFixed(3)})`;
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

/* Intro Splash, Scroll Progress, Back-to-Top, Table QR Mode, Barista Chat & PWA
   -------------------------------------------------------------------------- */
function initIntroSplash() {
  const splash = document.getElementById("intro-splash");
  if (!splash) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(() => {
    splash.classList.add("is-done");
  }, reduced ? 50 : 650);
}

function initScrollUI() {
  const bar = document.getElementById("scroll-progress");
  const topBtn = document.getElementById("back-to-top-btn");

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.round((window.scrollY / maxScroll) * 100));
    if (bar) bar.style.width = `${pct}%`;
    if (topBtn) topBtn.hidden = window.scrollY < 420;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (topBtn) {
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

function initTableQRMode() {
  const params = new URLSearchParams(window.location.search);
  const tableNum = params.get("table");
  if (!tableNum) return;

  const cleanTable = tableNum.replace(/[^a-zA-Z0-9-]/g, "").slice(0, 8);
  if (!cleanTable) return;

  state.tableNumber = cleanTable;
  const banner = document.getElementById("table-banner");
  const text = document.getElementById("table-banner-text");
  const addr = document.getElementById("checkout-address");

  if (text) text.textContent = `Ordering from Table #${cleanTable} · Counter Service Active (Free Dine-In)`;
  if (banner) banner.hidden = false;
  if (addr && !addr.value.trim()) {
    addr.value = `Dine-In · Table #${cleanTable} (HS Café)`;
  }
}

function getBaristaReply(rawText) {
  const q = rawText.toLowerCase();
  if (q.includes("cold") || q.includes("iced") || q.includes("summer")) {
    return "Try our 18-Hour Yuzu Cold Brew (₹270) or Iced Ceremonial Uji Matcha (₹320). Both can be customized with Oat or Almond milk in the Menu!";
  }
  if (q.includes("vegan") || q.includes("oat") || q.includes("milk") || q.includes("dairy")) {
    return "Our Iced Ceremonial Uji Matcha is 100% vegan, and every espresso drink can be made with Barista Oat Milk or Almond Milk.";
  }
  if (q.includes("v60") || q.includes("ratio") || q.includes("brew")) {
    return "For a clean V60 Pour-Over, use 15g medium-fine coffee to 250ml water at 93°C (1:16.5 ratio) over 02:30. Check our Live Brew Timer above!";
  }
  if (q.includes("promo") || q.includes("discount") || q.includes("code") || q.includes("offer")) {
    return "Use code HS10 in your Bag for 10% off! Plus orders above ₹1,500 get free shipping, and 5 loyalty stamps unlock ₹250 off.";
  }
  if (q.includes("hour") || q.includes("time") || q.includes("open") || q.includes("location") || q.includes("book")) {
    return "HS Café (14, 12th Main Rd, Indiranagar, Bengaluru) is open Mon–Fri 07:30–21:00 and weekends 08:00–22:00. You can reserve a table right below!";
  }
  if (q.includes("bean") || q.includes("roast") || q.includes("strong")) {
    return "For floral filter notes, pick Ratnagiri Estate Light Roast (₹680). For rich cocoa & creamy espresso, choose HS House Espresso Blend (₹620).";
  }
  return "Great question! You can explore our Café Menu, take the 3-step Roast Quiz, or reserve a table at Indiranagar anytime. Try asking about cold coffee, V60 ratio, or promo code HS10.";
}

function initBaristaChat() {
  const fab = document.getElementById("barista-fab");
  const drawer = document.getElementById("barista-drawer");
  const closeBtn = document.getElementById("barista-close-btn");
  const messagesEl = document.getElementById("barista-messages");
  const form = document.getElementById("barista-form");
  const input = document.getElementById("barista-input");
  const promptsEl = document.getElementById("barista-prompts");

  if (!fab || !drawer) return;

  function toggleChat(forceOpen) {
    const willOpen = typeof forceOpen === "boolean" ? forceOpen : drawer.hidden;
    drawer.hidden = !willOpen;
    fab.setAttribute("aria-expanded", String(willOpen));
    if (willOpen && input) input.focus();
  }

  function appendMessage(text, isUser) {
    const div = document.createElement("div");
    div.className = `chat-msg ${isUser ? "chat-user" : "chat-bot"}`;
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function handleQuestion(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    appendMessage(trimmed, true);
    setTimeout(() => {
      appendMessage(getBaristaReply(trimmed), false);
    }, 220);
  }

  fab.addEventListener("click", () => toggleChat());
  if (closeBtn) closeBtn.addEventListener("click", () => toggleChat(false));

  if (promptsEl) {
    promptsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-barista-q]");
      if (btn) handleQuestion(btn.dataset.baristaQ);
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleQuestion(input.value);
      input.value = "";
    });
  }
}

function initPWA() {
  if (!("serviceWorker" in navigator)) return;
  const isLocalHost =
    location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (isLocalHost) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((reg) => reg.unregister());
    });
    return;
  }
  if (location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {
      // Service worker registration skipped if blocked
    });
  }
}

/* Boot
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  applyLanguage(state.lang);
  initTableQRMode();
  document.getElementById("year").textContent = String(new Date().getFullYear());
  renderMenu();
  renderPlans();
  renderStore();
  renderQuizResult();
  updateGiftPreview();
  renderBrewGuide();
  updateTimerUI();
  renderReviews();
  renderEvents();
  renderCart();
  initEvents();
  init3DEffects();
  initBackgroundAnimation();
  initIntroSplash();
  initScrollUI();
  initBaristaChat();
  initPWA();
  trackAnalytics("view");
});
