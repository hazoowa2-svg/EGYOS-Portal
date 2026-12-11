/* ====== EGYOS v3.1 — app.js (النسخة الكاملة النهائية) ====== */

const STORAGE_KEY = "egyos_daily_prices_v3";
const THEME_KEY = "egyos_theme_v3";
const USER_KEY = "egyos_user_v3";
const USERS_LIST_KEY = "egyos_users_list_v3";
const VISIT_KEY = "egyos_visits_v3";
const CONTACT_KEY = "egyos_contacts_v3";
const ADMIN_PASS = "hazem2026"; // كلمة مرور المسؤول

/* ===== دالة توليد تاريخ حديث ===== */
function getRecentDate(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const days = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

/* ===== بيانات الأسعار ===== */
const defaultMarketData = {
  lastUpdated: "التحديث اليومي",
  gold: [
    { name: "عيار 24", buy: "4,295 ج.م", sell: "4,320 ج.م", status: "up", statusText: "مرتفع" },
    { name: "عيار 21 (الأكثر تداولاً)", buy: "3,760 ج.م", sell: "3,780 ج.م", status: "up", statusText: "مرتفع" },
    { name: "عيار 18", buy: "3,222 ج.م", sell: "3,240 ج.م", status: "stable", statusText: "مستقر" },
    { name: "عيار 14", buy: "2,506 ج.م", sell: "2,520 ج.م", status: "stable", statusText: "مستقر" },
    { name: "الجنيه الذهب (8 جرام عيار 21)", buy: "30,080 ج.م", sell: "30,240 ج.م", status: "up", statusText: "مرتفع" },
    { name: "سبيكة ذهب 10 جرام (عيار 24)", buy: "42,950 ج.م", sell: "43,200 ج.م", status: "up", statusText: "مرتفع" }
  ],
  currency: [
    { name: "الدولار الأمريكي", code: "USD", buy: "49.55 ج.م", sell: "49.65 ج.م" },
    { name: "اليورو الأوروبي", code: "EUR", buy: "52.10 ج.م", sell: "52.35 ج.م" },
    { name: "الجنيه الإسترليني", code: "GBP", buy: "62.40 ج.م", sell: "62.75 ج.م" },
    { name: "الريال السعودي", code: "SAR", buy: "13.19 ج.م", sell: "13.23 ج.م" },
    { name: "الدرهم الإماراتي", code: "AED", buy: "13.48 ج.م", sell: "13.52 ج.م" },
    { name: "الدينار الكويتي", code: "KWD", buy: "160.80 ج.م", sell: "161.40 ج.م" }
  ],
  poultry: [
    { name: "الفراخ البيضاء", farm: "78 ج.م", consumer: "86 - 90 ج.م", unit: "كيلو" },
    { name: "الفراخ الساسو", farm: "92 ج.م", consumer: "100 - 105 ج.م", unit: "كيلو" },
    { name: "الفراخ البلدي", farm: "115 ج.م", consumer: "125 - 130 ج.م", unit: "كيلو" },
    { name: "البانيه", farm: "—", consumer: "185 - 195 ج.م", unit: "كيلو" },
    { name: "كرتونة البيض الأبيض", farm: "148 ج.م", consumer: "158 ج.م", unit: "30 بيضة" },
    { name: "كرتونة البيض الأحمر", farm: "152 ج.م", consumer: "162 ج.م", unit: "30 بيضة" },
    { name: "كرتونة البيض البلدي", farm: "160 ج.م", consumer: "170 ج.م", unit: "30 بيضة" }
  ],
  goods: [
    { name: "حديد عز", price: "40,200 ج.م", unit: "طن", category: "مواد بناء" },
    { name: "الحديد الاستثماري", price: "38,500 ج.م", unit: "طن", category: "مواد بناء" },
    { name: "الأسمنت الرمادي", price: "2,850 ج.م", unit: "طن", category: "مواد بناء" },
    { name: "الأرز المعبأ", price: "32 ج.م", unit: "كيلو", category: "سلع غذائية" },
    { name: "السكر المعبأ", price: "35 ج.م", unit: "كيلو", category: "سلع غذائية" },
    { name: "زيت الطعام الخليط", price: "65 ج.م", unit: "لتر", category: "سلع غذائية" }
  ],
  fuel: [
    { name: "بنزين 80", price: "13.75 ج.م", unit: "لتر" },
    { name: "بنزين 92", price: "15.25 ج.م", unit: "لتر" },
    { name: "بنزين 95", price: "17.00 ج.م", unit: "لتر" },
    { name: "السولار", price: "13.50 ج.م", unit: "لتر" },
    { name: "أسطوانة البوتاجاز المنزلي", price: "150.00 ج.م", unit: "أسطوانة" }
  ],
  veggies: [
    { name: "الطماطم", price: "12 ج.م", unit: "كيلو", status: "up", statusText: "مرتفع" },
    { name: "البطاطس", price: "15 ج.م", unit: "كيلو", status: "stable", statusText: "مستقر" },
    { name: "البصل", price: "10 ج.م", unit: "كيلو", status: "down", statusText: "منخفض" },
    { name: "الخيار", price: "18 ج.م", unit: "كيلو", status: "up", statusText: "مرتفع" },
    { name: "الجزر", price: "14 ج.م", unit: "كيلو", status: "stable", statusText: "مستقر" },
    { name: "الليمون", price: "25 ج.م", unit: "كيلو", status: "up", statusText: "مرتفع" },
    { name: "الموز", price: "35 ج.م", unit: "كيلو", status: "stable", statusText: "مستقر" },
    { name: "التفاح", price: "65 ج.م", unit: "كيلو", status: "up", statusText: "مرتفع" }
  ]
};

/* ===== الأخبار العامة (تاريخ تلقائي) ===== */
const newsData = [
  {
    id: 1,
    category: "مصر",
    title: "مصر تطلق مبادرة وطنية جديدة لدعم الشباب وريادة الأعمال",
    content: "أعلنت الحكومة المصرية عن مبادرة وطنية جديدة تستهدف دعم أكثر من 100 ألف شاب في مجالات التكنولوجيا والصناعة، تشمل تمويلاً ميسراً وبرامج تدريبية متخصصة، بالتعاون مع القطاع الخاص والجامعات.",
    date: getRecentDate(0)
  },
  {
    id: 2,
    category: "اقتصاد",
    title: "البنك المركزي المصري يعلن عن استقرار في معدلات التضخم",
    content: "أكد البنك المركزي المصري في بيانه الأخير استقرار معدلات التضخم خلال الفترة الماضية، مع تحسن المؤشرات الاقتصادية وزيادة الاحتياطي الأجنبي، ما يعزز ثقة المستثمرين في الاقتصاد المصري.",
    date: getRecentDate(1)
  },
  {
    id: 3,
    category: "تكنولوجيا",
    title: "مصر تطلق أول منصة ذكاء اصطناعي عربية متكاملة",
    content: "أطلقت وزارة الاتصالات منصة ذكاء اصطناعي عربية متكاملة تخدم الباحثين والشركات، وتوفر أدوات تحليل بيانات ومعالجة لغة طبيعية بالعربية، في خطوة تعزز مكانة مصر في مجال التكنولوجيا.",
    date: getRecentDate(2)
  },
  {
    id: 4,
    category: "صحة",
    title: "وزارة الصحة تطلق حملة وطنية للتوعية بالصحة النفسية",
    content: "أطلقت وزارة الصحة والسكان حملة وطنية شاملة للتوعية بالصحة النفسية، تستهدف الشباب والمراهقين، وتوفر خطوطاً ساخنة للدعم النفسي وخدمات استشارية مجانية عبر المنصات الرقمية.",
    date: getRecentDate(3)
  },
  {
    id: 5,
    category: "تعليم",
    title: "تطوير شامل لمناهج التعليم الفني في مصر",
    content: "أعلنت وزارة التربية والتعليم عن خطة تطوير شاملة لمناهج التعليم الفني، تشمل إدخال تخصصات جديدة في التكنولوجيا والطاقة المتجددة، وربط المناهج باحتياجات سوق العمل المحلي والدولي.",
    date: getRecentDate(4)
  },
  {
    id: 6,
    category: "محليات",
    title: "تطوير شامل لشبكة الطرق في القاهرة الكبرى",
    content: "بدأت وزارة النقل خطة تطوير شاملة لشبكة الطرق في القاهرة الكبرى، تشمل إنشاء محاور مرورية جديدة وتوسيع الطرق القائمة لتقليل الازدحام المروري وتحسين جودة الحياة للمواطنين.",
    date: getRecentDate(5)
  },
  {
    id: 7,
    category: "مصر",
    title: "افتتاح أكبر محطة للطاقة الشمسية في مصر بأسوان",
    content: "تم افتتاح أكبر محطة للطاقة الشمسية في مصر بمنطقة بنبان بأسوان، بقدرة إنتاجية تصل إلى 2000 ميجاوات، كجزء من خطة الدولة للاعتماد على الطاقة المتجددة وتقليل الانبعاثات الكربونية.",
    date: getRecentDate(6)
  },
  {
    id: 8,
    category: "اقتصاد",
    title: "ارتفاع الصادرات المصرية غير البترولية بنسبة 15%",
    content: "أعلنت وزارة التجارة والصناعة عن ارتفاع الصادرات المصرية غير البترولية بنسبة 15% خلال الربع الأخير، مع زيادة في قطاعات الحاصلات الزراعية والصناعات الغذائية والمنسوجات.",
    date: getRecentDate(7)
  },
  {
    id: 9,
    category: "تكنولوجيا",
    title: "شركات مصرية ناشئة تحقق نجاحات في مجال التكنولوجيا المالية",
    content: "شهد قطاع التكنولوجيا المالية في مصر نمواً ملحوظاً، مع نجاح عدة شركات ناشئة في جذب استثمارات كبيرة وتوسيع خدماتها، ما يعزز مكانة مصر كمركز إقليمي للابتكار المالي.",
    date: getRecentDate(8)
  },
  {
    id: 10,
    category: "صحة",
    title: "مبادرة رئاسية جديدة للكشف المبكر عن الأمراض المزمنة",
    content: "أعلنت وزارة الصحة عن مبادرة رئاسية جديدة للكشف المبكر عن الأمراض المزمنة، تشمل فحوصات مجانية للمواطنين في جميع المحافظات، ضمن جهود الدولة لتحسين المنظومة الصحية.",
    date: getRecentDate(9)
  }
];

/* ===== الأخبار الرياضية (تاريخ تلقائي) ===== */
const sportsNewsData = [
  {
    id: 1,
    category: "الأهلي",
    title: "الأهلي يحقق فوزاً مهماً في قمة الدوري المصري",
    content: "حقق النادي الأهلي فوزاً مهماً على غريمه التقليدي في قمة الدوري المصري الممتاز، في مباراة شهدت أداءً قوياً من الفريقين وأهدافاً رائعة، ليعزز موقفه في صدارة الترتيب.",
    date: getRecentDate(0)
  },
  {
    id: 2,
    category: "الزمالك",
    title: "الزمالك يضم صفقة جديدة لتدعيم صفوفه",
    content: "أعلن نادي الزمالك عن ضم لاعب دولي جديد لصفوفه في فترة الانتقالات الحالية، في إطار خطة تدعيم الفريق للمنافسة على البطولات المحلية والقارية خلال الموسم الجاري.",
    date: getRecentDate(1)
  },
  {
    id: 3,
    category: "المنتخب",
    title: "منتخب مصر يستعد لتصفيات كأس العالم",
    content: "بدأ منتخب مصر الوطني معسكراً تدريبياً مغلقاً استعداداً لتصفيات كأس العالم، بمشاركة جميع اللاعبين المحترفين في الخارج، تحت قيادة الجهاز الفني الجديد.",
    date: getRecentDate(2)
  },
  {
    id: 4,
    category: "الدوري المصري",
    title: "منافسة قوية على قمة ترتيب الدوري المصري",
    content: "شهدت الجولة الأخيرة من الدوري المصري منافسة قوية بين الأندية على المراكز الأولى، مع تقارب النقاط بين الأهلي والزمالك وبيراميدز، ما يعد بموسم مثير.",
    date: getRecentDate(3)
  },
  {
    id: 5,
    category: "عالمي",
    title: "ريال مدريد يحقق فوزاً كبيراً في دوري أبطال أوروبا",
    content: "حقق ريال مدريد الإسباني فوزاً كبيراً في دوري أبطال أوروبا، ليعزز موقفه في صدارة مجموعته ويتأهل رسمياً للدور المقبل، في مباراة شهدت أداءً هجومياً رائعاً.",
    date: getRecentDate(4)
  },
  {
    id: 6,
    category: "الأهلي",
    title: "الأهلي يتأهل لنهائي دوري أبطال أفريقيا",
    content: "تأهل النادي الأهلي لنهائي دوري أبطال أفريقيا بعد فوزه في مباراة نصف النهائي، ليحافظ على آماله في التتويج باللقب القاري، في إنجاز جديد يضاف لتاريخه الحافل.",
    date: getRecentDate(5)
  },
  {
    id: 7,
    category: "الزمالك",
    title: "الزمالك يستعد لمواجهة قوية في الكونفدرالية",
    content: "يستعد نادي الزمالك لمواجهة قوية في بطولة كأس الكونفدرالية الأفريقية، حيث يخوض الفريق تدريبات مكثفة استعداداً للمباراة المرتقبة أمام منافس قوي.",
    date: getRecentDate(6)
  },
  {
    id: 8,
    category: "عالمي",
    title: "برشلونة يعزز صدارته للدوري الإسباني بفوز جديد",
    content: "عزز نادي برشلونة صدارته للدوري الإسباني بفوز جديد، في مباراة شهدت أداءً هجومياً مميزاً من الفريق الكتالوني، ليواصل رحلة الدفاع عن لقبه.",
    date: getRecentDate(7)
  },
  {
    id: 9,
    category: "المنتخب",
    title: "منتخب مصر الأولمبي يتأهل لأولمبياد 2028",
    content: "تأهل منتخب مصر الأولمبي لأولمبياد 2028 بعد أداء مميز في التصفيات المؤهلة، في إنجاز جديد يعكس تطور الكرة المصرية على مستوى الفئات السنية.",
    date: getRecentDate(8)
  },
  {
    id: 10,
    category: "الدوري المصري",
    title: "بيراميدز يواصل نتائجه الإيجابية في الدوري",
    content: "واصل فريق بيراميدز نتائجه الإيجابية في الدوري المصري الممتاز، محققاً فوزاً مهماً يرفع رصيده من النقاط، ليدخل بقوة في دائرة المنافسة على المراكز الأولى.",
    date: getRecentDate(9)
  }
];

/* ===== قائمة المواقع ===== */
const egyosSites = [
  { name: "EGYOS Gold | أسعار الذهب", category: "أسواق ومعادن", desc: "أسعار أعيرة الذهب والجنيه الذهب والسبائك.", target: "gold", external: false },
  { name: "EGYOS FX | أسعار العملات", category: "بنوك وصرف", desc: "أسعار الدولار واليورو والريال مقابل الجنيه.", target: "currency", external: false },
  { name: "EGYOS Poultry | بورصة الدواجن", category: "ثروة داجنة", desc: "أسعار الفراخ والبيض يومياً.", target: "poultry", external: false },
  { name: "EGYOS Steel | الحديد والأسمنت", category: "مواد البناء", desc: "أسعار الحديد والأسمنت.", target: "goods", external: false },
  { name: "EGYOS Market | السلع الغذائية", category: "أسواق التجزئة", desc: "أسعار السلع الأساسية.", target: "goods", external: false },
  { name: "EGYOS Energy | الوقود والطاقة", category: "طاقة وبترول", desc: "أسعار البنزين والسولار والبوتاجاز.", target: "fuel", external: false },
  { name: "EGYOS Fresh | الخضروات والفاكهة", category: "أسواق طازجة", desc: "أسعار الخضروات والفاكهة.", target: "veggies", external: false },
  { name: "EGYOS News | أخبارنا", category: "أخبار EGYOS", desc: "أخبار محلية مكتوبة من تحريرنا.", target: "news", external: false },
  { name: "EGYOS Sports News | رياضة", category: "رياضة EGYOS", desc: "أخبار الرياضة من تحريرنا.", target: "sports-news", external: false },
  { name: "EGYOS Sports | دليل الرياضة", category: "رياضة", desc: "دليل أفضل المواقع الرياضية.", target: "sports", external: false },
  { name: "EGYOS Tools | أدوات حصرية", category: "أدوات EGYOS", desc: "حاسبات ومحولات شغالة جوه الموقع.", target: "tools", external: false },
  { name: "EGYOS Gov | الخدمات الحكومية", category: "خدمات رسمية", desc: "روابط المنصات الحكومية الرسمية.", target: "gov", external: false },
  { name: "تواصل معنا", category: "دعم", desc: "راسلنا واقترح.", target: "contact", external: false },
  { name: "فريق EGYOS", category: "عن المشروع", desc: "تعرّف على الفريق.", target: "team", external: false }
];

/* ===== تحميل البيانات ===== */
function loadMarketData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return JSON.parse(JSON.stringify(defaultMarketData));
    return { ...JSON.parse(JSON.stringify(defaultMarketData)), ...JSON.parse(saved) };
  } catch {
    return JSON.parse(JSON.stringify(defaultMarketData));
  }
}
let marketData = loadMarketData();

