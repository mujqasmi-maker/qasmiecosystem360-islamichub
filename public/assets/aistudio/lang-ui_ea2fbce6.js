/* ============================================================
   assets/js/lang-ui.js
   Translations for: top menu (dropdowns), currency converter,
   Hadith/Naat player, "open page" links, Surah/Ayah status words.
   Depends on: lang.js (load right after lang-mirath.js)
   To fix a word: find the language block below and edit that line.
   Missing keys in any language automatically show English.
   Keys are written WITHOUT the "x_" prefix here; HTML/JS use x_<key>.
   ============================================================ */
const UI_ROWS = {
en:{ supporter:"Supporter", media_title:"Hadith & Naat Player", media_hint:"Paste a YouTube or audio/video link", media_ph:"YouTube or mp3/mp4 link", media_load:"Load", media_unsupported:"Your browser cannot play this file.",
  open_page:"Open page", cur_title:"Live Currency Converter", cur_sub:"Exchange rates updated daily", cur_amount:"Amount", cur_from:"From", cur_to:"To",
  cur_loading:"Loading rates...", cur_updated:"Latest rate", cur_fail:"Could not get the rate — check your internet connection.", surah:"Surah", ayah:"Ayah",
  n_quran:"Quran", n_hadith:"Hadith", n_salah:"Salah", n_fasting:"Fasting", n_hajj:"Hajj & Umrah", n_dars:"Dars-e-Nizami", n_zakat:"Zakat & Nisab", n_mirath:"Inheritance (Mirath)", n_currency:"Currency Converter",
  n_tafseer:"Quran & Tafseer Portal", n_recitation:"Recitation (Audio Hub)", n_hadith_portal:"Hadith Portal", n_media:"Hadith & Naat Player", n_menu:"Menu", n_home:"Portal home",
  n_purification:"Purification (Taharah)", n_wudu:"Wudu", n_ghusl:"Ghusl", n_tayammum:"Tayammum", n_conditions:"Conditions of Prayer", n_pillars:"Pillars of Prayer", n_times:"Prayer Times",
  n_importance:"Importance", n_types:"Types", n_invalidators:"What breaks the fast", n_concessions:"Concessions", n_sehri:"Suhoor & Iftar", n_itikaf:"Itikaf",
  n_ihram:"Ihram", n_manasik:"Rites (Manasik)", n_umrah:"Umrah", n_ziyarat:"Ziyarat" },
ur:{ supporter:"سپورٹر", media_title:"حدیث و نعت پلیئر", media_hint:"یوٹیوب یا آڈیو/ویڈیو لنک پیسٹ کریں", media_ph:"YouTube یا mp3/mp4 لنک", media_load:"لوڈ کریں", media_unsupported:"آپ کا براؤزر یہ فائل چلانے کے قابل نہیں۔",
  open_page:"صفحہ کھولیں", cur_title:"لائیو کرنسی کنورٹر", cur_sub:"روزانہ اپڈیٹ شدہ شرح تبادلہ", cur_amount:"رقم", cur_from:"از", cur_to:"تک",
  cur_loading:"شرحیں لوڈ ہو رہی ہیں...", cur_updated:"تازہ ترین شرح", cur_fail:"شرح حاصل نہیں ہو سکی — انٹرنیٹ کنکشن چیک کریں۔", surah:"سورۃ", ayah:"آیت",
  n_quran:"قرآن", n_hadith:"حدیث", n_salah:"نماز", n_fasting:"روزہ", n_hajj:"حج و عمرہ", n_dars:"درسِ نظامی", n_zakat:"زکوٰۃ و نصاب", n_mirath:"میراث", n_currency:"کرنسی کنورٹر",
  n_tafseer:"قرآن و تفسیر پورٹل", n_recitation:"تلاوت (آڈیو ہب)", n_hadith_portal:"حدیث پورٹل", n_media:"حدیث و نعت پلیئر", n_menu:"مینو", n_home:"پورٹل کا صفحہ",
  n_purification:"طہارت", n_wudu:"وضو", n_ghusl:"غسل", n_tayammum:"تیمم", n_conditions:"نماز کی شرائط", n_pillars:"نماز کے ارکان", n_times:"اوقاتِ نماز",
  n_importance:"اہمیت", n_types:"اقسام", n_invalidators:"مفسداتِ روزہ", n_concessions:"رخصتیں", n_sehri:"سحری و افطار", n_itikaf:"اعتکاف",
  n_ihram:"احرام", n_manasik:"مناسک", n_umrah:"عمرہ", n_ziyarat:"زیارات" },
ar:{ supporter:"الداعمون", media_title:"مشغّل الحديث والنعت", media_hint:"الصق رابط يوتيوب أو صوت/فيديو", media_ph:"رابط YouTube أو mp3/mp4", media_load:"تحميل", media_unsupported:"متصفحك لا يدعم تشغيل هذا الملف.",
  open_page:"فتح الصفحة", cur_title:"محوّل العملات المباشر", cur_sub:"أسعار الصرف تُحدَّث يومياً", cur_amount:"المبلغ", cur_from:"من", cur_to:"إلى",
  cur_loading:"جارٍ تحميل الأسعار...", cur_updated:"آخر سعر", cur_fail:"تعذّر جلب السعر — تحقق من اتصال الإنترنت.", surah:"سورة", ayah:"آية",
  n_quran:"القرآن", n_hadith:"الحديث", n_salah:"الصلاة", n_fasting:"الصيام", n_hajj:"الحج والعمرة", n_dars:"الدرس النظامي", n_zakat:"الزكاة والنصاب", n_mirath:"المواريث", n_currency:"محوّل العملات",
  n_tafseer:"بوابة القرآن والتفسير", n_recitation:"التلاوة (مركز الصوت)", n_hadith_portal:"بوابة الحديث", n_media:"مشغّل الحديث والنعت", n_menu:"القائمة", n_home:"صفحة البوابة",
  n_purification:"الطهارة", n_wudu:"الوضوء", n_ghusl:"الغسل", n_tayammum:"التيمم", n_conditions:"شروط الصلاة", n_pillars:"أركان الصلاة", n_times:"أوقات الصلاة",
  n_importance:"الأهمية", n_types:"الأنواع", n_invalidators:"مفسدات الصوم", n_concessions:"الرخص", n_sehri:"السحور والإفطار", n_itikaf:"الاعتكاف",
  n_ihram:"الإحرام", n_manasik:"المناسك", n_umrah:"العمرة", n_ziyarat:"الزيارات" },
fa:{ supporter:"حامیان", media_title:"پخش‌کننده حدیث و نعت", media_hint:"پیوند یوتیوب یا صوت/تصویر را بچسبانید", media_ph:"پیوند YouTube یا mp3/mp4", media_load:"بارگذاری", media_unsupported:"مرورگر شما این فایل را پخش نمی‌کند.",
  open_page:"باز کردن صفحه", cur_title:"مبدل زنده ارز", cur_sub:"نرخ‌ها روزانه به‌روز می‌شوند", cur_amount:"مبلغ", cur_from:"از", cur_to:"به",
  cur_loading:"در حال بارگذاری نرخ‌ها...", cur_updated:"آخرین نرخ", cur_fail:"نرخ دریافت نشد — اتصال اینترنت را بررسی کنید.", surah:"سوره", ayah:"آیه",
  n_quran:"قرآن", n_hadith:"حدیث", n_salah:"نماز", n_fasting:"روزه", n_hajj:"حج و عمره", n_dars:"درس نظامی", n_zakat:"زکات و نصاب", n_mirath:"ارث", n_currency:"مبدل ارز",
  n_tafseer:"درگاه قرآن و تفسیر", n_recitation:"تلاوت", n_hadith_portal:"درگاه حدیث", n_media:"پخش‌کننده حدیث و نعت", n_menu:"منو", n_home:"صفحه درگاه" },
tr:{ supporter:"Destekçi", media_title:"Hadis ve Naat Oynatıcı", media_hint:"YouTube veya ses/video bağlantısı yapıştırın", media_ph:"YouTube veya mp3/mp4 bağlantısı", media_load:"Yükle", media_unsupported:"Tarayıcınız bu dosyayı oynatamıyor.",
  open_page:"Sayfayı aç", cur_title:"Canlı Döviz Çevirici", cur_sub:"Kurlar günlük güncellenir", cur_amount:"Tutar", cur_from:"Kimden", cur_to:"Kime",
  cur_loading:"Kurlar yükleniyor...", cur_updated:"Güncel kur", cur_fail:"Kur alınamadı — internet bağlantınızı kontrol edin.", surah:"Sure", ayah:"Ayet",
  n_quran:"Kur'an", n_hadith:"Hadis", n_salah:"Namaz", n_fasting:"Oruç", n_hajj:"Hac ve Umre", n_dars:"Dars-ı Nizami", n_zakat:"Zekât ve Nisab", n_mirath:"Miras", n_currency:"Döviz Çevirici",
  n_tafseer:"Kur'an ve Tefsir Portalı", n_recitation:"Tilavet", n_hadith_portal:"Hadis Portalı", n_media:"Hadis ve Naat Oynatıcı", n_menu:"Menü", n_home:"Portal ana sayfası" },
id:{ supporter:"Pendukung", media_title:"Pemutar Hadis & Naat", media_hint:"Tempel tautan YouTube atau audio/video", media_ph:"Tautan YouTube atau mp3/mp4", media_load:"Muat", media_unsupported:"Peramban Anda tidak dapat memutar berkas ini.",
  open_page:"Buka halaman", cur_title:"Konverter Mata Uang Langsung", cur_sub:"Kurs diperbarui setiap hari", cur_amount:"Jumlah", cur_from:"Dari", cur_to:"Ke",
  cur_loading:"Memuat kurs...", cur_updated:"Kurs terbaru", cur_fail:"Kurs tidak dapat diambil — periksa koneksi internet.", surah:"Surah", ayah:"Ayat",
  n_quran:"Al-Qur'an", n_hadith:"Hadis", n_salah:"Salat", n_fasting:"Puasa", n_hajj:"Haji & Umrah", n_dars:"Dars-e-Nizami", n_zakat:"Zakat & Nisab", n_mirath:"Waris", n_currency:"Konverter Mata Uang",
  n_tafseer:"Portal Al-Qur'an & Tafsir", n_recitation:"Tilawah", n_hadith_portal:"Portal Hadis", n_media:"Pemutar Hadis & Naat", n_menu:"Menu", n_home:"Beranda portal" },
hi:{ supporter:"सहयोगी", media_title:"हदीस व नात प्लेयर", media_hint:"यूट्यूब या ऑडियो/वीडियो लिंक पेस्ट करें", media_ph:"YouTube या mp3/mp4 लिंक", media_load:"लोड करें", media_unsupported:"आपका ब्राउज़र यह फ़ाइल नहीं चला सकता।",
  open_page:"पेज खोलें", cur_title:"लाइव करेंसी कन्वर्टर", cur_sub:"विनिमय दरें रोज़ अपडेट होती हैं", cur_amount:"राशि", cur_from:"से", cur_to:"में",
  cur_loading:"दरें लोड हो रही हैं...", cur_updated:"ताज़ा दर", cur_fail:"दर नहीं मिल सकी — इंटरनेट कनेक्शन जाँचें।", surah:"सूरह", ayah:"आयत",
  n_quran:"क़ुरआन", n_hadith:"हदीस", n_salah:"नमाज़", n_fasting:"रोज़ा", n_hajj:"हज व उमरा", n_dars:"दर्स-ए-निज़ामी", n_zakat:"ज़कात व निसाब", n_mirath:"मीरास", n_currency:"करेंसी कन्वर्टर",
  n_tafseer:"क़ुरआन व तफ़सीर पोर्टल", n_recitation:"तिलावत", n_hadith_portal:"हदीस पोर्टल", n_media:"हदीस व नात प्लेयर", n_menu:"मेनू", n_home:"पोर्टल का पेज" },
bn:{ supporter:"সমর্থক", media_title:"হাদিস ও নাত প্লেয়ার", media_hint:"ইউটিউব বা অডিও/ভিডিও লিংক পেস্ট করুন", media_ph:"YouTube বা mp3/mp4 লিংক", media_load:"লোড করুন", media_unsupported:"আপনার ব্রাউজার এই ফাইল চালাতে পারছে না।",
  open_page:"পাতা খুলুন", cur_title:"লাইভ মুদ্রা রূপান্তরকারী", cur_sub:"বিনিময় হার প্রতিদিন হালনাগাদ হয়", cur_amount:"পরিমাণ", cur_from:"থেকে", cur_to:"এ",
  cur_loading:"হার লোড হচ্ছে...", cur_updated:"সর্বশেষ হার", cur_fail:"হার পাওয়া যায়নি — ইন্টারনেট সংযোগ যাচাই করুন।", surah:"সূরা", ayah:"আয়াত",
  n_quran:"কুরআন", n_hadith:"হাদিস", n_salah:"নামাজ", n_fasting:"রোজা", n_hajj:"হজ ও উমরা", n_dars:"দরসে নিজামি", n_zakat:"যাকাত ও নিসাব", n_mirath:"মিরাস", n_currency:"মুদ্রা রূপান্তর",
  n_tafseer:"কুরআন ও তাফসির পোর্টাল", n_recitation:"তিলাওয়াত", n_hadith_portal:"হাদিস পোর্টাল", n_media:"হাদিস ও নাত প্লেয়ার", n_menu:"মেনু", n_home:"পোর্টালের পাতা" },
fr:{ supporter:"Soutien", media_title:"Lecteur Hadith & Naat", media_hint:"Collez un lien YouTube ou audio/vidéo", media_ph:"Lien YouTube ou mp3/mp4", media_load:"Charger", media_unsupported:"Votre navigateur ne peut pas lire ce fichier.",
  open_page:"Ouvrir la page", cur_title:"Convertisseur de devises en direct", cur_sub:"Taux mis à jour chaque jour", cur_amount:"Montant", cur_from:"De", cur_to:"Vers",
  cur_loading:"Chargement des taux...", cur_updated:"Dernier taux", cur_fail:"Taux indisponible — vérifiez votre connexion.", surah:"Sourate", ayah:"Verset",
  n_quran:"Coran", n_hadith:"Hadith", n_salah:"Prière", n_fasting:"Jeûne", n_hajj:"Hajj & Omra", n_dars:"Dars-e-Nizami", n_zakat:"Zakât & Nisab", n_mirath:"Héritage", n_currency:"Convertisseur",
  n_tafseer:"Portail Coran & Tafsir", n_recitation:"Récitation", n_hadith_portal:"Portail Hadith", n_media:"Lecteur Hadith & Naat", n_menu:"Menu", n_home:"Page du portail" },
pa:{ supporter:"سپورٹر", media_title:"حدیث تے نعت پلیئر", media_hint:"یوٹیوب یا آڈیو/ویڈیو لنک پیسٹ کرو", media_ph:"YouTube یا mp3/mp4 لنک", media_load:"لوڈ کرو", media_unsupported:"تہاڈا براؤزر ایہہ فائل نہیں چلا سکدا۔",
  open_page:"صفحہ کھولو", cur_title:"لائیو کرنسی کنورٹر", cur_sub:"ہر روز اپڈیٹ ہون والے ریٹ", cur_amount:"رقم", cur_from:"توں", cur_to:"تک",
  cur_loading:"ریٹ لوڈ ہو رہے نیں...", cur_updated:"تازہ ریٹ", cur_fail:"ریٹ نہیں مل سکیا — انٹرنیٹ چیک کرو۔", surah:"سورۃ", ayah:"آیت",
  n_quran:"قرآن", n_hadith:"حدیث", n_salah:"نماز", n_fasting:"روزہ", n_hajj:"حج تے عمرہ", n_dars:"درسِ نظامی", n_zakat:"زکوٰۃ تے نصاب", n_mirath:"میراث", n_currency:"کرنسی کنورٹر",
  n_tafseer:"قرآن تے تفسیر پورٹل", n_recitation:"تلاوت", n_hadith_portal:"حدیث پورٹل", n_media:"حدیث تے نعت پلیئر", n_menu:"مینو", n_home:"پورٹل دا صفحہ" },
ps:{ supporter:"ملاتړی", media_title:"د حدیث او نعت پلیر", media_hint:"د یوټیوب یا آډیو/ویډیو لینک وچسپوئ", media_ph:"د YouTube یا mp3/mp4 لینک", media_load:"پورته کړئ", media_unsupported:"ستاسو براوزر دا فایل نشي چلولای.",
  open_page:"پاڼه خلاصه کړئ", cur_title:"ژوندی د اسعارو بدلوونکی", cur_sub:"نرخونه هره ورځ تازه کېږي", cur_amount:"اندازه", cur_from:"له", cur_to:"ته",
  cur_loading:"نرخونه پورته کېږي...", cur_updated:"وروستی نرخ", cur_fail:"نرخ ونه موندل شو — د انټرنېټ پیوستون وګورئ.", surah:"سورت", ayah:"آیت",
  n_quran:"قرآن", n_hadith:"حدیث", n_salah:"لمونځ", n_fasting:"روژه", n_hajj:"حج او عمره", n_dars:"درس نظامي", n_zakat:"زکات او نصاب", n_mirath:"میراث", n_currency:"د اسعارو بدلوونکی",
  n_tafseer:"د قرآن او تفسیر پورتل", n_recitation:"تلاوت", n_hadith_portal:"د حدیث پورتل", n_media:"د حدیث او نعت پلیر", n_menu:"مېنو", n_home:"د پورتل پاڼه" }
};
Object.keys(UI_ROWS).forEach(lang => {
  const target = I18N[lang] || I18N_EXT[lang];
  if(!target){ console.warn('lang-ui: no dictionary for', lang); return; }
  Object.keys(UI_ROWS[lang]).forEach(k => { target['x_' + k] = UI_ROWS[lang][k]; });
});
