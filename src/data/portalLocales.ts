import { UiLang } from './ecosystemLanguages';

export interface PortalLocalePack {
  common: {
    printPdf: string;
    offlineLibrary: string;
    menu: string;
    textSize: string;
    offlineBadge: string;
    offlineToast: string;
    footerRights: string;
    open: string;
    close: string;
  };
  navExtra: {
    articles: string;
    mushafTafsirs: string;
    tajweedUsul: string;
    adabQuran: string;
    recitationMedia: string;
    hadithCollections: string;
    usulTabaqat: string;
    audioVideoPlayer: string;
    inheritanceZakat: string;
    currencyConverter: string;
    founderBio: string;
    ecosystemRoadmap: string;
    quranScience: string;
    computerTech: string;
    appliedScience: string;
    offlineScience: string;
    dictionaryLexicon: string;
    languageStudio: string;
    quranicRoots: string;
    healthQuranHadith: string;
    healthHikmahAyurveda: string;
    healthHomeopathy: string;
    healthAllopathy: string;
    healthOffline: string;
    litHistoryCriticism: string;
    litPoetrySharh: string;
    litSatireHumor: string;
    litNovels: string;
    litSmoothReader: string;
    litOffline: string;
  };
  quran: {
    kicker: string;
    title: string;
    subtitle: string;
    themeNight: string;
    themeParchment: string;
    themePaper: string;
    showTranslation: string;
    translationOn: string;
    tabMushaf: string;
    tabSurah: string;
    tabJuz: string;
    tabTajweed: string;
    tabAdab: string;
    tabSearch: string;
    resumeLabel: string;
    continueMushaf: string;
    openSurahTafsir: string;
    allSaved: string;
    surahsSuffix: string;
    memorizedSuffix: string;
  };
  hadith: {
    kicker: string;
    title: string;
    subtitle: string;
    tabReader: string;
    tabClassical: string;
    tabSearch: string;
    tabUsul: string;
    tabOffline: string;
  };
  salah: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    tabAll: string;
    tabTimes: string;
    tabTaharah: string;
    tabGhusl: string;
    tabArkan: string;
    tabImams: string;
    tabDuas: string;
  };
  fasting: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    tabAll: string;
    tabTypes: string;
    tabMedical: string;
    tabItikaf: string;
    tabImams: string;
    tabDuas: string;
  };
  hajj: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    tabAll: string;
    tabIhram: string;
    tabManasik: string;
    tabUmrah: string;
    tabImams: string;
    tabDuas: string;
  };
  dars: {
    kicker: string;
    title: string;
    subtitle: string;
    tabShuruh: string;
    tabSyllabus: string;
    tabTakmil: string;
    tabOffline: string;
  };
  calculators: {
    kicker: string;
    title: string;
    subtitle: string;
    tabMirath: string;
    tabZakat: string;
  };
}

export const BASE_EN_PORTAL_LOCALE: PortalLocalePack = {
  common: {
    printPdf: 'Print / PDF',
    offlineLibrary: 'Offline Library',
    menu: 'Menu',
    textSize: 'Text Size',
    offlineBadge: 'Offline',
    offlineToast: 'Offline Mode — Stored Quran, Hadith & Books Active',
    footerRights: '© 2026 QASMI ECOSYSTEM 360 & ISLAMIC HUB — All Rights Reserved',
    open: 'Open',
    close: 'Close',
  },
  navExtra: {
    articles: 'Articles & Notices',
    mushafTafsirs: 'Mushaf & 13 Tafsirs',
    tajweedUsul: 'Tajweed & Usul Treatise',
    adabQuran: 'Adab & Sanctity of Quran',
    recitationMedia: '16 Qaris & Media Hub',
    hadithCollections: '11 Hadith Collections',
    usulTabaqat: 'Usul al-Hadith & 12 Tabaqat',
    audioVideoPlayer: 'Audio & Video Player',
    inheritanceZakat: 'Inheritance & Zakat Calculators',
    currencyConverter: 'Live Currency Converter',
    founderBio: 'Founder Bio',
    ecosystemRoadmap: 'Ecosystem 360 Roadmap',
    quranScience: 'Quran & Modern Science',
    computerTech: 'Computer, Cyber & Tech',
    appliedScience: 'Applied Sciences & Astronomy',
    offlineScience: 'Offline Science Articles',
    dictionaryLexicon: 'Multilingual Dictionary',
    languageStudio: 'Learn 8 Languages & Flashcards',
    quranicRoots: 'Quranic Arabic Roots',
    healthQuranHadith: '1. Quran, Hadith & Sahaba Care',
    healthHikmahAyurveda: '2. Hikmah (Unani) & Ayurveda',
    healthHomeopathy: '3. Homeopathy Principles & Safety',
    healthAllopathy: '4. Allopathy & Drug Caution',
    healthOffline: 'Offline Health Guides',
    litHistoryCriticism: 'History & Literary Criticism',
    litPoetrySharh: 'Poetry, Prosody & Sharh',
    litSatireHumor: 'Satire & Classical Humor',
    litNovels: 'Novels & Great Authors',
    litSmoothReader: 'Smooth E-Reader & PDF Vault',
    litOffline: 'Offline Literary Books',
  },
  quran: {
    kicker: 'Al-Quran Al-Kareem & Tafseer Portal',
    title: 'Kalamullah — Hifz Mushaf, Tafsirs & Offline Study',
    subtitle:
      'IndoPak & 15-line Madani scripts, Hifz self-test blur mode, ayah loop audio player, Urdu & Bangla translations, 13 authentic Tafsirs, and Tajweed treatises.',
    themeNight: 'Night',
    themeParchment: 'Parchment',
    themePaper: 'Paper',
    showTranslation: 'Show Translation',
    translationOn: 'Translation: ON',
    tabMushaf: 'Hifz Mushaf (604 Pages)',
    tabSurah: 'Surah & Tafsir (114 Surahs)',
    tabJuz: '30 Juz & Hifz Progress',
    tabTajweed: 'Tajweed & Usul (Treatise & Books)',
    tabAdab: 'Sanctity & Adab of Quran',
    tabSearch: 'Offline Search & Bookmarks',
    resumeLabel: 'Last Read',
    continueMushaf: 'Continue in Mushaf',
    openSurahTafsir: 'Open in Surah & Tafsir',
    allSaved: 'Complete Quran Stored Offline',
    surahsSuffix: 'Surahs saved',
    memorizedSuffix: 'Surahs memorized',
  },
  hadith: {
    kicker: 'Hadith Sciences & Hikmah Portal',
    title: 'Al-Hadith Al-Sharif — Sahih Sittah, Riyad al-Salihin & Usul al-Hadith',
    subtitle:
      '11 authentic collections (Arabic, Urdu, Bangla & English), Ihya Ulum al-Din, Hujjatullah al-Balighah, offline search, and 12 Tabaqat of narrators.',
    tabReader: 'Hadith Collections (11 Books)',
    tabClassical: 'Ihya, Hujjatullah & Rahmatullah',
    tabSearch: 'Offline Search & Bookmarks',
    tabUsul: 'Usul al-Hadith, Tabaqat & Books',
    tabOffline: 'Offline Hadith Library',
  },
  salah: {
    kicker: 'Fiqh al-Ibadat Portal · Comparative 4 Madhhabs',
    title: 'Salah & Purification — Complete Fiqh & Practical Guide',
    subtitle:
      'Astronomical prayer times, Taharah & Wudu rules, Ghusl & Tayammum, pillars & Sajdah Sahw, and comparative rulings of Hanafi, Shafi’i, Maliki & Hanbali Imams.',
    searchPlaceholder: 'Search rulings (Wudu, Sahw, Travel)...',
    tabAll: 'Full Study',
    tabTimes: 'Prayer Times',
    tabTaharah: 'Taharah, Wudu & Masah',
    tabGhusl: 'Ghusl & Tayammum',
    tabArkan: 'Conditions, Pillars & Qasr',
    tabImams: 'Four Imams (Comparative Fiqh)',
    tabDuas: 'Sunnah Duas & Common Mistakes',
  },
  fasting: {
    kicker: 'Kitab al-Sawm wal-Itikaf · 4 Madhhabs',
    title: 'Fasting & Itikaf — Fiqh, Medical & Spiritual Guide',
    subtitle:
      'Complete Ramadan & voluntary fasting rulings, modern medical issues (inhalers, injections, drips), exemptions, Fidyah, Kaffarah, and Itikaf.',
    searchPlaceholder: 'Search fasting (Inhaler, Fidyah, Traveler)...',
    tabAll: 'Full Study',
    tabTypes: 'Virtues & Types of Fasting',
    tabMedical: 'Breakers & Medical Rulings',
    tabItikaf: 'Exemptions, Fidyah & Itikaf',
    tabImams: 'Four Imams Rulings',
    tabDuas: 'Suhoor, Iftar & Qadr Duas',
  },
  hajj: {
    kicker: 'Kitab al-Hajj wal-Umrah · Manasik',
    title: 'Hajj, Umrah & Ziyarah of Madinah — Complete Fiqh Companion',
    subtitle:
      'Tamattu, Qiran & Ifrad comparison, Miqat & Ihram prohibitions, 8–13 Dhul-Hijjah timeline, step-by-step Umrah, and etiquette of visiting Madinah.',
    searchPlaceholder: 'Search Hajj (Tawaf, Tamattu, Rami)...',
    tabAll: 'Full Study',
    tabIhram: 'Types, Miqat & Ihram',
    tabManasik: 'Manasik Timeline (8–13 Dhul-Hijjah)',
    tabUmrah: 'Umrah & Ziyarah of Madinah',
    tabImams: 'Four Imams Rulings',
    tabDuas: 'Talbiyah & Masnun Duas',
  },
  dars: {
    kicker: 'Dars-e-Nizami Academic Portal · 8 Years + 17 Takhassusat',
    title: 'Dars-e-Nizami — Syllabus, Matn & Multi-Shuruh Integration',
    subtitle:
      '8-year Alimiyyah curriculum aligned with Wifaq & Befaq boards, 17 specializations, and parallel Arabic Matn with Urdu, Bangla & Arabic commentaries.',
    tabShuruh: 'Matn & Multi-Shuruh Reader',
    tabSyllabus: 'Grades & Syllabus (Ula to Dawrah)',
    tabTakmil: '17 Takhassusat & Core Sciences',
    tabOffline: 'Offline Maktabah & Search',
  },
  calculators: {
    kicker: 'Shariah Finance & Regional Land Division · Offline Engine',
    title: 'Inheritance (Mirath), Agricultural Land & Zakat-Ushr Calculators',
    subtitle:
      'Exact Fara’id calculation (Awl, Radd, Umariyyatayn, Dhawil Arham), India/Pakistan/Bangladesh land area distribution, and Zakat, Ushr & Fitrah.',
    tabMirath: 'Inheritance & Agricultural Land Calculator',
    tabZakat: 'Zakat & Crop Ushr Calculator',
  },
};