/* ===== دوال مساعدة ===== */
function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_LIST_KEY) || "[]"); }
  catch { return []; }
}
function saveUsers(list) { localStorage.setItem(USERS_LIST_KEY, JSON.stringify(list)); }

function showToast(text) {
  const toast = document.getElementById("welcomeToast");
  document.getElementById("welcomeText").textContent = text;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
}
function closeToast() { document.getElementById("welcomeToast").classList.remove("show"); }

/* ===== عرض الجداول ===== */
function renderGold() {
  document.getElementById("goldTableBody").innerHTML = marketData.gold.map(g => `
    <tr><td>${g.name}</td><td>${g.buy}</td><td>${g.sell}</td><td><span class="badge-${g.status}">${g.statusText}</span></td></tr>`).join("");
  document.getElementById("goldUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderCurrency() {
  document.getElementById("currencyTableBody").innerHTML = marketData.currency.map(c => `
    <tr><td>${c.name}</td><td>${c.code}</td><td>${c.buy}</td><td>${c.sell}</td></tr>`).join("");
  document.getElementById("currencyUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderPoultry() {
  document.getElementById("poultryTableBody").innerHTML = marketData.poultry.map(p => `
    <tr><td>${p.name}</td><td>${p.farm}</td><td>${p.consumer}</td><td>${p.unit}</td></tr>`).join("");
  document.getElementById("poultryUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderGoods() {
  document.getElementById("goodsTableBody").innerHTML = marketData.goods.map(g => `
    <tr><td>${g.name}</td><td>${g.price}</td><td>${g.unit}</td><td>${g.category}</td></tr>`).join("");
  document.getElementById("goodsUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderFuel() {
  document.getElementById("fuelTableBody").innerHTML = marketData.fuel.map(f => `
    <tr><td>${f.name}</td><td>${f.price}</td><td>${f.unit}</td></tr>`).join("");
  document.getElementById("fuelUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderVeggies() {
  document.getElementById("veggiesTableBody").innerHTML = marketData.veggies.map(v => `
    <tr><td>${v.name}</td><td>${v.price}</td><td>${v.unit}</td><td><span class="badge-${v.status}">${v.statusText}</span></td></tr>`).join("");
  document.getElementById("veggiesUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}

function renderTicker() {
  const grid = document.getElementById("homeTickerGrid");
  const g21 = marketData.gold.find(g => g.name.includes("21"));
  const usd = marketData.currency.find(c => c.code === "USD");
  const white = marketData.poultry.find(p => p.name.includes("البيضاء"));
  const steel = marketData.goods.find(g => g.name.includes("الاستثماري"));
  grid.innerHTML = `
    <div class="ticker-card" onclick="switchSite('gold')"><span class="ticker-label">الذهب عيار 21</span><strong class="ticker-val">${g21 ? g21.sell : "—"}</strong><span class="ticker-sub">عرض باقي الأعيرة ←</span></div>
    <div class="ticker-card" onclick="switchSite('currency')"><span class="ticker-label">الدولار الأمريكي</span><strong class="ticker-val">${usd ? usd.sell : "—"}</strong><span class="ticker-sub">عرض العملات ←</span></div>
    <div class="ticker-card" onclick="switchSite('poultry')"><span class="ticker-label">الفراخ البيضاء</span><strong class="ticker-val">${white ? white.farm : "—"}</strong><span class="ticker-sub">عرض الدواجن ←</span></div>
    <div class="ticker-card" onclick="switchSite('goods')"><span class="ticker-label">الحديد الاستثماري</span><strong class="ticker-val">${steel ? steel.price : "—"}</strong><span class="ticker-sub">عرض السلع ←</span></div>`;
}

/* ===== عرض الأخبار ===== */
function renderNewsGrid(newsArray, containerId, limit) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = limit ? newsArray.slice(0, limit) : newsArray;
  container.innerHTML = items.map(n => `
    <div class="news-card">
      <span class="news-category">${n.category}</span>
      <h4>${n.title}</h4>
      <p>${n.content}</p>
      <span class="news-date">📅 ${n.date}</span>
    </div>`).join("");
}

function filterNews(cat, btn) {
  document.querySelectorAll("#site-news .filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const filtered = cat === "all" ? newsData : newsData.filter(n => n.category === cat);
  renderNewsGrid(filtered, "allNewsGrid");
}

function filterSports(cat, btn) {
  document.querySelectorAll("#site-sports-news .filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const filtered = cat === "all" ? sportsNewsData : sportsNewsData.filter(n => n.category === cat);
  renderNewsGrid(filtered, "allSportsNewsGrid");
}

/* ===== عرض المواقع ===== */
function renderSites(list) {
  const grid = document.getElementById("sitesGrid");
  const count = document.getElementById("sitesCount");
  grid.innerHTML = "";
  count.textContent = `عدد المواقع: ${list.length}`;
  list.forEach(site => {
    const card = document.createElement("div");
    card.className = "site-card";
    const action = site.external
      ? `<a href="${site.url}" target="_blank" class="site-action">فتح الموقع ↗</a>`
      : `<button class="site-action" onclick="switchSite('${site.target}')">دخول ←</button>`;
    card.innerHTML = `<div><span class="site-tag">${site.category}</span><h4>${site.name}</h4><p>${site.desc}</p></div>${action}`;
    grid.appendChild(card);
  });
}

function renderSportsSites() {
  const grid = document.getElementById("sportsSitesGrid");
  const sports = egyosSites.filter(s => s.category.includes("رياض"));
  grid.innerHTML = "";
  sports.forEach(s => {
    const card = document.createElement("div");
    card.className = "site-card";
    card.innerHTML = `<div><span class="site-tag">${s.category}</span><h4>${s.name}</h4><p>${s.desc}</p></div><button class="site-action" onclick="switchSite('${s.target}')">دخول ←</button>`;
    grid.appendChild(card);
  });
}

/* ===== التنقل ===== */
function switchSite(siteKey) {
  document.querySelectorAll(".site-view").forEach(s => s.classList.remove("active"));
  const target = document.getElementById(`site-${siteKey}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.site === siteKey);
  });

  const titles = {
    home: { t: "EGYOS", s: "أسعار وأخبار وخدمات مصر" },
    news: { t: "أخبار EGYOS", s: "أخبار من تحريرنا" },
    "sports-news": { t: "رياضة EGYOS", s: "أخبار الرياضة" },
    gold: { t: "EGYOS Gold", s: "أسعار الذهب" },
    currency: { t: "EGYOS FX", s: "أسعار العملات" },
    poultry: { t: "EGYOS Poultry", s: "بورصة الدواجن" },
    goods: { t: "EGYOS Market", s: "السلع" },
    fuel: { t: "EGYOS Energy", s: "الوقود" },
    veggies: { t: "EGYOS Fresh", s: "الخضروات" },
    sports: { t: "EGYOS Sports", s: "دليل الرياضة" },
    tools: { t: "EGYOS Tools", s: "الأدوات" },
    gov: { t: "EGYOS Gov", s: "الخدمات الحكومية" },
    contact: { t: "تواصل معنا", s: "الدعم والاقتراحات" },
    admin: { t: "لوحة المسؤول", s: "الإدارة" },
    team: { t: "فريق EGYOS", s: "الفريق" }
  };
  if (titles[siteKey]) {
    document.getElementById("currentSiteName").textContent = titles[siteKey].t;
    document.getElementById("currentSiteTag").textContent = titles[siteKey].s;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
  localStorage.setItem("egyos_last_site", siteKey);
}

/* ===== البحث ===== */
function filterSites() {
  const q = document.getElementById("globalSearch").value.trim().toLowerCase();
  if (!document.getElementById("site-home").classList.contains("active")) switchSite("home");
  if (!q) { renderSites(egyosSites); return; }
  const filtered = egyosSites.filter(s =>
    s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)
  );
  renderSites(filtered);
}

/* ===== الوضع الليلي ===== */
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  document.getElementById("themeToggle").textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
}

/* ===== الساعة ===== */
function updateClock() {
  const el = document.getElementById("egyptClock");
  if (!el) return;
  const cairo = new Date(new Date().toLocaleString("en-US", { timeZone: "Africa/Cairo" }));
  el.textContent = `${String(cairo.getHours()).padStart(2,"0")}:${String(cairo.getMinutes()).padStart(2,"0")}:${String(cairo.getSeconds()).padStart(2,"0")}`;
}

/* ===== التسجيل الإجباري ===== */
function mandatoryLogin() {
  const name = document.getElementById("mandName").value.trim();
  const email = document.getElementById("mandEmail").value.trim();
  const pass = document.getElementById("mandPassword").value;
  const msg = document.getElementById("mandMessage");

  if (!name || !email || !pass) {
    msg.textContent = "❌ املأ كل الحقول";
    msg.style.color = "#c62828";
    return;
  }
  if (!email.includes("@")) {
    msg.textContent = "❌ بريد إلكتروني غير صالح";
    msg.style.color = "#c62828";
    return;
  }
  if (pass.length < 4) {
    msg.textContent = "❌ كلمة المرور 4 أحرف على الأقل";
    msg.style.color = "#c62828";
    return;
  }

  const users = getUsers();
  users.push({ name, email, date: new Date().toLocaleString("ar-EG") });
  saveUsers(users);

  localStorage.setItem(USER_KEY, JSON.stringify({ name, email, date: new Date().toISOString() }));

  msg.textContent = `✅ أهلاً ${name}! جاري الدخول...`;
  msg.style.color = "#2e7d32";

  setTimeout(() => {
    document.getElementById("mandatoryAuth").style.display = "none";
    document.getElementById("loginBtn").textContent = `👤 ${name}`;
    showToast(`أهلاً بيك يا ${name}! 🇪🇬`);
  }, 1200);
}

/* ===== تسجيل الدخول العادي ===== */
function openAuthModal() {
  const user = localStorage.getItem(USER_KEY);
  if (user) { showToast(`أهلاً ${JSON.parse(user).name}! أنت مسجل بالفعل.`); return; }
  document.getElementById("authModal").classList.add("open");
}
function closeAuthModal() { document.getElementById("authModal").classList.remove("open"); }
function doLogin() {
  const name = document.getElementById("authName").value.trim();
  const email = document.getElementById("authEmail").value.trim();
  const pass = document.getElementById("authPassword").value;
  const msg = document.getElementById("authMessage");
  if (!name || !email || !pass) { msg.textContent = "❌ املأ كل الحقول"; msg.style.color = "#c62828"; return; }
  const users = getUsers();
  users.push({ name, email, date: new Date().toLocaleString("ar-EG") });
  saveUsers(users);
  localStorage.setItem(USER_KEY, JSON.stringify({ name, email }));
  msg.textContent = `✅ أهلاً ${name}!`;
  msg.style.color = "#2e7d32";
  document.getElementById("loginBtn").textContent = `👤 ${name}`;
  setTimeout(() => { closeAuthModal(); showToast(`أهلاً ${name}!`); }, 1000);
}
function doRegister() {
  const name = document.getElementById("authName").value.trim();
  const msg = document.getElementById("authMessage");
  if (!name) { msg.textContent = "❌ اكتب اسمك"; msg.style.color = "#c62828"; return; }
  msg.textContent = `✅ كمل بياناتك واضغط دخول يا ${name}`;
  msg.style.color = "#2e7d32";
}

/* ===== تحديث الأسعار ===== */
function openPriceUpdater() {
  const g21 = marketData.gold.find(g => g.name.includes("21"));
  const usd = marketData.currency.find(c => c.code === "USD");
  const white = marketData.poultry.find(p => p.name.includes("البيضاء"));
  const steel = marketData.goods.find(g => g.name.includes("الاستثماري"));
  document.getElementById("inpGold21Sell").value = g21 ? g21.sell : "";
  document.getElementById("inpGold21Buy").value = g21 ? g21.buy : "";
  document.getElementById("inpUsdSell").value = usd ? usd.sell : "";
  document.getElementById("inpPoultryWhite").value = white ? white.farm : "";
  document.getElementById("inpSteel").value = steel ? steel.price : "";
  document.getElementById("inpUpdateDate").value = marketData.lastUpdated;
  document.getElementById("priceModal").classList.add("open");
}
function closePriceUpdater() { document.getElementById("priceModal").classList.remove("open"); }
function saveDailyPrices() {
  marketData.lastUpdated = document.getElementById("inpUpdateDate").value || "التحديث اليومي";
  const g21Sell = document.getElementById("inpGold21Sell").value;
  const g21Buy = document.getElementById("inpGold21Buy").value;
  const usdSell = document.getElementById("inpUsdSell").value;
  const poultryWhite = document.getElementById("inpPoultryWhite").value;
  const steel = document.getElementById("inpSteel").value;
  const g21 = marketData.gold.find(g => g.name.includes("21"));
  if (g21) { if (g21Sell) g21.sell = g21Sell; if (g21Buy) g21.buy = g21Buy; }
  const usd = marketData.currency.find(c => c.code === "USD");
  if (usd && usdSell) usd.sell = usdSell;
  const white = marketData.poultry.find(p => p.name.includes("البيضاء"));
  if (white && poultryWhite) white.farm = poultryWhite;
  const steelItem = marketData.goods.find(g => g.name.includes("الاستثماري"));
  if (steelItem && steel) steelItem.price = steel;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(marketData));
  renderAll();
  closePriceUpdater();
  showToast("✅ تم تحديث الأسعار");
}
function resetDefaultPrices() {
  localStorage.removeItem(STORAGE_KEY);
  marketData = JSON.parse(JSON.stringify(defaultMarketData));
  renderAll();
  closePriceUpdater();
  showToast("🔄 تمت الاستعادة");
}

/* ===== الأدوات ===== */
const currencyRates = { USD: 49.65, EUR: 52.35, GBP: 62.75, SAR: 13.23, AED: 13.52, KWD: 161.40, EGP: 1 };

function convertCurrency() {
  const amount = parseFloat(document.getElementById("convAmount").value);
  const from = document.getElementById("convFrom").value;
  const to = document.getElementById("convTo").value;
  const res = document.getElementById("convResult");
  if (isNaN(amount)) { res.textContent = "❌ مبلغ غير صحيح"; return; }
  const final = (amount * currencyRates[from]) / currencyRates[to];
  res.textContent = `${amount} ${from} = ${final.toFixed(2)} ${to}`;
}

function calcAge() {
  const birth = document.getElementById("birthDate").value;
  const res = document.getElementById("ageResult");
  if (!birth) { res.textContent = "❌ اختر تاريخ ميلادك"; return; }
  const b = new Date(birth), now = new Date();
  let years = now.getFullYear() - b.getFullYear();
  let months = now.getMonth() - b.getMonth();
  let days = now.getDate() - b.getDate();
  if (days < 0) { months--; days += 30; }
  if (months < 0) { years--; months += 12; }
  res.textContent = `عمرك: ${years} سنة و ${months} شهر و ${days} يوم 🎂`;
}

function convertUnit() {
  const val = parseFloat(document.getElementById("unitValue").value);
  const type = document.getElementById("unitType").value;
  const res = document.getElementById("unitResult");
  if (isNaN(val)) { res.textContent = "❌ قيمة غير صحيحة"; return; }
  let out = "";
  if (type === "km") out = `${val} كم = ${(val*1000).toFixed(2)} متر`;
  else if (type === "kg") out = `${val} كجم = ${(val*1000).toFixed(2)} جرام`;
  else if (type === "c") out = `${val}° مئوي = ${((val*9/5)+32).toFixed(2)}° فهرنهايت`;
  else if (type === "m2") out = `${val} م² = ${(val*10.764).toFixed(2)} قدم²`;
  else if (type === "l") out = `${val} لتر = ${(val*1000).toFixed(0)} مل`;
  res.textContent = out;
}

function genPassword() {
  const len = parseInt(document.getElementById("passLength").value) || 12;
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let pass = "";
  for (let i = 0; i < len; i++) pass += chars.charAt(Math.floor(Math.random() * chars.length));
  document.getElementById("passResult").textContent = pass;
}

function calcZakat() {
  const val = parseFloat(document.getElementById("zakatValue").value);
  const res = document.getElementById("zakatResult");
  if (isNaN(val) || val <= 0) { res.textContent = "❌ مبلغ غير صحيح"; return; }
  res.textContent = `الزكاة = ${(val * 0.025).toFixed(2)} ج.م (2.5%)`;
}

function calcLoan() {
  const amount = parseFloat(document.getElementById("loanAmount").value);
  const months = parseInt(document.getElementById("loanMonths").value);
  const rate = parseFloat(document.getElementById("loanRate").value);
  const res = document.getElementById("loanResult");
  if (isNaN(amount) || isNaN(months) || isNaN(rate) || months <= 0) {
    res.textContent = "❌ بيانات غير صحيحة"; return;
  }
  const monthlyRate = rate / 100 / 12;
  let monthly;
  if (monthlyRate === 0) monthly = amount / months;
  else monthly = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
  res.textContent = `القسط الشهري ≈ ${monthly.toFixed(2)} ج.م — الإجمالي ≈ ${(monthly*months).toFixed(2)} ج.م`;
}

function calcNetSalary() {
  const gross = parseFloat(document.getElementById("grossSalary").value);
  const res = document.getElementById("salaryResult");
  if (isNaN(gross) || gross <= 0) { res.textContent = "❌ راتب غير صحيح"; return; }
  const insurance = gross * 0.11;
  const tax = gross > 10000 ? (gross - 10000) * 0.1 : 0;
  const net = gross - insurance - tax;
  res.textContent = `التأمينات: ${insurance.toFixed(0)} | الضريبة: ${tax.toFixed(0)} | الصافي: ${net.toFixed(0)} ج.م`;
}

/* ===== التواصل (3 رسائل) ===== */
function sendMessage() {
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const msg = document.getElementById("contactMessage").value.trim();
  const status = document.getElementById("contactStatus");
  let sent = parseInt(localStorage.getItem(CONTACT_KEY) || "0");
  if (sent >= 3) { status.textContent = "⚠️ وصلت للحد الأقصى (3 رسائل)."; status.style.color = "#c62828"; return; }
  if (!name || !email || !msg) { status.textContent = "❌ املأ كل الحقول"; status.style.color = "#c62828"; return; }
  sent++;
  localStorage.setItem(CONTACT_KEY, sent);
  const remaining = 3 - sent;
  status.textContent = `✅ تم إرسال رسالتك! متبقي لك ${remaining} رسالة`;
  status.style.color = "#2e7d32";
  document.getElementById("contactName").value = "";
  document.getElementById("contactEmail").value = "";
  document.getElementById("contactMessage").value = "";
  if (remaining === 0) {
    setTimeout(() => { status.textContent = "⚠️ انتهت رسائلك الـ 3."; status.style.color = "#c62828"; }, 3000);
  }
}

/* ===== لوحة المسؤول ===== */
function adminLogin() {
  const pass = document.getElementById("adminPass").value;
  const status = document.getElementById("adminStatus");
  if (pass === ADMIN_PASS) {
    status.textContent = "✅ مرحباً بك يا حازم!";
    status.style.color = "#2e7d32";
    document.getElementById("adminData").style.display = "block";
    const users = getUsers();
    const tb = document.getElementById("adminUsersTable");
    if (users.length === 0) {
      tb.innerHTML = `<tr><td colspan="4" style="text-align:center;">لا يوجد مستخدمون بعد</td></tr>`;
    } else {
      tb.innerHTML = users.map((u, i) => `
        <tr><td>${i+1}</td><td>${u.name}</td><td>${u.email}</td><td>${u.date}</td></tr>`).join("");
    }
  } else {
    status.textContent = "❌ كلمة المرور غلط";
    status.style.color = "#c62828";
    document.getElementById("adminData").style.display = "none";
  }
}

/* ===== أزرار عائمة ===== */
function scrollToTop() { window.scrollTo({ top: 0, behavior: "smooth" }); }
function handleScroll() {
  const btn = document.getElementById("backToTop");
  if (window.scrollY > 400) btn.classList.add("show");
  else btn.classList.remove("show");
}

function closeModalOnBackdrop(e, id) {
  if (e.target.id === id) document.getElementById(id).classList.remove("open");
}

function updateVisitors() {
  let v = parseInt(localStorage.getItem(VISIT_KEY) || "0");
  v++;
  localStorage.setItem(VISIT_KEY, v);
  document.getElementById("visitorCount").textContent = v.toLocaleString("ar-EG");
}

/* ===== الرسم الكامل ===== */
function renderAll() {
  renderGold(); renderCurrency(); renderPoultry(); renderGoods(); renderFuel(); renderVeggies();
  renderTicker();
  renderSites(egyosSites);
  renderSportsSites();
  renderNewsGrid(newsData, "allNewsGrid");
  renderNewsGrid(newsData, "homeNewsGrid", 3);
  renderNewsGrid(sportsNewsData, "allSportsNewsGrid");
  renderNewsGrid(sportsNewsData, "homeSportsNewsGrid", 3);
  document.getElementById("lastUpdateBadge").textContent = "آخر تحديث: " + marketData.lastUpdated;
}

/* ===== التهيئة ===== */
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem(THEME_KEY) === "dark") {
    document.body.classList.add("dark-mode");
    document.getElementById("themeToggle").textContent = "☀️";
  }
  renderAll();
  updateClock();
  setInterval(updateClock, 1000);
  updateVisitors();
  window.addEventListener("scroll", handleScroll);

  const user = localStorage.getItem(USER_KEY);
  if (user) {
    document.getElementById("mandatoryAuth").style.display = "none";
    document.getElementById("loginBtn").textContent = `👤 ${JSON.parse(user).name}`;
  } else {
    document.getElementById("mandatoryAuth").style.display = "grid";
  }

  const last = localStorage.getItem("egyos_last_site");
  if (last && last !== "home" && document.getElementById(`site-${last}`)) {
    switchSite(last);
  }

  setTimeout(() => {
    if (user) showToast(`أهلاً بعودتك يا ${JSON.parse(user).name}! 🇪🇬`);
  }, 1500);

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); document.getElementById("globalSearch").focus(); }
    if (e.key === "Escape") {
      document.getElementById("authModal").classList.remove("open");
      document.getElementById("priceModal").classList.remove("open");
    }
  });

  console.log("%c🇪🇬 EGYOS v3.1 — جاهز!", "color:#c99a3f;font-size:16px;font-weight:bold;");
});