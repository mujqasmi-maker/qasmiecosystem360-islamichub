export type UiLang =
  | 'en'
  | 'ur'
  | 'ar'
  | 'bn'
  | 'hi'
  | 'pa'
  | 'ps'
  | 'fa'
  | 'tr'
  | 'id'
  | 'ms'
  | 'fr'
  | 'sw'
  | 'ha'
  | 'so'
  | 'sd'
  | 'ml'
  | 'ta'
  | 'zh'
  | 'bs';

export const RTL_LANG_CODES: UiLang[] = ['ur', 'ar', 'ps', 'pa', 'fa', 'sd'];

export function isRtlLang(lang: UiLang): boolean {
  return RTL_LANG_CODES.includes(lang);
}

export const CORE_LANGUAGE_OPTIONS: { code: UiLang; label: string }[] = [
  { code: 'en', label: 'EN · English' },
  { code: 'ur', label: 'اردو · Urdu' },
  { code: 'ar', label: 'عربي · Arabic' },
  { code: 'bn', label: 'বাংলা · Bengali' },
  { code: 'hi', label: 'हिंदी · Hindi' },
  { code: 'pa', label: 'پنجابی · Punjabi' },
  { code: 'ps', label: 'پښتو · Pashto' },
  { code: 'fa', label: 'فارسی · Persian' },
  { code: 'tr', label: 'Türkçe · Turkish' },
  { code: 'id', label: 'Bahasa Indonesia' },
];

export const MORE_LANGUAGE_OPTIONS: { code: UiLang; label: string }[] = [
  { code: 'ms', label: 'Melayu · Malay' },
  { code: 'fr', label: 'Français' },
  { code: 'sw', label: 'Kiswahili' },
  { code: 'ha', label: 'Hausa' },
  { code: 'so', label: 'Soomaali' },
  { code: 'sd', label: 'سنڌي · Sindhi' },
  { code: 'ml', label: 'മലയാളം · Malayalam' },
  { code: 'ta', label: 'தமிழ் · Tamil' },
  { code: 'zh', label: '中文 · Chinese' },
  { code: 'bs', label: 'Bosanski' },
];

export const ALL_LANGUAGE_CODES: UiLang[] = [
  ...CORE_LANGUAGE_OPTIONS.map(l => l.code),
  ...MORE_LANGUAGE_OPTIONS.map(l => l.code),
];

export interface HomeStrings {
  nav: {
    home: string;
    prayer: string;
    quran: string;
    hadith: string;
    salah: string;
    fasting: string;
    hajj: string;
    dars: string;
    science: string;
    languages: string;
    health: string;
    literature: string;
    calculators: string;
    search: string;
    ecosystem: string;
  };
  suhoor: string;
  iftar: string;
  heroEyebrow: string;
  heroSubtitle: string;
  heroDesc: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  prayerTitle: string;
  prayerSubtitle: string;
  useMyLocation: string;
  selectCity: string;
  asrMethodHanafi: string;
  asrMethodShafii: string;
  prayerFooter: string;
  currencyTitle: string;
  currencySubtitle: string;
  amount: string;
  from: string;
  to: string;
  portalsTitle: string;
  portalsSubtitle: string;
  openPage: string;
  audioTitle: string;
  audioSubtitle: string;
  reciterLabel: string;
  mediaUrlLabel: string;
  voiceRecorderLabel: string;
  searchTitle: string;
  searchSubtitle: string;
  searchPlaceholder: string;
  searchBtn: string;
  founderBadge: string;
  founderTitle: string;
  founderDesc: string;
  ecosystemTitle: string;
  ecosystemSubtitle: string;
  bulletinTitle: string;
  bulletinSubtitle: string;
}

