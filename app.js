/* ====== EGYOS v8.0 — app.js (النسخة النهائية الشاملة) ====== */

const STORAGE_KEY = "egyos_mega_data_v8";
const THEME_KEY = "egyos_theme_v3";
const USER_KEY = "egyos_user_v3";
const USERS_LIST_KEY = "egyos_users_list_v3";
const VISIT_KEY = "egyos_visits_v3";
const CONTACT_KEY = "egyos_contacts_v3";
const TEAM_KEY = "egyos_team_requests_v3";
const ADMIN_PASS = "hazem2026";
const SECRET_CODE = "00998877665544332211";

let typedCode = "";

/* ===== تجميع كل البيانات من الملفات في مكان واحد ===== */
// تأكد إن كل الملفات دي متضافة في index.html قبل app.js
const allSectionsData = {
  gold: typeof goldData !== 'undefined' ? goldData : [],
  currency: typeof coinsData !== 'undefined' ? coinsData : [],
  poultry: typeof poultryData !== 'undefined' ? poultryData : [],
  meat: typeof meatData !== 'undefined' ? meatData : [],
  fish: typeof fishData !== 'undefined' ? fishData : [],
  veggies: typeof veggiesData !== 'undefined' ? veggiesData : [],
  fruits: typeof fruitsData !== 'undefined' ? fruitsData : [],
  groceries: typeof groceriesData !== 'undefined' ? groceriesData : [],
  building: typeof buildingData !== 'undefined' ? buildingData : [],
  feeds: typeof feedsData !== 'undefined' ? feedsData : [],
  medicine: typeof medicineData !== 'undefined' ? medicineData : [],
  school: typeof schoolData !== 'undefined' ? schoolData : [],
  electronics: typeof electronicsData !== 'undefined' ? electronicsData : [],
  furniture: typeof furnitureData !== 'undefined' ? furnitureData : [],
  clothes: typeof clothesData !== 'undefined' ? clothesData : [],
  fuel: typeof fuelData !== 'undefined' ? fuelData : [],
  dairy: typeof dairyData !== 'undefined' ? dairyData : []
};

/* ===== تحميل وتحديث البيانات ===== */
function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch(e) {}
  // لو مفيش بيانات محفوظة، استخدم البيانات الأساسية من الملفات
  return JSON.parse(JSON.stringify(allSectionsData));
}
let marketData = loadData();

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(marketData));
}

/* ===== دوال مساعدة ===== */
function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_LIST_KEY) || "[]"); }
  catch { return []; }
}
function saveUsers(list) { localStorage.setItem(USERS_LIST_KEY, JSON.stringify(list)); }

function showToast(text) {
  const toast = document.getElementById("welcomeToast");
  if (!toast) return;
  document.getElementById("welcomeText").textContent = text;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
}
function closeToast() { document.getElementById("welcomeToast")?.classList.remove("show"); }

/* ===== عداد الزوار (زيارة واحدة كل يوم) ===== */
function updateVisitors() {
  let lastVisit = localStorage.getItem("egyos_last_visit_date");
  let today = new Date().toDateString();
  let v = parseInt(localStorage.getItem(VISIT_KEY) || "0");

  if (lastVisit !== today) {
    v++;
    localStorage.setItem(VISIT_KEY, v);
    localStorage.setItem("egyos_last_visit_date", today);
  }
  const el = document.getElementById("visitorCount");
  if (el) el.textContent = v.toLocaleString("ar-EG");
}

/* ===== رسم الجداول (ديناميكي) ===== */
function renderTable(sectionKey, tableBodyId, updateNoteId) {
  const tb = document.getElementById(tableBodyId);
  if (!tb) return;
  
  const data = marketData[sectionKey] || [];
  
  tb.innerHTML = data.map((item, index) => {
    // كل سطر هياخد ID عشان نقدر نعدله
    let rowHtml = `<tr data-section="${sectionKey}" data-index="${index}">`;
    
    // لو البيانات فيها buy/sell (زي الذهب والعملات)
    if (item.buy !== undefined && item.sell !== undefined) {
      const statusClass = item.status === "up" ? "badge-up" : item.status === "down" ? "badge-down" : "badge-stable";
      rowHtml += `
        <td>${item.name}</td>
        <td>${item.buy}</td>
        <td>${item.sell}</td>
        <td><span class="${statusClass}">${item.statusText || "مستقر"}</span></td>`;
    } 
    // لو البيانات فيها farm/consumer (زي الدواجن)
    else if (item.farm !== undefined && item.consumer !== undefined) {
      rowHtml += `
        <td>${item.name}</td>
        <td>${item.farm}</td>
        <td>${item.consumer}</td>
        <td>${item.unit}</td>`;
    }
    // لو البيانات فيها price/unit (زي اللحوم والخضروات)
    else {
      rowHtml += `
        <td>${item.name}</td>
        <td>${item.price}</td>
        <td>${item.unit}</td>`;
    }
    
    rowHtml += `</tr>`;
    return rowHtml;
  }).join("");

  if (updateNoteId) {
    const noteEl = document.getElementById(updateNoteId);
    if (noteEl) noteEl.textContent = "آخر تحديث: " + (localStorage.getItem("egyos_last_update_date") || "قريباً");
  }
}

