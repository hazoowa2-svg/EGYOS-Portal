/* ====== EGYOS v5.1 — app.js (بيانات موسعة وأقسام جديدة) ====== */

const STORAGE_KEY = "egyos_prices_v6";
const THEME_KEY = "egyos_theme_v3";
const USER_KEY = "egyos_user_v3";
const USERS_LIST_KEY = "egyos_users_list_v3";
const VISIT_KEY = "egyos_visits_v3";
const CONTACT_KEY = "egyos_contacts_v3";
const ADMIN_PASS = "hazem2026";
const SECRET_CODE = "00998877665544332211";

let typedCode = "";

/* ===== دالة توليد تاريخ حديث ===== */
function getRecentDate(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const days = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

/* ===== البيانات الموسعة ===== */
const defaultMarketData = {
  lastUpdated: "التحديث اليومي",
  
  // 1. الذهب والفضة
  gold: [
    { name: "ذهب عيار 24", buy: "4,295 ج.م", sell: "4,320 ج.م", status: "up", statusText: "مرتفع" },
    { name: "ذهب عيار 21", buy: "3,760 ج.م", sell: "3,780 ج.م", status: "up", statusText: "مرتفع" },
    { name: "ذهب عيار 18", buy: "3,222 ج.م", sell: "3,240 ج.م", status: "stable", statusText: "مستقر" },
    { name: "ذهب عيار 14", buy: "2,506 ج.م", sell: "2,520 ج.م", status: "stable", statusText: "مستقر" },
    { name: "الجنيه الذهب (8 جرام)", buy: "30,080 ج.م", sell: "30,240 ج.م", status: "up", statusText: "مرتفع" },
    { name: "فضة عيار 925", buy: "40 ج.م", sell: "42 ج.م", status: "stable", statusText: "مستقر" },
    { name: "أونصة الذهب", buy: "135,000 ج.م", sell: "136,000 ج.م", status: "up", statusText: "مرتفع" },
    { name: "أونصة الفضة", buy: "1,200 ج.م", sell: "1,220 ج.م", status: "stable", statusText: "مستقر" }
  ],

  // 2. العملات
  currency: [
    { name: "الدولار الأمريكي", code: "USD", buy: "49.55 ج.م", sell: "49.65 ج.م" },
    { name: "اليورو الأوروبي", code: "EUR", buy: "52.10 ج.م", sell: "52.35 ج.م" },
    { name: "الجنيه الإسترليني", code: "GBP", buy: "62.40 ج.م", sell: "62.75 ج.م" },
    { name: "الريال السعودي", code: "SAR", buy: "13.19 ج.م", sell: "13.23 ج.م" },
    { name: "الدرهم الإماراتي", code: "AED", buy: "13.48 ج.م", sell: "13.52 ج.م" },
    { name: "الدينار الكويتي", code: "KWD", buy: "160.80 ج.م", sell: "161.40 ج.م" },
    { name: "الدينار البحريني", code: "BHD", buy: "131.00 ج.م", sell: "131.50 ج.م" },
    { name: "الريال القطري", code: "QAR", buy: "13.60 ج.م", sell: "13.65 ج.م" }
  ],

  // 3. الدواجن (أكثر من 20 نوع)
  poultry: [
    { name: "فراخ بيضاء", farm: "78 ج.م", consumer: "86 - 90 ج.م", unit: "كيلو" },
    { name: "فراخ ساسو", farm: "92 ج.م", consumer: "100 - 105 ج.م", unit: "كيلو" },
    { name: "فراخ بلدي", farm: "115 ج.م", consumer: "125 - 130 ج.م", unit: "كيلو" },
    { name: "فراخ رومي", farm: "95 ج.م", consumer: "110 ج.م", unit: "كيلو" },
    { name: "بط", farm: "85 ج.م", consumer: "95 ج.م", unit: "كيلو" },
    { name: "حمام", farm: "120 ج.م", consumer: "130 ج.م", unit: "زوج" },
    { name: "أرانب", farm: "90 ج.م", consumer: "100 ج.م", unit: "كيلو" },
    { name: "بانيه", farm: "—", consumer: "185 - 195 ج.م", unit: "كيلو" },
    { name: "وراك", farm: "—", consumer: "90 - 95 ج.م", unit: "كيلو" },
    { name: "صدور", farm: "—", consumer: "180 - 190 ج.م", unit: "كيلو" },
    { name: "أجنحة", farm: "—", consumer: "60 - 70 ج.م", unit: "كيلو" },
    { name: "كبدة فراخ", farm: "—", consumer: "80 - 90 ج.م", unit: "كيلو" },
    { name: "قوانص", farm: "—", consumer: "70 - 80 ج.م", unit: "كيلو" },
    { name: "بيض أبيض", farm: "148 ج.م", consumer: "158 ج.م", unit: "كرتونة 30" },
    { name: "بيض أحمر", farm: "152 ج.م", consumer: "162 ج.م", unit: "كرتونة 30" },
    { name: "بيض بلدي", farm: "160 ج.م", consumer: "170 ج.م", unit: "كرتونة 30" },
    { name: "بيض بط", farm: "180 ج.م", consumer: "190 ج.م", unit: "كرتونة 30" },
    { name: "بيض رومي", farm: "200 ج.م", consumer: "210 ج.م", unit: "كرتونة 30" },
    { name: "بيض سمان", farm: "50 ج.م", consumer: "60 ج.م", unit: "طبق 20" }
  ],

  // 4. اللحوم
  meat: [
    { name: "لحم بقري كندوز", price: "400 ج.م", unit: "كيلو" },
    { name: "لحم بقري بلدي", price: "450 ج.م", unit: "كيلو" },
    { name: "لحم ضاني", price: "500 ج.م", unit: "كيلو" },
    { name: "لحم جاموسي", price: "380 ج.م", unit: "كيلو" },
    { name: "مفروم بلدي", price: "420 ج.م", unit: "كيلو" },
    { name: "سجق بلدي", price: "350 ج.م", unit: "كيلو" },
    { name: "بسطرمة", price: "500 ج.م", unit: "كيلو" }
  ],

  // 5. الأسماك
  fish: [
    { name: "بلطي", price: "90 ج.م", unit: "كيلو" },
    { name: "بوري", price: "120 ج.م", unit: "كيلو" },
    { name: "دنيس", price: "250 ج.م", unit: "كيلو" },
    { name: "قاروص", price: "280 ج.م", unit: "كيلو" },
    { name: "جمبري", price: "400 ج.م", unit: "كيلو" },
    { name: "سبيط (كاليماري)", price: "300 ج.م", unit: "كيلو" },
    { name: "سالمون", price: "350 ج.م", unit: "كيلو" }
  ],

  // 6. الخضروات (أكثر من 20 نوع)
  veggies: [
    { name: "طماطم", price: "12 ج.م", unit: "كيلو", status: "up", statusText: "مرتفع" },
    { name: "بطاطس", price: "15 ج.م", unit: "كيلو", status: "stable", statusText: "مستقر" },
    { name: "بصل", price: "10 ج.م", unit: "كيلو", status: "down", statusText: "منخفض" },
    { name: "خيار", price: "18 ج.م", unit: "كيلو", status: "up", statusText: "مرتفع" },
    { name: "جزر", price: "14 ج.م", unit: "كيلو", status: "stable", statusText: "مستقر" },
    { name: "ليمون", price: "25 ج.م", unit: "كيلو", status: "up", statusText: "مرتفع" },
    { name: "موز", price: "35 ج.م", unit: "كيلو", status: "stable", statusText: "مستقر" },
    { name: "تفاح", price: "65 ج.م", unit: "كيلو", status: "up", statusText: "مرتفع" },
    { name: "باذنجان", price: "12 ج.م", unit: "كيلو", status: "stable", statusText: "مستقر" },
    { name: "كوسة", price: "10 ج.م", unit: "كيلو", status: "down", statusText: "منخفض" },
    { name: "فلفل أخضر", price: "15 ج.م", unit: "كيلو", status: "up", statusText: "مرتفع" },
    { name: "ملوخية", price: "20 ج.م", unit: "كيلو", status: "stable", statusText: "مستقر" },
    { name: "سبانخ", price: "15 ج.م", unit: "كيلو", status: "stable", statusText: "مستقر" },
    { name: "فراولة", price: "45 ج.م", unit: "كيلو", status: "up", statusText: "مرتفع" },
    { name: "برتقال", price: "20 ج.م", unit: "كيلو", status: "stable", statusText: "مستقر" },
    { name: "عنب", price: "40 ج.م", unit: "كيلو", status: "up", statusText: "مرتفع" }
  ],

  // 7. السلع الغذائية
  goods: [
    { name: "أرز معبأ", price: "32 ج.م", unit: "كيلو" },
    { name: "سكر معبأ", price: "35 ج.م", unit: "كيلو" },
    { name: "زيت خليط", price: "65 ج.م", unit: "لتر" },
    { name: "مكرونة", price: "25 ج.م", unit: "كيلو" },
    { name: "دقيق فاخر", price: "30 ج.م", unit: "كيلو" },
    { name: "شاي", price: "80 ج.م", unit: "علبة 250 جم" }
  ],

  // 8. مواد البناء
  building: [
    { name: "حديد عز", price: "40,200 ج.م", unit: "طن" },
    { name: "حديد استثماري", price: "38,500 ج.م", unit: "طن" },
    { name: "أسمنت رمادي", price: "2,850 ج.م", unit: "طن" },
    { name: "رمل", price: "1,200 ج.م", unit: "متر مكعب" },
    { name: "طوب طفلي", price: "1,500 ج.م", unit: "ألف طوبة" }
  ],

  // 9. الوقود
  fuel: [
    { name: "بنزين 80", price: "13.75 ج.م", unit: "لتر" },
    { name: "بنزين 92", price: "15.25 ج.م", unit: "لتر" },
    { name: "بنزين 95", price: "17.00 ج.م", unit: "لتر" },
    { name: "سولار", price: "13.50 ج.م", unit: "لتر" },
    { name: "أسطوانة بوتاجاز", price: "150.00 ج.م", unit: "أسطوانة" }
  ],

  // 10. قطع غيار السيارات
  cars: [
    { name: "زيت موتور (4 لتر)", price: "800 ج.م", unit: "عبوة" },
    { name: "فلتر زيت", price: "120 ج.م", unit: "قطعة" },
    { name: "فلتر هواء", price: "150 ج.م", unit: "قطعة" },
    { name: "بطارية سيارة", price: "1,500 ج.م", unit: "بطارية" },
    { name: "إطار مقاس 15", price: "2,000 ج.م", unit: "إطار" }
  ],

  // ===== الأقسام الجديدة (الـ 10 التانيين) =====
  
  // 11. الأعلاف
  feeds: [
    { name: "ذرة صفراء", price: "12,000 ج.م", unit: "طن" },
    { name: "صويا", price: "25,000 ج.م", unit: "طن" },
    { name: "نخالة", price: "8,500 ج.م", unit: "طن" },
    { name: "علف تسمين", price: "15,000 ج.م", unit: "طن" }
  ],

  // 12. الأسمدة والمبيدات
  fertilizer: [
    { name: "يوريا", price: "12,500 ج.م", unit: "طن" },
    { name: "سماد سوبر فوسفات", price: "9,000 ج.م", unit: "طن" },
    { name: "مبيد حشري", price: "450 ج.م", unit: "لتر" }
  ],

  // 13. الأدوية
  medicine: [
    { name: "باراسيتامول", price: "25 ج.م", unit: "شريط" },
    { name: "فيتامين سي", price: "40 ج.م", unit: "علبة" },
    { name: "كمامات طبية", price: "50 ج.م", unit: "علبة 50" }
  ],

  // 14. مستلزمات المدارس
  school: [
    { name: "كشكول 60 ورقة", price: "15 ج.م", unit: "كشكول" },
    { name: "قلم جاف", price: "5 ج.م", unit: "قلم" },
    { name: "شنطة مدرسية", price: "250 ج.م", unit: "شنطة" }
  ],

  // 15. الأجهزة الكهربائية
  appliances: [
    { name: "بوتاجاز 5 شعلة", price: "12,000 ج.م", unit: "بوتاجاز" },
    { name: "تلاجة 16 قدم", price: "25,000 ج.م", unit: "تلاجة" },
    { name: "غسالة أطباق", price: "18,000 ج.م", unit: "غسالة" }
  ],

  // 16. الإلكترونيات
  electronics: [
    { name: "آيفون 15", price: "60,000 ج.م", unit: "موبايل" },
    { name: "سامسونج S24", price: "45,000 ج.م", unit: "موبايل" },
    { name: "شاشة 55 بوصة", price: "20,000 ج.م", unit: "شاشة" }
  ],

  // 17. الأثاث
  furniture: [
    { name: "غرفة نوم", price: "35,000 ج.م", unit: "غرفة" },
    { name: "سفرة 6 أفراد", price: "25,000 ج.م", unit: "سفرة" },
    { name: "أنتريه", price: "20,000 ج.م", unit: "أنتريه" }
  ],

  // 18. الملابس
  clothes: [
    { name: "تيشيرت رجالي", price: "150 ج.م", unit: "قطعة" },
    { name: "بنطلون جينز", price: "350 ج.م", unit: "قطعة" },
    { name: "فستان حريمي", price: "500 ج.م", unit: "قطعة" }
  ],

  // 19. مستحضرات التجميل
  cosmetics: [
    { name: "كريم مرطب", price: "120 ج.م", unit: "علبة" },
    { name: "عطر رجالي", price: "800 ج.م", unit: "زجاجة" },
    { name: "شامبو", price: "90 ج.م", unit: "زجاجة" }
  ],

  // 20. الخدمات الرقمية
  digital: [
    { name: "باقة إنترنت 100 جيجا", price: "200 ج.م", unit: "باقة" },
    { name: "اشتراك نتفليكس", price: "165 ج.م", unit: "شهر" },
    { name: "شحن موبايل 100 جنيه", price: "100 ج.م", unit: "شحن" }
  ]
};

/* ===== قائمة الأقسام (20 قسم) ===== */
const egyosSites = [
  { name: "EGYOS Gold | الذهب والفضة", category: "أسواق ومعادن", desc: "أسعار أعيرة الذهب والجنيه الذهب والفضة.", target: "gold", external: false },
  { name: "EGYOS FX | أسعار العملات", category: "بنوك وصرف", desc: "أسعار الدولار واليورو والريال مقابل الجنيه.", target: "currency", external: false },
  { name: "EGYOS Poultry | الدواجن والبيض", category: "ثروة داجنة", desc: "أكثر من 20 نوع من الدواجن والبيض.", target: "poultry", external: false },
  { name: "EGYOS Meat | اللحوم الحمراء", category: "لحوم", desc: "أسعار اللحوم البقري والضاني والجاموسي.", target: "meat", external: false },
  { name: "EGYOS Fish | الأسماك والبحريات", category: "أسماك", desc: "أسعار البلطي والبوري والجمبري والسبيط.", target: "fish", external: false },
  { name: "EGYOS Fresh | الخضروات والفاكهة", category: "أسواق طازجة", desc: "أسعار الخضروات والفاكهة.", target: "veggies", external: false },
  { name: "EGYOS Food | السلع الغذائية", category: "سلع غذائية", desc: "أسعار الأرز والسكر والزيت والمكرونة.", target: "goods", external: false },
  { name: "EGYOS Build | مواد البناء", category: "مواد بناء", desc: "أسعار الحديد والأسمنت والرمل والطوب.", target: "building", external: false },
  { name: "EGYOS Energy | الوقود والطاقة", category: "طاقة وبترول", desc: "أسعار البنزين والسولار والبوتاجاز.", target: "fuel", external: false },
  { name: "EGYOS Auto | قطع غيار السيارات", category: "سيارات", desc: "أسعار الزيوت والإطارات والبطاريات.", target: "cars", external: false },
  { name: "EGYOS Feed | الأعلاف", category: "أعلاف", desc: "أسعار الذرة والصويا والنخالة.", target: "feeds", external: false },
  { name: "EGYOS Agri | الأسمدة والمبيدات", category: "زراعة", desc: "أسعار اليوريا والفوسفات والمبيدات.", target: "fertilizer", external: false },
  { name: "EGYOS Med | الأدوية والمستلزمات", category: "صحة", desc: "أسعار الأدوية والمستلزمات الطبية.", target: "medicine", external: false },
  { name: "EGYOS School | مستلزمات المدارس", category: "تعليم", desc: "أسعار الكشاكيل والشنط والأقلام.", target: "school", external: false },
  { name: "EGYOS Home | الأجهزة الكهربائية", category: "أجهزة", desc: "أسعار البوتاجاز والثلاجة والغسالة.", target: "appliances", external: false },
  { name: "EGYOS Tech | الإلكترونيات", category: "تكنولوجيا", desc: "أسعار الموبايلات والشاشات.", target: "electronics", external: false },
  { name: "EGYOS Furniture | الأثاث", category: "أثاث", desc: "أسعار غرف النوم والسفرة والأنتريه.", target: "furniture", external: false },
  { name: "EGYOS Fashion | الملابس", category: "أزياء", desc: "أسعار الملابس الرجالية والنسائية.", target: "clothes", external: false },
  { name: "EGYOS Beauty | مستحضرات التجميل", category: "تجميل", desc: "أسعار العطور والكريمات والشامبو.", target: "cosmetics", external: false },
  { name: "EGYOS Digital | الخدمات الرقمية", category: "رقمنة", desc: "أسعار الإنترنت ونتفليكس وشحن الموبايل.", target: "digital", external: false },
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
function renderMeat() {
  document.getElementById("meatTableBody").innerHTML = marketData.meat.map(m => `
    <tr><td>${m.name}</td><td>${m.price}</td><td>${m.unit}</td></tr>`).join("");
  document.getElementById("meatUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderFish() {
  document.getElementById("fishTableBody").innerHTML = marketData.fish.map(f => `
    <tr><td>${f.name}</td><td>${f.price}</td><td>${f.unit}</td></tr>`).join("");
  document.getElementById("fishUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderVeggies() {
  document.getElementById("veggiesTableBody").innerHTML = marketData.veggies.map(v => `
    <tr><td>${v.name}</td><td>${v.price}</td><td>${v.unit}</td><td><span class="badge-${v.status}">${v.statusText}</span></td></tr>`).join("");
  document.getElementById("veggiesUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderGoods() {
  document.getElementById("goodsTableBody").innerHTML = marketData.goods.map(g => `
    <tr><td>${g.name}</td><td>${g.price}</td><td>${g.unit}</td></tr>`).join("");
  document.getElementById("goodsUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderBuilding() {
  document.getElementById("buildingTableBody").innerHTML = marketData.building.map(b => `
    <tr><td>${b.name}</td><td>${b.price}</td><td>${b.unit}</td></tr>`).join("");
  document.getElementById("buildingUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderFuel() {
  document.getElementById("fuelTableBody").innerHTML = marketData.fuel.map(f => `
    <tr><td>${f.name}</td><td>${f.price}</td><td>${f.unit}</td></tr>`).join("");
  document.getElementById("fuelUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderCars() {
  document.getElementById("carsTableBody").innerHTML = marketData.cars.map(c => `
    <tr><td>${c.name}</td><td>${c.price}</td><td>${c.unit}</td></tr>`).join("");
  document.getElementById("carsUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}

/* ===== عرض الأقسام الجديدة (11-20) ===== */
function renderFeeds() {
  document.getElementById("feedsTableBody").innerHTML = marketData.feeds.map(f => `
    <tr><td>${f.name}</td><td>${f.price}</td><td>${f.unit}</td></tr>`).join("");
  document.getElementById("feedsUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderFertilizer() {
  document.getElementById("fertilizerTableBody").innerHTML = marketData.fertilizer.map(f => `
    <tr><td>${f.name}</td><td>${f.price}</td><td>${f.unit}</td></tr>`).join("");
  document.getElementById("fertilizerUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderMedicine() {
  document.getElementById("medicineTableBody").innerHTML = marketData.medicine.map(m => `
    <tr><td>${m.name}</td><td>${m.price}</td><td>${m.unit}</td></tr>`).join("");
  document.getElementById("medicineUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderSchool() {
  document.getElementById("schoolTableBody").innerHTML = marketData.school.map(s => `
    <tr><td>${s.name}</td><td>${s.price}</td><td>${s.unit}</td></tr>`).join("");
  document.getElementById("schoolUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderAppliances() {
  document.getElementById("appliancesTableBody").innerHTML = marketData.appliances.map(a => `
    <tr><td>${a.name}</td><td>${a.price}</td><td>${a.unit}</td></tr>`).join("");
  document.getElementById("appliancesUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderElectronics() {
  document.getElementById("electronicsTableBody").innerHTML = marketData.electronics.map(e => `
    <tr><td>${e.name}</td><td>${e.price}</td><td>${e.unit}</td></tr>`).join("");
  document.getElementById("electronicsUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderFurniture() {
  document.getElementById("furnitureTableBody").innerHTML = marketData.furniture.map(f => `
    <tr><td>${f.name}</td><td>${f.price}</td><td>${f.unit}</td></tr>`).join("");
  document.getElementById("furnitureUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderClothes() {
  document.getElementById("clothesTableBody").innerHTML = marketData.clothes.map(c => `
    <tr><td>${c.name}</td><td>${c.price}</td><td>${c.unit}</td></tr>`).join("");
  document.getElementById("clothesUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderCosmetics() {
  document.getElementById("cosmeticsTableBody").innerHTML = marketData.cosmetics.map(c => `
    <tr><td>${c.name}</td><td>${c.price}</td><td>${c.unit}</td></tr>`).join("");
  document.getElementById("cosmeticsUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}
function renderDigital() {
  document.getElementById("digitalTableBody").innerHTML = marketData.digital.map(d => `
    <tr><td>${d.name}</td><td>${d.price}</td><td>${d.unit}</td></tr>`).join("");
  document.getElementById("digitalUpdateNote").textContent = "آخر تحديث: " + marketData.lastUpdated;
}

function renderTicker() {
  const grid = document.getElementById("homeTickerGrid");
  const g21 = marketData.gold.find(g => g.name.includes("21"));
  const usd = marketData.currency.find(c => c.code === "USD");
  const white = marketData.poultry.find(p => p.name.includes("بيضاء"));
  const steel = marketData.building.find(b => b.name.includes("الاستثماري"));
  grid.innerHTML = `
    <div class="ticker-card" onclick="switchSite('gold')"><span class="ticker-label">الذهب عيار 21</span><strong class="ticker-val">${g21 ? g21.sell : "—"}</strong><span class="ticker-sub">عرض باقي الأعيرة ←</span></div>
    <div class="ticker-card" onclick="switchSite('currency')"><span class="ticker-label">الدولار الأمريكي</span><strong class="ticker-val">${usd ? usd.sell : "—"}</strong><span class="ticker-sub">عرض العملات ←</span></div>
    <div class="ticker-card" onclick="switchSite('poultry')"><span class="ticker-label">الفراخ البيضاء</span><strong class="ticker-val">${white ? white.farm : "—"}</strong><span class="ticker-sub">عرض الدواجن ←</span></div>
    <div class="ticker-card" onclick="switchSite('building')"><span class="ticker-label">الحديد الاستثماري</span><strong class="ticker-val">${steel ? steel.price : "—"}</strong><span class="ticker-sub">عرض مواد البناء ←</span></div>`;
}

/* ===== عرض المواقع ===== */
function renderSites(list) {
  const grid = document.getElementById("sitesGrid");
  const count = document.getElementById("sitesCount");
  grid.innerHTML = "";
  count.textContent = `عدد الأقسام: ${list.length}`;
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

/* ===== التنقل ===== */
function switchSite(siteKey) {
  document.querySelectorAll(".site-view").forEach(s => s.classList.remove("active"));
  const target = document.getElementById(`site-${siteKey}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.site === siteKey);
  });

  const titles = {
    home: { t: "EGYOS", s: "أكبر مجلة أسعار في مصر" },
    gold: { t: "EGYOS Gold", s: "أسعار الذهب والفضة" },
    currency: { t: "EGYOS FX", s: "أسعار العملات" },
    poultry: { t: "EGYOS Poultry", s: "الدواجن والبيض" },
    meat: { t: "EGYOS Meat", s: "اللحوم الحمراء" },
    fish: { t: "EGYOS Fish", s: "الأسماك والبحريات" },
    veggies: { t: "EGYOS Fresh", s: "الخضروات والفاكهة" },
    goods: { t: "EGYOS Food", s: "السلع الغذائية" },
    building: { t: "EGYOS Build", s: "مواد البناء" },
    fuel: { t: "EGYOS Energy", s: "الوقود والطاقة" },
    cars: { t: "EGYOS Auto", s: "قطع غيار السيارات" },
    feeds: { t: "EGYOS Feed", s: "الأعلاف" },
    fertilizer: { t: "EGYOS Agri", s: "الأسمدة والمبيدات" },
    medicine: { t: "EGYOS Med", s: "الأدوية والمستلزمات" },
    school: { t: "EGYOS School", s: "مستلزمات المدارس" },
    appliances: { t: "EGYOS Home", s: "الأجهزة الكهربائية" },
    electronics: { t: "EGYOS Tech", s: "الإلكترونيات" },
    furniture: { t: "EGYOS Furniture", s: "الأثاث" },
    clothes: { t: "EGYOS Fashion", s: "الملابس" },
    cosmetics: { t: "EGYOS Beauty", s: "مستحضرات التجميل" },
    digital: { t: "EGYOS Digital", s: "الخدمات الرقمية" },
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

  if (!name || !email || !pass) { msg.textContent = "❌ املأ كل الحقول"; msg.style.color = "#c62828"; return; }
  if (!email.includes("@")) { msg.textContent = "❌ بريد إلكتروني غير صالح"; msg.style.color = "#c62828"; return; }
  if (pass.length < 4) { msg.textContent = "❌ كلمة المرور 4 أحرف على الأقل"; msg.style.color = "#c62828"; return; }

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
  const white = marketData.poultry.find(p => p.name.includes("بيضاء"));
  const steel = marketData.building.find(b => b.name.includes("الاستثماري"));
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
  const white = marketData.poultry.find(p => p.name.includes("بيضاء"));
  if (white && poultryWhite) white.farm = poultryWhite;
  const steelItem = marketData.building.find(b => b.name.includes("الاستثماري"));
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
  renderGold(); renderCurrency(); renderPoultry(); renderMeat(); renderFish();
  renderVeggies(); renderGoods(); renderBuilding(); renderFuel(); renderCars();
  renderFeeds(); renderFertilizer(); renderMedicine(); renderSchool(); renderAppliances();
  renderElectronics(); renderFurniture(); renderClothes(); renderCosmetics(); renderDigital();
  renderTicker();
  renderSites(egyosSites);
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
    
    // الكود السري
    if (e.key.length === 1 && !isNaN(e.key)) {
      typedCode += e.key;
      if (typedCode.length > SECRET_CODE.length) typedCode = typedCode.slice(-SECRET_CODE.length);
      if (typedCode === SECRET_CODE) {
        typedCode = "";
        switchSite("admin");
        showToast("🔐 أهلاً يا مسؤول EGYOS!");
      }
    }
  });

  console.log("%c🇪🇬 EGYOS v5.1 — 20 قسم مجلة أسعار!", "color:#c99a3f;font-size:16px;font-weight:bold;");
});