type PartialPortalLocale = {
  [K in keyof PortalLocalePack]?: Partial<PortalLocalePack[K]>;
};

const PORTAL_OVERRIDES: Partial<Record<UiLang, PartialPortalLocale>> = {
  ur: {
    common: {
      printPdf: 'پرنٹ / PDF محفوظ کریں',
      offlineLibrary: 'آف لائن لائبریری',
      menu: 'مینو',
      textSize: 'فونٹ سائز',
      offlineBadge: 'آف لائن',
      offlineToast: 'آف لائن موڈ — محفوظ قرآن، حدیث اور کتب فعال ہیں',
      footerRights: '© 2026 قاسمی ایکو سسٹم 360 و اسلامک ہب — جملہ حقوق محفوظ ہیں',
      open: 'کھولیں',
      close: 'بند کریں',
    },
    navExtra: {
      articles: 'مقالات و اعلانات',
      mushafTafsirs: 'مصحف و 13 تفاسیر',
      tajweedUsul: 'تجوید و اصولِ تجوید (مقالہ و کتب)',
      adabQuran: 'احترام و آدابِ قرآن',
      recitationMedia: '16 قراء و میڈیا ہب',
      hadithCollections: 'صحاحِ ستہ و 11 کتب',
      usulTabaqat: 'اصولِ حدیث و 12 طبقاتِ روات',
      audioVideoPlayer: 'آڈیو و ویڈیو پلیئر',
      inheritanceZakat: 'میراث، زمین تقسیم و زکوٰۃ کیلکولیٹرز',
      currencyConverter: 'لائیو کرنسی کنورٹر',
      founderBio: 'محمد مصلح الدین القاسمی (بانی)',
      ecosystemRoadmap: 'مساجد و مدارس سافٹ ویئر روڈمیپ',
      quranScience: 'قرآن اور جدید سائنس',
      computerTech: 'کمپیوٹر، نیٹ ورک و سیکیورٹی',
      appliedScience: 'عملی علوم و فلکیاتِ نماز',
      offlineScience: 'آف لائن سائنسی مضامین',
      dictionaryLexicon: 'کثیر اللسانی لغت و ڈکشنری',
      languageStudio: '8 زبانیں سیکھیں (فلیش کارڈز)',
      quranicRoots: 'قرآنی مادے و جذور',
      healthQuranHadith: '1. قرآن، حدیث و صحابہؓ کا علاج',
      healthHikmahAyurveda: '2. حکمتِ یونانی و آیوروید',
      healthHomeopathy: '3. ہومیوپیتھی اصول و احتیاط',
      healthAllopathy: '4. ایلوپیتھی و ادویاتی خبرداری',
      healthOffline: 'آف لائن صحت مضامین',
      litHistoryCriticism: 'تاریخِ ادب و اصولِ تنقید',
      litPoetrySharh: 'شاعری، عروض و تشریح',
      litSatireHumor: 'طنز و مزاح',
      litNovels: 'ناولز و مشہور مصنفین',
      litSmoothReader: 'سموتھ ای ریڈر و PDF والٹ',
      litOffline: 'آف لائن ادبی کتب',
    },
    quran: {
      kicker: 'القرآن الکریم و التفسیر پورٹل',
      title: 'کلامُ اللہ — حفظ مصحف، تفاسیر اور آف لائن مطالعہ گاہ',
      subtitle:
        'برصغیر حفاظی خط اور 15 سطری مدنی مصحف، حفظِ قرآن خودکار ٹیسٹ موڈ، تکرارِ آیات آڈیو پلیئر، اردو و بنگلہ مکمل تراجم اور 13 مستند تفاسیر (بشمول 5 بنگلہ تفاسیر) کے ساتھ۔',
      themeNight: 'شبِ نور',
      themeParchment: 'کاغذی مصحف',
      themePaper: 'سفید',
      showTranslation: 'ترجمہ دکھائیں',
      translationOn: 'ترجمہ: آن',
      tabMushaf: 'حفظِ قرآن مصحف (604 صفحات)',
      tabSurah: 'سورت و تفسیر مطالعہ (114 سورتیں)',
      tabJuz: '30 پارے اور حفظ پروگریس',
      tabTajweed: 'تجوید و اصولِ تجوید (مقالہ و کتب)',
      tabAdab: 'احترام و آدابِ تلاوتِ قرآن',
      tabSearch: 'آف لائن سرچ و بُک مارکس',
      resumeLabel: 'آخری مطالعہ',
      continueMushaf: 'مصحف میں جاری رکھیں',
      openSurahTafsir: 'سورت و تفسیر میں کھولیں',
      allSaved: 'مکمل قرآن آف لائن محفوظ',
      surahsSuffix: 'سورتیں محفوظ',
      memorizedSuffix: 'سورتیں حفظ شدہ',
    },
    hadith: {
      kicker: 'حدیث و حکمتِ اسلامی پورٹل',
      title: 'الحدیث الشریف و کتبِ حکمت — صحاحِ ستہ، ریاض الصالحین اور اصولِ حدیث',
      subtitle:
        '11 مستند کتبِ احادیث (عربی، اردو، بنگلہ/বাংলা و انگریزی تراجم)، ریاض الصالحین، احیاء علوم الدین، حجۃ اللہ البالغہ، آف لائن سرچ اور اصولِ حدیث کے جامع ابواب۔',
      tabReader: 'مطالعۂ کتبِ احادیث (11 کتب)',
      tabClassical: 'احیاء العلوم، حجۃ اللہ و رحمۃ اللہ الواسعہ',
      tabSearch: 'آف لائن سرچ و بُک مارکس',
      tabUsul: 'اصولِ حدیث، طبقات و کتب',
      tabOffline: 'آف لائن حدیث لائبریری',
    },
    salah: {
      kicker: 'فقہِ عبادات پورٹل · چاروں ائمہ کے دلائل',
      title: 'نماز و طہارت — جامع فقہی و عملی رہنمائی',
      subtitle:
        'پنجگانہ اوقاتِ نماز کا فلکیاتی حساب، طہارت و وضو کے تمام مسائل، مسح و تیمم، نماز کے ارکان و سجدۂ سہو، اور فقہِ حنفی، شافعی، مالکی و حنبلی کا تقابلی مطالعہ۔',
      searchPlaceholder: 'مسئلہ تلاش کریں (وضو، سہو، قصر)...',
      tabAll: 'مکمل مطالعہ',
      tabTimes: 'اوقاتِ نماز',
      tabTaharah: 'طہارت، وضو و مسح',
      tabGhusl: 'غسل و تیمم',
      tabArkan: 'شرائط، ارکان و قصر',
      tabImams: 'ائمہ اربعہ (تقابلی فقہ)',
      tabDuas: 'مسنون دعائیں و غلطیاں',
    },
    fasting: {
      kicker: 'کتاب الصوم والاعتکاف · ائمہ اربعہ',
      title: 'روزہ و اعتکاف — فقہی، طبی اور روحانی رہنمائی',
      subtitle:
        'رمضان المبارک اور نفلی روزوں کے مکمل احکام، انہیلر و انجکشن و ڈرپ جیسے جدید طبی مسائل، حاملہ و مرضعہ کی رخصتیں، فدیہ و کفارہ اور اعتکاف کی تفصیل۔',
      searchPlaceholder: 'تلاش کریں (انہیلر، فدیہ، مسافر)...',
      tabAll: 'مکمل مطالعہ',
      tabTypes: 'اہمیت و اقسامِ روزہ',
      tabMedical: 'مفسدات و جدید طبی مسائل',
      tabItikaf: 'رخصتیں، فدیہ و اعتکاف',
      tabImams: 'ائمہ اربعہ کے اقوال',
      tabDuas: 'سحر و افطار و شبِ قدر کی دعائیں',
    },
    hajj: {
      kicker: 'کتاب الحج والعمرہ · مناسکِ حرمین',
      title: 'حج و عمرہ اور زیارتِ مدینہ منورہ — مکمل فقہی رفیق',
      subtitle:
        'تمتع، قِران اور اِفراد کا فرق، پانچوں میقات و ممنوعاتِ احرام، 8 تا 13 ذوالحجہ کے مناسک، عمرہ کا مکمل طریقہ اور آدابِ روضۂ اطہر ﷺ۔',
      searchPlaceholder: 'تلاش کریں (طواف، تمتع، وداع)...',
      tabAll: 'مکمل مطالعہ',
      tabIhram: 'اقسامِ حج، میقات و احرام',
      tabManasik: 'مناسکِ حج (8 تا 13 ذوالحجہ)',
      tabUmrah: 'عمرہ و زیارتِ مدینہ منورہ',
      tabImams: 'ائمہ اربعہ کے اقوال',
      tabDuas: 'تلبیہ و مسنون دعائیں',
    },
    dars: {
      kicker: 'درسِ نظامی علمی پورٹل · اولیٰ تا دورۂ حدیث + 17 تخصصات',
      title: 'درسِ نظامی — نصاب، متون اور متعدد شروحات کا انضمام',
      subtitle:
        'آٹھ سالہ فاضل کورس، سترہ تکمیلات و تخصصات، اور ایک ہی اسکرین پر عربی متن کے ساتھ بیک وقت متعدد معتبر عربی، اردو اور بنگلہ شروحات کا مطالعہ۔',
      tabShuruh: 'مطالعۂ متن مع متعدد شروحات',
      tabSyllabus: 'درجات و نصاب (اولیٰ تا دورۂ حدیث)',
      tabTakmil: 'تخصصات (17 شعبے) و بنیادی علوم',
      tabOffline: 'آف لائن مکتبہ و سرچ',
    },
    calculators: {
      kicker: 'شرعی حساب و تقسیمِ اراضی · ہندوستان، پاکستان اور بنگلہ دیش',
      title: 'میراث، کاشتکاری زمین اور زکوٰۃ و عُشر کیلکولیٹر',
      subtitle:
        'فقہ حنفی کے مطابق علمِ فرائض (عول، رد، عمریتان، ذوی الارحام)، انڈیا، پاکستان اور بنگلہ دیش کے زرعی پیمانوں میں زمین کی تقسیم اور زکوٰۃ و عُشر کا حساب۔',
      tabMirath: 'میراث و کاشتکاری زمین کیلکولیٹر',
      tabZakat: 'زکوٰۃ و عُشر کیلکولیٹر',
    },
  },
  ar: {
    common: {
      printPdf: 'طباعة / حفظ PDF',
      offlineLibrary: 'المكتبة دون إنترنت',
      menu: 'القائمة',
      textSize: 'حجم الخط',
      offlineBadge: 'محفوظ',
      offlineToast: 'الوضع دون إنترنت — القرآن والحديث والكتب فعّالة',
      footerRights: '© 2026 منظومة قاسمي 360 والمركز الإسلامي — جميع الحقوق محفوظة',
      open: 'فتح',
      close: 'إغلاق',
    },
    navExtra: {
      articles: 'المقالات والإعلانات',
      mushafTafsirs: 'المصحف و13 تفسيراً',
      tajweedUsul: 'التجويد وأصوله (دراسة وكتب)',
      adabQuran: 'حرمة القرآن وآداب تلاوته',
      recitationMedia: '16 قارئاً ومركز الوسائط',
      hadithCollections: 'الكتب الـ11 في الحديث',
      usulTabaqat: 'أصول الحديث و12 طبقة للرواة',
      audioVideoPlayer: 'مشغل الصوت والفيديو',
      inheritanceZakat: 'حاسبات المواريث والزكاة',
      currencyConverter: 'محول العملات المباشر',
      founderBio: 'السيرة الذاتية للمؤسس',
      ecosystemRoadmap: 'خارطة برامج المساجد والمدارس',
      quranScience: 'القرآن والعلم الحديث',
      computerTech: 'الحاسوب والأمن السيبراني',
      appliedScience: 'العلوم التطبيقية والميقات',
      offlineScience: 'المقالات المحفوظة',
      dictionaryLexicon: 'المعجم متعدد اللغات',
      languageStudio: 'تعلّم 8 لغات وبطاقات',
      quranicRoots: 'الجذور القرآنية',
      healthQuranHadith: '1. القرآن والسنة والصحابة',
      healthHikmahAyurveda: '2. الحكمة والأيورفيدا',
      healthHomeopathy: '3. المعالجة المثلية وضوابطها',
      healthAllopathy: '4. الطب الحديث وسلامة الدواء',
      healthOffline: 'مقالات الصحة المحفوظة',
      litHistoryCriticism: 'تاريخ الأدب وأصول النقد',
      litPoetrySharh: 'الشعر والعروض والشرح',
      litSatireHumor: 'الظرف والفكاهة الأدبية',
      litNovels: 'الروايات وأعلام الأدب',
      litSmoothReader: 'القارئ السلس وPDF',
      litOffline: 'الكتب الأدبية المحفوظة',
    },
    quran: {
      kicker: 'بوابة القرآن الكريم والتفسير',
      title: 'كلام الله — مصحف الحفظ والتفاسير والمطالعة دون إنترنت',
      subtitle:
        'الرسم الهندي والمدني ذو 15 سطراً، اختبار الحفظ، تكرار التلاوة، 13 تفسيراً موثقاً، ودراسات علم التجويد وآداب حملة القرآن.',
      themeNight: 'ليلي',
      themeParchment: 'رقّ عتيق',
      themePaper: 'ورقي',
      showTranslation: 'إظهار الترجمة',
      translationOn: 'الترجمة: مفعّلة',
      tabMushaf: 'مصحف الحفظ (604 صفحات)',
      tabSurah: 'السور والتفسير (114 سورة)',
      tabJuz: 'الأجزاء الـ30 ومتابعة الحفظ',
      tabTajweed: 'التجويد وأصوله (دراسة وكتب)',
      tabAdab: 'حرمة القرآن وآداب تلاوته',
      tabSearch: 'البحث دون إنترنت والعلامات',
      resumeLabel: 'آخر قراءة',
      continueMushaf: 'المتابعة في المصحف',
      openSurahTafsir: 'الفتح في السور والتفسير',
      allSaved: 'القرآن الكريم كاملاً محفوظ',
      surahsSuffix: 'سورة محفوظة',
      memorizedSuffix: 'سورة محفوظة غيباً',
    },
    hadith: {
      kicker: 'بوابة علوم الحديث والحكمة',
      title: 'الحديث الشريف — الصحاح الستة ورياض الصالحين وأصول الحديث',
      subtitle:
        '11 مصدراً حديثياً موثقاً مع إحياء علوم الدين وحجة الله البالغة والبحث دون إنترنت وطبقات المحدثين والرواة.',
      tabReader: 'دواوين الحديث (11 كتاباً)',
      tabClassical: 'إحياء العلوم وحجة الله البالغة',
      tabSearch: 'البحث دون إنترنت والعلامات',
      tabUsul: 'أصول الحديث والطبقات والكتب',
      tabOffline: 'مكتبة الحديث دون إنترنت',
    },
    salah: {
      kicker: 'بوابة فقه العبادات · المذاهب الأربعة',
      title: 'الصلاة والطهارة — الدليل الفقهي والعملي الشامل',
      subtitle:
        'مواقيت الصلاة الفلكية، أحكام الوضوء والغسل والتيمم، أركان الصلاة وسجود السهو، والفقه المقارن للأئمة الأربعة.',
      searchPlaceholder: 'ابحث في المسائل الفقهية...',
      tabAll: 'الدراسة الكاملة',
      tabTimes: 'مواقيت الصلاة',
      tabTaharah: 'الطهارة والوضوء والمسح',
      tabGhusl: 'الغسل والتيمم',
      tabArkan: 'الشروط والأركان والقصر',
      tabImams: 'أقوال الأئمة الأربعة',
      tabDuas: 'الأدعية المأثورة والأخطاء الشائعة',
    },
    fasting: {
      kicker: 'كتاب الصوم والاعتكاف · المذاهب الأربعة',
      title: 'الصيام والاعتكاف — الأحكام الفقهية والطبية والروحية',
      subtitle:
        'أحكام صيام رمضان والنوافل، المستجدات الطبية كالبخاخ والحقن، الأعذار الشرعية والفدية والكفارة وأحكام الاعتكاف.',
      searchPlaceholder: 'ابحث في مسائل الصيام...',
      tabAll: 'الدراسة الكاملة',
      tabTypes: 'فضائل الصوم وأقسامه',
      tabMedical: 'المفطرات والمسائل الطبية',
      tabItikaf: 'الرخص والفدية والاعتكاف',
      tabImams: 'أقوال الأئمة الأربعة',
      tabDuas: 'أدعية السحور والإفطار والقدر',
    },
    hajj: {
      kicker: 'كتاب الحج والعمرة · مناسك الحرمين',
      title: 'الحج والعمرة وزيارة المدينة المنورة — الرفيق الفقهي الكامل',
      subtitle:
        'الفرق بين التمتع والقران والإفراد، المواقيت ومحظورات الإحرام، أعمال أيام الحج (8–13 ذو الحجة)، وصفة العمرة وزيارة المسجد النبوي ﷺ.',
      searchPlaceholder: 'ابحث في المناسك...',
      tabAll: 'الدراسة الكاملة',
      tabIhram: 'الأنواع والمواقيت والإحرام',
      tabManasik: 'المناسك (8–13 ذو الحجة)',
      tabUmrah: 'العمرة والزيارة',
      tabImams: 'أقوال الأئمة الأربعة',
      tabDuas: 'التلبية والأدعية المسنونة',
    },
    dars: {
      kicker: 'بوابة الدرس النظامي · 8 سنوات + 17 تخصصاً',
      title: 'الدرس النظامي — المنهج والمتون والشروح المتوازية',
      subtitle:
        'المنهج الدراسي للعلوم الإسلامية والتخصصات الـ17 مع عرض المتن العربي بجانب الشروح العربية والأردية والبنغالية.',
      tabShuruh: 'مطالعة المتون والشروح',
      tabSyllabus: 'المراحل الدراسية والمنهج',
      tabTakmil: 'التخصصات (17 قسماً) والعلوم',
      tabOffline: 'المكتبة والبحث دون إنترنت',
    },
    calculators: {
      kicker: 'الحساب الشرعي وتقسيم الأراضي',
      title: 'حاسبة المواريث وتقسيم الأراضي والزكاة والعُشر',
      subtitle:
        'حساب الفرائض الدقيق (العول، الرد، ذوو الأرحام)، تقسيم الأراضي الزراعية، وحساب الزكاة والعُشر وزكاة الفطر.',
      tabMirath: 'حاسبة المواريث والأراضي',
      tabZakat: 'حاسبة الزكاة والعُشر',
    },
  },
  bn: {
    common: {
      printPdf: 'প্রিন্ট / PDF',
      offlineLibrary: 'অফলাইন লাইব্রেরি',
      menu: 'মেনু',
      textSize: 'ফন্ট সাইজ',
      offlineBadge: 'অফলাইন',
      offlineToast: 'অফলাইন মোড — সংরক্ষিত কুরআন, হাদীস ও কিতাব সক্রিয়',
      footerRights: '© ২০২৬ কাসেমী ইকোসিস্টেম ৩৬০ ও ইসলামিক হাব — সর্বস্বত্ব সংরক্ষিত',
      open: 'খুলুন',
      close: 'বন্ধ করুন',
    },
    navExtra: {
      articles: 'নিবন্ধ ও ঘোষণা',
      mushafTafsirs: 'মুসহাফ ও ১৩ তাফসীর',
      tajweedUsul: 'তাজবীদ ও উসূলে তাজবীদ',
      adabQuran: 'কুরআনের আদব ও সম্মান',
      recitationMedia: '১৬ ক্বারী ও মিডিয়া হাব',
      hadithCollections: 'সিহাহ সিত্তাহ ও ১১ গ্রন্থ',
      usulTabaqat: 'উসূলে হাদীস ও ১২ তাবাকাত',
      audioVideoPlayer: 'অডিও ও ভিডিও প্লেয়ার',
      inheritanceZakat: 'মীরাস ও যাকাত ক্যালকুলেটর',
      currencyConverter: 'লাইভ কারেন্সি কনভার্টার',
      founderBio: 'প্রতিষ্ঠাতা পরিচিতি',
      ecosystemRoadmap: 'মসজিদ ও মাদরাসা সফটওয়্যার',
      quranScience: 'কুরআন ও আধুনিক বিজ্ঞান',
      computerTech: 'কম্পিউটার ও সাইবার নিরাপত্তা',
      appliedScience: 'ফলিত বিজ্ঞান ও মীকাত',
      offlineScience: 'অফলাইন বিজ্ঞান নিবন্ধ',
      dictionaryLexicon: 'বহুভাষিক অভিধান ও ডিকশনারি',
      languageStudio: '৮টি ভাষা শিখুন ও ফ্ল্যাশকার্ড',
      quranicRoots: 'কুরআনিক রুট (মূল শব্দ)',
      healthQuranHadith: '১. কুরআন, হাদীস ও সাহাবা চিকিৎসা',
      healthHikmahAyurveda: '২. হিকমত ও আয়ুর্বেদ',
      healthHomeopathy: '৩. হোমিওপ্যাথি নীতি ও সতর্কতা',
      healthAllopathy: '৪. অ্যালোপ্যাথি ও ওষুধের ঝুঁকি',
      healthOffline: 'অফলাইন স্বাস্থ্য নিবন্ধ',
      litHistoryCriticism: 'সাহিত্যের ইতিহাস ও সমালোচনা',
      litPoetrySharh: 'কবিতা, ছন্দ ও ব্যাখ্যা',
      litSatireHumor: 'রম্য ও হাস্যরস সাহিত্য',
      litNovels: 'উপন্যাস ও কথাশিল্পী',
      litSmoothReader: 'স্মুথ ই-রিডার ও PDF',
      litOffline: 'অফলাইন সাহিত্য গ্রন্থ',
    },
    quran: {
      kicker: 'আল-কুরআনুল কারীম ও তাফসীর পোর্টাল',
      title: 'কালামুল্লাহ — হিফয মুসহাফ, তাফসীর ও অফলাইন অধ্যয়ন কেন্দ্র',
      subtitle:
        'হুফফাযী ইন্দোপাক ও মাদানী স্ক্রিপ্ট, হিফয স্ব-পরীক্ষা মোড, আয়াত লুপ অডিও, বাংলা ও উর্দু অনুবাদ এবং ১৩টি নির্ভরযোগ্য তাফসীর (৫টি বাংলা তাফসীরসহ)।',
      themeNight: 'রাত্রি',
      themeParchment: 'পার্চমেন্ট',
      themePaper: 'সাদা',
      showTranslation: 'অনুবাদ দেখান',
      translationOn: 'অনুবাদ: চালু',
      tabMushaf: 'হিফয মুসহাফ (৬০৪ পৃষ্ঠা)',
      tabSurah: 'সূরা ও তাফসীর (১১৪ সূরা)',
      tabJuz: '৩০ পারা ও হিফয অগ্রগতি',
      tabTajweed: 'তাজবীদ ও উসূলে তাজবীদ (নিবন্ধ ও বই)',
      tabAdab: 'কুরআনের সম্মান ও তেলাওয়াতের আদব',
      tabSearch: 'অফলাইন সার্চ ও বুকমার্ক',
      resumeLabel: 'সর্বশেষ পাঠ',
      continueMushaf: 'মুসহাফে চালিয়ে যান',
      openSurahTafsir: 'সূরা ও তাফসীরে খুলুন',
      allSaved: 'সম্পূর্ণ কুরআন অফলাইনে সংরক্ষিত',
      surahsSuffix: 'টি সূরা সংরক্ষিত',
      memorizedSuffix: 'টি সূরা হিফয সম্পন্ন',
    },
    hadith: {
      kicker: 'হাদীস বিজ্ঞান ও হিকমাহ পোর্টাল',
      title: 'আল-হাদীস আশ-শরীফ — সিহাহ সিত্তাহ, রিয়াযুস সালেহীন ও উসূলে হাদীস',
      subtitle:
        '১১টি প্রামাণ্য হাদীস গ্রন্থ (আরবী, বাংলা, উর্দু ও ইংরেজি), ইহ্ইয়া উলূমিদ্দীন, হুজ্জাতুল্লাহিল বালিগাহ, অফলাইন সার্চ ও রাবীদের ১২ তাবাকাত।',
      tabReader: 'হাদীস গ্রন্থাবলি (১১ কিতাব)',
      tabClassical: 'ইহ্ইয়া, হুজ্জাতুল্লাহ ও রহমতুল্লাহ',
      tabSearch: 'অফলাইন সার্চ ও বুকমার্ক',
      tabUsul: 'উসূলে হাদীস, তাবাকাত ও কিতাব',
      tabOffline: 'অফলাইন হাদীস লাইব্রেরি',
    },
    salah: {
      kicker: 'ফিকহুল ইবাদাত পোর্টাল · ৪ মাযহাব',
      title: 'নামায ও পবিত্রতা — পূর্ণাঙ্গ ফিকহী ও ব্যবহারিক নির্দেশিকা',
      subtitle:
        'পাঁচ ওয়াক্তের সঠিক সময়, ওযু ও গোসল-তায়াম্মুমের বিধান, নামাযের আরকান ও সিজদায়ে সাহু এবং হানাফি, শাফেয়ী, মালেকী ও হাম্বলী মাযহাবের তুলনামূলক দলীল।',
      searchPlaceholder: 'মাসআলা খুঁজুন (ওযু, সাহু, কসর)...',
      tabAll: 'পূর্ণাঙ্গ পাঠ',
      tabTimes: 'নামাযের সময়সূচি',
      tabTaharah: 'পবিত্রতা, ওযু ও মাসাহ',
      tabGhusl: 'গোসল ও তায়াম্মুম',
      tabArkan: 'শর্ত, আরকান ও কসর',
      tabImams: 'চার ইমামের তুলনামূলক ফিকহ',
      tabDuas: 'মাসনূন দুআ ও প্রচলিত ভুল',
    },
    fasting: {
      kicker: 'কিতাবুস সাওম ওয়াল ইতিকাফ · ৪ মাযহাব',
      title: 'রোযা ও ইতিকাফ — ফিকহী, চিকিৎসা ও আধ্যাত্মিক নির্দেশনা',
      subtitle:
        'রমযান ও নফল রোযার পূর্ণাঙ্গ মাসআলা, ইনহেলার-ইনজেকশন-স্যলাইন সম্পর্কিত আধুনিক চিকিৎসা বিধান, ফিদইয়া, কাফফারা ও ইতিকাফের বিবরণ।',
      searchPlaceholder: 'রোযার মাসআলা খুঁজুন...',
      tabAll: 'পূর্ণাঙ্গ পাঠ',
      tabTypes: 'রোযার গুরুত্ব ও প্রকারভেদ',
      tabMedical: 'ভঙ্গের কারণ ও আধুনিক চিকিৎসা',
      tabItikaf: 'অব্যাহতি, ফিদইয়া ও ইতিকাফ',
      tabImams: 'চার ইমামের মতামত',
      tabDuas: 'সাহরী, ইফতার ও কদরের দুআ',
    },
    hajj: {
      kicker: 'কিতাবুল হজ্জ ওয়াল উমরাহ · মানাসিক',
      title: 'হজ্জ, উমরাহ ও যিয়ারতে মদীনা — পূর্ণাঙ্গ ফিকহী সহায়ক',
      subtitle:
        'তামাত্তু, ক্বিরান ও ইফরাদের পার্থক্য, মীকাত ও ইহরামের নিষেধাজ্ঞা, ৮–১৩ যিলহজ্জের মানাসিক, উমরাহ পদ্ধতি ও রওযা আতহারের আদব।',
      searchPlaceholder: 'হজ্জের মাসআলা খুঁজুন...',
      tabAll: 'পূর্ণাঙ্গ পাঠ',
      tabIhram: 'হজ্জের প্রকার, মীকাত ও ইহরাম',
      tabManasik: 'মানাসিকে হজ্জ (৮–১৩ যিলহজ্জ)',
      tabUmrah: 'উমরাহ ও যিয়ারতে মদীনা',
      tabImams: 'চার ইমামের মতামত',
      tabDuas: 'তালবিয়া ও মাসনূন দুআ',
    },
    dars: {
      kicker: 'দারসে নেযামী একাডেমিক পোর্টাল · ৮ বছর + ১৭ তাখাসসুস',
      title: 'দারসে নেযামী — নেসাব, মূল মতন ও একাধিক শরাহ সমন্বয়',
      subtitle:
        'বেফাক ও দেওবন্দ নেসাবের ৮ বছরের পাঠ্যক্রম, ১৭টি তাখাসসুস এবং একই স্ক্রিনে মূল আরবী মতনের সাথে বাংলা, উর্দু ও আরবী শরাহ পাঠ।',
      tabShuruh: 'মতন ও বহু-শরাহ পাঠক',
      tabSyllabus: 'দরজা ও নেসাব (উলা থেকে দাওরা)',
      tabTakmil: '১৭ তাখাসসুস ও মৌলিক উলূম',
      tabOffline: 'অফলাইন মাকতাবা ও সার্চ',
    },
    calculators: {
      kicker: 'শরয়ি হিসাব ও ভূমি বণ্টন · ভারত, পাকিস্তান ও বাংলাদেশ',
      title: 'মীরাস, কৃষিজমি ও যাকাত-উশর ক্যালকুলেটর',
      subtitle:
        'ফিকহে হানাফি অনুযায়ী নিখুঁত ফারায়েয বণ্টন (আউল, রদ্দ, যাওয়িল আরহাম), স্থানীয় জমির মাপে হিস্যা এবং যাকাত ও উশর হিসাব।',
      tabMirath: 'মীরাস ও কৃষিজমি বণ্টন ক্যালকুলেটর',
      tabZakat: 'যাকাত ও ফসলের উশর ক্যালকুলেটর',
    },
  },
  hi: {
    common: {
      printPdf: 'प्रिंट / PDF',
      offlineLibrary: 'ऑफलाइन लाइब्रेरी',
      menu: 'मेनू',
      textSize: 'फ़ॉन्ट आकार',
      offlineBadge: 'ऑफलाइन',
      offlineToast: 'ऑफलाइन मोड — सहेजे गए क़ुरआन, हदीस और पुस्तकें सक्रिय हैं',
      footerRights: '© 2026 क़ासमी इकोसिस्टम 360 व इस्लामिक हब — सर्वाधिकार सुरक्षित',
    },
    navExtra: {
      articles: 'लेख एवं सूचनाएं',
      mushafTafsirs: 'मुसहफ़ व 13 तफ़सीर',
      tajweedUsul: 'तजवीद व उसूले तजवीद',
      adabQuran: 'क़ुरआन का अदब व सम्मान',
      recitationMedia: '16 क़ारी व मीडिया हब',
      hadithCollections: '11 हदीस संग्रह',
      usulTabaqat: 'उसूले हदीस व 12 तबक़ात',
      audioVideoPlayer: 'ऑडियो व वीडियो प्लेयर',
      inheritanceZakat: 'विरासत व ज़कात कैलकुलेटर',
      currencyConverter: 'लाइव मुद्रा परिवर्तक',
      founderBio: 'संस्थापक परिचय',
      ecosystemRoadmap: 'इकोसिस्टम 360 रोडमैप',
      quranScience: 'क़ुरआन और आधुनिक विज्ञान',
      computerTech: 'कंप्यूटर और साइबर सुरक्षा',
      appliedScience: 'व्यावहारिक विज्ञान और खगोल',
      offlineScience: 'ऑफलाइन विज्ञान लेख',
      dictionaryLexicon: 'बहुभाषी शब्दकोश (डिक्शनरी)',
      languageStudio: '8 भाषाएं सीखें व फ्लैशकार्ड',
      quranicRoots: 'क़ुरआनी मूल शब्द (Roots)',
      healthQuranHadith: '1. क़ुरआन, हदीस व सहाबा उपचार',
      healthHikmahAyurveda: '2. हिकमत व आयुर्वेद',
      healthHomeopathy: '3. होम्योपैथी व सुरक्षा सीमाएं',
      healthAllopathy: '4. एलोपैथी व दवा चेतावनी',
      healthOffline: 'ऑफलाइन स्वास्थ्य लेख',
      litHistoryCriticism: 'साहित्य का इतिहास व आलोचना',
      litPoetrySharh: 'कविता, छंद व व्याख्या',
      litSatireHumor: 'हास्य व व्यंग्य साहित्य',
      litNovels: 'उपन्यास व प्रमुख लेखक',
      litSmoothReader: 'स्मूथ ई-रीडर व PDF',
      litOffline: 'ऑफ़लाइन साहित्य पुस्तकें',
    },
    quran: {
      kicker: 'अल-क़ुरआन व तफ़सीर पोर्टल',
      title: 'कलामल्लाह — हिफ़्ज़ मुसहफ़, तफ़सीर और ऑफलाइन अध्ययन',
      tabMushaf: 'हिफ़्ज़ मुसहफ़ (604 पृष्ठ)',
      tabSurah: 'सूरह व तफ़सीर (114 सूरह)',
      tabJuz: '30 पारे व हिफ़्ज़ प्रगति',
      tabTajweed: 'तजवीद व उसूल (लेख और पुस्तकें)',
      tabAdab: 'क़ुरआन का अदब व सम्मान',
      tabSearch: 'ऑफलाइन खोज व बुकमार्क',
    },
    hadith: {
      kicker: 'हदीस विज्ञान पोर्टल',
      title: 'अल-हदीस अश-शरीफ़ — सिहाह सित्ताह, रियाज़ुस सालिहीन व उसूले हदीस',
      tabReader: 'हदीस संग्रह (11 पुस्तकें)',
      tabClassical: 'इहया, हुज्जतुल्लाह व रहमतुल्लाह',
      tabSearch: 'ऑफलाइन खोज व बुकमार्क',
      tabUsul: 'उसूले हदीस व 12 तबक़ात',
      tabOffline: 'ऑफलाइन हदीस लाइब्रेरी',
    },
    salah: { kicker: 'इबादत फ़िक़्ह · 4 इमाम', title: 'नमाज़ और तहारत — संपूर्ण फ़िक़्ही मार्गदर्शन' },
    fasting: { kicker: 'किताबुस सौम · 4 इमाम', title: 'रोज़ा और एतिकाफ़ — फ़िक़्ही व चिकित्सा नियम' },
    hajj: { kicker: 'किताबुल हज व उमराह', title: 'हज, उमराह और ज़ियारते मदीना — संपूर्ण मार्गदर्शिका' },
    dars: { kicker: 'दरसे निज़ामी शैक्षणिक पोर्टल', title: 'दरसे निज़ामी — 8 वर्षीय पाठ्यक्रम और बहु-शुरुहात' },
    calculators: {
      kicker: 'शरीअत वित्त व भूमि विभाजन',
      title: 'मिरास (विरासत), कृषि भूमि और ज़कात-उश्र कैलकुलेटर',
      tabMirath: 'विरासत व भूमि कैलकुलेटर',
      tabZakat: 'ज़कात व उश्र कैलकुलेटर',
    },
  },
  pa: {
    common: { printPdf: 'پرنٹ / PDF', offlineLibrary: 'آف لائن لائبریری', menu: 'مینو', textSize: 'فونٹ سائز', offlineBadge: 'آف لائن' },
    navExtra: { articles: 'مقالے تے اعلان', founderBio: 'بانی تعارف', ecosystemRoadmap: 'ایکو سسٹم روڈمیپ' },
    quran: { title: 'کلامُ اللہ — حفظ مصحف، تفسیراں تے آف لائن مطالعہ', tabTajweed: 'تجوید تے اصولِ تجوید', tabAdab: 'ادبِ قرآن' },
    hadith: { title: 'الحدیث الشریف — صحاح ستہ تے اصولِ حدیث', tabUsul: 'اصولِ حدیث تے طبقات' },
    salah: { title: 'نماز تے طہارت — فقہی رہنمائی' },
    fasting: { title: 'روزہ تے اعتکاف — فقہی رہنمائی' },
    hajj: { title: 'حج، عمرہ تے زیارتِ مدینہ منورہ' },
    dars: { title: 'درسِ نظامی — نصاب تے شروحات' },
    calculators: { title: 'وراثت، زمین ونڈ تے زکوٰۃ کیلکولیٹر', tabMirath: 'وراثت تے زمین کیلکولیٹر', tabZakat: 'زکوٰۃ تے عشر کیلکولیٹر' },
  },
  ps: {
    common: { printPdf: 'چاپ / PDF', offlineLibrary: 'آفلاین کتابتون', menu: 'مینو', textSize: 'د لیک کچه', offlineBadge: 'آفلاین' },
    navExtra: { articles: 'مقالې او اعلانونه', founderBio: 'د بنسټگر پیژندنه', ecosystemRoadmap: 'د سافټویر نقشه' },
    quran: { title: 'کلام الله — حفظ مصحف، تفاسیر او آفلاین مطالعه', tabTajweed: 'تجوید او اصولِ تجوید', tabAdab: 'د قرآن ادب او درناوی' },
    hadith: { title: 'الحدیث الشریف — صحاح سته او اصولِ حدیث', tabUsul: 'اصولِ حدیث او طبقات' },
    salah: { title: 'لمونځ او طهارت — بشپړه فقهي لارښوونه' },
    fasting: { title: 'روژه او اعتکاف — فقهي او طبي احکام' },
    hajj: { title: 'حج، عمره او د مدینې منورې زیارت' },
    dars: { title: 'درسِ نظامي — نصاب او شروحات' },
    calculators: { title: 'میراث، د ځمکې ویش او زکات حسابوونکی', tabMirath: 'د میراث او ځمکې حساب', tabZakat: 'د زکات او عشر حساب' },
  },
  fa: {
    common: { printPdf: 'چاپ / PDF', offlineLibrary: 'کتابخانه آفلاین', menu: 'منو', textSize: 'اندازه قلم', offlineBadge: 'آفلاین' },
    navExtra: { articles: 'مقالات و اطلاعیه‌ها', founderBio: 'معرفی بنیان‌گذار', ecosystemRoadmap: 'نقشه نرم‌افزارها' },
    quran: { title: 'کلام‌الله — مصحف حفظ، تفاسیر و مطالعه آفلاین', tabTajweed: 'تجوید و اصول تجوید', tabAdab: 'آداب و احترام قرآن' },
    hadith: { title: 'حدیث شریف — صحاح سته و اصول حدیث', tabUsul: 'اصول حدیث و طبقات' },
    salah: { title: 'نماز و طهارت — راهنمای جامع فقهی' },
    fasting: { title: 'روزه و اعتکاف — احکام فقهی و پزشکی' },
    hajj: { title: 'حج، عمره و زیارت مدینه منوره' },
    dars: { title: 'درس نظامی — برنامه درسی و شروح' },
    calculators: { title: 'محاسبه ارث، تقسیم اراضی، زکات و عُشر', tabMirath: 'محاسبه ارث و زمین', tabZakat: 'محاسبه زکات و عشر' },
  },
  sd: {
    common: { printPdf: 'پرنٽ / PDF', offlineLibrary: 'آف لائن لائبريري', menu: 'مينيو', textSize: 'فونٽ سائز', offlineBadge: 'آف لائن' },
    navExtra: { articles: 'مقالا ۽ اعلان', founderBio: 'باني جو تعارف', ecosystemRoadmap: 'سافٽويئر روڊميپ' },
    quran: { title: 'ڪلام الله — حفظ مصحف، تفسير ۽ آف لائن مطالعو', tabTajweed: 'تجويد ۽ اصولِ تجويد', tabAdab: 'قرآن جو ادب' },
    hadith: { title: 'الحدیث الشریف — صحاح سته ۽ اصولِ حديث', tabUsul: 'اصولِ حديث ۽ طبقات' },
    salah: { title: 'نماز ۽ طهارت — جامع فقهي رهنمائي' },
    fasting: { title: 'روزو ۽ اعتڪاف — فقهي ۽ طبي رهنمائي' },
    hajj: { title: 'حج، عمرو ۽ زيارتِ مدينه منوره' },
    dars: { title: 'درسِ نظامي — نصاب ۽ شروحات' },
    calculators: { title: 'وراثت، زمين ورهاست ۽ زڪوات ڪيلڪوليٽر', tabMirath: 'وراثت ۽ زمين ڪيلڪوليٽر', tabZakat: 'زڪوات ۽ عشر ڪيلڪوليٽر' },
  },
  tr: {
    common: { printPdf: 'Yazdır / PDF', offlineLibrary: 'Çevrimdışı Kütüphane', menu: 'Menü', textSize: 'Yazı Boyutu', offlineBadge: 'Çevrimdışı' },
    navExtra: { articles: 'Makaleler ve Duyurular', founderBio: 'Kurucu Hakkında', ecosystemRoadmap: 'Yazılım Yol Haritası' },
    quran: { kicker: 'Kur’an-ı Kerim ve Tefsir Portalı', title: 'Kelamullah — Hafızlık Mushafı, Tefsir ve Çevrimdışı Okuma', tabTajweed: 'Tecvid ve Usulü', tabAdab: 'Kur’an Adabı ve Saygısı' },
    hadith: { kicker: 'Hadis İlimleri Portalı', title: 'Hadis-i Şerif — Kütüb-i Sitte, Riyazü’s-Salihin ve Usul-i Hadis', tabUsul: 'Usul-i Hadis ve 12 Tabakat' },
    salah: { kicker: 'İbadet Fıkhı · 4 Mezhep', title: 'Namaz ve Taharet — Kapsamlı Fıkıh Rehberi' },
    fasting: { kicker: 'Oruç ve İtikaf Fıkhı · 4 Mezhep', title: 'Oruç ve İtikaf — Fıkhi ve Tıbbi Hükümler' },
    hajj: { kicker: 'Hac, Umre ve Ziyaret', title: 'Hac, Umre ve Medine Ziyareti Rehberi' },
    dars: { kicker: 'Dars-ı Nizami Akademik Portal', title: 'Dars-ı Nizami — Müfredat, Metin ve Şerhler' },
    calculators: { kicker: 'Şer’i Hesaplamalar · 4 Mezhep', title: 'Miras (Feraiz), Arazi Bölüşümü ve Zekat-Öşür Hesaplayıcı', tabMirath: 'Miras ve Arazi Hesaplayıcı', tabZakat: 'Zekat ve Öşür Hesaplayıcı' },
  },
  id: {
    common: { printPdf: 'Cetak / PDF', offlineLibrary: 'Pustaka Offline', menu: 'Menu', textSize: 'Ukuran Teks', offlineBadge: 'Offline' },
    navExtra: { articles: 'Artikel & Pengumuman', founderBio: 'Profil Pendiri', ecosystemRoadmap: 'Peta Perangkat Lunak' },
    quran: { kicker: 'Portal Al-Qur’an & Tafsir', title: 'Kalamullah — Mushaf Hifz, 13 Tafsir & Studi Offline', tabTajweed: 'Tajwid & Usul Tajwid', tabAdab: 'Adab & Kemuliaan Al-Qur’an' },
    hadith: { kicker: 'Portal Ilmu Hadis', title: 'Al-Hadis Asy-Syarif — Kutubus Sittah, Riyadush Shalihin & Usul Hadis', tabUsul: 'Usul Hadis & 12 Thabaqat' },
    salah: { kicker: 'Fiqih Ibadah · 4 Mazhab', title: 'Shalat & Thaharah — Panduan Fiqih Lengkap' },
    fasting: { kicker: 'Kitabush Shiyam · 4 Mazhab', title: 'Puasa & I’tikaf — Panduan Fiqih & Medis' },
    hajj: { kicker: 'Kitabul Hajj wal Umrah', title: 'Haji, Umrah & Ziarah Madinah — Panduan Lengkap' },
    dars: { kicker: 'Portal Akademik Dars-e-Nizami', title: 'Dars-e-Nizami — Kurikulum, Matan & Multi-Syarah' },
    calculators: { kicker: 'Kalkulator Syariah · 4 Mazhab', title: 'Kalkulator Waris (Mawaris), Lahan & Zakat-Ushr', tabMirath: 'Kalkulator Waris & Lahan', tabZakat: 'Kalkulator Zakat & Ushr' },
  },
  ms: {
    common: { printPdf: 'Cetak / PDF', offlineLibrary: 'Pustaka Luar Talian', menu: 'Menu', textSize: 'Saiz Teks', offlineBadge: 'Luar Talian' },
    navExtra: { articles: 'Artikel & Pengumuman', founderBio: 'Profil Pengasas', ecosystemRoadmap: 'Pelan Perisian' },
    quran: { title: 'Kalamullah — Mushaf Hifz, Tafsir & Kajian Luar Talian', tabTajweed: 'Tajwid & Usul Tajwid', tabAdab: 'Adab & Kemuliaan Al-Quran' },
    hadith: { title: 'Al-Hadis Al-Sharif — Kutub al-Sittah & Usul Hadis', tabUsul: 'Usul Hadis & 12 Tabaqat' },
    salah: { title: 'Solat & Taharah — Panduan Fiqah Lengkap' },
    fasting: { title: 'Puasa & Iktikaf — Panduan Fiqah & Perubatan' },
    hajj: { title: 'Haji, Umrah & Ziarah Madinah' },
    dars: { title: 'Dars-e-Nizami — Sukatan & Himpunan Syarah' },
    calculators: { title: 'Kalkulator Faraid, Tanah & Zakat-Usyr', tabMirath: 'Kalkulator Faraid & Tanah', tabZakat: 'Kalkulator Zakat & Usyr' },
  },
  fr: {
    common: { printPdf: 'Imprimer / PDF', offlineLibrary: 'Bibliothèque Hors Ligne', menu: 'Menu', textSize: 'Taille', offlineBadge: 'Hors ligne' },
    navExtra: { articles: 'Articles & Annonces', founderBio: 'Biographie du Fondateur', ecosystemRoadmap: 'Feuille de route' },
    quran: { title: 'Coran, 13 Tafsirs, Tajwid & Étude Hors Ligne', tabTajweed: 'Tajwid & Usul', tabAdab: 'Adab & Respect du Coran' },
    hadith: { title: 'Sciences du Hadith — 11 Recueils & Usul al-Hadith', tabUsul: 'Usul al-Hadith & 12 Tabaqat' },
    salah: { title: 'Prière & Purification — Guide des 4 Écoles' },
    fasting: { title: 'Jeûne & I’tikaf — Règles Juridiques & Médicales' },
    hajj: { title: 'Hajj, Omra & Visite de Médine' },
    dars: { title: 'Dars-e-Nizami — Programme & Commentaires' },
    calculators: { title: 'Calculateurs d’Héritage (Mirath) & Zakat', tabMirath: 'Calculateur Mirath & Terres', tabZakat: 'Calculateur Zakat & Ushr' },
  },
  sw: {
    common: { printPdf: 'Chapisha / PDF', offlineLibrary: 'Maktaba ya Nje ya Mtandao', menu: 'Menyu', textSize: 'Ukubwa' },
    navExtra: { articles: 'Makala na Matangazo', founderBio: 'Kuhusu Mwanzilishi' },
    quran: { title: 'Qur’an Tukufu, Tafsiri 13 na Elimu ya Tajwid', tabTajweed: 'Tajwid na Kanuni Zake', tabAdab: 'Adabu za Qur’an' },
    hadith: { title: 'Elimu ya Hadithi — Vitabu 11 na Usul al-Hadith', tabUsul: 'Usul al-Hadith na Tabaqat' },
    salah: { title: 'Swala na Twahara — Mwongozo wa Fiqhi' },
    fasting: { title: 'Saumu na Itikafu — Hukumu za Fiqhi na Tiba' },
    hajj: { title: 'Hija, Umra na Ziara ya Madina' },
    dars: { title: 'Dars-e-Nizami — Mtaala na Sherehe' },
    calculators: { title: 'Kikokotoo cha Mirathi, Ardhi na Zakat', tabMirath: 'Kikokotoo cha Mirathi', tabZakat: 'Kikokotoo cha Zakat' },
  },
  ha: {
    common: { printPdf: 'Buga / PDF', offlineLibrary: 'Laburare Ba Tare da Yanar Gizo ba', menu: 'Menu', textSize: 'Girma' },
    navExtra: { articles: 'Kasidu da Sanarwa', founderBio: 'Tarihin Wanda ya Kafa' },
    quran: { title: 'Al-Kur’ani Mai Girma, Tafsiri 13 da Tajwidi', tabTajweed: 'Tajwidi da Usul', tabAdab: 'Ladubban Al-Kur’ani' },
    hadith: { title: 'Ilmin Hadisi — Littattafai 11 da Usul al-Hadith', tabUsul: 'Usul al-Hadith da Tabaqat' },
    salah: { title: 'Sallah da Tsarki — Jagorar Fiqhu' },
    fasting: { title: 'Azumi da I’tikafi — Hukuncin Fiqhu da Lafiya' },
    hajj: { title: 'Hajji, Umrah da Ziyarar Madina' },
    dars: { title: 'Dars-e-Nizami — Manhaja da Sharhi' },
    calculators: { title: 'Lissafin Gado (Mirath) da Zakka', tabMirath: 'Lissafin Gado da Fili', tabZakat: 'Lissafin Zakka da Ushir' },
  },
  so: {
    common: { printPdf: 'Daabac / PDF', offlineLibrary: 'Maktabadda Offline', menu: 'Liiska', textSize: 'Cabbirka' },
    navExtra: { articles: 'Maqaallo & Ogeysiisyo', founderBio: 'Taariikhda Aasaasaha' },
    quran: { title: 'Qur’aanka Kariimka, Tafsiirka & Cilmiga Tajwiidka', tabTajweed: 'Tajwiid & Usul', tabAdab: 'Adaabta Qur’aanka' },
    hadith: { title: 'Cilmiga Xadiithka — 11 Kutub & Usul al-Hadith', tabUsul: 'Usul al-Hadith & Tabaqat' },
    salah: { title: 'Salaadda & Dahaarada — Hagaha Fiqhiga' },
    fasting: { title: 'Soonka & Ictikaafka — Axkaamta Fiqhiga' },
    hajj: { title: 'Xajka, Cumrada & Booqashada Madiina' },
    dars: { title: 'Dars-e-Nizami — Manhajka & Sharaxa' },
    calculators: { title: 'Xisaabiyaha Dhaxalka (Mirath) & Zakada', tabMirath: 'Xisaabiyaha Dhaxalka', tabZakat: 'Xisaabiyaha Zakada' },
  },
  ml: {
    common: { printPdf: 'പ്രിന്റ് / PDF', offlineLibrary: 'ഓഫ്‌ലൈൻ ലൈബ്രറി', menu: 'മെനു', textSize: 'ഫോണ്ട് വലിപ്പം' },
    navExtra: { articles: 'ലേഖനങ്ങളും അറിയിപ്പുകളും', founderBio: 'സ്ഥാപകൻ', ecosystemRoadmap: 'സോഫ്റ്റ്‌വെയർ റോഡ്‌മാപ്പ്' },
    quran: { title: 'വിശുദ്ധ ഖുർആൻ — ഹിഫ്സ് മുസ്ഹഫ്, തഫ്സീർ, തജ്‌വീദ്', tabTajweed: 'തജ്‌വീദും നിയമങ്ങളും', tabAdab: 'ഖുർആൻ ആദരവും മര്യാദകളും' },
    hadith: { title: 'ഹദീസ് വിജ്ഞാനീയം — 11 ഗ്രന്ഥങ്ങളും ഉസൂലുൽ ഹദീസും', tabUsul: 'ഉസൂലുൽ ഹദീസും 12 തബഖാത്തും' },
    salah: { title: 'നമസ്കാരവും ശുദ്ധീകരണവും — കർമ്മശാസ്ത്ര ഗൈഡ്' },
    fasting: { title: 'വ്രതവും ഇഅ്തികാഫും — കർമ്മശാസ്ത്ര ഗൈഡ്' },
    hajj: { title: 'ഹജ്ജ്, ഉംറ, മദീന സന്ദർശന ഗൈഡ്' },
    dars: { title: 'ദർസെ നിസാമി — പാഠ്യപദ്ധതിയും വ്യാഖ്യാനങ്ങളും' },
    calculators: { title: 'അനന്തരാവകാശ (മീറാസ്), ഭൂമി, സകാത്ത് കാൽക്കുലേറ്റർ', tabMirath: 'അനന്തരാവകാശ കാൽക്കുലേറ്റർ', tabZakat: 'സകാത്ത് & ഉശ്ർ കാൽക്കുലേറ്റർ' },
  },
  ta: {
    common: { printPdf: 'அச்சிடு / PDF', offlineLibrary: 'ஆஃப்லைன் நூலகம்', menu: 'பட்டியல்', textSize: 'எழுத்து அளவு' },
    navExtra: { articles: 'கட்டுரைகள் & அறிவிப்புகள்', founderBio: 'நிறுவனர் அறிமுகம்', ecosystemRoadmap: 'மென்பொருள் திட்டம்' },
    quran: { title: 'திருக்குர்ஆன் — ஹிஃப்ஸ் முஸ்ஹஃப், தஃப்ஸீர் & தஜ்வீத்', tabTajweed: 'தஜ்வீத் & விதிகள்', tabAdab: 'குர்ஆன் ஒழுக்கங்கள்' },
    hadith: { title: 'ஹதீஸ் கலைகள் — 11 நூல்கள் & உசூலுல் ஹதீஸ்', tabUsul: 'உசூலுல் ஹதீஸ் & தபகாத்' },
    salah: { title: 'தொழுகை & சுத்தம் — நான்கு மத்ஹப் வழிகாட்டி' },
    fasting: { title: 'நோன்பு & இஃதிகாஃப் — பிக்ஹ் & மருத்துவ வழிகாட்டி' },
    hajj: { title: 'ஹஜ், உம்ரா & மதீனா தரிசன வழிகாட்டி' },
    dars: { title: 'தர்ஸே நிழாமி — பாடத்திட்டம் & விரிவுரைகள்' },
    calculators: { title: 'வாரிசுரிமை (மீராஸ்), நிலம் & ஜகாத் கணிப்பான்', tabMirath: 'வாரிசுரிமை கணிப்பான்', tabZakat: 'ஜகாத் & உஷ்ர் கணிப்பான்' },
  },
  zh: {
    common: { printPdf: '打印 / PDF', offlineLibrary: '离线图书馆', menu: '菜单', textSize: '字体大小' },
    navExtra: { articles: '文章与公告', founderBio: '创始人简介', ecosystemRoadmap: '软件规划路线' },
    quran: { title: '尊贵的古兰经 — 背诵版、十三部经注与泰吉威德', tabTajweed: '泰吉威德专论与书籍', tabAdab: '古兰经礼仪与尊严' },
    hadith: { title: '圣训学门户 — 十一大圣训集与圣训学原理', tabUsul: '圣训学原理与十二传述层' },
    salah: { title: '礼拜与洁净 — 四大教法学派指南' },
    fasting: { title: '斋戒与坐静 — 教法与医疗指南' },
    hajj: { title: '朝觐、副朝与麦地那巡礼指南' },
    dars: { title: '达尔斯·尼扎米学术门户 — 课程与注释' },
    calculators: { title: '伊斯兰遗产分配、农田与天课计算器', tabMirath: '遗产与土地计算器', tabZakat: '天课与什一税计算器' },
  },
  bs: {
    common: { printPdf: 'Štampaj / PDF', offlineLibrary: 'Offline Biblioteka', menu: 'Meni', textSize: 'Veličina teksta' },
    navExtra: { articles: 'Članci i Obavijesti', founderBio: 'O Osnivaču', ecosystemRoadmap: 'Plan Softvera' },
    quran: { title: 'Kur’an, 13 Tefsira, Tedžvid i Offline Čitanje', tabTajweed: 'Tedžvid i Pravila', tabAdab: 'Adabi i Poštovanje Kur’ana' },
    hadith: { title: 'Hadiske Nauke — 11 Zbirki i Usulul-Hadis', tabUsul: 'Usulul-Hadis i 12 Tabakata' },
    salah: { title: 'Namaz i Čistoća — Uporedni Fikh 4 Mezheba' },
    fasting: { title: 'Post i Itikaf — Fikhski i Medicinski Propisi' },
    hajj: { title: 'Hadž, Umra i Posjeta Medini — Potpuni Vodič' },
    dars: { title: 'Dars-e-Nizami — Nastavni Plan i Komentari' },
    calculators: { title: 'Kalkulator Nasljedstva (Miras), Zemljišta i Zekata', tabMirath: 'Kalkulator Nasljedstva i Zemljišta', tabZakat: 'Kalkulator Zekata i Ušra' },
  },
};

export function getPortalLocale(lang: UiLang): PortalLocalePack {
  const ov = PORTAL_OVERRIDES[lang];
  if (!ov) return BASE_EN_PORTAL_LOCALE;
  return {
    common: { ...BASE_EN_PORTAL_LOCALE.common, ...ov.common },
    navExtra: { ...BASE_EN_PORTAL_LOCALE.navExtra, ...ov.navExtra },
    quran: { ...BASE_EN_PORTAL_LOCALE.quran, ...ov.quran },
    hadith: { ...BASE_EN_PORTAL_LOCALE.hadith, ...ov.hadith },
    salah: { ...BASE_EN_PORTAL_LOCALE.salah, ...ov.salah },
    fasting: { ...BASE_EN_PORTAL_LOCALE.fasting, ...ov.fasting },
    hajj: { ...BASE_EN_PORTAL_LOCALE.hajj, ...ov.hajj },
    dars: { ...BASE_EN_PORTAL_LOCALE.dars, ...ov.dars },
    calculators: { ...BASE_EN_PORTAL_LOCALE.calculators, ...ov.calculators },
  };
}