/* ===== دالة شاملة لرسم كل الجداول ===== */
function renderAllTables() {
  renderTable('gold', 'goldTableBody', 'goldUpdateNote');
  renderTable('currency', 'currencyTableBody', 'currencyUpdateNote');
  renderTable('poultry', 'poultryTableBody', 'poultryUpdateNote');
  renderTable('meat', 'meatTableBody', 'meatUpdateNote');
  renderTable('fish', 'fishTableBody', 'fishUpdateNote');
  renderTable('veggies', 'veggiesTableBody', 'veggiesUpdateNote');
  renderTable('fruits', 'fruitsTableBody', 'fruitsUpdateNote');
  renderTable('groceries', 'groceriesTableBody', 'groceriesUpdateNote');
  renderTable('building', 'buildingTableBody', 'buildingUpdateNote');
  renderTable('feeds', 'feedsTableBody', 'feedsUpdateNote');
  renderTable('medicine', 'medicineTableBody', 'medicineUpdateNote');
  renderTable('school', 'schoolTableBody', 'schoolUpdateNote');
  renderTable('electronics', 'electronicsTableBody', 'electronicsUpdateNote');
  renderTable('furniture', 'furnitureTableBody', 'furnitureUpdateNote');
  renderTable('clothes', 'clothesTableBody', 'clothesUpdateNote');
  renderTable('fuel', 'fuelTableBody', 'fuelUpdateNote');
  renderTable('dairy', 'dairyTableBody', 'dairyUpdateNote');
}

/* ===== رسم المؤشرات (Ticker) ===== */
function renderTicker() {
  const grid = document.getElementById("homeTickerGrid");
  if (!grid) return;
  
  const g21 = marketData.gold.find(g => g.name.includes("21"));
  const usd = marketData.currency.find(c => c.code === "USD");
  const white = marketData.poultry.find(p => p.name.includes("بيضاء"));
  const steel = marketData.building.find(b => b.name.includes("عز"));

  grid.innerHTML = `
    <div class="ticker-card" onclick="switchSite('gold')"><span class="ticker-label">الذهب عيار 21</span><strong class="ticker-val">${g21 ? g21.sell : "—"}</strong><span class="ticker-sub">عرض الأعيرة ←</span></div>
    <div class="ticker-card" onclick="switchSite('currency')"><span class="ticker-label">الدولار الأمريكي</span><strong class="ticker-val">${usd ? usd.sell : "—"}</strong><span class="ticker-sub">عرض العملات ←</span></div>
    <div class="ticker-card" onclick="switchSite('poultry')"><span class="ticker-label">الفراخ البيضاء</span><strong class="ticker-val">${white ? white.farm : "—"}</strong><span class="ticker-sub">عرض الدواجن ←</span></div>
    <div class="ticker-card" onclick="switchSite('building')"><span class="ticker-label">حديد عز</span><strong class="ticker-val">${steel ? steel.price : "—"}</strong><span class="ticker-sub">عرض مواد البناء ←</span></div>`;
}

