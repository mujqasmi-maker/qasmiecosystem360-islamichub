export type ScienceCategory = 'quran-science' | 'computer-tech' | 'applied-science';

export interface ScienceArticle {
  id: string;
  category: ScienceCategory;
  badgeUr: string;
  badgeEn: string;
  badgeBn: string;
  titleUr: string;
  titleAr: string;
  titleEn: string;
  titleBn: string;
  summaryUr: string;
  summaryEn: string;
  summaryBn: string;
  quranRef?: {
    surahAyah: string;
    arabic: string;
    translationUr: string;
    translationEn: string;
    translationBn: string;
  };
  keyPointsUr: string[];
  keyPointsEn: string[];
  keyPointsBn: string[];
  practicalTakeawayUr: string;
  practicalTakeawayEn: string;
  practicalTakeawayBn: string;
  codeOrFormula?: {
    label: string;
    snippet: string;
  };
  readMinutes: number;
}

export const SCIENCE_ARTICLES: ScienceArticle[] = [
  /* ==========================================================================
     1. QURAN & MODERN SCIENCE COMPARATIVE STUDY (قرآنِ مجید اور جدید سائنس)
     ========================================================================== */
  {
    id: 'qs-cosmology-expansion',
    category: 'quran-science',
    badgeUr: 'کائنات و فلکیات',
    badgeEn: 'Cosmology & Astrophysics',
    badgeBn: 'মহাকাশ বিজ্ঞান',
    titleUr: 'کائنات کی تخلیق اور مسلسل وسعت (Cosmology & Cosmic Expansion)',
    titleAr: 'خلق السماوات والأرض واتساع الكون',
    titleEn: 'Origin of the Universe & Cosmic Expansion',
    titleBn: 'মহাবিশ্বের সৃষ্টি ও ক্রমবর্ধমান সম্প্রসারণ',
    summaryUr:
      'قرآنِ کریم میں آسمان و زمین کی ابتدائی وحدت (رتق و فتق) اور کائنات کی مسلسل وسعت کا بیان، اور بیسویں صدی کی مشاہداتی فلکیات (Hubble Law / Big Bang) کے ساتھ تقابلی مطالعہ۔',
    summaryEn:
      'Comparative study of the Quranic mention of an initially joined cosmos (ratq) separated into expansion (fatq & musi’un) alongside observational Big Bang cosmology.',
    summaryBn:
      'কুরআনে উল্লিখিত মহাবিশ্বের আদি সংযুক্ত অবস্থা (রাতক ও ফাতক) এবং ক্রমাগত সম্প্রসারণের সাথে আধুনিক মহাবিশ্বতত্ত্বের তুলনামূলক পর্যালোচনা।',
    quranRef: {
      surahAyah: 'الذاريات 51:47 · الأنبياء 21:30',
      arabic:
        'وَٱلسَّمَآءَ بَنَيْنَـٰهَا بِأَيْي۟دٍ وَإِنَّا لَمُوسِعُونَ ۝ أَوَلَمْ يَرَ ٱلَّذِينَ كَفَرُوٓا۟ أَنَّ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَـٰهُمَا',
      translationUr:
        'اور آسمان کو ہم نے بڑی قوت سے بنایا اور یقیناً ہم ہی اسے وسعت دینے والے ہیں۔ کیا کافروں نے نہیں دیکھا کہ آسمان و زمین دونوں ملے ہوئے (بند) تھے، پھر ہم نے دونوں کو کھول کر جدا کیا۔',
      translationEn:
        'And the heaven We constructed with strength, and indeed, We are [its] expander. Have those who disbelieved not considered that the heavens and the earth were a joined entity, and We separated them?',
      translationBn:
        'আমি নিজ ক্ষমতাবলে আকাশ নির্মাণ করেছি এবং নিশ্চয়ই আমি এর সম্প্রসারণকারী। অবিশ্বাসীরা কি দেখে না যে আসমান ও জমিন ওতপ্রোতভাবে মিশে ছিল, অতঃপর আমি উভয়কে পৃথক করে দিলাম?',
    },
    keyPointsUr: [
      'لفظ "لَمُوسِعُونَ" عربی صرفی اعتبار سے اسمِ فاعل ہے جو استمرار (مسلسل پھیلاؤ اور قدرتِ توسع) پر دلالت کرتا ہے۔',
      '1929ء میں ایڈون ہبل نے دور دراز کہکشاؤں کی Redshift سے ثابت کیا کہ کائنات جامد نہیں بلکہ مسلسل پھیل رہی ہے۔',
      'علمی ادب: قرآن سائنس کی درسی کتاب نہیں بلکہ کتابِ ہدایت ہے؛ سائنسی مشاہدات آیاتِ الٰہی میں تدبر کا ذریعہ بنتے ہیں، جبکہ کلامِ الٰہی قطعی اور سائنسی نظریات ارتقا پذیر رہتے ہیں۔',
    ],
    keyPointsEn: [
      'The Arabic active participle "lamusi’un" conveys ongoing power and continuous expansion of the cosmic structure.',
      'Edwin Hubble’s 1929 redshift observations confirmed galaxies are receding — proving an expanding, non-static universe.',
      'Scholarly Adab: The Quran is a book of guidance, not a shifting textbook; empirical discoveries illuminate reflection (Tadabbur) without making revelation dependent on transient hypotheses.',
    ],
    keyPointsBn: [
      'আরবি "লামুসিউন" শব্দটি চলমান ক্ষমতা ও অব্যাহত সম্প্রসারণ নির্দেশ করে।',
      '১৯২৯ সালে এডউইন হাবলের রেডশিফট পর্যবেক্ষণ প্রমাণ করে মহাবিশ্ব স্থির নয়, বরং প্রসারণশীল।',
      'তাত্ত্বিক সতর্কতা: কুরআন হিদায়াতের গ্রন্থ; বৈজ্ঞানিক আবিষ্কার তাদাব্বুর বা চিন্তার সহায়ক মাত্র, চূড়ান্ত প্রমাণ ওহী।',
    ],
    practicalTakeawayUr: 'تفسیر و تدبر میں کائناتی آیات پڑھتے وقت تخلیقِ کائنات کے نظم و قدرتِ باری پر غور کیجیے۔',
    practicalTakeawayEn: 'Reflect on cosmic order and Allah’s creative power when reciting verses of creation.',
    practicalTakeawayBn: 'সৃষ্টিতত্ত্বের আয়াত পাঠের সময় আল্লাহর কুদরত ও মহাবিশ্বের সুশৃঙ্খল নিয়ম নিয়ে চিন্তা করুন।',
    readMinutes: 5,
  },
  {
    id: 'qs-embryology-stages',
    category: 'quran-science',
    badgeUr: 'حیاتیات و تخلیقِ انسان',
    badgeEn: 'Human Embryology',
    badgeBn: 'ভ্রূণতত্ত্ব ও জীববিজ্ঞান',
    titleUr: 'مراحلِ تخلیقِ انسانی: نطفہ، علقہ اور مضغہ',
    titleAr: 'أطوار خلق الإنسان في القرآن الكريم',
    titleEn: 'Stages of Human Embryonic Development',
    titleBn: 'মানব ভ্রূণের ক্রমবিকাশের কুরআনিক ধাপসমূহ',
    summaryUr:
      'سورۃ المؤمنون میں رحمِ مادر کے اندر انسانی تخلیق کے تدریجی مراحل — نطفہ، علقہ، مضغہ، عظام اور کسوۃِ لحم — کا جدید جنینیات (Embryology) کی روشنی میں مطالعہ۔',
    summaryEn:
      'Analysis of the sequential Quranic terminology (Nutfah, Alaqah, Mudghah, Izam, Lahm) alongside developmental stages observed under modern embryology.',
    summaryBn:
      'সূরা মুমিনুনে বর্ণিত মাতৃগর্ভে মানব সৃষ্টির ধারাবাহিক স্তরসমূহের (নুতফা, আলাকা, মুদগা, ইজাম, লাহম) সাথে আধুনিক ভ্রূণতত্ত্বের তুলনামূলক বিশ্লেষণ।',
    quranRef: {
      surahAyah: 'المؤمنون 23:13–14',
      arabic:
        'ثُمَّ جَعَلْنَـٰهُ نُطْفَةً فِى قَرَارٍ مَّكِينٍ ۝ ثُمَّ خَلَقْنَا ٱلنُّطْفَةَ عَلَقَةً فَخَلَقْنَا ٱلْعَلَقَةَ مُضْغَةً فَخَلَقْنَا ٱلْمُضْغَةَ عِظَـٰمًا فَكَسَوْنَا ٱلْعِظَـٰمَ لَحْمًا',
      translationUr:
        'پھر ہم نے اسے ایک محفوظ ٹھکانے (رحم) میں نطفہ بنا کر رکھا، پھر نطفہ کو جما ہوا/چمٹا ہوا لوتھڑا (علقہ) بنایا، پھر علقہ کو بوٹی (مضغہ) بنایا، پھر مضغہ سے ہڈیاں بنائیں، پھر ہڈیوں پر گوشت چڑھایا۔',
      translationEn:
        'Then We placed him as a sperm-drop in a firm lodging. Then We made the drop into a clinging clot, and We made the clot into a lump [like chewed flesh], and We made from the lump bones, and We covered the bones with flesh.',
      translationBn:
        'অতঃপর আমি তাকে এক নিরাপদ স্থানে শুক্রবিন্দু রূপে স্থাপন করি। এরপর শুক্রবিন্দুকে জমাট রক্তপিণ্ডে, রক্তপিণ্ডকে মাংসপিণ্ডে পরিণত করি; অতঃপর মাংসপিণ্ড থেকে অস্থি সৃষ্টি করি এবং অস্থিকে মাংস দ্বারা আবৃত করি।',
    },
    keyPointsUr: [
      'عربی میں "عَلَقَة" کے تین لغوی معانی ہیں: چمٹنے والی چیز، جونک (leech-like)، اور منجمد خون — اور ابتدائی جنین رحم کی دیوار سے چمٹا ہوتا ہے اور شکل میں جونک سے مشابہ ہوتا ہے۔',
      '"مُضْغَة" یعنی چبائی ہوئی بوٹی: تیسرے اور چوتھے ہفتے میں بننے والے Somites دانتوں کے نشان کی طرح دکھائی دیتے ہیں۔',
      'حرفِ عطف "ثُمَّ" ترتیب اور مہلتِ زمانہ (sequential timing) کو واضح کرتا ہے، جیسا کہ صحیحین کی حدیث میں چالیس چالیس دن کے مراحل بیان ہوئے ہیں۔',
    ],
    keyPointsEn: [
      'The classical root of "Alaqah" holds three meanings: something that clings (implantation), a leech-like form, and congealed blood.',
      '"Mudghah" (chewed-like lump) accurately mirrors the somite ridges visible along the dorsal surface of the 4-week embryo.',
      'Cartilaginous ossification centers precede muscular enveloping ("covering bones with flesh"), matching developmental histology.',
    ],
    keyPointsBn: [
      '"আলাকা" শব্দের তিন অর্থ—জোঁকের মতো, ঝুলন্ত/লেগে থাকা এবং জমাট রক্ত—প্রাথমিক ভ্রূণের ইমপ্লান্টেশনের সাথে সাদৃশ্যপূর্ণ।',
      '"মুদগা" বা চর্বিত মাংসপিণ্ডের ন্যায় আকৃতি চতুর্থ সপ্তাহের সোমাইট গঠনের সাথে মিলে যায়।',
      'হাড়ের প্রাথমিক কাঠামো গঠনের পর মাংসপেশির আবরণ তৈরি হওয়ার ধারাবাহিকতা আধুনিক হিস্টোলজির অনুরূপ।',
    ],
    practicalTakeawayUr: 'تخلیقِ انسانی کی یہ آیات عاجزی، شکر اور حیاتِ انسانی کے احترام (حرمتِ نفس) کا درس دیتی ہیں۔',
    practicalTakeawayEn: 'These verses cultivate humility, gratitude, and deep reverence for the sanctity of human life.',
    practicalTakeawayBn: 'মানব সৃষ্টির এই বিবরণ বিনয়, কৃতজ্ঞতা ও মানবজীবনের মর্যাদা রক্ষার শিক্ষা দেয়।',
    readMinutes: 6,
  },
  {
    id: 'qs-water-cycle-oceanography',
    category: 'quran-science',
    badgeUr: 'ارضيات و سمندری علوم',
    badgeEn: 'Hydrology & Oceanography',
    badgeBn: 'জলবিজ্ঞান ও সমুদ্রবিদ্যা',
    titleUr: 'آبی چکر (Water Cycle)، بادلوں کا نظام اور دو سمندروں کے درمیان آڑ',
    titleAr: 'دورة المياه في الطبيعة والبرزخ بين البحرين',
    titleEn: 'The Hydrological Cycle, Cloud Physics & Oceanic Barriers',
    titleBn: 'পানিচক্র, মেঘের গঠন এবং দুই সমুদ্রের মধ্যবর্তী অন্তরায়',
    summaryUr:
      'زمین میں پانی کے اترنے اور چشموں کے پھوٹنے، ہوائوں کے ذریعے بادلوں کے جمع ہونے، اور میٹھے و کھارے پانی کے درمیان قدرتی برزخ (Halocline/Pycnocline) کا مطالعہ۔',
    summaryEn:
      'Examining Quranic verses on subterranean water tables, convective cloud formation, and salinity/density barriers between distinct water bodies.',
    summaryBn:
      'ভূগর্ভস্থ পানির স্তর, বাতাস দ্বারা মেঘ সঞ্চালন এবং মিঠা ও লোনা পানির মধ্যবর্তী প্রাকৃতিক অন্তরায় (হ্যালোক্লাইন) নিয়ে পর্যালোচনা।',
    quranRef: {
      surahAyah: 'الزمر 39:21 · الرحمن 55:19–20 · النور 24:43',
      arabic:
        'مَرَجَ ٱلْبَحْرَيْنِ يَلْتَقِيَانِ ۝ بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ',
      translationUr:
        'اس نے دو سمندر جاری کیے جو آپس میں ملتے ہیں، ان دونوں کے درمیان ایک آڑ (برزخ) ہے کہ وہ ایک دوسرے سے تجاوز نہیں کرتے۔',
      translationEn:
        'He released the two seas, meeting [side by side]; between them is a barrier [so] neither of them transgresses.',
      translationBn:
        'তিনি পাশাপাশি দুটি সমুদ্র প্রবাহিত করেছেন। উভয়ের মাঝে রয়েছে এক অন্তরায়, যা তারা অতিক্রম করে না।',
    },
    keyPointsUr: [
      'یورپی ماہرِ فلکیات و ارضیات برنارڈ پالیسی (1580ء) سے صدیوں پہلے قرآن نے واضح کیا کہ چشموں اور کنوؤں کا پانی بارش کے زمین میں جذب ہونے سے آتا ہے (الزمر 39:21)۔',
      'آسمانی بادلوں کے ٹکڑوں کا جڑنا (یُؤَلِّفُ بَيْنَهُ)، تہ در تہ بلند ہونا (رُكَامًا) اور ان میں اولے بننا (النور 24:43) جدید Cumulonimbus Cloud Physics سے پوری طرح ہم آہنگ ہے۔',
      'آبنائے جبل الطارق (بحیرۂ روم و اوقیانوس) اور دریاؤں کے دہانوں پر درجہ حرارت و نمکیات (Salinity & Density) کے فرق سے قدرتی حدِ فاصل (Halocline) بنتی ہے۔',
    ],
    keyPointsEn: [
      'Surah Az-Zumar 39:21 clearly links rainfall infiltration directly to underground springs—centuries before Bernard Palissy (1580 CE).',
      'Surah An-Nur 24:43 outlines wind-driven aggregation, vertical stacking (cumulus towers), precipitation, and hail formation in cold upper layers.',
      'Estuaries and straits such as Gibraltar exhibit sharp density/salinity boundaries (haloclines) preventing immediate homogenization.',
    ],
    keyPointsBn: [
      'ভূগর্ভস্থ ঝরনার উৎস যে বৃষ্টির পানির অনুপ্রবেশ—তা সূরা যুমারে (৩৯:২১) স্পষ্টভাবে বর্ণিত হয়েছে।',
      'সূরা নূরে (২৪:৪৩) মেঘের স্তূপীকরণ, ঘনীভবন এবং শিলাবৃষ্টির প্রক্রিয়া আধুনিক ক্লাউড ফিজিক্সের সাথে সামঞ্জস্যপূর্ণ।',
      'নদীর মোহনা ও জিব্রাল্টার প্রণালীতে লবণাক্ততা ও ঘনত্বের পার্থক্যের কারণে প্রাকৃতিক বিভাজন রেখা (হ্যালোক্লাইন) দেখা যায়।',
    ],
    practicalTakeawayUr: 'پانی اللہ کی عظیم نعمت ہے؛ اسراف سے بچنا اور آبی ذخائر کی حفاظت کرنا شرعی و سائنسی ذمہ داری ہے۔',
    practicalTakeawayEn: 'Water conservation is both an Islamic obligation (avoiding Israf even by a flowing river) and an ecological necessity.',
    practicalTakeawayBn: 'পানির অপচয় রোধ এবং প্রাকৃতিক জলাধার সংরক্ষণ আমাদের দ্বীনি ও পরিবেশগত দায়িত্ব।',
    readMinutes: 5,
  },
  {
    id: 'qs-mountains-orbits-fingerprints',
    category: 'quran-science',
    badgeUr: 'ارضیات و حیاتی شناخت',
    badgeEn: 'Geology, Orbits & Biometrics',
    badgeBn: 'ভূবিদ্যা, কক্ষপথ ও বায়োমেট্রিক্স',
    titleUr: 'پہاڑوں کی میخیں (Isostasy)، کائناتی مدار اور انگلیوں کے پورے',
    titleAr: 'أوتاد الجبال والمدارات وبصمة البنان',
    titleEn: 'Mountain Roots, Planetary Orbits & Unique Fingerprints',
    titleBn: 'পর্বতের মূল, মহাজাগতিক কক্ষপথ ও আঙুলের ছাপের অনন্যতা',
    summaryUr:
      'پہاڑوں کی گہری جڑیں (النبأ 78:7)، سورج و چاند کے اپنے اپنے مدار میں گردش (الأنبياء 21:33) اور انسان کے پوروں کی منفرد ساخت (القیامۃ 75:4) کا سائنسی تجزیہ۔',
    summaryEn:
      'Reviewing the peg-like crustal roots of mountains (isostasy), orbital mechanics of celestial bodies, and epidermal ridge individuality.',
    summaryBn:
      'পর্বতের ভূগর্ভস্থ শিকড় (আইসোস্ট্যাসি), সূর্য-চন্দ্রের নিজস্ব কক্ষপথে পরিভ্রমণ এবং আঙুলের ছাপের স্বতন্ত্রতা বিষয়ক বৈজ্ঞানিক আলোচনা।',
    quranRef: {
      surahAyah: 'النبأ 78:6–7 · الأنبياء 21:33 · القيامة 75:4',
      arabic:
        'أَلَمْ نَجْعَلِ ٱلْأَرْضَ مِهَـٰدًا ۝ وَٱلْجِبَالَ أَوْتَادًا ۝ بَلَىٰ قَـٰدِرِينَ عَلَىٰٓ أَن نُّسَوِّىَ بَنَانَهُۥ',
      translationUr:
        'کیا ہم نے زمین کو بچھونا اور پہاڑوں کو میخیں نہیں بنایا؟ — کیوں نہیں، ہم تو اس کے پوروں (انگلیوں کے نشانات) تک کو دوبارہ ٹھیک ٹھیک بنانے پر قادر ہیں۔',
      translationEn:
        'Have We not made the earth a resting place, and the mountains as stakes (pegs)? — Yes, [We are] Able even to proportion his fingertips.',
      translationBn:
        'আমি কি ভূমিকে বিছানা এবং পর্বতসমূহকে পেরেকস্বরূপ তৈরি করিনি? — অবশ্যই, আমি তার আঙুলের ডগা পর্যন্ত সুবিন্যস্ত করতে সক্ষম।',
    },
    keyPointsUr: [
      'جدید Plate Tectonics و Isostasy کے مطابق پہاڑ کا ظاہر حصہ محض برفانی تودے کی نوک ہے؛ زمین کے اندر اس کی گہری "جڑ" (Root) تقریباً 10 سے 15 گنا گہرائی تک اترتی ہے جو قشرِ ارض کو متوازن رکھتی ہے۔',
      'الأنبياء 21:33: "كُلٌّ فِى فَلَكٍ يَسْبَحُونَ" — ہر فلکی جسم نہ صرف گھومتا ہے بلکہ اپنے محور پر بھی گردش کرتے ہوئے مدار میں تیرتا ہے (جیسے سورج بھی 220 km/s سے کہکشانی مدار میں رواں ہے)۔',
      'جڑواں بچوں (Identical Twins) کا DNA یکساں ہونے کے باوجود ان کے fingerprints الگ ہوتے ہیں؛ انگلیوں کے پوروں کی یہی انفرادیت جدید بائیومیٹرک شناخت کی بنیاد ہے۔',
    ],
    keyPointsEn: [
      'Modern geophysics (Airy’s isostasy) shows mountains possess deep crustal roots extending tens of kilometers into the mantle—literally like tent pegs.',
      '"Kullun fi falakin yasbahun" describes celestial bodies swimming along their own orbits—including the Sun’s ~220 km/s galactic orbit.',
      'Even identical twins with matching DNA have distinct epidermal ridge patterns (dermatoglyphics), forming the basis of modern biometrics.',
    ],
    keyPointsBn: [
      'আধুনিক ভূ-পদার্থবিদ্যা অনুযায়ী পর্বতসমূহের গভীরে বিশাল শিকড় বা মূল রয়েছে, যা ভূ-ত্বকের ভারসাম্য রক্ষা করে।',
      '"কুল্লুন ফি ফালাকিন ইয়াসবাহুন"—সূর্য ও চন্দ্রসহ সকল জ্যোতিষ্ক নিজ নিজ কক্ষপথে পরিভ্রমণ করে।',
      'যমজ সন্তানের ডিএনএ এক হলেও আঙুলের ছাপ ভিন্ন হয়, যা আধুনিক বায়োমেট্রিক শনাক্তকরণের ভিত্তি।',
    ],
    practicalTakeawayUr: 'مضبوط سیکیورٹی سسٹمز میں بھی اللہ کی دی ہوئی بائیومیٹرک انفرادیت استعمال ہوتی ہے — خالق کی حکمت ہر ذرے میں عیاں ہے۔',
    practicalTakeawayEn: 'Even modern biometric security depends on the unique fingertip design highlighted in Surah Al-Qiyamah.',
    practicalTakeawayBn: 'আধুনিক বায়োমেট্রিক নিরাপত্তাব্যবস্থা মানুষের আঙুলের ছাপের অনন্যতার উপরই নির্ভরশীল।',
    readMinutes: 5,
  },

  /* ==========================================================================
     2. COMPUTER & DIGITAL TECHNOLOGY (کمپیوٹر، پروگرامنگ و ڈیجیٹل ٹیکنالوجی)
     ========================================================================== */
  {
    id: 'tech-os-architecture-shortcuts',
    category: 'computer-tech',
    badgeUr: 'بنیادی کمپیوٹنگ',
    badgeEn: 'Computing Essentials',
    badgeBn: 'কম্পিউটার মৌলিক',
    titleUr: 'کمپیوٹر آرکیٹیکچر، فائل سسٹم اور ضروری کی بورڈ شارٹ کٹس',
    titleAr: 'بنية الحاسوب ونظام الملفات واختصارات لوحة المفاتيح',
    titleEn: 'Computer Architecture, File Systems & Productivity Shortcuts',
    titleBn: 'কম্পিউটার আর্কিটেকচার, ফাইল সিস্টেম ও শর্টকাট গাইড',
    summaryUr:
      'طلبہ، اساتذہ اور دفتری کام کے لیے CPU، RAM، SSD کا عملی فرق، فائل مینجمنٹ کے اصول، عربی/اردو یونی کوڈ سیٹنگ اور روزمرہ تیز رفتار کام کے شارٹ کٹس۔',
    summaryEn:
      'Practical guide to CPU/RAM/Storage roles, clean folder organization, Arabic/Urdu Unicode handling, and essential keyboard shortcuts.',
    summaryBn:
      'শিক্ষার্থী ও দাপ্তরিক কাজের জন্য CPU, RAM, SSD-এর ভূমিকা, ফাইল ব্যবস্থাপনা, ইউনিকোড টাইপিং এবং প্রয়োজনীয় শর্টকাট নির্দেশিকা।',
    keyPointsUr: [
      'RAM عارضی تیز رفتار میموری ہے (بجلی بند ہونے پر صاف ہو جاتی ہے)، جبکہ SSD/NVMe مستقل اسٹوریج ہے۔ ملٹی ٹاسکنگ کے لیے کم از کم 8–16 GB RAM موزوں ہے۔',
      'فائلوں کے ناموں میں تاریخ کا معیار `YYYY-MM-DD` رکھیں (مثلاً `2026-12-12_Khutbah_Notes.pdf`) تاکہ خودکار ترتیب درست رہے اور اردو/انگریزی تحریر خراب نہ ہو۔',
      'مستند اسلامی کتب و فتاویٰ ہمیشہ Unicode (UTF-8) میں لکھیں؛ پرانے InPage کو Unicode کنورٹر کے ذریعے PDF/Web میں لائیں تاکہ سرچ انجن اور موبائل پر آسانی سے پڑھا جا سکے۔',
      'ضروری شارٹ کٹس: `Ctrl+C` (کاپی)، `Ctrl+V` (پیسٹ)، `Ctrl+Z` (واپس)، `Ctrl+F` (تلاش)، `Ctrl+Shift+T` (بند ٹیب دوبارہ کھولنا)، `Win+Shift+S` (اسکرین شاٹ)۔',
    ],
    keyPointsEn: [
      'RAM is volatile active workspace (8–16 GB recommended for smooth work); SSD/NVMe is persistent storage.',
      'Use ISO dates `YYYY-MM-DD` in filenames so chronological sorting works automatically across Windows, macOS, and Linux.',
      'Always archive Urdu/Arabic documents in standard UTF-8 Unicode rather than legacy proprietary encodings for universal searchability.',
      'Essential shortcuts: Ctrl+C/V/Z, Ctrl+F (find), Ctrl+Shift+T (reopen closed tab), Win+Shift+S / Cmd+Shift+4 (region capture).',
    ],
    keyPointsBn: [
      'RAM হলো অস্থায়ী কর্মক্ষেত্র আর SSD স্থায়ী স্টোরেজ; মসৃণ কাজের জন্য কমপক্ষে ৮–১৬ জিবি RAM উপযোগী।',
      'ফাইলের নামে `YYYY-MM-DD` ফরম্যাট ব্যবহার করলে স্বয়ংক্রিয়ভাবে ক্রমানুসারে সাজানো থাকে।',
      'বাংলা, আরবি ও উর্দু নথি সর্বদা UTF-8 ইউনিকোডে সংরক্ষণ করুন যাতে যেকোনো ডিভাইসে পড়া ও খোঁজা যায়।',
    ],
    practicalTakeawayUr: 'ہر ہفتے اپنے اہم علمی مسودات اور مدراس ریکارڈ کا 3-2-1 اصول پر بیک اپ لیں (3 کاپیاں، 2 میڈیا، 1 آف لائن/کلاؤڈ)۔',
    practicalTakeawayEn: 'Follow the 3-2-1 Backup Rule for scholarly manuscripts: 3 copies, 2 different media, 1 offsite/external backup.',
    practicalTakeawayBn: 'গুরুত্বপূর্ণ গবেষণা ও মাদ্রাসার নথি সুরক্ষায় ৩-২-১ ব্যাকআপ নিয়ম অনুসরণ করুন।',
    codeOrFormula: {
      label: 'Clean Archive Naming & Checksum Verification (CLI)',
      snippet: `# Standardized filename format\n2026-12-12_Dars_Hidayah_Notes_v01.pdf\n\n# Verify file integrity (SHA-256) on Linux / macOS / Git Bash\nsha256sum 2026-12-12_Dars_Hidayah_Notes_v01.pdf`,
    },
    readMinutes: 4,
  },
  {
    id: 'tech-networking-internet-https',
    category: 'computer-tech',
    badgeUr: 'نیٹ ورکنگ و انٹرنیٹ',
    badgeEn: 'Networking & Web Security',
    badgeBn: 'নেটওয়ার্কিং ও নিরাপত্তা',
    titleUr: 'انٹرنیٹ کیسے کام کرتا ہے: IP، DNS، HTTPS اور محفوظ وائی فائی',
    titleAr: 'كيف يعمل الإنترنت: بروتوكولات الشبكة وأمن الاتصال',
    titleEn: 'How the Internet Works: IP, DNS, HTTPS & Safe Networking',
    titleBn: 'ইন্টারনেট কীভাবে কাজ করে: IP, DNS, HTTPS ও নিরাপদ ওয়াই-ফাই',
    summaryUr:
      'انٹرنیٹ کا بنیادی ڈھانچہ، ڈومین نیم سسٹم (DNS)، ویب سائٹ انکرپشن (TLS/HTTPS) اور مساجد و مدارس کے نیٹ ورکس کو محفوظ رکھنے کے عملی اقدامات۔',
    summaryEn:
      'Clear explanation of IP addressing, DNS resolution, HTTPS encryption, and securing institutional/madrasa Wi-Fi networks.',
    summaryBn:
      'আইপি অ্যাড্রেস, ডিএনএস, এইচটিটিপিএস এনক্রিপশন এবং প্রতিষ্ঠান ও মসজিদের ওয়াই-ফাই নিরাপদ রাখার ব্যবহারিক নিয়ম।',
    keyPointsUr: [
      'IP Address ہر ڈیوائس کا نیٹ ورک پتا ہے (جیسے مکان کا نمبر) اور DNS انٹرنیٹ کی فون ڈائریکٹری ہے جو نام (domain) کو IP میں بدلتی ہے۔',
      'HTTPS تالے کا نشان اس بات کی علامت ہے کہ آپ کے براؤزر اور سرور کے درمیان ڈیٹا TLS سے انکرپٹڈ (مقفل) ہے؛ کبھی بھی غیر محفوظ HTTP پر پاس ورڈ درج نہ کریں۔',
      'مدارس اور دفاتر میں مہمانوں کے لیے الگ "Guest Wi-Fi" بنائیں اور راؤٹر کا ڈیفالٹ ایڈمن پاس ورڈ فوراً تبدیل کریں، نیز WPA2-AES یا WPA3 استعمال کریں۔',
    ],
    keyPointsEn: [
      'IP addresses locate devices on networks; DNS translates human-readable domain names into IP addresses.',
      'HTTPS (TLS) encrypts traffic in transit, preventing eavesdropping or tampering on public Wi-Fi.',
      'Use WPA2/WPA3 on Wi-Fi, change default router admin credentials, and isolate public/student Wi-Fi from administrative systems.',
    ],
    keyPointsBn: [
      'আইপি অ্যাড্রেস ডিভাইসের ঠিকানা আর ডিএনএস ডোমেইন নামকে আইপিতে রূপান্তর করে।',
      'HTTPS সংযোগ ব্রাউজার ও সার্ভারের মধ্যকার তথ্য এনক্রিপ্ট করে রাখে।',
      'মাদ্রাসা বা প্রতিষ্ঠানে অতিথিদের জন্য পৃথক Guest Wi-Fi ব্যবহার করুন এবং WPA2/WPA3 চালু রাখুন।',
    ],
    practicalTakeawayUr: 'عوامي Wi-Fi پر حساس لاگ ان سے پہلے ہمیشہ HTTPS اور قابلِ اعتماد DNS (مثلاً 1.1.1.1 / Quad9) کی تصدیق کریں۔',
    practicalTakeawayEn: 'Verify HTTPS locks before logins and consider security-filtering DNS (e.g., Quad9 9.9.9.9) for schools.',
    practicalTakeawayBn: 'পাবলিক ওয়াই-ফাইয়ে লগইনের আগে HTTPS এবং নিরাপদ DNS (যেমন Quad9) নিশ্চিত করুন।',
    codeOrFormula: {
      label: 'Quick Network Diagnostics Commands',
      snippet: `# Check DNS resolution\nnslookup api.alquran.cloud\n\n# Check latency to server\nping -c 4 1.1.1.1`,
    },
    readMinutes: 5,
  },
  {
    id: 'tech-web-offline-pwa',
    category: 'computer-tech',
    badgeUr: 'سافٹ ویئر و ویب ڈیولپمنٹ',
    badgeEn: 'Software & Offline-First PWA',
    badgeBn: 'সফটওয়্যার ও অফলাইন প্রযুক্তি',
    titleUr: 'جدید ویب، APIs اور آف لائن فرسٹ ٹیکنالوجی (PWA و IndexedDB)',
    titleAr: 'تطوير الويب الحديث وتقنية التطبيقات دون إنترنت',
    titleEn: 'Modern Web Architecture, APIs & Offline-First PWA Design',
    titleBn: 'আধুনিক ওয়েব, API এবং অফলাইন-ফার্স্ট PWA প্রযুক্তি',
    summaryUr:
      'HTML/CSS/TypeScript کا باہمی کردار، JSON APIs، اور وہ Offline-First تکنیک جس کے تحت یہ پورا اسلامی پورٹل بغیر انٹرنیٹ کے قرآن و حدیث محفوظ رکھتا ہے۔',
    summaryEn:
      'How HTML, Tailwind CSS, TypeScript, REST APIs, Service Workers, and IndexedDB power resilient offline-first Islamic knowledge apps.',
    summaryBn:
      'কীভাবে HTML, CSS, TypeScript, API এবং IndexedDB মিলে ইন্টারনেট ছাড়াই চলমান আধুনিক ওয়েব অ্যাপ তৈরি হয়।',
    keyPointsUr: [
      'HTML ڈھانچہ بناتا ہے، CSS شکل و ترتیب (ڈیزائن) سنوارتی ہے، اور TypeScript/JavaScript پورے نظام میں منطق، حسابات اور تعامل (Interactivity) چلاتی ہے۔',
      'Progressive Web App (PWA) ایک ویب سائٹ کو موبائل و ڈیسک ٹاپ ایپ میں بدل دیتی ہے جو Service Worker کی مدد سے آف لائن بھی چلتی ہے۔',
      'IndexedDB براؤزر کے اندر مکمل مقامی ڈیٹابیس ہے جس میں MBs کے حساب سے کتب، تراجم، تفاسیر اور صارف کا ریکارڈ پرائیویسی کے ساتھ ڈیوائس پر محفوظ رہتا ہے۔',
    ],
    keyPointsEn: [
      'HTML structures content, CSS styles presentation, and TypeScript enforces type-safe logic before code even runs.',
      'PWAs combine Service Workers (app-shell caching) with IndexedDB (structured local storage) for fast offline access.',
      'Zero-knowledge local storage means user bookmarks, Zakat entries, and Hifz tracking never leave the device unless exported.',
    ],
    keyPointsBn: [
      'HTML কাঠামো, CSS নকশা এবং TypeScript নিরাপদ প্রোগ্রামিং লজিক পরিচালনা করে।',
      'PWA এবং IndexedDB ব্যবহারকারীর নিজস্ব ডিভাইসেই কুরআন, হাদীস ও বুকমার্ক অফলাইনে সংরক্ষণ করে।',
    ],
    practicalTakeawayUr: 'طلبہ اگر پروگرامنگ سیکھنا چاہیں تو HTML + CSS سے آغاز کر کے TypeScript، Git اور ڈیٹابیس کی مشق کریں۔',
    practicalTakeawayEn: 'Beginners learning software engineering should master HTML/CSS, TypeScript fundamentals, Git, and local data modeling.',
    practicalTakeawayBn: 'প্রোগ্রামিং শিখতে চাইলে HTML ও CSS দিয়ে শুরু করে TypeScript এবং Git আয়ত্ত করুন।',
    codeOrFormula: {
      label: 'Async Fetch + Local Cache Pattern (TypeScript)',
      snippet: `async function fetchWithFallback<T>(url: string, cacheKey: string): Promise<T | null> {\n  const cached = localStorage.getItem(cacheKey);\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error('Network error');\n    const data = (await res.json()) as T;\n    localStorage.setItem(cacheKey, JSON.stringify(data));\n    return data;\n  } catch {\n    return cached ? (JSON.parse(cached) as T) : null;\n  }\n}`,
    },
    readMinutes: 6,
  },
  {
    id: 'tech-cybersecurity-privacy',
    category: 'computer-tech',
    badgeUr: 'سائبر سیکیورٹی و پرائیویسی',
    badgeEn: 'Cybersecurity & Digital Privacy',
    badgeBn: 'সাইবার নিরাপত্তা ও প্রাইভেসি',
    titleUr: 'سائبر سیکیورٹی، پاس ورڈ حفاظت اور مساجد و مدارس کا ڈیجیٹل تحفظ',
    titleAr: 'الأمن السيبراني وحماية الخصوصية للمؤسسات والأفراد',
    titleEn: 'Cybersecurity, Password Hygiene & Institutional Protection',
    titleBn: 'সাইবার নিরাপত্তা, পাসওয়ার্ড সুরক্ষা ও প্রাতিষ্ঠানিক প্রাইভেসি',
    summaryUr:
      'فشنگ حملوں سے بچاؤ، دو مرحلہ جاتی تصدیق (2FA)، مضبوط پاس ورڈ مینجرز، اور مدارس، طلبہ و مساجد کے ریکارڈ کو ہیکنگ و ڈیٹا لیک سے محفوظ رکھنے کا مکمل لائحۂ عمل۔',
    summaryEn:
      'Essential defense against phishing, proper 2FA implementation, password manager workflows, and safeguarding student/donor records.',
    summaryBn:
      'ফিশিং আক্রমণ প্রতিরোধ, টু-ফ্যাক্টর অথেনটিকেশন (2FA), পাসওয়ার্ড ম্যানেজার এবং মাদ্রাসা-মসজিদের তথ্য সুরক্ষার পূর্ণাঙ্গ গাইড।',
    keyPointsUr: [
      'ہر اہم اکاؤنٹ (ای میل، بینک، گٹ ہب، مدرسہ پورٹل) کے لیے الگ اور کم از کم 14 حروف کا مضبوط پاس ورڈ رکھیں — اس کے لیے Bitwarden یا KeePassXC استعمال کریں۔',
      'SMS OTP کے بجائے Authenticator App (مثلاً Aegis/Ente Auth) یا Hardware Security Key سے Two-Factor Authentication (2FA) فعال کریں۔',
      'مشتبہ لنکس (Phishing) پر کلک کرنے سے پہلے اصل ڈومین چیک کریں: بینک یا ایڈمن کبھی ای میل/واٹس ایپ پر پاس ورڈ یا OTP نہیں مانگتا۔',
      'امانت و رازداری (قرآنی حکم: أَدُّوا الْأَمَانَاتِ): ادارے طلبہ اور معاونین کا ذاتی ڈیٹا غیر ضروری کلاؤڈ یا عوامی ایکسل شیٹس میں کھلا نہ چھوڑیں۔',
    ],
    keyPointsEn: [
      'Never reuse passwords; use unique 14+ character passphrases stored in an open, audited manager (Bitwarden / KeePassXC).',
      'Prefer Authenticator TOTP apps or Passkeys over SMS codes to prevent SIM-swapping attacks.',
      'Verify exact sender domains before clicking links and restrict administrative spreadsheets/backups with encryption.',
    ],
    keyPointsBn: [
      'প্রতিটি অ্যাকাউন্টে ভিন্ন ও শক্তিশালী পাসওয়ার্ড ব্যবহার করুন (Bitwarden বা KeePassXC ব্যবহারযোগ্য)।',
      'SMS কোডের চেয়ে Authenticator অ্যাপ (2FA) বা Passkey অনেক বেশি নিরাপদ।',
      'সন্দেহজনক লিংকে ক্লিক করার আগে ডোমেইন যাচাই করুন এবং প্রতিষ্ঠানের তথ্য এনক্রিপ্টেড ব্যাকআপে রাখুন।',
    ],
    practicalTakeawayUr: 'فوری اقدام: آج ہی اپنے پرائمری ای میل پر App-based 2FA آن کریں اور سادہ پاس ورڈز تبدیل کریں۔',
    practicalTakeawayEn: 'Action today: enable app-based 2FA on your primary email and replace any reused passwords.',
    practicalTakeawayBn: 'আজই আপনার মূল ইমেইলে অ্যাপ-ভিত্তিক 2FA চালু করুন এবং পুরোনো দুর্বল পাসওয়ার্ড পরিবর্তন করুন।',
    readMinutes: 5,
  },

  /* ==========================================================================
     3. APPLIED & CLASSICAL ISLAMIC SCIENCES (عملی علوم: فلکیات، اوقات و حساب)
     ========================================================================== */
  {
    id: 'app-falakiyyat-prayer-moon',
    category: 'applied-science',
    badgeUr: 'فلکیاتِ شرعیہ',
    badgeEn: 'Islamic Astronomy (Ilm al-Miqat)',
    badgeBn: 'ইসলামী জ্যোতির্বিজ্ঞান',
    titleUr: 'علمِ میقات و فلکیات: اوقاتِ نماز، سمتِ قبلہ اور رؤیتِ ہلال کا حساب',
    titleAr: 'علم الميقات: حساب أوقات الصلاة والقبلة والأهلّة',
    titleEn: 'Ilm al-Miqat: Prayer Time Geometry, Qibla & Lunar Crescent Science',
    titleBn: 'ইলমুল মীকাত: নামাজের সময়, কিবলা নির্ণয় ও হেলাল বিজ্ঞান',
    summaryUr:
      'سورج کے زاویۂ انحطاط (Solar Depression Angles) سے فجر و عشاء کا تعین، سایۂ اصلی اور مثلِ اول/ثانی کی ریاضی، کروی مثلثات سے سمتِ قبلہ اور نئے چاند کی رؤیت کے فلکی ضوابط۔',
    summaryEn:
      'How solar altitude/depression angles govern Fajr, Dhuhr, Asr, Maghrib, and Isha, spherical trigonometry for Qibla, and crescent visibility physics.',
    summaryBn:
      'সূর্যের কৌণিক অবস্থান অনুযায়ী ফজর-এশা ও আসরের সময় নির্ণয়, গোলীয় ত্রিকোণমিতিতে কিবলা এবং নতুন চাঁদ দেখার জ্যোতির্বৈজ্ঞানিক নিয়ম।',
    quranRef: {
      surahAyah: 'يونس 10:5 · الإسراء 17:78',
      arabic:
        'هُوَ ٱلَّذِى جَعَلَ ٱلشَّمْسَ ضِيَآءً وَٱلْقَمَرَ نُورًا وَقَدَّرَهُۥ مَنَازِلَ لِتَعْلَمُوا۟ عَدَدَ ٱلسِّنِينَ وَٱلْحِسَابَ',
      translationUr:
        'وہی ہے جس نے سورج کو روشن اور چاند کو منور بنایا اور اس کی منزلیں مقرر کیں تاکہ تم برسوں کی گنتی اور حساب جان سکو۔',
      translationEn:
        'It is He who made the sun a shining light and the moon a derived light and determined for it phases—that you may know the number of years and account [of time].',
      translationBn:
        'তিনিই সূর্যকে প্রদীপ্ত ও চন্দ্রকে আলোকময় করেছেন এবং এর জন্য মনযিল নির্ধারণ করেছেন যাতে তোমরা বছরের গণনা ও হিসাব জানতে পারো।',
    },
    keyPointsUr: [
      'زوال (Solar Noon): جب سورج خطِ نصف النہار پر ہو، اور ظہر اس کے فوراً بعد شروع ہوتی ہے۔ عصر (شافعی و جمہور) میں ہر چیز کا سایہ اس کے قد کے برابر + سایۂ زوال، اور حنفی مفتیٰ بہ قول میں دو مثل + سایۂ زوال ہوتا ہے۔',
      'فجر و عشاء: صبحِ صادق (Fajr) عموماً سورج کے افق سے 18° (یا مکہ میں 18.5° / ISNA 15°) نیچے ہونے پر پھیلتی ہے؛ یہی ضابطہ ہمارے پورٹل کا Adhan.js انجن استعمال کرتا ہے۔',
      'رؤیتِ ہلال: صرف ولادتِ قمر (Conjunction) کافی نہیں بلکہ غروبِ آفتاب کے وقت چاند کی عمر (عام طور پر ~15–18 گھنٹے)، بلندی (Altitude > 5°) اور سورج سے زاویہ (Elongation > 7°–8°) درکار ہوتا ہے۔',
    ],
    keyPointsEn: [
      'Solar Noon marks Zawal; Asr begins when shadow length equals 1× object height + noon shadow (Majority) or 2× + noon shadow (Hanafi).',
      'True dawn (Fajr) corresponds to solar depression around 18° below the eastern horizon (regionally calibrated between 15° and 18.5°).',
      'Crescent visibility depends on elongation angle (> ~7° Danjon limit), moon age, altitude above sunset, and atmospheric clarity—not conjunction alone.',
    ],
    keyPointsBn: [
      'সূর্যের মাথার উপর অবস্থান হলো জাওয়াল; ছায়া ১ গুণ (জুমহুর) বা ২ গুণ (হানাফী) হলে আসরের ওয়াক্ত হয়।',
      'সুবহে সাদিক দিগন্তের ১৮° নিচে সূর্যের অবনমনের সাথে সম্পর্কিত।',
      'নতুন চাঁদ দেখার জন্য সংযোগের পাশাপাশি সূর্যাস্তের পর চাঁদের উচ্চতা ও কৌণিক দূরত্ব জরুরি।',
    ],
    practicalTakeawayUr: 'اس پورٹل کا Prayer Times کیلکولیٹر عین انہی مستند فلکی معادلات سے آف لائن چلتا ہے۔',
    practicalTakeawayEn: 'This portal’s offline Prayer Times calculator executes these exact astronomical equations locally.',
    practicalTakeawayBn: 'এই পোর্টালের নামাজের সময়সূচি ঠিক এই জ্যোতির্বৈজ্ঞানিক সমীকরণ ব্যবহার করে অফলাইনে হিসাব করে।',
    codeOrFormula: {
      label: 'Qibla Bearing Formula (Spherical Trigonometry)',
      snippet: `θ = atan2(\n  sin(Δλ),\n  cos(φ) * tan(φ_Kaaba) - sin(φ) * cos(Δλ)\n)\n// Kaaba: φ_Kaaba = 21.4225° N, λ_Kaaba = 39.8262° E`,
    },
    readMinutes: 5,
  },
  {
    id: 'app-alkhwarizmi-mirath-math',
    category: 'applied-science',
    badgeUr: 'ریاضی و میراث',
    badgeEn: 'Islamic Math & Algorithms',
    badgeBn: 'গণিত ও মিরাস',
    titleUr: 'الخوارزمی، علمِ الجبرا اور اسلامی علمِ الفرائض (میراث) کا ریاضیاتی نظام',
    titleAr: 'الخوارزمي وعلم الجبر وتطبيقاته في علم الفرائض',
    titleEn: 'Al-Khwarizmi, Algebra & the Mathematics of Islamic Inheritance',
    titleBn: 'আল-খোয়ারিজমি, বীজগণিত ও ইসলামী উত্তরাধিকার গণিত',
    summaryUr:
      'مسلم ریاضی دان محمد بن موسیٰ الخوارزمی (متوفی 232ھ) نے کس طرح میراث و وصایا کے شرعی مسائل حل کرنے کے لیے "الجبر والمقابلہ" اور Algorithmic طریقہ دریافت کیا۔',
    summaryEn:
      'How 9th-century Baghdad scholar Al-Khwarizmi developed systematic Algebra ("Al-Jabr") and Algorithms directly motivated by solving Mirath & bequest fractions.',
    summaryBn:
      'নবম শতাব্দীর মুসলিম গণিতবিদ আল-খোয়ারিজমি কীভাবে মিরাস ও অসিয়তের ভগ্নাংশ সমাধানের প্রয়োজনে বীজগণিত (আল-জাবর) ও অ্যালগরিদম উদ্ভাবন করেন।',
    keyPointsUr: [
      'الخوارزمی کی کتاب "الکتاب المختصر فی حساب الجبر والمقابلہ" کا تقریباً نصف حصہ اسلامی میراث (عول، رد، وصیت) کے کسری مسائل حل کرنے کے لیے وقف تھا۔',
      'انگریزی لفظ "Algorithm" خود الخوارزمی کے لاطینی نام "Algoritmi" سے ماخوذ ہے، جو آج پوری کمپیوٹر سائنس کی بنیاد ہے۔',
      'میراث میں اصحابِ فروض کے حصے (1/2, 1/4, 1/8, 2/3, 1/3, 1/6) کا مخرج (LCM)، عول اور رد دنیا کے قدیم ترین منظم کسر-مساواتی نظاموں میں شمار ہوتے ہیں۔',
    ],
    keyPointsEn: [
      'Nearly half of Al-Khwarizmi’s foundational book on Algebra is dedicated to computing complex Quranic Mirath and Wasiyyah shares.',
      'The modern term "Algorithm" directly derives from the Latinization of Al-Khwarizmi’s name ("Algoritmi").',
      'Classical Fara’id LCM (Tas’heeh), ‘Awl (proportional reduction), and Radd (proportional return) represent rigorous deterministic math.',
    ],
    keyPointsBn: [
      'আল-খোয়ারিজমির বিখ্যাত বীজগণিত গ্রন্থের বড় একটি অংশ কুরআনিক মিরাস ও অসিয়তের হিসাব সমাধানে নিবেদিত ছিল।',
      'কম্পিউটার বিজ্ঞানের মূল শব্দ "Algorithm" তাঁর নাম "আলগোরিতমি" থেকে এসেছে।',
    ],
    practicalTakeawayUr: 'اسی پورٹل کا Mirath Calculator علمِ فرائض کے اسی ریاضیاتی نظام کو چند سیکنڈ میں حل کرتا ہے۔',
    practicalTakeawayEn: 'Explore the Shariah Calculators tab to see this classical Fara’id fractional engine run deterministically.',
    practicalTakeawayBn: 'শরিয়াহ ক্যালকুলেটর ট্যাবে ফারায়েজের এই নির্ভুল ভগ্নাংশ পদ্ধতি সরাসরি ব্যবহার করে দেখুন।',
    readMinutes: 4,
  },
];
