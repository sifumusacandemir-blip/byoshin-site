(function () {
  const STORAGE_KEY = "byoshin-lang";

  const dict = {
    tr: {
      "nav.features": "Özellikler",
      "nav.dials": "Kadranlar",
      "nav.gallery": "Ekranlar",
      "nav.trial": "Deneme",
      "nav.contact": "İletişim",
      "nav.privacy": "Gizlilik",
      "hero.eyebrow": "Byoshin",
      "hero.title": "Gününüz bir kadranda. İşiniz tek masada.",
      "hero.lead":
        "Antrenör, öğretmen, sağlıkçı, avukat, danışman ve serbest çalışanlar için üyelik, ödeme, ölçüm ve günlük plan. Saat kadranı şeklinde planlayıcı; Apple Watch ve widget ile yanınızda.",
      "hero.cta": "Kadranları görün",
      "hero.trial": "14 gün ücretsiz deneme",
      "hero.play": "Google Play’den indir",
      "dials.eyebrow": "Yıldız özellik",
      "dials.title": "Kadranlar",
      "dials.lead":
        "Dersleriniz renkli bantlar olarak saat kadranında. Güne bakış bir bakışta; stilini kaydırarak değiştirin — Gold Chrono, LED, dijital ve daha fazlası.",
      "dials.p1": "Günlük planlayıcı: günün randevuları kadran çevresinde.",
      "dials.p2": "Ana ekran ve kilit ekranı widget’ı seçtiğiniz kadranı gösterir.",
      "dials.p3": "Apple Watch: gününüz bilekte, ayrı hesap yok.",
      "features.eyebrow": "Özellikler",
      "features.title": "İşinizi taşıyan araçlar",
      "features.lead":
        "Verileriniz cihazınızda kalır; sade, hızlı ve reklamsız.",
      "feat.members.title": "Üyelik ve müşteri",
      "feat.members.body":
        "Öğrenci veya müşteri kayıtları, notlar, arşiv. Ders paketleri ve kutularla takip.",
      "feat.payments.title": "Ödeme ve gelir",
      "feat.payments.body":
        "Tahsilatlar, aidatlar ve aylık gelir özeti. Kayıtlar telefonunuzda kalır.",
      "feat.measure.title": "Boy, kilo, ölçüm",
      "feat.measure.body":
        "Antrenör ve sağlık modunda yaş, boy, kilo ve çevre ölçüleri. Yalnızca bu cihazda.",
      "feat.notes.title": "Notlar ve ekler",
      "feat.notes.body":
        "Ders notları; isteğe bağlı fotoğraf veya PDF. Dosyalar uygulamada, sunucuya gitmez.",
      "feat.modes.title": "Yedi meslek modu",
      "feat.modes.body":
        "Terimler mesleğe göre değişir: ders, seans, danışan, müvekkil… Akış aynı kalır.",
      "feat.local.title": "Yerel veri ve yedek",
      "feat.local.body":
        "Bulut hesabı yok. Yedek zip’i siz kaydedersiniz; son 7 günün yerel kopyası da tutulur.",
      "feat.wa.title": "WhatsApp hatırlatma",
      "feat.wa.body":
        "Numara ve şablon sizde; Byoshin mesajı hazırlar, gönderimi WhatsApp’ta siz yaparsınız.",
      "feat.cal.title": "Takvim eşitleme",
      "feat.cal.body":
        "İsterseniz randevular cihaz takvimine yazılır. Kapatınca yönetilen etkinlikler temizlenir.",
      "feat.report.title": "Aylık PDF rapor",
      "feat.report.body":
        "Gelir ve katılım özetini PDF olarak paylaşın; önizleme uygulamada.",
      "feat.trial.title": "14 gün deneme",
      "feat.trial.body":
        "Pro kadranlar, Watch ve widget’ı ücretsiz deneyin; sonra mağazadan devam.",
      "prof.eyebrow": "Meslek",
      "prof.title": "Yedi mod, aynı masa",
      "prof.lead":
        "Ayarlardan mesleğinizi seçin. Yalnızca kelimeler değişir; kadran, takvim ve kayıtlar ortaktır.",
      "prof.trainer": "Antrenör",
      "prof.teacher": "Öğretmen",
      "prof.health": "Sağlık",
      "prof.consultant": "Danışman",
      "prof.lawyer": "Avukat",
      "prof.freelance": "Serbest",
      "prof.personal": "Kişisel plan",
      "measure.eyebrow": "Ölçümler",
      "measure.title": "Vücut bilgisi, yerelde",
      "measure.body":
        "Antrenör ve sağlık profesyonelleri ayarlardan vücut bilgisini açabilir. Öğrenci sayfasında yaş, boy, kilo ve ölçüler; birimler dilinize veya metrik / imperial tercihinize uyar. Hiçbiri Byoshin sunucusuna yüklenmez.",
      "gallery.eyebrow": "Uygulama",
      "gallery.title": "Ekranlar",
      "gallery.lead": "Gerçek uygulama görüntüleri — dil seçiminize göre güncellenir.",
      "shot.dial": "Altın kadran",
      "shot.widget": "Widget",
      "shot.members": "Üyeler",
      "shot.payments": "Ödemeler",
      "shot.measure": "Ölçümler",
      "shot.led": "LED / dijital",
      "trial.eyebrow": "Deneme",
      "trial.title": "14 gün ücretsiz deneyin",
      "trial.body":
        "App Store veya Google Play’den indirin; Pro’yu 14 gün kullanın. Kart yalnızca abonelik seçerseniz istenir.",
      "stores.app": "App Store’dan İndirin",
      "stores.play": "Google Play’den İndirin",
      "stores.soon": "Yakında",
      "contact.eyebrow": "İletişim",
      "contact.title": "Yazın",
      "contact.body":
        "Destek, gizlilik veya iş birliği için e-posta.",
      "footer.privacy": "Gizlilik Politikası",
      "footer.copy": "© 2026 Byoshin. Tüm hakları saklıdır.",
      "privacy.eyebrow": "Yasal",
      "privacy.title": "Gizlilik Politikası",
      "privacy.updated": "Son güncelleme: 17 Aralık 2026",
      "privacy.intro":
        "Bu politika, Byoshin mobil uygulaması ve byoshin.com web sitesi için geçerlidir. Geliştirici: MUSA CANDEMİR WİNG TSUN AKADEMİ.",
    },
    en: {
      "nav.features": "Features",
      "nav.dials": "Dials",
      "nav.gallery": "Screens",
      "nav.trial": "Trial",
      "nav.contact": "Contact",
      "nav.privacy": "Privacy",
      "hero.eyebrow": "Byoshin",
      "hero.title": "Your day on a dial. Your work on one desk.",
      "hero.lead":
        "For coaches, teachers, health pros, lawyers, consultants, and freelancers: memberships, payments, measurements, and the day ahead — on a clock-face planner, with Apple Watch and home-screen widgets.",
      "hero.cta": "See the dials",
      "hero.trial": "14-day free trial",
      "hero.play": "Get it on Google Play",
      "dials.eyebrow": "Signature feature",
      "dials.title": "Dials",
      "dials.lead":
        "Lessons as coloured bands on a watch face. Your day at a glance; swipe styles — Gold Chrono, LED, digital, and more.",
      "dials.p1": "Daily planner: appointments arc around the clock.",
      "dials.p2": "Home and lock-screen widgets mirror the dial you choose.",
      "dials.p3": "Apple Watch: the day on your wrist, no separate account.",
      "features.eyebrow": "Features",
      "features.title": "Everything the app actually does",
      "features.lead":
        "Your data stays on your device; clean, fast, and ad-free.",
      "feat.members.title": "Memberships & clients",
      "feat.members.body":
        "People records, notes, archive. Lesson packs and boxes to track sessions.",
      "feat.payments.title": "Payments & income",
      "feat.payments.body":
        "Dues, receipts, and monthly income. Records stay on your phone.",
      "feat.measure.title": "Height, weight, measures",
      "feat.measure.body":
        "For coach and health modes: age, height, weight, circumferences — on this device only.",
      "feat.notes.title": "Notes & attachments",
      "feat.notes.body":
        "Lesson notes; optional photo or PDF. Files stay in the app, not on our servers.",
      "feat.modes.title": "Seven profession modes",
      "feat.modes.body":
        "Wording follows your work: lesson, session, client, case… The flow stays the same.",
      "feat.local.title": "Local data & backup",
      "feat.local.body":
        "No Byoshin cloud account. Export a zip you control; short local snapshots keep 7 days.",
      "feat.wa.title": "WhatsApp reminders",
      "feat.wa.body":
        "You set the number and template; Byoshin prepares the text — you send it in WhatsApp.",
      "feat.cal.title": "Calendar sync",
      "feat.cal.body":
        "Optionally write bookings to the device calendar. Turning sync off clears managed events.",
      "feat.report.title": "Monthly PDF report",
      "feat.report.body":
        "Share income and attendance summaries as PDF; preview in the app.",
      "feat.trial.title": "14-day trial",
      "feat.trial.body":
        "Try Pro dials, Watch, and widgets free; continue from the store when ready.",
      "prof.eyebrow": "Profession",
      "prof.title": "Seven modes, one desk",
      "prof.lead":
        "Pick your profession in Settings. Only the words change; dial, calendar, and records are shared.",
      "prof.trainer": "Coach",
      "prof.teacher": "Teacher",
      "prof.health": "Health",
      "prof.consultant": "Consultant",
      "prof.lawyer": "Lawyer",
      "prof.freelance": "Freelance",
      "prof.personal": "Personal planner",
      "measure.eyebrow": "Measurements",
      "measure.title": "Body info, on-device",
      "measure.body":
        "Coaches and healthcare can enable body info in Settings. On a person’s page: age, height, weight, and measurements. Units follow your language, or metric / imperial. Nothing is uploaded to a Byoshin server.",
      "gallery.eyebrow": "App",
      "gallery.title": "Screens",
      "gallery.lead": "Real product shots — captions follow your language.",
      "shot.dial": "Gold dial",
      "shot.widget": "Widget",
      "shot.members": "Members",
      "shot.payments": "Payments",
      "shot.measure": "Measurements",
      "shot.led": "LED / digital",
      "trial.eyebrow": "Trial",
      "trial.title": "Try free for 14 days",
      "trial.body":
        "Download from the App Store or Google Play and use Pro for 14 days. Card details only if you subscribe.",
      "stores.app": "Download on the App Store",
      "stores.play": "Get it on Google Play",
      "stores.soon": "Coming soon",
      "contact.eyebrow": "Contact",
      "contact.title": "Write to us",
      "contact.body":
        "Support, privacy, or partnerships.",
      "footer.privacy": "Privacy Policy",
      "footer.copy": "© 2026 Byoshin. All rights reserved.",
      "privacy.eyebrow": "Legal",
      "privacy.title": "Privacy Policy",
      "privacy.updated": "Last updated: 17 December 2026",
      "privacy.intro":
        "This policy covers the Byoshin mobile app and byoshin.com. Developer: MUSA CANDEMİR WİNG TSUN AKADEMİ.",
    },
  };

  function detectLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "tr" || saved === "en") return saved;
    const nav = (navigator.language || "tr").toLowerCase();
    return nav.startsWith("tr") ? "tr" : "en";
  }

  function apply(lang) {
    const table = dict[lang] || dict.tr;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (table[key] != null) el.textContent = table[key];
    });
    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-lang") === lang ? "true" : "false",
      );
    });
    document.querySelectorAll("[data-shot-tr]").forEach((img) => {
      const tr = img.getAttribute("data-shot-tr");
      const en = img.getAttribute("data-shot-en") || tr;
      img.setAttribute("src", lang === "en" ? en : tr);
    });
    localStorage.setItem(STORAGE_KEY, lang);
    document.dispatchEvent(
      new CustomEvent("byoshin:lang", { detail: { lang } }),
    );
  }

  function init() {
    apply(detectLang());
    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.addEventListener("click", () => apply(btn.getAttribute("data-lang")));
    });
  }

  window.ByoshinI18n = { apply, detectLang, dict };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
