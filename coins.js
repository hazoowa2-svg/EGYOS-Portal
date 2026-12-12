/* ====== EGYOS — بيانات العملات (coins.js) — تحديث تلقائي ====== */

const coinsData = [
  { name: "الدولار الأمريكي", code: "USD", country: "الولايات المتحدة الأمريكية", priceEGP: "54.32" },
  { name: "اليورو", code: "EUR", country: "دول منطقة اليورو (الاتحاد الأوروبي)", priceEGP: "59.00" },
  { name: "الين الياباني", code: "JPY", country: "اليابان", priceEGP: "0.3364" },
  { name: "الجنيه الإسترليني", code: "GBP", country: "المملكة المتحدة", priceEGP: "70.71" },
  { name: "اليوان الصيني (الرينمينبي)", code: "CNY", country: "الصين", priceEGP: "8.1168" },
  { name: "الفرنك السويسري", code: "CHF", country: "سويسرا", priceEGP: "55.10" },
  { name: "الدولار الأسترالي", code: "AUD", country: "أستراليا", priceEGP: "32.40" },
  { name: "الدولار الكندي", code: "CAD", country: "كندا", priceEGP: "35.80" },
  { name: "دولار هونغ كونغ", code: "HKD", country: "هونغ كونغ", priceEGP: "6.35" },
  { name: "الدولار السنغافوري", code: "SGD", country: "سنغافورة", priceEGP: "36.50" },
  { name: "الدولار النيوزيلندي", code: "NZD", country: "نيوزيلندا", priceEGP: "29.80" },
  { name: "الوون الكوري الجنوبي", code: "KRW", country: "كوريا الجنوبية", priceEGP: "0.034" },
  { name: "البيزو المكسيكي", code: "MXN", country: "المكسيك", priceEGP: "2.60" },
  { name: "الكرونة السويدية", code: "SEK", country: "السويد", priceEGP: "4.50" },
  { name: "الروبية الهندية", code: "INR", country: "الهند", priceEGP: "0.58" },
  { name: "الكرونة النرويجية", code: "NOK", country: "النرويج", priceEGP: "4.45" },
  { name: "الراند الجنوب أفريقي", code: "ZAR", country: "جنوب أفريقيا", priceEGP: "2.65" },
  { name: "الليرة التركية", code: "TRY", country: "تركيا", priceEGP: "1.50" },
  { name: "الريال البرازيلي", code: "BRL", country: "البرازيل", priceEGP: "8.80" },
  { name: "الدولار التايواني الجديد", code: "TWD", country: "تايوان", priceEGP: "1.52" },
  { name: "الزلوتي البولندي", code: "PLN", country: "بولندا", priceEGP: "12.20" },
  { name: "البات التايلاندي", code: "THB", country: "تايلاند", priceEGP: "1.35" },
  { name: "الروبية الإندونيسية", code: "IDR", country: "إندونيسيا", priceEGP: "0.0031" },
  { name: "الكرونة التشيكية", code: "CZK", country: "جمهورية التشيك", priceEGP: "2.10" },
  { name: "الدرهم الإماراتي", code: "AED", country: "الإمارات العربية المتحدة", priceEGP: "14.79" },
  { name: "الفورنت المجري", code: "HUF", country: "المجر", priceEGP: "0.13" },
  { name: "البيزو التشيلي", code: "CLP", country: "تشيلي", priceEGP: "0.05" },
  { name: "الريال السعودي", code: "SAR", country: "المملكة العربية السعودية", priceEGP: "14.46" },
  { name: "البيزو الفلبيني", code: "PHP", country: "الفلبين", priceEGP: "0.86" },
  { name: "الرينغيت الماليزي", code: "MYR", country: "ماليزيا", priceEGP: "11.10" },
  { name: "البيزو الكولومبي", code: "COP", country: "كولومبيا", priceEGP: "0.012" },
  { name: "الروبل الروسي", code: "RUB", country: "روسيا", priceEGP: "0.55" },
  { name: "الليو الروماني", code: "RON", country: "رومانيا", priceEGP: "10.70" },
  { name: "السول البيروفي", code: "PEN", country: "بيرو", priceEGP: "13.00" },
  { name: "الدينار البحريني", code: "BHD", country: "البحرين", priceEGP: "131.50" },
  { name: "الليف البلغاري", code: "BGN", country: "بلغاريا", priceEGP: "26.70" },
  { name: "البيزو الأرجنتيني", code: "ARS", country: "الأرجنتين", priceEGP: "0.05" },
  { name: "الجنيه المصري", code: "EGP", country: "مصر", priceEGP: "1.00" },
  { name: "الدينار الكويتي", code: "KWD", country: "الكويت", priceEGP: "175.61" },
  { name: "الريال القطري", code: "QAR", country: "قطر", priceEGP: "13.65" },
  { name: "الريال العماني", code: "OMR", country: "سلطنة عمان", priceEGP: "129.00" },
  { name: "الدرهم المغربي", code: "MAD", country: "المغرب", priceEGP: "4.90" },
  { name: "النيرة النيجيرية", code: "NGN", country: "نيجيريا", priceEGP: "0.032" },
  { name: "الدونغ الفيتنامي", code: "VND", country: "فيتنام", priceEGP: "0.0019" },
  { name: "التاكا البنجلاديشي", code: "BDT", country: "بنجلاديش", priceEGP: "0.42" },
  { name: "الروبية الباكستانية", code: "PKR", country: "باكستان", priceEGP: "0.18" },
  { name: "الدينار الأردني", code: "JOD", country: "الأردن", priceEGP: "70.00" },
  { name: "الشلن الكيني", code: "KES", country: "كينيا", priceEGP: "0.38" }
];

// دالة تحديث أسعار العملات تلقائياً من الإنترنت
async function updateLiveCoins() {
  try {
    // بنجيب سعر الجنيه المصري مقابل كل عملات العالم
    const response = await fetch('https://er-api.com');
    const data = await response.json();

    if (data && data.rates) {
      coinsData.forEach(coin => {
        if (coin.code === "EGP") {
          coin.priceEGP = "1.00";
        } else if (data.rates[coin.code]) {
          // المعادلة: 1 ÷ سعر العملة مقابل الجنيه = سعرها بالجنيه المصري
          const rateInEGP = 1 / data.rates[coin.code];
          // لو العملة كسور صغيرة (زي الين أو الوون) بنعرض 4 أرقام عشرية، غير كده رقمين
          coin.priceEGP = rateInEGP < 1 ? rateInEGP.toFixed(4) : rateInEGP.toFixed(2);
        }
      });

      // حفظ السعر المحدث للدولار عشان نستخدمه في حساب الذهب تلقائياً
      window.liveUsdToEgp = 1 / data.rates.USD;

      // تنبيه لباقي الموقع إن الأسعار اتحدثت عشان يعيد رسم الجدول
      window.dispatchEvent(new Event('pricesUpdated'));
      console.log("✅ تم تحديث أسعار 48 عملة تلقائياً!");
    }
  } catch (error) {
    console.warn("⚠️ تعذر التحديث التلقائي للعملات، تم عرض الأسعار المحفوظة:", error);
  }
}

// تشغيل التحديث فوراً أول ما الملف يتحمل
updateLiveCoins();