/* ===== عرض المواقع ===== */
function renderSites(list) {
  const grid = document.getElementById("sitesGrid");
  if (!grid) return;
  const count = document.getElementById("sitesCount");
  grid.innerHTML = "";
  if (count) count.textContent = `عدد الأقسام: ${list.length}`;
  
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

const egyosSites = [
  { name: "EGYOS Gold | الذهب والفضة", category: "أسواق ومعادن", desc: "أسعار أعيرة الذهب والفضة.", target: "gold", external: false },
  { name: "EGYOS FX | أسعار العملات", category: "بنوك وصرف", desc: "أسعار 50 عملة مقابل الجنيه.", target: "currency", external: false },
  { name: "EGYOS Poultry | الدواجن والبيض", category: "ثروة داجنة", desc: "أسعار الفراخ والبيض.", target: "poultry", external: false },
  { name: "EGYOS Meat | اللحوم الحمراء", category: "لحوم", desc: "أسعار اللحوم البلدية والمستوردة.", target: "meat", external: false },
  { name: "EGYOS Fish | الأسماك", category: "أسماك", desc: "أسعار الأسماك والبحريات.", target: "fish", external: false },
  { name: "EGYOS Fresh | الخضروات", category: "خضروات", desc: "أسعار الخضروات الطازجة.", target: "veggies", external: false },
  { name: "EGYOS Fruits | الفواكه", category: "فواكه", desc: "أسعار الفواكه.", target: "fruits", external: false },
  { name: "EGYOS Food | السلع الغذائية", category: "سلع غذائية", desc: "أسعار الأرز والسكر والزيت.", target: "groceries", external: false },
  { name: "EGYOS Build | مواد البناء", category: "مواد بناء", desc: "أسعار الحديد والأسمنت.", target: "building", external: false },
  { name: "EGYOS Feed | الأعلاف", category: "أعلاف", desc: "أسعار الذرة والصويا.", target: "feeds", external: false },
  { name: "EGYOS Med | الأدوية", category: "صحة", desc: "أسعار الأدوية.", target: "medicine", external: false },
  { name: "EGYOS School | مستلزمات المدارس", category: "تعليم", desc: "أسعار الكشاكيل والشنط.", target: "school", external: false },
  { name: "EGYOS Tech | الإلكترونيات", category: "تكنولوجيا", desc: "أسعار الموبايلات والشاشات.", target: "electronics", external: false },
  { name: "EGYOS Furniture | الأثاث", category: "أثاث", desc: "أسعار الأثاث.", target: "furniture", external: false },
  { name: "EGYOS Fashion | الملابس", category: "أزياء", desc: "أسعار الملابس.", target: "clothes", external: false },
  { name: "EGYOS Energy | الوقود", category: "طاقة", desc: "أسعار البنزين والسولار.", target: "fuel", external: false },
  { name: "EGYOS Dairy | الألبان", category: "ألبان", desc: "أسعار الألبان والجبن.", target: "dairy", external: false },
  { name: "تواصل معنا", category: "دعم", desc: "راسلنا واقترح.", target: "contact", external: false },
  { name: "فريق EGYOS", category: "عن المشروع", desc: "تعرّف على الفريق.", target: "team", external: false }
];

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
    veggies: { t: "EGYOS Fresh", s: "الخضروات" },
    fruits: { t: "EGYOS Fruits", s: "الفواكه" },
    groceries: { t: "EGYOS Food", s: "السلع الغذائية" },
    building: { t: "EGYOS Build", s: "مواد البناء" },
    feeds: { t: "EGYOS Feed", s: "الأعلاف" },
    medicine: { t: "EGYOS Med", s: "الأدوية" },
    school: { t: "EGYOS School", s: "مستلزمات المدارس" },
    electronics: { t: "EGYOS Tech", s: "الإلكترونيات" },
    furniture: { t: "EGYOS Furniture", s: "الأثاث" },
    clothes: { t: "EGYOS Fashion", s: "الملابس" },
    fuel: { t: "EGYOS Energy", s: "الوقود" },
    dairy: { t: "EGYOS Dairy", s: "الألبان" },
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

/* ===== تسجيل الدخول ===== */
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

/* ===== طلب الانضمام للفريق ===== */
function submitTeamRequest() {
  const name = document.getElementById("teamName")?.value.trim();
  const email = document.getElementById("teamEmail")?.value.trim();
  const role = document.getElementById("teamRole")?.value.trim();
  const msg = document.getElementById("teamMessage")?.value.trim();
  const status = document.getElementById("teamStatus");
  if (!status) return;

  if (!name || !email || !role) {
    status.textContent = "❌ املأ الحقول الأساسية";
    status.style.color = "#c62828";
    return;
  }

  const requests = JSON.parse(localStorage.getItem(TEAM_KEY) || "[]");
  requests.push({ name, email, role, msg, date: new Date().toLocaleString("ar-EG") });
  localStorage.setItem(TEAM_KEY, JSON.stringify(requests));

  status.textContent = "✅ تم إرسال طلبك!";
  status.style.color = "#2e7d32";
  document.getElementById("teamName").value = "";
  document.getElementById("teamEmail").value = "";
  document.getElementById("teamRole").value = "";
  document.getElementById("teamMessage").value = "";
}

/* ===== لوحة المسؤول (التحكم في الأسعار) ===== */
function adminLogin() {
  const pass = document.getElementById("adminPass").value;
  const status = document.getElementById("adminStatus");
  if (pass === ADMIN_PASS) {
    status.textContent = "✅ مرحباً بك يا حازم!";
    status.style.color = "#2e7d32";
    localStorage.setItem("egyos_admin_logged", "true");
    
    document.getElementById("adminData").style.display = "block";
    document.getElementById("adminLoginForm").style.display = "none"; // أخفاء فورم الدخول
    
    // عرض المستخدمين
    const users = getUsers();
    const tb = document.getElementById("adminUsersTable");
    if (users.length === 0) {
      tb.innerHTML = `<tr><td colspan="4" style="text-align:center;">لا يوجد مستخدمون بعد</td></tr>`;
    } else {
      tb.innerHTML = users.map((u, i) => `<tr><td>${i+1}</td><td>${u.name}</td><td>${u.email}</td><td>${u.date}</td></tr>`).join("");
    }

    // عرض طلبات الفريق
    const requests = JSON.parse(localStorage.getItem(TEAM_KEY) || "[]");
    const teamTb = document.getElementById("adminTeamTable");
    if (requests.length === 0) {
      teamTb.innerHTML = `<tr><td colspan="4" style="text-align:center;">لا توجد طلبات انضمام بعد</td></tr>`;
    } else {
      teamTb.innerHTML = requests.map((r, i) => `<tr><td>${i+1}</td><td>${r.name}</td><td>${r.email}</td><td>${r.role}</td></tr>`).join("");
    }
  } else {
    status.textContent = "❌ كلمة المرور غلط";
    status.style.color = "#c62828";
    document.getElementById("adminData").style.display = "none";
    localStorage.setItem("egyos_admin_logged", "false");
  }
}

/* ===== فتح نافذة تعديل الأسعار من لوحة المسؤول ===== */
function adminManagePrices() {
  const select = document.getElementById("adminPriceSection");
  const section = select.value;
  
  let html = "";
  const data = marketData[section];
  
  if (!data) {
    document.getElementById("adminPriceEditor").innerHTML = "لا توجد بيانات في هذا القسم";
    return;
  }
  
  html += `<table style="width:100%; border-collapse:collapse; margin-top:10px;">`;
  html += `<tr><th>الاسم</th><th>السعر 1</th><th>السعر 2</th><th>الوحدة / الحالة</th><th>حذف</th></tr>`;
  
  data.forEach((item, index) => {
    html += `<tr>`;
    html += `<td><input type="text" id="edit_name_${index}" value="${item.name || ''}" style="width:100%; padding:5px; border:1px solid #ccc;" /></td>`;
    
    if (item.buy !== undefined) {
      html += `<td><input type="text" id="edit_buy_${index}" value="${item.buy}" style="width:100%; padding:5px; border:1px solid #ccc;" /></td>`;
      html += `<td><input type="text" id="edit_sell_${index}" value="${item.sell}" style="width:100%; padding:5px; border:1px solid #ccc;" /></td>`;
      html += `<td><input type="text" id="edit_status_${index}" value="${item.statusText || ''}" style="width:100%; padding:5px; border:1px solid #ccc;" /></td>`;
    } else if (item.farm !== undefined) {
      html += `<td><input type="text" id="edit_farm_${index}" value="${item.farm}" style="width:100%; padding:5px; border:1px solid #ccc;" /></td>`;
      html += `<td><input type="text" id="edit_consumer_${index}" value="${item.consumer}" style="width:100%; padding:5px; border:1px solid #ccc;" /></td>`;
      html += `<td><input type="text" id="edit_unit_${index}" value="${item.unit}" style="width:100%; padding:5px; border:1px solid #ccc;" /></td>`;
    } else {
      html += `<td><input type="text" id="edit_price_${index}" value="${item.price}" style="width:100%; padding:5px; border:1px solid #ccc;" /></td>`;
      html += `<td></td>`;
      html += `<td><input type="text" id="edit_unit_${index}" value="${item.unit || ''}" style="width:100%; padding:5px; border:1px solid #ccc;" /></td>`;
    }
    
    html += `<td><button onclick="deletePriceItem('${section}', ${index})" style="background:red; color:white; padding:5px 10px; border:none; cursor:pointer;">حذف</button></td>`;
    html += `</tr>`;
  });
  
  html += `</table>`;
  html += `<button onclick="saveSectionPrices('${section}')" style="margin-top:10px; padding:10px 20px; background:green; color:white; border:none; cursor:pointer; font-weight:bold;">حفظ التعديلات</button>`;
  
  document.getElementById("adminPriceEditor").innerHTML = html;
}

/* ===== حفظ الأسعار المعدلة ===== */
function saveSectionPrices(section) {
  const data = marketData[section];
  const items = [];
  
  for (let i = 0; i < data.length; i++) {
    const name = document.getElementById(`edit_name_${i}`)?.value;
    if (name === undefined) continue;
    
    let item = { name };
    
    if (data[i].buy !== undefined) {
      item.buy = document.getElementById(`edit_buy_${i}`)?.value;
      item.sell = document.getElementById(`edit_sell_${i}`)?.value;
      item.status = "stable";
      item.statusText = document.getElementById(`edit_status_${i}`)?.value || "مستقر";
    } else if (data[i].farm !== undefined) {
      item.farm = document.getElementById(`edit_farm_${i}`)?.value;
      item.consumer = document.getElementById(`edit_consumer_${i}`)?.value;
      item.unit = document.getElementById(`edit_unit_${i}`)?.value;
    } else {
      item.price = document.getElementById(`edit_price_${i}`)?.value;
      item.unit = document.getElementById(`edit_unit_${i}`)?.value;
    }
    
    items.push(item);
  }
  
  marketData[section] = items;
  saveData();
  renderAllTables();
  showToast("✅ تم حفظ التعديلات بنجاح!");
}

/* ===== حذف عنصر ===== */
function deletePriceItem(section, index) {
  if (confirm("هل أنت متأكد من حذف هذا العنصر؟")) {
    marketData[section].splice(index, 1);
    saveData();
    adminManagePrices(); // إعادة عرض الجدول
    renderAllTables();
    showToast("🗑️ تم الحذف");
  }
}

/* ===== إضافة عنصر جديد ===== */
function addNewItem() {
  const section = document.getElementById("adminPriceSection").value;
  const name = prompt("اسم العنصر الجديد:");
  if (!name) return;
  
  let newItem = { name };
  const currentData = marketData[section] || [];
  
  if (section === 'gold' || section === 'currency') {
    newItem.buy = prompt("سعر الشراء:") || "0";
    newItem.sell = prompt("سعر البيع:") || "0";
    newItem.status = "stable";
    newItem.statusText = "مستقر";
  } else if (section === 'poultry') {
    newItem.farm = prompt("سعر المزرعة:") || "0";
    newItem.consumer = prompt("سعر المستهلك:") || "0";
    newItem.unit = prompt("الوحدة (كيلو/قطعة...):") || "كيلو";
  } else {
    newItem.price = prompt("السعر:") || "0";
    newItem.unit = prompt("الوحدة (كيلو/طن...):") || "كيلو";
  }
  
  if (!marketData[section]) marketData[section] = [];
  marketData[section].push(newItem);
  saveData();
  adminManagePrices();
  renderAllTables();
  showToast("✅ تم إضافة العنصر!");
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

/* ===== التهيئة ===== */
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem(THEME_KEY) === "dark") {
    document.body.classList.add("dark-mode");
    const tBtn = document.getElementById("themeToggle");
    if (tBtn) tBtn.textContent = "☀️";
  }
  
  renderAllTables();
  renderTicker();
  renderSites(egyosSites);
  
  updateClock();
  setInterval(updateClock, 1000);
  updateVisitors();
  window.addEventListener("scroll", handleScroll);

  const user = localStorage.getItem(USER_KEY);
  if (user) {
    const mand = document.getElementById("mandatoryAuth");
    if (mand) mand.style.display = "none";
    const lBtn = document.getElementById("loginBtn");
    if (lBtn) lBtn.textContent = `👤 ${JSON.parse(user).name}`;
  } else {
    const mand = document.getElementById("mandatoryAuth");
    if (mand) mand.style.display = "grid";
  }

  const last = localStorage.getItem("egyos_last_site");
  if (last && last !== "home" && document.getElementById(`site-${last}`)) {
    switchSite(last);
  }

  setTimeout(() => {
    if (user) showToast(`أهلاً بعودتك يا ${JSON.parse(user).name}! 🇪🇬`);
  }, 1500);

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); document.getElementById("globalSearch")?.focus(); }
    if (e.key === "Escape") {
      document.getElementById("authModal")?.classList.remove("open");
      document.getElementById("priceModal")?.classList.remove("open");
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

  console.log("%c🇪🇬 EGYOS v8.0 — لوحة التحكم الشاملة جاهزة!", "color:#e11d48;font-size:16px;font-weight:bold;");
});