export const BASE_EN_STRINGS: HomeStrings = {
  nav: {
    home: 'Home',
    prayer: 'Prayer Times',
    quran: 'Quran',
    hadith: 'Hadith',
    salah: 'Salah',
    fasting: 'Fasting',
    hajj: 'Hajj & Umrah',
    dars: 'Dars-e-Nizami',
    science: 'Science & Tech',
    languages: 'Languages & Dict',
    health: 'Health & Hygiene',
    literature: 'Literature & Poetry',
    calculators: 'Shariah Calculators',
    search: 'Search',
    ecosystem: 'Founder & Suite',
  },
  suhoor: 'Suhoor',
  iftar: 'Iftar',
  heroEyebrow: 'Qasmi Ecosystem 360 & Islamic Hub',
  heroSubtitle: 'Central digital portal, Islamic sciences, Shariah calculators & Ecosystem Suite',
  heroDesc:
    'This portal is a central hub for authentic rulings of the Four Schools of Fiqh, dedicated topic portals, Tajweed & Usul al-Hadith treatises, Dars-e-Nizami Shuruh, smart Zakat/Inheritance calculators, and upcoming Masjid, Madrasa, Education & Security software.',
  heroCtaPrimary: 'Open Quran & Tajweed',
  heroCtaSecondary: 'Mirath & Zakat Calculators',
  prayerTitle: 'Official Prayer Times & Schedule',
  prayerSubtitle: 'Select your city or use GPS geolocation to view accurate prayer timings',
  useMyLocation: 'Use My Location',
  selectCity: 'Select City:',
  asrMethodHanafi: 'Asr: Hanafi',
  asrMethodShafii: 'Asr: Shafi’i / Majority',
  prayerFooter: 'Calculated astronomically (Adhan.js) — method auto-selected per region.',
  currencyTitle: 'Live Currency Converter',
  currencySubtitle: 'Exchange rates updated daily with offline fallback',
  amount: 'Amount',
  from: 'From',
  to: 'To',
  portalsTitle: 'Islamic Sciences & Authentic Portals',
  portalsSubtitle: 'Detailed portals according to Hanafi, Shafi’i, Maliki, and Hanbali Fiqh',
  openPage: 'Open page →',
  audioTitle: 'Audio, Video & Voice Hub',
  audioSubtitle: 'Recitation by 16 renowned reciters, YouTube/MP4/MP3 link player & browser voice recorder',
  reciterLabel: 'Streaming Reciter',
  mediaUrlLabel: 'Hadith & Naat Audio / Video Player',
  voiceRecorderLabel: 'Voice Recorder (Browser-only)',
  searchTitle: 'Universal Offline Search',
  searchSubtitle: 'Search any word across Quran, Hadith, Dars-e-Nizami Shuruh, Tajweed & Usul treatises instantly',
  searchPlaceholder: 'Search word, verse, book, or topic...',
  searchBtn: 'Search',
  founderBadge: 'FOUNDER & PATRON-IN-CHIEF',
  founderTitle: 'Muhammad Muslehuddin Al-Qasmi',
  founderDesc:
    'Alumnus of Darul Uloom Deoband and serving Imam in the United Arab Emirates, Muhammad Muslehuddin Al-Qasmi founded Qasmi Ecosystem 360 to unite classical Islamic scholarship (Hanafi & Four Imams) with privacy-first, offline-first digital technology and upcoming software systems for Masajid, Madaris, education, and security.',
  ecosystemTitle: 'Qasmi Ecosystem 360 — Upcoming Software Suite',
  ecosystemSubtitle: 'Specialized applications for Masajid, Madaris, Education & Security (full catalog launching soon)',
  bulletinTitle: 'Featured Treatises, Articles & Announcements',
  bulletinSubtitle: 'Read published scholarly treatises directly or post community announcements',
};

type PartialHomeStrings = Partial<Omit<HomeStrings, 'nav'>> & {
  nav?: Partial<HomeStrings['nav']>;
};

export const EXTRA_LANG_OVERRIDES: Partial<Record<UiLang, PartialHomeStrings>> = {
  ur: {
    nav: {
      home: 'صفحۂ اول',
      prayer: 'اوقاتِ نماز',
      quran: 'القرآن و تجوید',
      hadith: 'حدیث و طبقات',
      salah: 'نماز و طہارت',
      fasting: 'روزہ و اعتکاف',
      hajj: 'حج و عمرہ',
      dars: 'درسِ نظامی',
      science: 'سائنس و ٹیکنالوجی',
      languages: 'زبانیں و لغت',
      health: 'صحت و حفظانِ صحت',
      literature: 'ادب و شاعری',
      calculators: 'میراث و زکوٰۃ',
      search: 'آف لائن سرچ',
      ecosystem: 'بانی و ایکو سسٹم',
    },
    suhoor: 'سحری',
    iftar: 'افطار',
    heroEyebrow: 'قاسمی ایکو سسٹم 360 اینڈ اسلامک ہب',
    heroSubtitle: 'مرکزی علمی پورٹل، علومِ اسلامیہ، فقہی کیلکولیٹرز اور سافٹ ویئر ایکو سسٹم',
    heroDesc:
      'ائمہ اربعہ (حنفی، شافعی، مالکی، حنبلی) کے مستند شرعی احکام، آف لائن قرآن و تجوید، صحاحِ ستہ و طبقاتِ حدیث، درسِ نظامی شروحات، دقیق میراث و زکوٰۃ کیلکولیٹرز اور مساجد و مدارس کے جدید سافٹ ویئرز کا مرکزی سنگم۔',
    heroCtaPrimary: 'مصحفِ قرآن و تجوید کھولیں',
    heroCtaSecondary: 'میراث و زکوٰۃ کیلکولیٹر',
    prayerTitle: 'مستند اوقاتِ نماز و سحر و افطار شیڈول',
    prayerSubtitle: 'صحیح فلکی حساب کے لیے اپنا شہر منتخب کریں یا GPS لوکیشن استعمال کریں',
    useMyLocation: 'میری لوکیشن استعمال کریں',
    selectCity: 'شہر منتخب کریں:',
    asrMethodHanafi: 'عصر: حنفی (مثلِ ثانی)',
    asrMethodShafii: 'عصر: شافعی / جمہور',
    prayerFooter: 'فلکی حساب بذریعہ Adhan.js — علاقائی معیار اور فقہِ حنفی/جمہور کے مطابق خودکار ترتیب۔',
    currencyTitle: 'لائیو کرنسی کنورٹر',
    currencySubtitle: 'روزانہ اپڈیٹ ہونے والے تبادلہ نرخ مع آف لائن کیش بیک اپ',
    amount: 'رقم',
    from: 'از',
    to: 'تک',
    portalsTitle: 'علومِ اسلامیہ و مستند دینی پورٹلز',
    portalsSubtitle: 'حنفی، شافعی، مالکی اور حنبلی فقہ، قرآن، حدیث، درسِ نظامی اور شرعی کیلکولیٹرز کے تفصیلی ابواب',
    openPage: 'صفحہ کھولیں ←',
    audioTitle: 'تلاوت، ویڈیو و آڈیو ریکارڈر ہب',
    audioSubtitle: '16 مشہور قراء کی تلاوت، یوٹیوب/ویڈیو/آڈیو لنک پلیئر اور حفظِ قرآن ریکارڈر',
    reciterLabel: 'لائیو تلاوتِ قرآن',
    mediaUrlLabel: 'حدیث و نعت آڈیو / ویڈیو پلیئر',
    voiceRecorderLabel: 'براؤزر وائس ریکارڈر',
    searchTitle: 'فوری یونیورسل آف لائن سرچ',
    searchSubtitle: 'محفوظ قرآن، احادیث، درسِ نظامی شروحات، تجوید اور اصولِ حدیث میں فوری تلاش کریں',
    searchPlaceholder: 'کوئی عربی، اردو، বাংলা یا انگریزی لفظ لکھیں (مثلاً: تجوید، میراث، بخاری، نیت)...',
    searchBtn: 'تلاش کریں',
    founderBadge: 'بانی و سرپرستِ اعلیٰ · FOUNDER & PATRON-IN-CHIEF',
    founderTitle: 'محمد مصلح الدین القاسمی',
    founderDesc:
      'جدید ٹیکنالوجی اور اسلامی اقدار کے حسین امتزاج سے بننے والے اس فکری پلیٹ فارم کے بانی محمد مصلح الدین القاسمی ہیں۔ آپ مادرِ علمی دارالعلوم دیوبند سے علومِ اسلامی کے ایک ادنیٰ طالب علم کی حیثیت سے خوشہ چینی کے بعد زندگی کے مختلف تجربات سے گزر کر اس مقام تک پہنچے۔ موجودہ دور میں متحدہ عرب امارات میں امامت کے فرائض انجام دیتے ہوئے، آپ نے امتِ مسلمہ کی ڈیجیٹل ضرورتوں کو پورا کرنے کا بیڑا اٹھایا ہے — "Privacy-First" اصول پر مبنی، روایتی علومِ اسلامیہ کو جدید ٹیکنالوجی سے ہم آہنگ کرنے والا محفوظ ڈیجیٹل پلیٹ فارم۔ بحیثیت انسان خطا کا امکان ہمیشہ موجود ہے؛ آپ کی مؤدبانہ التماس ہے کہ اصلاحی مشورے ہی اس پراجیکٹ کا اصل سرمایہ ہیں۔',
    ecosystemTitle: 'Qasmi Ecosystem 360 — آنے والے سافٹ ویئر پروڈکٹس',
    ecosystemSubtitle: 'مساجد، مدارس، تعلیمی و سیکیورٹی سافٹ ویئرز کی تیاری جاری ہے (مکمل فہرست عنقریب)',
    bulletinTitle: 'منتخب مقالات، مضامین اور اعلانات',
    bulletinSubtitle: 'تازہ شائع شدہ تحقیقی مقالات براہِ راست پڑھیں یا نیا اعلان شامل کریں',
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      prayer: 'أوقات الصلاة',
      quran: 'القرآن والتجويد',
      hadith: 'الحديث والطبقات',
      salah: 'الصلاة والطهارة',
      fasting: 'الصيام والاعتكاف',
      hajj: 'الحج والعمرة',
      dars: 'الدرس النظامي',
      science: 'العلوم والتقنية',
      languages: 'اللغات والمعجم',
      health: 'الصحة والوقاية',
      literature: 'الأدب والشعر',
      calculators: 'الميراث والزكاة',
      search: 'بحث شامل',
      ecosystem: 'المؤسس والمنظومة',
    },
    suhoor: 'السحور',
    iftar: 'الإفطار',
    heroEyebrow: 'منظومة قاسمي 360 والمركز الإسلامي',
    heroSubtitle: 'البوابة العلمية المركزية، العلوم الشرعية، الحاسبات الفقهية ومنظومة البرمجيات',
    heroDesc:
      'منصة علمية متكاملة لأحكام المذاهب الأربعة، والمصحف الكريم والتجويد دون إنترنت، والكتب الستة وطبقات المحدثين، ومتون وشروح الدرس النظامي، وحاسبات الميراث والزكاة الدقيقة.',
    heroCtaPrimary: 'فتح القرآن والتجويد',
    heroCtaSecondary: 'حاسبات الميراث والزكاة',
    prayerTitle: 'مواقيت الصلاة الرسمية والسحور والإفطار',
    prayerSubtitle: 'اختر مدينتك أو استخدم الموقع الجغرافي لحساب المواقيت بدقة',
    useMyLocation: 'تحديد موقعي تلقائياً',
    selectCity: 'اختر المدينة:',
    asrMethodHanafi: 'العصر: الحنفي',
    asrMethodShafii: 'العصر: الجمهور',
    prayerFooter: 'حساب فلكي دقيق عبر Adhan.js حسب المعيار المعتمد في كل إقليم.',
    currencyTitle: 'محوّل العملات المباشر',
    currencySubtitle: 'تحديث يومي لأسعار الصرف مع حفظ احتياطي دون إنترنت',
    amount: 'المبلغ',
    from: 'من',
    to: 'إلى',
    portalsTitle: 'العلوم الإسلامية والبوابات المعتمدة',
    portalsSubtitle: 'بوابات تفصيلية وفق المذاهب الأربعة: الحنفي والشافعي والمالكي والحنبلي',
    openPage: 'فتح البوابة ←',
    audioTitle: 'مركز التلاوات والفيديو والصوتيات',
    audioSubtitle: 'استمع لـ 16 قارئاً وشغّل روابط يوتيوب والفيديو والصوت مع مسجّل التلاوة',
    reciterLabel: 'القارئ المباشر',
    mediaUrlLabel: 'مشغّل روابط الفيديو والصوت',
    voiceRecorderLabel: 'مسجّل الصوت الشخصي',
    searchTitle: 'البحث الشامل دون إنترنت',
    searchSubtitle: 'ابحث فوراً في القرآن والأحاديث وشروح الدرس النظامي وكتب التجويد وأصول الحديث',
    searchPlaceholder: 'ابحث عن كلمة أو آية أو حديث...',
    searchBtn: 'بحث',
    founderBadge: 'المؤسس والمشرف العام · FOUNDER & PATRON-IN-CHIEF',
    founderTitle: 'محمد مصلح الدين القاسمي',
    founderDesc:
      'خريج دار العلوم ديوبند وإمام في دولة الإمارات العربية المتحدة؛ أسس منظومة قاسمي 360 للجمع بين العلوم الإسلامية الأصيلة وفق المذاهب الأربعة والتقنيات الحديثة المحافظة على الخصوصية وبرامج المساجد والمدارس.',
    ecosystemTitle: 'منظومة قاسمي 360 — البرامج القادمة',
    ecosystemSubtitle: 'حزمة برمجيات متخصصة للمساجد والمدارس والتعليم والأمن الرقمي (قريباً)',
    bulletinTitle: 'المقالات العلمية المختارة والإعلانات',
    bulletinSubtitle: 'اقرأ الأبحاث المنشورة مباشرة أو أضف إعلاناً للمجتمع',
  },
  bn: {
    nav: {
      home: 'হোম',
      prayer: 'নামাজের সময়',
      quran: 'কুরআন ও তাজবীদ',
      hadith: 'হাদীস ও তাবাকাত',
      salah: 'নামাজ ও পবিত্রতা',
      fasting: 'রোজা ও ইতিকাফ',
      hajj: 'হজ ও উমরাহ',
      dars: 'দারসে নেযামী',
      science: 'বিজ্ঞান ও প্রযুক্তি',
      languages: 'ভাষা ও অভিধান',
      health: 'স্বাস্থ্য ও পরিচ্ছন্নতা',
      literature: 'সাহিত্য ও কবিতা',
      calculators: 'মীরাস ও যাকাত',
      search: 'অফলাইন সার্চ',
      ecosystem: 'প্রতিষ্ঠাতা ও স্যুট',
    },
    suhoor: 'সেহরি',
    iftar: 'ইফতার',
    heroEyebrow: 'কাসেমী ইকোসিস্টেম ৩৬০ অ্যান্ড ইসলামিক হাব',
    heroSubtitle: 'কেন্দ্রীয় ইসলামী জ্ঞানভান্ডার, শরয়ী ক্যালকুলেটর ও সফটওয়্যার ইকোসিস্টেম',
    heroDesc:
      'চার মাযহাবের প্রামাণিক মাসআলা, অফলাইন কুরআন ও তাজবীদ, সিহাহ সিত্তাহ ও উসূলে হাদীস, দারসে নেযামী শরাহ, নির্ভুল মীরাস ও যাকাত ক্যালকুলেটর এবং মসজিদ-মাদরাসা সফটওয়্যার স্যুটের সমন্বিত পোর্টাল।',
    heroCtaPrimary: 'কুরআন ও তাজবীদ খুলুন',
    heroCtaSecondary: 'মীরাস ও যাকাত ক্যালকুলেটর',
    prayerTitle: 'অফিসিয়াল নামাজের সময়সূচি',
    prayerSubtitle: 'নির্ভুল সময় জানতে আপনার শহর নির্বাচন করুন অথবা GPS ব্যবহার করুন',
    useMyLocation: 'আমার অবস্থান ব্যবহার করুন',
    selectCity: 'শহর নির্বাচন:',
    asrMethodHanafi: 'আসর: হানাফী',
    asrMethodShafii: 'আসর: শাফেয়ী / জমহুর',
    prayerFooter: 'Adhan.js জ্যোতির্বৈজ্ঞানিক পদ্ধতিতে নির্ণীত — অঞ্চল অনুযায়ী স্বয়ংক্রিয়।',
    currencyTitle: 'লাইভ মুদ্রা রূপান্তরকারী',
    currencySubtitle: 'দৈনিক বিনিময় হার ও অফলাইন ব্যাকআপসহ',
    amount: 'পরিমাণ',
    from: 'হতে',
    to: 'এ',
    portalsTitle: 'ইসলামিক জ্ঞান ও প্রামাণিক পোর্টাল',
    portalsSubtitle: 'হানাফী, শাফেয়ী, মালেকী ও হাম্বলী ফিকহ অনুযায়ী পূর্ণাঙ্গ বিভাগসমূহ',
    openPage: 'পাতা খুলুন →',
    audioTitle: 'অডিও, ভিডিও ও ভয়েস হাব',
    audioSubtitle: '১৬ জন প্রসিদ্ধ ক্বারীর তিলাওয়াত, ইউটিউব/ভিডিও/অডিও লিংক প্লেয়ার ও ভয়েস রেকর্ডার',
    reciterLabel: 'স্ট্রিমিং ক্বারী',
    mediaUrlLabel: 'হাদীস ও না’ত অডিও / ভিডিও প্লেয়ার',
    voiceRecorderLabel: 'ভয়েস রেকর্ডার',
    searchTitle: 'ইউনিভার্সাল অফলাইন অনুসন্ধান',
    searchSubtitle: 'সংরক্ষিত কুরআন, হাদীস, দারসে নেযামী ও তাজবীদের নিবন্ধসমূহে একযোগে খুঁজুন',
    searchPlaceholder: 'আরবী, উর্দু, বাংলা বা ইংরেজি শব্দ লিখুন...',
    searchBtn: 'অনুসন্ধান',
    founderBadge: 'প্রতিষ্ঠাতা ও প্রধান পৃষ্ঠপোষক',
    founderTitle: 'মুহাম্মদ মুসলেহউদ্দীন আল-কাসেমী',
    founderDesc:
      'দারুল উলূম দেওবন্দের ফারেগ এবং সংযুক্ত আরব আমিরাতে ইমামতির দায়িত্ব পালনরত মুহাম্মদ মুসলেহউদ্দীন আল-কাসেমী "Privacy-First" ও অফলাইন-ফার্স্ট নীতির ভিত্তিতে কুরআন, হাদীস, ফিকহ এবং মসজিদ-মাদরাসা ও শিক্ষা-নিরাপত্তা সফটওয়্যারের এই সমন্বিত ডিজিটাল প্ল্যাটফর্মটি প্রতিষ্ঠা করেছেন।',
    ecosystemTitle: 'Qasmi Ecosystem 360 — আসন্ন সফটওয়্যার স্যুট',
    ecosystemSubtitle: 'মসজিদ, মাদরাসা, শিক্ষা ও সিকিউরিটি সফটওয়্যারসমূহ শীঘ্রই যুক্ত হবে',
    bulletinTitle: 'নির্বাচিত প্রবন্ধ, নিবন্ধ ও ঘোষণাবলী',
    bulletinSubtitle: 'প্রকাশিত প্রবন্ধসমূহ সরাসরি পড়ুন অথবা নতুন ঘোষণা যোগ করুন',
  },
  hi: {
    nav: {
      prayer: 'नमाज़ के समय',
      quran: 'क़ुरआन',
      hadith: 'हदीस',
      salah: 'नमाज़',
      fasting: 'रोज़ा',
      hajj: 'हज व उमराह',
      dars: 'दर्स-ए-निज़ामी',
      science: 'विज्ञान व तकनीक',
      languages: 'भाषाएं व शब्दकोश',
      health: 'स्वास्थ्य व स्वच्छता',
      literature: 'साहित्य व कविता',
      calculators: 'शरई कैलकुलेटर',
      search: 'खोजें',
      ecosystem: 'संस्थापक',
    },
    suhoor: 'सहरी',
    iftar: 'इफ़्तार',
    heroEyebrow: 'क़ासमी इकोसिस्टम 360 एंड इस्लामिक हब',
    heroSubtitle: 'केंद्रीय डिजिटल पोर्टल, इस्लामी ज्ञान, शरई कैलकुलेटर व सॉफ्टवेयर इकोसिस्टम',
    prayerTitle: 'आधिकारिक नमाज़ समय-सारणी',
    prayerSubtitle: 'सही नमाज़ समय देखने के लिए अपना शहर चुनें',
    useMyLocation: 'मेरी लोकेशन उपयोग करें',
    selectCity: 'शहर चुनें:',
    currencyTitle: 'लाइव करेंसी कन्वर्टर',
    currencySubtitle: 'विनिमय दरें रोज़ अपडेट होती हैं',
    amount: 'राशि',
    from: 'से',
    to: 'में',
    portalsTitle: 'इस्लामी ज्ञान व प्रामाणिक पोर्टल',
    openPage: 'पेज खोलें →',
    audioTitle: 'ऑडियो, वीडियो व वॉइस हब',
    searchTitle: 'फ़ास्टर QA व यूनिवर्सल सर्च',
    searchBtn: 'खोजें',
    bulletinTitle: 'प्रमुख लेख, मक़ालात व घोषणाएँ',
  },
  pa: {
    nav: {
      prayer: 'نماز دے ویلے',
      quran: 'قرآن',
      hadith: 'حدیث',
      salah: 'نماز',
      fasting: 'روزہ',
      hajj: 'حج تے عمرہ',
      dars: 'درسِ نظامی',
      calculators: 'شرعی کیلکولیٹرز',
      search: 'لبھو',
      ecosystem: 'بانی پورٹل',
    },
    suhoor: 'سحری',
    iftar: 'افطار',
    heroEyebrow: 'قاسمی ایکو سسٹم 360 اینڈ اسلامک حب',
    prayerTitle: 'سرکاری نماز ٹائم ٹیبل',
    useMyLocation: 'میری لوکیشن ورتو',
    selectCity: 'شہر چُنو:',
    currencyTitle: 'لائیو کرنسی کنورٹر',
    portalsTitle: 'علومِ اسلامیہ تے مستند پورٹلز',
    openPage: 'صفحہ کھولو ←',
    audioTitle: 'آڈیو، ویڈیو تے وائس حب',
    searchTitle: 'فاسٹر QA تے یونیورسل سرچ',
    searchBtn: 'لبھو',
    bulletinTitle: 'منتخب مضامین تے اعلانات',
  },
  ps: {
    nav: {
      prayer: 'د لمانځه وختونه',
      quran: 'قرآن',
      hadith: 'حدیث',
      salah: 'لمونځ',
      fasting: 'روژه',
      hajj: 'حج او عمره',
      dars: 'درس نظامي',
      calculators: 'شرعي محاسبې',
      search: 'لټون',
      ecosystem: 'بنسټ ایښودونکی',
    },
    suhoor: 'سحري',
    iftar: 'افطار',
    heroEyebrow: 'قاسمي ایکوسیسټم 360 او اسلامي مرکز',
    prayerTitle: 'رسمي د لمانځه وخت جدول',
    useMyLocation: 'زما موقعیت وکاروئ',
    selectCity: 'ښار وټاکئ:',
    currencyTitle: 'ژوندی د اسعارو بدلوونکی',
    portalsTitle: 'اسلامي علوم او اصلي پورټلونه',
    openPage: 'پاڼه خلاصه کړئ ←',
    audioTitle: 'آډیو، ویډیو او غږ مرکز',
    searchTitle: 'چټک QA او عمومي لټون',
    searchBtn: 'لټون',
    bulletinTitle: 'غوره مقالې او اعلانونه',
  },
  fa: {
    nav: {
      prayer: 'اوقات نماز',
      quran: 'قرآن',
      hadith: 'حدیث',
      salah: 'نماز',
      fasting: 'روزه',
      hajj: 'حج و عمره',
      dars: 'درس نظامی',
      calculators: 'محاسبه‌گرهای شرعی',
      search: 'جستجو',
      ecosystem: 'بنیان‌گذار',
    },
    suhoor: 'سحری',
    iftar: 'افطار',
    heroEyebrow: 'اکوسیستم قاسمی 360 و مرکز اسلامی',
    prayerTitle: 'جدول رسمی اوقات نماز',
    useMyLocation: 'استفاده از موقعیت من',
    selectCity: 'انتخاب شهر:',
    currencyTitle: 'مبدل زنده ارز',
    portalsTitle: 'علوم اسلامی و درگاه‌های معتبر',
    openPage: 'باز کردن صفحه ←',
    audioTitle: 'مرکز صوت، ویدئو و صدا',
    searchTitle: 'جستجوی سریع و همه‌جانبه',
    searchBtn: 'جستجو',
    bulletinTitle: 'مقالات برگزیده و اطلاعیه‌ها',
  },
  tr: {
    nav: {
      prayer: 'Namaz Vakitleri',
      quran: "Kur'an",
      hadith: 'Hadis',
      salah: 'Namaz',
      fasting: 'Oruç',
      hajj: 'Hac & Umre',
      dars: 'Dars-ı Nizami',
      science: 'Bilim & Teknoloji',
      languages: 'Diller & Sözlük',
      health: 'Sağlık & Hijyen',
      literature: 'Edebiyat & Şiir',
      calculators: "Şer'i Hesaplayıcılar",
      search: 'Arama',
      ecosystem: 'Kurucu',
    },
    suhoor: 'Sahur',
    iftar: 'İftar',
    heroEyebrow: 'Qasmi Ekosistem 360 & İslami Merkez',
    prayerTitle: 'Resmi Namaz Vakitleri Çizelgesi',
    useMyLocation: 'Konumumu Kullan',
    selectCity: 'Şehir Seçin:',
    currencyTitle: 'Canlı Döviz Çevirici',
    portalsTitle: 'İslami İlimler ve Güvenilir Portallar',
    openPage: 'Sayfayı aç →',
    audioTitle: 'Ses, Video ve Kayıt Merkezi',
    searchTitle: 'Hızlı QA ve Evrensel Arama',
    searchBtn: 'Ara',
    bulletinTitle: 'Seçkin Makaleler ve Duyurular',
  },
  id: {
    nav: {
      prayer: 'Waktu Sholat',
      quran: "Al-Qur'an",
      hadith: 'Hadis',
      salah: 'Salat',
      fasting: 'Puasa',
      hajj: 'Haji & Umrah',
      dars: 'Dars-e-Nizami',
      science: 'Sains & Teknologi',
      languages: 'Bahasa & Kamus',
      health: 'Kesehatan & Kebersihan',
      literature: 'Sastra & Puisi',
      calculators: 'Kalkulator Syariah',
      search: 'Cari',
      ecosystem: 'Pendiri',
    },
    suhoor: 'Sahur',
    iftar: 'Iftar',
    heroEyebrow: 'Qasmi Ecosystem 360 & Pusat Islami',
    prayerTitle: 'Jadwal Waktu Sholat Resmi',
    useMyLocation: 'Gunakan Lokasi Saya',
    selectCity: 'Pilih Kota:',
    currencyTitle: 'Konverter Mata Uang Langsung',
    portalsTitle: 'Ilmu Islam & Portal Terpercaya',
    openPage: 'Buka halaman →',
    audioTitle: 'Pusat Audio, Video & Suara',
    searchTitle: 'Pencarian Cepat & Universal',
    searchBtn: 'Cari',
    bulletinTitle: 'Artikel Pilihan & Pengumuman',
  },
  ms: {
    nav: { prayer: 'Waktu Solat', quran: 'Al-Quran', hadith: 'Hadis', salah: 'Solat', fasting: 'Puasa', hajj: 'Haji & Umrah', dars: 'Dars-e-Nizami', calculators: 'Kalkulator Syariah', ecosystem: 'Pengasas' },
    suhoor: 'Sahur',
    iftar: 'Iftar',
    prayerTitle: 'Jadual Waktu Solat Rasmi',
    portalsTitle: 'Ilmu Islam & Portal Sahih',
    openPage: 'Buka halaman →',
  },
  fr: {
    nav: { prayer: 'Heures de Prière', quran: 'Coran', hadith: 'Hadith', salah: 'Prière', fasting: 'Jeûne', hajj: 'Hajj & Omra', dars: 'Dars-e-Nizami', calculators: 'Calculateurs Chariah', search: 'Recherche', ecosystem: 'Fondateur' },
    suhoor: 'Suhoor',
    iftar: 'Iftar',
    prayerTitle: 'Horaires Officiels des Prières',
    currencyTitle: 'Convertisseur de devises en direct',
    portalsTitle: 'Sciences Islamiques & Portails',
    openPage: 'Ouvrir la page →',
    searchBtn: 'Rechercher',
  },
  sw: {
    nav: { prayer: 'Nyakati za Sala', quran: 'Qurani', hadith: 'Hadithi', salah: 'Sala', fasting: 'Saumu', hajj: 'Hija & Umra', calculators: 'Vikokotoo vya Shariah', ecosystem: 'Mwanzilishi' },
    suhoor: 'Daku',
    iftar: 'Iftar',
    prayerTitle: 'Ratiba Rasmi ya Nyakati za Sala',
  },
  ha: {
    nav: { prayer: 'Lokutan Sallah', quran: 'Alkurani', hadith: 'Hadisi', salah: 'Sallah', fasting: 'Azumi', hajj: 'Hajji & Umrah', calculators: "Lissafin Shari'a", ecosystem: 'Wanda Ya Kafa' },
    suhoor: 'Sahur',
    iftar: 'Buda Baki',
    prayerTitle: 'Jadawalin Lokutan Sallah na Hukuma',
  },
  so: {
    nav: { prayer: 'Waqtiyada Salaadda', quran: 'Quraan', hadith: 'Xadiis', salah: 'Salaad', fasting: 'Soon', hajj: 'Xaj & Cumro', calculators: 'Xisaabiyaha Sharciga', ecosystem: 'Aasaasaha' },
    suhoor: 'Sahuur',
    iftar: 'Iftar',
    prayerTitle: 'Jadwalka Rasmiga ah ee Salaadda',
  },
  sd: {
    nav: { prayer: 'نماز جو وقت', quran: 'قرآن', hadith: 'حديث', salah: 'نماز', fasting: 'روزو', hajj: 'حج ۽ عمري', calculators: 'شرعي حساب ڪتاب', ecosystem: 'باني پورٽل' },
    suhoor: 'سحري',
    iftar: 'روزو کولڻ',
    prayerTitle: 'سرڪاري نماز جي وقت جدول',
    openPage: 'صفحو کوليو ←',
  },
  ml: {
    nav: { prayer: 'നമസ്കാര സമയങ്ങൾ', quran: 'ഖുർആൻ', hadith: 'ഹദീസ്', salah: 'നമസ്കാരം', fasting: 'നോമ്പ്', hajj: 'ഹജ്ജ്', calculators: 'ശരീഅ കാൽക്കുലേറ്ററുകൾ', ecosystem: 'സ്ഥാപകൻ' },
    suhoor: 'സുഹൂർ',
    iftar: 'ഇഫ്താർ',
    prayerTitle: 'ഔദ്യോഗിക നമസ്കാര സമയക്രമം',
  },
  ta: {
    nav: { prayer: 'தொழுகை நேரங்கள்', quran: 'குர்ஆன்', hadith: 'ஹதீஸ்', salah: 'தொழுகை', fasting: 'நோன்பு', hajj: 'ஹஜ்', calculators: 'ஷரீஆ கால்குலேட்டர்கள்', ecosystem: 'நிறுவனர்' },
    suhoor: 'சுஹூர்',
    iftar: 'இஃப்தார்',
    prayerTitle: 'அதிகாரப்பூர்வ தொழுகை நேர அட்டவணை',
  },
  zh: {
    nav: { prayer: '礼拜时间', quran: '古兰经', hadith: '圣训', salah: '礼拜', fasting: '斋戒', hajj: '朝觐', calculators: '教法计算器', ecosystem: '创始人' },
    suhoor: '封斋饭',
    iftar: '开斋',
    prayerTitle: '官方礼拜时间表',
  },
  bs: {
    nav: { prayer: 'Vremena Namaza', quran: "Kur'an", hadith: 'Hadis', salah: 'Namaz', fasting: 'Post', hajj: 'Hadž i Umra', calculators: 'Šerijatski Kalkulatori', ecosystem: 'Osnivač' },
    suhoor: 'Sehur',
    iftar: 'Iftar',
    prayerTitle: 'Zvanični Raspored Vremena Namaza',
  },
};

export function getLocalizedHomeStrings(lang: UiLang): HomeStrings {
  const ov = EXTRA_LANG_OVERRIDES[lang];
  if (!ov) return BASE_EN_STRINGS;
  return {
    ...BASE_EN_STRINGS,
    ...ov,
    nav: {
      ...BASE_EN_STRINGS.nav,
      ...(ov.nav || {}),
    },
  };
}
