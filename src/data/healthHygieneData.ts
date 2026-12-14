export type HealthPillar = 'quran-hadith' | 'hikmah-ayurveda' | 'homeopathy' | 'allopathy';

export interface HealthSourceRef {
  title: string;
  authorOrOrg: string;
}

export interface HealthArticle {
  id: string;
  pillar: HealthPillar;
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
  primaryText?: {
    labelUr: string;
    labelEn: string;
    arabic: string;
    translationUr: string;
    translationEn: string;
    translationBn: string;
  };
  keyPointsUr: string[];
  keyPointsEn: string[];
  keyPointsBn: string[];
  sources: HealthSourceRef[];
  cautionUr: string;
  cautionEn: string;
  cautionBn: string;
  readMinutes: number;
}

export interface DailyHygieneHabit {
  id: string;
  sunnahRefUr: string;
  sunnahRefEn: string;
  titleUr: string;
  titleEn: string;
  titleBn: string;
  medicalBenefitUr: string;
  medicalBenefitEn: string;
}

export const GLOBAL_HEALTH_CAUTION = {
  ur: {
    title: 'ضروری طبی خبرداری و علمی تحفہ (العاقل تکفیہ الاشارۃ)',
    body: 'صحت و حفظانِ صحت کا یہ پورا پورٹل قرآن و حدیث، حکمتِ یونانی و آیوروید، ہومیوپیتھی اور ایلوپیتھی کے مستند اصولوں کی روشنی میں آپ کی علمی آگاہی، حوصلہ افزائی اور احتیاط کے لیے ہماری طرف سے ایک خالص تحفہ ہے۔ یہ کسی ڈاکٹر کا متبادل یا طبی نسخہ نہیں ہے۔ خود سے کوئی تجربہ کرنے، جڑی بوٹی، ہومیوپیتھک دوا یا ایلوپیتھک میڈیسن استعمال کرنے سے پہلے مستند ڈاکٹر یا متعلقہ ماہر سے مشورہ ضرور کریں۔',
  },
  ar: {
    title: 'تنبيه طبي واجب وهدية معرفية (والعاقل تكفيه الإشارة)',
    body: 'هذه البوابة هدية معرفية تشجيعية في ضوء القرآن والسنة والطب النبوي والطب اليوناني والأيورفيدا والمعالجة المثلية والطب الحديث لرفع الوعي الصحي، وليست وصفة طبية أو بديلاً عن الطبيب. يُرجى عدم التجربة الذاتية واستشارة الطبيب المختص أو الخبير المؤهل قبل استخدام أي دواء أو عشب أو علاج.',
  },
  bn: {
    title: 'গুরুত্বপূর্ণ চিকিৎসা সতর্কবার্তা ও সচেতনতামূলক উপহার',
    body: 'কুরআন-হাদীস, হিকমত-আয়ুর্বেদ, হোমিওপ্যাথি ও আধুনিক অ্যালোপ্যাথিক বিজ্ঞানের আলোকে এই পোর্টালটি কেবল আপনার জ্ঞান, সচেতনতা ও উৎসাহের জন্য একটি উপহার—এটি কোনো চিকিৎসকের প্রেসক্রিপশন নয়। নিজে কোনো পরীক্ষা বা ওষুধ, ভেষজ, হোমিও কিংবা অ্যালোপ্যাথিক চিকিৎসা শুরু করার আগে অবশ্যই যোগ্য ডাক্তার বা বিশেষজ্ঞের পরামর্শ নিন।',
  },
  hi: {
    title: 'आवश्यक चिकित्सा चेतावनी व ज्ञानवर्धक उपहार',
    body: 'क़ुरआन-हदीस, हिकमत-आयुर्वेद, होम्योपैथी और आधुनिक एलोपैथी के सिद्धांतों पर आधारित यह पोर्टल केवल आपकी जानकारी और स्वास्थ्य जागरूकता के लिए है। यह कोई चिकित्सकीय नुस्खा नहीं है। किसी भी दवा, जड़ी-बूटी या उपचार को स्वयं आज़माने से पहले योग्य डॉक्टर या विशेषज्ञ से परामर्श अवश्य लें।',
  },
  tr: {
    title: 'Önemli Tıbbi Uyarı ve Bilgilendirme Notu',
    body: 'Kur’an ve Sünnet ışığında İslami hijyen, Hikmet/Ayurveda, Homeopati ve modern tıp ilkelerini sunan bu bölüm yalnızca bilgilendirme ve teşvik amaçlıdır; tıbbi reçete yerine geçmez. Kendi başınıza deneme yapmadan veya herhangi bir ilaç/bitki kullanmadan önce mutlaka yetkili bir doktora danışın.',
  },
  id: {
    title: 'Peringatan Medis Penting & Hadiah Edukasi Kesehatan',
    body: 'Portal ini disusun dalam cahaya Al-Qur’an, Hadis, Thibbun Nabawi, Hikmah/Ayurveda, Homeopati, dan kedokteran modern sebagai hadiah edukasi dan motivasi kesadaran hidup sehat—bukan resep dokter. Selalu konsultasikan dengan dokter atau tenaga ahli berkualifikasi sebelum mencoba pengobatan atau obat apa pun.',
  },
  en: {
    title: 'Important Medical Caution & Educational Wellness Gift',
    body: 'This Health & Hygiene portal—grounded in Quran, Hadith, Classical Hikmah/Ayurveda, Homeopathy, and Modern Allopathy—is offered strictly as an encouraging educational gift to promote awareness and healthy living. It is not a medical prescription. Never self-experiment; always consult a qualified physician or certified specialist before using any remedy, herb, potency, or medication.',
  },
};

export const HEALTH_ARTICLES: HealthArticle[] = [
  /* ==========================================================================
     1. QURAN, HADITH, SAHABA/SAHABIYAT & ISLAMIC HYGIENE (سب سے اول ترجیح)
     ========================================================================== */
  {
    id: 'qh-quran-foundations',
    pillar: 'quran-hadith',
    badgeUr: 'قرآنِ مجید و اصولِ صحت',
    badgeEn: 'Quranic Foundations',
    badgeBn: 'কুরআনিক স্বাস্থ্যনীতি',
    titleUr: 'قرآنِ کریم کے احکامِ طہارت، حلال و طیب غذا، اعتدال اور شفاء',
    titleAr: 'القرآن الكريم: أحكام الطهارة والغذاء الطيب والاعتدال والشفاء',
    titleEn: 'Quranic Commands on Purity, Wholesome Food (Tayyib), Moderation & Healing',
    titleBn: 'পবিত্রতা, হালাল-তাইয়্যিব খাদ্য, পরিমিতিবোধ ও আরোগ্য সম্পর্কে কুরআনের নির্দেশ',
    summaryUr:
      'صحت اور حفظانِ صحت انسان، حیوان اور ہر ذی روح کی ضرورت ہے۔ قرآنِ مجید نے طہارت، پاکیزہ رزق، کھانے پینے میں اعتدال اور خود کو ہلاکت سے بچانے کو باقاعدہ شرعی حکم قرار دیا ہے۔',
    summaryEn:
      'Every living being depends on hygiene and balance. The Quran elevates cleanliness, pure (Tayyib) nutrition, moderation in eating/drinking, and protecting life from harm into sacred obligations.',
    summaryBn:
      'প্রতিটি জীবের জন্যই পরিচ্ছন্নতা ও স্বাস্থ্যরক্ষা অপরিহার্য। কুরআনুল কারীম পবিত্রতা, পবিত্র-হালাল খাদ্য, পানাহারে পরিমিতিবোধ ও আত্মরক্ষা করাকে ফরয নির্দেশ হিসেবে ঘোষণা করেছে।',
    primaryText: {
      labelUr: 'قرآنی نصوص (الاعراف 7:31 · النحل 16:69 · البقرہ 2:195)',
      labelEn: 'Quranic Verses (Al-A’raf 7:31 · An-Nahl 16:69 · Al-Baqarah 2:195)',
      arabic:
        'يَا بَنِي آدَمَ خُذُوا زِينَتَكُمْ عِندَ كُلِّ مَسْجِدٍ وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا ۚ إِنَّهُ لَا يُحِبُّ الْمُسْرِفِينَ ﴿٣١﴾ ... يَخْرُجُ مِن بُطُونِهَا شَرَابٌ مُّخْتَلِفٌ أَلْوَانُهُ فِيهِ شِفَاءٌ لِّلنَّاسِ ﴿٦٩﴾ ... وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ ﴿١٩٥﴾',
      translationUr:
        'اور کھاؤ اور پیو اور حد سے تجاوز نہ کرو، بے شک اللہ حد سے بڑھنے والوں کو پسند نہیں فرماتا (الاعراف:31)۔ شہد کی مکھیوں کے پیٹ سے مختلف رنگوں کا مشروب نکلتا ہے جس میں لوگوں کے لیے شفاء ہے (النحل:69)۔ اور اپنے ہاتھوں خود کو ہلاکت میں نہ ڈالو (البقرہ:195)۔',
      translationEn:
        'Eat and drink, but do not be excessive; indeed, He likes not those who commit excess (7:31). From the bees emerges a drink of varying colors in which there is healing for people (16:69). And do not throw yourselves into destruction with your own hands (2:195).',
      translationBn:
        'খাও ও পান করো, কিন্তু অপচয় ও অতিভোজন করো না (৭:৩১)। মৌমাছির উদর থেকে নানা রঙের পানীয় (মধু) নির্গত হয়, যাতে মানুষের জন্য আরোগ্য রয়েছে (১৬:৬৯)। এবং নিজ হাতে নিজেদের ধ্বংসের মুখে ঠেলে দিও না (২:১৯৫)।',
    },
    keyPointsUr: [
      '«حَلَالًا طَيِّبًا» (البقرہ: 168): غذا صرف حلال ہی نہیں بلکہ «طیب» یعنی صاف، محفوظ، ملاوٹ سے پاک اور جسم کے لیے نافع ہونی چاہیے۔',
      '«وَلَا تُسْرِفُوا» (الاعراف: 31): جدید طب کے مطابق ذیابیطس، فشارِ خون اور موٹاپے کی بڑی وجہ اسرافِ طعام ہے، جس سے قرآن نے چودہ سو سال قبل منع فرمایا۔',
      '«وَاللَّهُ يُحِبُّ الْمُطَّهِّرِينَ» (التوبہ: 108): جسمانی، لباسی اور ماحول کی صفائی (طہارت) مومن کی بنیادی شناخت ہے۔',
      '«وَمَرِضْتُ فَهُوَ يَشْفِينِ» (الشعراء: 80): اصل شفاء اللہ کے ہاتھ میں ہے، مگر تدبیر و علاج اسباب کے درجے میں سنت و واجب احتیاط ہے۔',
    ],
    keyPointsEn: [
      'Halalan Tayyiban (2:168): Food must be lawful AND wholesome, uncontaminated, fresh, and nourishing.',
      'La Tusrifu (7:31): Quranic prohibition of overeating directly protects against metabolic syndrome, obesity, and cardiovascular strain.',
      'Taharah & Cleanliness (9:108): Ritual washing, clean garments, and environmental sanitation are divine commands.',
      'Seeking Healing with Tawakkul (26:80): Allah is the Ultimate Healer (Ash-Shafi), while taking lawful medical means is part of Prophetic wisdom.',
    ],
    keyPointsBn: [
      'হালাল ও তাইয়্যিব (২:১৬৮): খাদ্য কেবল হালাল নয়, বরং নির্ভেজাল, স্বাস্থ্যকর ও নিরাপদ হতে হবে।',
      'অতিভোজন নিষেধ (৭:৩১): পরিমিত আহার ডায়াবেটিস, উচ্চ রক্তচাপ ও স্থূলতা প্রতিরোধের মূল চাবিকাঠি।',
      'তাহারাত ও পরিচ্ছন্নতা (৯:১০৮): শরীর, পোশাক ও পরিবেশের পবিত্রতা ইসলামের অন্যতম মৌলিক বিধান।',
    ],
    sources: [
      { title: 'Al-Quran Al-Kareem (Surah Al-A’raf 7:31, An-Nahl 16:69, Al-Baqarah 2:168 & 195)', authorOrOrg: 'Divine Revelation' },
      { title: 'Tafsir Ma’ariful Quran & Zad al-Ma’ad fi Hadyi Khayr al-Ibad', authorOrOrg: 'Mufti Shafi Usmani / Imam Ibn al-Qayyim' },
    ],
    cautionUr:
      'خبرداری: قرآنِ کریم میں شہد میں شفاء کا ذکر برحق ہے، لیکن ایک سال سے کم عمر شیرخوار بچوں کو شہد ہرگز نہ دیں (بوٹولزم کا خطرہ) اور ذیابیطس (شوگر) کے مریض اپنے معالج کے مشورے کے بغیر شہد یا کھجور کی مقدار نہ بڑھائیں۔',
    cautionEn:
      'Caution: While honey is affirmed in the Quran as healing, never give honey to infants under 12 months (infant botulism risk), and diabetic patients should consult their doctor regarding safe intake.',
    cautionBn:
      'সতর্কতা: কুরআনে মধুতে আরোগ্যের কথা বলা হয়েছে, তবে ১ বছরের কম বয়সী শিশুকে মধু দেবেন না এবং ডায়াবেটিস রোগীরা চিকিৎসকের পরামর্শ ছাড়া মধু গ্রহণ করবেন না।',
    readMinutes: 5,
  },
  {
    id: 'qh-sahaba-sahabiyat',
    pillar: 'quran-hadith',
    badgeUr: 'صحابہ و صحابیات رضي الله عنهم',
    badgeEn: 'Sahaba & Sahabiyat Care',
    badgeBn: 'সাহাবা ও সাহাবিয়াতদের চিকিৎসা',
    titleUr: 'احادیثِ مبارکہ اور صحابہ و صحابیات رضي الله عنهم سے منقول علاج، تیمارداری اور طبی احتیاط',
    titleAr: 'الطب النبوي وما ورد عن الصحابة والصحابیات في التداوي والتمريض والوقاية',
    titleEn: 'Prophetic Medicine & Healing Practices Narrated from Sahaba and Sahabiyat (RA)',
    titleBn: 'নববী চিকিৎসা ও সাহাবা-সাহাবিয়াত (রা.) থেকে বর্ণিত চিকিৎসা ও সেবা',
    summaryUr:
      'صحاحِ ستہ اور کتبِ سیرت میں نبی اکرم ﷺ کے ارشادات کے ساتھ حضرت عائشہ، ام المنذر، رفیدہ اسلمیہ، ام عطیہ، سعد بن ابی وقاص اور ابو سعید خدری رضي الله عنهم سے منقول علاج اور نرسنگ کے شاندار واقعات محفوظ ہیں۔',
    summaryEn:
      'Sahih collections preserve authentic healing remedies and clinical nursing narrated through Aisha, Umm al-Mundhir, Rufaydah al-Aslamiyyah, Umm Atiyyah, Sa’d ibn Abi Waqqas, and Abu Sa’id al-Khudri (RA).',
    summaryBn:
      'সহীহ হাদীস গ্রন্থসমূহে হযরত আয়েশা, উম্মুল মুনযির, রুফায়দা আল-আসলামিয়া, উম্মে আতিয়্যাহ ও সা’দ ইবনে আবি ওয়াক্কাস (রা.)-এর চিকিৎসা ও সেবার উজ্জ্বল দৃষ্টান্ত সংরক্ষিত রয়েছে।',
    primaryText: {
      labelUr: 'صحیح بخاری (5678، 5417، 5684) و سنن ابی داؤد (3875)',
      labelEn: 'Sahih al-Bukhari (5678, 5417, 5684) & Sunan Abi Dawud (3875)',
      arabic:
        'مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً ﴿البخاري 5678﴾ ... التَّلْبِينَةُ مُجِمَّةٌ لِفُؤَادِ الْمَرِيضِ تَذْهَبُ بِبَعْضِ الْحُزْنِ ﴿البخاري 5417﴾ ... تَدَاوَوْا عِبَادَ اللَّهِ، وَادْعُوا الْحَارِثَ بْنَ كَلَدَةَ ﴿أبو داود 3875﴾',
      translationUr:
        'اللہ نے کوئی بیماری ایسی نہیں اتاری جس کی شفاء نازل نہ فرمائی ہو (بخاری 5678)۔ حضرت عائشہؓ فرماتی تھیں: تلبینہ (جَو کا دلیہ دودھ و شہد کے ساتھ) بیمار کے دل کو راحت دیتا اور غم کو کم کرتا ہے (بخاری 5417)۔ حضرت سعد بن ابی وقاصؓ کے مرضِ قلب پر حضور ﷺ نے ماہر طبیب حارث بن کلدہ کو بلانے کا حکم دیا (ابوداؤد 3875)۔',
      translationEn:
        'Allah has not sent down any disease without sending down its cure (Bukhari 5678). Aisha (RA) prepared Talbinah (barley broth) saying it soothes the patient’s heart and eases sorrow (Bukhari 5417). When Sa’d ibn Abi Waqqas (RA) fell ill with heart discomfort, the Prophet ﷺ instructed him to consult the skilled physician Al-Harith ibn Kaladah (Abu Dawud 3875).',
      translationBn:
        'আল্লাহ এমন কোনো রোগ নাযিল করেননি যার আরোগ্য নাযিল করেননি (বুখারী ৫৬৭৮)। হযরত আয়েশা (রা.) তালবীনা (যবের পায়েস) তৈরি করে বলতেন—এটি রোগীর হৃদয়কে প্রশান্ত করে (বুখারী ৫৪১৭)। হযরত সা’দ (রা.)-এর অসুস্থতায় নবীজী ﷺ দক্ষ চিকিৎসক হারিস ইবনে কালাদাকে দেখানোর নির্দেশ দেন (আবু দাউদ ৩৮৭৫)।',
    },
    keyPointsUr: [
      'حضرت رفیدہ اسلمیہؓ اور مسجدِ نبوی کا پہلا کلینک (خیمۂ رفیدہ): غزوۂ خندق میں حضرت سعد بن معاذؓ کے زخموں کا علاج و صفائی خیمۂ رفیدہ میں ہوا (الادب المفرد للبخاری) — جو اسلامی تاریخ میں باقاعدہ ہسپتال کی بنیاد ہے۔',
      'حضرت ام عطیہ، ربیع بنت معوذ اور ام سلیم رضي الله عنهن: غزوات میں زخمیوں کو صاف پانی پلانا، پٹی باندھنا اور مدینہ منورہ تک بحفاظت منتقل کرنا (صحیح بخاری 2882، 2883)۔',
      'حضرت عائشہ و ام المنذر رضي الله عنهما: نقاہت میں «تلبینہ» (جَو + دودھ/پانی) اور حضرت علیؓ کی نقاہت میں چقندر و جَو کا شوربہ (ابوداؤد 3856)۔',
      'حضرت ابوسعید خدریؓ (شہد سے شکم کی تکلیف کا علاج — بخاری 5684)، حضرت ام قیس بنت محصنؓ (قسطِ ہندی — بخاری 5692)، کلونجی / حبة السوداء (بخاری 5688) اور حجامہ (بخاری 5696)۔',
      'قرنطینہ و وبائی احتیاط — حضرت عبدالرحمٰن بن عوف و عمر فاروق رضي الله عنهما: طاعون زدہ علاقے میں داخل نہ ہونے اور وہاں سے باہر نہ نکلنے کا شرعی اصول (بخاری 5728)۔',
    ],
    keyPointsEn: [
      'Rufaydah al-Aslamiyyah (RA) & First Masjid Clinic: Treated Sa’d ibn Mu’adh (RA) in a dedicated clean medical tent inside Masjid al-Nabawi (Al-Adab al-Mufrad) — establishing organized nursing care.',
      'Umm Atiyyah, Ar-Rubayyi’ bint Mu’awwidh & Umm Sulaym (RA): Served as field medics hydrating patients, dressing wounds, and transporting the injured safely (Bukhari 2882–2883).',
      'Sa’d ibn Abi Waqqas (RA) & Qualified Physician Mandate: The Prophet ﷺ explicitly directed him to consult Al-Harith ibn Kaladah, proving Islam honors trained clinical expertise.',
      'Aisha & Umm al-Mundhir (RA): Talbinah (barley broth) for convalescence and emotional comfort, plus beet-and-barley soup for Ali (RA) during recovery (Abu Dawud 3856).',
      'Abdur Rahman ibn Awf & Umar (RA) — Quarantine: Enforced the Prophetic rule during the Plague of Emmaus not to enter or exit an outbreak zone (Bukhari 5728).',
    ],
    keyPointsBn: [
      'হযরত রুফায়দা আল-আসলামিয়া (রা.): মসজিদে নববীর প্রাঙ্গণে প্রথম স্বাস্থ্যসেবা তাঁবু স্থাপন করে আহত হযরত সা’দ ইবনে মুআয (রা.)-এর চিকিৎসা ও শুশ্রূষা করেন।',
      'হযরত উম্মে আতিয়্যাহ, রুবাইয়্যি বিনতে মুআওভিয ও উম্মে সুলাইম (রা.): পানি পান করানো, ক্ষত বাঁধা ও আহতদের নিরাপদে পৌঁছে দেওয়ার সেবামূলক কাজ করেছেন।',
      'হযরত সা’দ ইবনে আবি ওয়াক্কাস (রা.): অসুস্থতায় নবীজী ﷺ তাঁকে তৎকালীন দক্ষ চিকিৎসক হারিস ইবনে কালাদার পরামর্শ নিতে বলেন—যা যোগ্য ডাক্তার দেখানোর সুস্পষ্ট প্রমাণ।',
    ],
    sources: [
      { title: 'Sahih al-Bukhari — Kitab al-Tibb (Book of Medicine) & Kitab al-At’imah', authorOrOrg: 'Imam Muhammad ibn Ismail al-Bukhari' },
      { title: 'Al-Tibb al-Nabawi (Prophetic Medicine)', authorOrOrg: 'Imam Shams al-Din ibn Qayyim al-Jawziyyah' },
    ],
    cautionUr:
      'خبرداری: حضرت سعدؓ کی حدیث خود اس بات کی دلیل ہے کہ رسول اللہ ﷺ نے ماہر طبیب کو دکھانے کا حکم فرمایا۔ کلونجی، قسطِ ہندی یا حجامہ (Cupping) کو خود سے بغیر تشخیص آزمانے کے بجائے پہلے مستند ڈاکٹر سے مرض کی تشخیص کروائیں؛ خون پتلا کرنے والی دوا لینے والے یا انیمیا کے مریض بغیر طبی اجازت حجامہ نہ کروائیں، اور مسنون جراثیم سے پاک (Sterile Single-Use) آلات لازم ہیں۔',
    cautionEn:
      'Caution: The Prophet ﷺ Himself instructed Sa’d (RA) to consult a qualified physician. Always get a proper medical diagnosis before trying black seed, Qust, or cupping (Hijamah). People with anemia, bleeding disorders, or on blood thinners must consult a doctor first, and sterile single-use blades are mandatory.',
    cautionBn:
      'সতর্কতা: নবীজী ﷺ নিজেই যোগ্য চিকিৎসকের পরামর্শ নেওয়ার নির্দেশ দিয়েছেন। কালোজিরা, কুস্তে হিন্দি বা হিজামা (কাপিং) করার আগে রোগ নির্ণয় করুন; রক্তপাতজনিত সমস্যা বা রক্ত পাতলা করার ওষুধ খেলে ডাক্তারের অনুমতি ছাড়া হিজামা করবেন না।',
    readMinutes: 7,
  },
  {
    id: 'qh-islamic-hygiene',
    pillar: 'quran-hadith',
    badgeUr: 'اسلامی حفظانِ صحت و ماحول',
    badgeEn: 'Islamic Hygiene Protocol',
    badgeBn: 'ইসলামী স্বাস্থ্যবিধি',
    titleUr: 'روزمرہ اسلامی حفظانِ صحت: وضو، مسواک، برتن ڈھانپنا، ہاتھ دھونا اور پانی کا تحفظ',
    titleAr: 'الوقاية والنظافة اليومية في الإسلام: الوضوء والسواك وتغطية الإناء وحفظ المياه',
    titleEn: 'Daily Islamic Hygiene: Wudu, Miswak, Handwashing, Covering Vessels & Water Safety',
    titleBn: 'দৈনন্দিন ইসলামী স্বাস্থ্যবিধি: অযু, মিসওয়াক, হাত ধোয়া ও পাত্র ঢেকে রাখা',
    summaryUr:
      'اسلام نے حفظانِ صحت کے وہ اصول چودہ سو سال قبل عطا فرمائے جنہیں آج عالمی ادارۂ صحت (WHO) متعدی بیماریوں کی روک تھام کا سب سے مؤثر ذریعہ قرار دیتا ہے۔',
    summaryEn:
      'Fourteen centuries ago, Islam institutionalized the exact personal and environmental sanitation rules that modern public health recognizes as the primary defense against infectious disease.',
    summaryBn:
      'বিশ্ব স্বাস্থ্য সংস্থা (WHO) আজ সংক্রামক রোগ প্রতিরোধে যে নিয়মগুলোকে সর্বোত্তম বলে ঘোষণা করে, ইসলাম ১৪০০ বছর আগেই সেগুলোকে দৈনন্দিন আমল হিসেবে নির্ধারণ করেছে।',
    primaryText: {
      labelUr: 'صحیح مسلم (2012، 257) و جامع ترمذی (1846)',
      labelEn: 'Sahih Muslim (2012, 257) & Jami at-Tirmidhi (1846)',
      arabic:
        'غَطُّوا الْإِنَاءَ وَأَوْكُوا السِّقَاءَ ﴿مسلم 2012﴾ ... بَرَكَةُ الطَّعَامِ الْوُضُوءُ قَبْلَهُ وَالْوُضُوءُ بَعْدَهُ ﴿الترمذي 1846﴾ ... السِّوَاكُ مَطْهَرَةٌ لِلْفَمِ مَرْضَاةٌ لِلرَّبِّ ﴿البخاري﴾',
      translationUr:
        'برتن ڈھانپ دو اور مشکیزے کا منہ باندھ دو (مسلم)۔ کھانے کی برکت کھانے سے پہلے اور بعد میں ہاتھ دھونے میں ہے (ترمذی)۔ مسواک منہ کی پاکیزگی اور رب کی رضا کا باعث ہے (بخاری)۔',
      translationEn:
        'Cover the vessels and tie the waterskins (Muslim). The blessing of food lies in washing hands before it and after it (Tirmidhi). Miswak purifies the mouth and pleases the Lord (Bukhari).',
      translationBn:
        'খাদ্যপাত্র ঢেকে রাখো এবং পানির মশকের মুখ বেঁধে রাখো (মুসলিম)। খাবারের বরকত হলো খাওয়ার আগে ও পরে হাত ধোয়া (তিরমিযী)। মিসওয়াক মুখ পবিত্রকারী ও আল্লাহর সন্তুষ্টির মাধ্যম (বুখারী)।',
    },
    keyPointsUr: [
      'بیدار ہوتے ہی ہاتھ دھونا: بغیر ہاتھ دھوئے برتن میں ہاتھ ڈالنے کی ممانعت (صحیح بخاری 162) — جلدی و معدے کے جراثیم سے تحفظ۔',
      'پانی و راستوں کو آلودگی سے بچانا: ٹھہرے ہوئے پانی، سایہ دار جگہوں اور گزرگاہوں میں گندگی پھیلانے کی سخت ممانعت (صحیح مسلم 269، 281)۔',
      'مسواک اور دانتوں کی حفاظت: پیلو (Salvadora persica) میں قدرتی اینٹی بیکٹیریل اجزاء موجود ہیں جو مسوڑھوں کو محفوظ رکھتے ہیں۔',
      'کھانے پینے میں سانس نہ پھونکنا اور برتن سے منہ لگا کر نہ پینا: سانس کے ذریعے پھیلنے والے جراثیم (Droplet infection) سے تحفظ۔',
    ],
    keyPointsEn: [
      'Handwashing Upon Waking & Before Meals (Bukhari 162, Tirmidhi 1846): Prevents fecal-oral and dermal bacterial transmission.',
      'Protecting Water & Public Paths (Muslim 269, 281): Strictly forbids contaminating stagnant water, shaded resting areas, or walkways.',
      'Miswak (Salvadora persica): Natural fluoride, silica, and antimicrobial compounds protect gums and oral microbiome.',
      'No Breathing/Blowing Into Drink Vessels: Reduces droplet contamination and respiratory pathogen transfer.',
    ],
    keyPointsBn: [
      'ঘুম থেকে উঠে ও খাবারের আগে-পরে হাত ধোয়া: জীবাণু সংক্রমণ প্রতিরোধের শ্রেষ্ঠ প্রাকৃতিক উপায়।',
      'পানি ও চলাচলের পথ দূষণমুক্ত রাখা: ইসলাম জনস্বাস্থ্য রক্ষায় পরিবেশ দূষণকে সম্পূর্ণ নিষিদ্ধ করেছে।',
      'মিসওয়াক: এতে থাকা প্রাকৃতিক উপাদান দাঁত ও মাড়িকে ব্যাকটেরিয়ামুক্ত রাখে।',
    ],
    sources: [
      { title: 'Sahih Muslim — Kitab al-Ashribah & Kitab al-Taharah', authorOrOrg: 'Imam Muslim ibn al-Hajjaj' },
      { title: 'Water, Sanitation and Hygiene (WASH) Guidelines', authorOrOrg: 'World Health Organization (WHO)' },
    ],
    cautionUr:
      'خبرداری: اگر پانی کا ذریعہ آلودہ ہونے کا شبہ ہو یا وبائی مرض پھیلا ہو تو صرف روایتی طریقے پر اکتفا نہ کریں؛ پانی ابال کر یا فلٹر کر کے پئیں اور مسواک کے ساتھ باقاعدہ دانتوں کے ڈاکٹر (Dentist) سے معائنہ کروائیں۔',
    cautionEn:
      'Caution: If drinking water purity is uncertain, always boil or filter it appropriately, and combine daily Miswak use with regular professional dental checkups.',
    cautionBn:
      'সতর্কতা: পানির বিশুদ্ধতা নিয়ে সন্দেহ থাকলে অবশ্যই ফুটিয়ে বা ফিল্টার করে পান করুন এবং মিসওয়াকের পাশাপাশি নিয়মিত দন্ত চিকিৎসকের পরামর্শ নিন।',
    readMinutes: 5,
  },

  /* ==========================================================================
     2. HIKMAH (UNANI TIBB) & AYURVEDA (حکمتِ یونانی و آیورویدک)
     ========================================================================== */
  {
    id: 'ha-unani-hikmah',
    pillar: 'hikmah-ayurveda',
    badgeUr: 'حکمت و طبِ یونانی',
    badgeEn: 'Unani Tibb / Hikmah',
    badgeBn: 'ইউনানী হিকমত',
    titleUr: 'حکمتِ یونانی (Unani Tibb): مزاج، اسبابِ ستہ ضروریہ اور کلاسیکی طبی مآخذ',
    titleAr: 'الطب اليوناني والحكمة: نظرية الأمزجة والأسباب الستة الضرورية ومصادرها',
    titleEn: 'Unani Hikmah: Temperaments (Mizaj), Six Essentials of Health & Classical Sources',
    titleBn: 'ইউনানী হিকমত: মিযাজ, আসবাবে সিত্তাহ জরুরিয়া ও প্রামাণ্য গ্রন্থাবলি',
    summaryUr:
      'مسلمان اطباء مثلاً ابنِ سینا، الرازی اور برصغیر کے اکابر حکماء نے حفظانِ صحت کو علاج پر مقدم رکھا۔ ان کے نزدیک صحت کا دارو مدار «مزاجِ معتدل» اور «اسبابِ ستہ ضروریہ» کے توازن پر ہے۔',
    summaryEn:
      'Classical Muslim physicians—such as Ibn Sina and Al-Razi—placed prevention above cure, anchoring wellness in balanced temperament (Mizaj) and the Six Essential Factors of Life.',
    summaryBn:
      'ইবনে সিনা ও আল-রাযীর মতো মুসলিম হাকীমগণ চিকিৎসার চেয়ে স্বাস্থ্যরক্ষাকে অগ্রাধিকার দিয়েছেন এবং সুস্থতার ভিত্তি হিসেবে মিযাজ ও ছয়টি অপরিহার্য উপাদানকে চিহ্নিত করেছেন।',
    keyPointsUr: [
      'چہار مزاج (Four Temperaments): دموی (گرم تر)، بلغمی (سرد تر)، صفراوی (گرم خشک) اور سوداوی (سرد خشک) — غذا و موسم کی مطابقت۔',
      'اسبابِ ستہ ضروریہ (Six Essential Factors): (1) تازہ ہوا، (2) متوازن غذا و پانی، (3) حرکت و سکون، (4) نیند و بیداری، (5) اخراج و احتباس (نظامِ ہضم)، (6) نفسیاتی و جذباتی توازن۔',
      'غذا سے تدبیر (Ilaj bil-Ghiza): ہلکی ہاضم غذائیں، سونف، زیرہ، ادرک، انار، انجیر اور زیتون کا متوازن گھریلو استعمال۔',
      'اہم تاریخی مآخذ: القانون فی الطب (شیخ الرئیس ابنِ سیناؒ)، فردوس الحکمۃ (علی بن سہل طبری)، الحاوی (ابوبکر رازی)، طبِ اکبر و افادۂ کبیر۔',
    ],
    keyPointsEn: [
      'Four Temperaments (Mizaj): Sanguine (Damawi), Phlegmatic (Balghami), Bilious (Safrawi), and Melancholic (Sawdawi).',
      'Six Essential Lifestyle Factors (Asbab-e-Sitta Zarooriya): Clean air, balanced diet/drink, movement/rest, sleep/wake rhythm, regular bowel elimination, and calm mental states.',
      'Dietary Moderation (Ilaj bil-Ghiza): Prioritizing digestive comfort with gentle culinary spices (fennel, ginger, coriander) before strong compounds.',
      'Classical Works: Al-Qanun fi al-Tibb (Ibn Sina), Kitab al-Hawi (Al-Razi), Firdaws al-Hikmah (Al-Tabari), and Tibb-e-Akbar.',
    ],
    keyPointsBn: [
      'চারটি মিযাজ: দামভী, বালগামী, সাফরাভী ও সাওদাভী—ঋতু ও শারীরিক প্রকৃতি অনুযায়ী খাদ্য নির্বাচন।',
      'ছয়টি অপরিহার্য বিষয়: বিশুদ্ধ বাতাস, সুষম খাদ্য ও পানি, পরিশ্রম ও বিশ্রাম, পরিমিত ঘুম, বর্জ্য নিষ্কাশন এবং মানসিক প্রশান্তি।',
      'ক্লাসিক্যাল গ্রন্থ: আল-কানুন ফিত-তিব্ব (ইবনে সিনা), আল-হাভী (আল-রাযী) ও ফিরদাউসুল হিকমাহ।',
    ],
    sources: [
      { title: 'Al-Qanun fi al-Tibb (The Canon of Medicine)', authorOrOrg: 'Abu Ali al-Husayn ibn Sina' },
      { title: 'Ifada-e-Kabir & Tibb-e-Akbar', authorOrOrg: 'Hakim Kabiruddin / Hakim Akbar Arzani' },
    ],
    cautionUr:
      'سخت خبرداری: آج کل بازار میں غیر مستند اور لیبل کے بغیر ملنے والے "حکیمی سفوف، معجون، کشتے یا فوری طاقت کی گولیوں" میں اکثر خفیہ اسٹیرائڈز (Steroids) یا بھاری دھاتیں ملائی جاتی ہیں جو گردوں اور جگر کو ناکارہ کر سکتی ہیں۔ کبھی بھی خود سے کوئی نسخہ یا غیر مستند سفوف استعمال نہ کریں؛ صرف لائسنس یافتہ طبیب و ڈاکٹر کے مشورے سے رجوع کریں۔',
    cautionEn:
      'Strong Caution: Unregulated market powders, unlabeled pastes (Majoon), or metallic preparations (Kushtas) can contain hidden steroids or toxic heavy metals that harm kidneys and liver. Never self-medicate with unverified remedies; always consult a licensed doctor and qualified practitioner.',
    cautionBn:
      'কঠোর সতর্কতা: বাজারে প্রচলিত অনিবন্ধিত হালুয়া, মাজুন বা ভেষজ পাউডারে প্রায়ই লুকানো স্টেরয়েড বা ভারী ধাতু থাকে, যা কিডনি ও লিভারের মারাত্মক ক্ষতি করে। চিকিৎসকের পরামর্শ ছাড়া কোনো মিশ্রণ সেবন করবেন না।',
    readMinutes: 6,
  },
  {
    id: 'ha-ayurveda-principles',
    pillar: 'hikmah-ayurveda',
    badgeUr: 'آیورویدک نظامِ صحت',
    badgeEn: 'Ayurveda & Dinacharya',
    badgeBn: 'আয়ুর্বেদ স্বাস্থ্যতত্ত্ব',
    titleUr: 'آیوروید (Ayurveda): تِریدوشا (وات، پت، کف)، دِنَچَریا اور مستند مآخذ کا تعارف',
    titleAr: 'الأيورفيدا: نظام التريدوشا (فاتا وبيتا وكافا) والروتين اليومي وضوابط السلامة',
    titleEn: 'Ayurveda: Tridosha Balance (Vata, Pitta, Kapha), Daily Routine & Reference Sources',
    titleBn: 'আয়ুর্বেদ: ত্রিদোষ (বাত, পিত্ত, কফ), দিনচর্যা ও সতর্কতামূলক গাইড',
    summaryUr:
      'آیوروید جنوبی ایشیا کی قدیم روایتی طبی روایت ہے جس میں بیماری سے بچاؤ کے لیے روزمرہ معمولات (Dinacharya)، ہاضمے کی قوت (Agni) اور موسمی غذا (Ritucharya) پر زور دیا جاتا ہے۔',
    summaryEn:
      'Ayurveda is a traditional South Asian system emphasizing preventive daily routines (Dinacharya), digestive strength (Agni), and seasonal alignment alongside herbal awareness.',
    summaryBn:
      'আয়ুর্বেদ দক্ষিণ এশিয়ার প্রাচীন স্বাস্থ্যব্যবস্থা, যেখানে রোগ প্রতিরোধের জন্য দৈনন্দিন রুটিন (দিনচর্যা), পরিপাক শক্তি (অগ্নি) ও ঋতুভিত্তিক খাদ্যাভ্যাসের ওপর গুরুত্ব দেওয়া হয়।',
    keyPointsUr: [
      'تِریدوشا (Tridosha): وات (حرکت و اعصاب)، پت (حرارت و ہاضمہ)، کف (رطوبت و ڈھانچہ) کا توازن برقرار رکھنا۔',
      'دِنَچَریا (روزمرہ نظم): فجر سے قبل اٹھنا، زبان صاف کرنا (Tongue scraping)، نیم گرم پانی پینا، وقت پر تازہ پکا ہوا کھانا کھانا۔',
      'حلال شرعی اصول کی رعایت: کسی بھی آیورویدک دوا یا آرِشٹ/آسو (Arishta/Asava) میں الکوحل یا حرام اجزاء کی شمولیت ہو سکتی ہے، اس لیے مسلم مریض حلال تصدیق ضرور کریں۔',
      'بنیادی مآخذ: چرکا سنہتا (Charaka Samhita)، سشرتا سنہتا (Sushruta Samhita) اور Ministry of AYUSH / WHO Benchmarks۔',
    ],
    keyPointsEn: [
      'Tridosha Concept: Vata (nervous & movement balance), Pitta (metabolic heat), Kapha (structural fluid & immunity).',
      'Dinacharya (Daily Hygiene): Early waking, oral tongue cleaning, adequate warm hydration, and regular freshly cooked meals.',
      'Halal & Purity Check: Fermented Ayurvedic formulations (Asava/Arishta) often generate alcohol—Muslim patients must verify Halal non-alcoholic status.',
      'Primary Sources: Charaka Samhita, Sushruta Samhita, and WHO Benchmarks for Training in Ayurveda.',
    ],
    keyPointsBn: [
      'ত্রিদোষ ভারসাম্য: বাত (স্নায়ু ও গতি), পিত্ত (তাপ ও বিপাক) এবং কফ (শরীরের গঠন ও আর্দ্রতা)।',
      'দিনচর্যা: ভোরে ওঠা, জিহ্বা পরিষ্কার করা, হালকা গরম পানি পান ও টাটকা সুষম খাবার গ্রহণ।',
      'হালাল যাচাই: অনেক আসব/অরিষ্ট ওষুধে অ্যালকোহল বা নিষিদ্ধ উপাদান থাকতে পারে, তাই ব্যবহারের আগে অবশ্যই যাচাই জরুরি।',
    ],
    sources: [
      { title: 'Charaka Samhita & Sushruta Samhita (Classical Compendia)', authorOrOrg: 'Classical Ayurvedic Corpus' },
      { title: 'WHO Benchmarks for Training and Practice in Ayurveda', authorOrOrg: 'World Health Organization' },
    ],
    cautionUr:
      'خبرداری: آیورویدک بھسم (Bhasma) یا دھاتی مرکبات میں سیسہ (Lead)، پارہ (Mercury) یا آرسینک کی مقدار ہو سکتی ہے جو شدید زہریلی ثابت ہوتی ہے۔ نیز حاملہ خواتین، گردے یا جگر کے مریض بغیر مستند ڈاکٹر کے مشورے کے کوئی جڑی بوٹی یا سپلیمنٹ استعمال نہ کریں۔',
    cautionEn:
      'Caution: Certain traditional Bhasmas or uncertified supplements may contain toxic heavy metals (lead, mercury, arsenic) or trigger herb-drug interactions. Pregnant women and kidney/liver patients must consult a licensed medical doctor before taking any supplement.',
    cautionBn:
      'সতর্কতা: অনিবন্ধিত আয়ুর্বেদিক ভস্ম বা ধাতব মিশ্রণে সীসা, পারদ বা আর্সেনিক থাকতে পারে যা প্রাণঘাতী। গর্ভবতী মা এবং কিডনি/লিভারের রোগীরা ডাক্তারের পরামর্শ ছাড়া কোনো ভেষজ গ্রহণ করবেন না।',
    readMinutes: 5,
  },

  /* ==========================================================================
     3. HOMEOPATHY (ہومیوپیتھی علاج، اصول اور احتیاط)
     ========================================================================== */
  {
    id: 'hm-principles-sources',
    pillar: 'homeopathy',
    badgeUr: 'ہومیوپیتھی اصول و مآخذ',
    badgeEn: 'Homeopathy Foundations',
    badgeBn: 'হোমিওপ্যাথি নীতিমালা',
    titleUr: 'ہومیوپیتھی طریقہ علاج: اصولِ مشابہت، پوٹینٹائزیشن اور مستند کتب کا تعارف',
    titleAr: 'المعالجة المثلية (الهوميوباثي): المبادئ الأساسية والمراجع المعتمدة وضوابط الاستخدام',
    titleEn: 'Homeopathy Principles: Law of Similars, Potentization, Materia Medica & References',
    titleBn: 'হোমিওপ্যাথি চিকিৎসা: সাদৃশ্য নীতি, শক্তিকরণ ও প্রামাণ্য গ্রন্থ পরিচিতি',
    summaryUr:
      'ہومیوپیتھی اٹھارویں صدی کے آخر میں جرمن معالج ڈاکٹر سیموئل ہانیمن کا متعارف کردہ متبادل نظامِ علاج ہے جو علامات کی مشابہت، کم سے کم مقدار اور مریض کی مجموعی کیفیت (Constitutional picture) پر مبنی ہے۔',
    summaryEn:
      'Developed in the late 18th century by German physician Samuel Hahnemann, homeopathy centers on individualized symptom matching, ultra-high dilutions (potencies), and classical repertories.',
    summaryBn:
      'অষ্টাদশ শতাব্দীর শেষে জার্মান চিকিৎসক ডা. স্যামুয়েল হ্যানিম্যান প্রবর্তিত হোমিওপ্যাথি সাদৃশ্য নীতি, সূক্ষ্ম মাত্রা এবং রোগীর সামগ্রিক লক্ষণ বিশ্লেষণের ওপর প্রতিষ্ঠিত।',
    keyPointsUr: [
      'قانونِ مشابہت (Similia Similibus Curentur): یعنی جو مادہ صحت مند انسان میں مخصوص علامات پیدا کرے، وہ انتہائی لطیف (Diluted) شکل میں انہی علامات کے حامل مریض کے لیے منتخب کیا جاتا ہے۔',
      'انفرادی تشخیص (Individualization): ایک ہی مرض کے دو مریضوں کی ذہنی، موسمی اور جسمانی علامات مختلف ہونے پر الگ دوا تجویز کی جاتی ہے۔',
      'پوٹینسی (6C, 30C, 200C, 1M) اور مدر ٹنکچر (Q): مدر ٹنکچر براہِ راست پودوں کے الکوحلک عرق ہوتے ہیں جن کا بے احتیاط استعمال خطرناک ہو سکتا ہے، جبکہ پوٹینٹائزیشن میں بار بار تخفیف و ہلایا (Succussion) جاتا ہے۔',
      'اہم مآخذ: آرگنان آف میڈیسن (Organon of Medicine — ہانیمن)، بوریک میٹیریا میڈیکا (Boericke’s Materia Medica) اور کینٹ ریپرٹری (Kent’s Repertory)۔',
    ],
    keyPointsEn: [
      'Law of Similars (Similia Similibus Curentur): Substances matched closely to a patient’s full physical and mental symptom totality.',
      'Individualized Case-Taking: Two patients with the same clinical label may receive different remedies based on modalities and temperament.',
      'Potencies vs. Mother Tinctures (Q): Mother tinctures contain concentrated botanical extracts in alcohol and carry pharmacological toxicity risks if misused.',
      'Key Texts: Organon of Medicine (Hahnemann), Boericke’s Pocket Manual of Materia Medica, and Kent’s Repertory.',
    ],
    keyPointsBn: [
      'সাদৃশ্য নীতি (Similia Similibus Curentur): রোগীর সম্পূর্ণ শারীরিক ও মানসিক লক্ষণের সাথে সামঞ্জস্যপূর্ণ ওষুধ নির্বাচন।',
      'পটেন্সি ও মাদার টিংচার (Q): মাদার টিংচারে ঘন ভেষজ নির্যাস ও অ্যালকোহল থাকে, যা অসাবধানে ব্যবহার করলে ক্ষতি হতে পারে।',
      'প্রামাণ্য গ্রন্থ: অর্গানন অব মেডিসিন (হ্যানিম্যান), বোরিক মেটেরিয়া মেডিকা ও কেন্ট রেপার্টরি।',
    ],
    sources: [
      { title: 'Organon of Medicine (6th Edition)', authorOrOrg: 'Dr. Samuel Hahnemann' },
      { title: 'Pocket Manual of Homoeopathic Materia Medica & Repertory', authorOrOrg: 'Dr. William Boericke' },
    ],
    cautionUr:
      'لازمی خبرداری: ہومیوپیتھی کو کبھی بھی جان لیوا یا ایمرجنسی بیماریوں (مثلاً ہارٹ اٹیک، نمونیا، سیپسس، ٹائپ-1 ذیابیطس/انسولین، شدید انفیکشن، زہریلے کاٹنے یا سرجیکل ایمرجنسی) میں جدید ایلوپیتھک علاج کا متبادل نہ بنائیں۔ خود سے پوٹینسی (200C/1M) یا مدر ٹنکچر ہرگز نہ لیں؛ علاج میں تاخیر خطرناک ہو سکتی ہے۔',
    cautionEn:
      'Critical Caution: Never substitute homeopathy for emergency medical care, insulin in Type-1 diabetes, life-saving antibiotics in severe bacterial infections, cardiac emergencies, or surgery. Avoid self-prescribing potencies or mother tinctures—delayed medical diagnosis can be dangerous.',
    cautionBn:
      'জরুরি সতর্কতা: হার্ট অ্যাটাক, নিউমোনিয়া, টাইপ-১ ডায়াবেটিস (ইনসুলিন) বা গুরুতর সংক্রমণের মতো জরুরি অবস্থায় কখনোই অ্যালোপ্যাথিক চিকিৎসার পরিবর্তে হোমিওপ্যাথির ওপর নির্ভর করে সময় নষ্ট করবেন না। নিজে থেকে উচ্চ শক্তি বা মাদার টিংচার সেবন করবেন না।',
    readMinutes: 5,
  },
  {
    id: 'hm-safe-boundaries',
    pillar: 'homeopathy',
    badgeUr: 'ہومیوپیتھی احتیاط و حدود',
    badgeEn: 'Clinical Safety Boundaries',
    badgeBn: 'হোমিওপ্যাথি নিরাপত্তা ও সীমাবদ্ধতা',
    titleUr: 'ہومیوپیتھی کے استعمال میں شرعی، سائنسی اور طبی احتیاطی حدود',
    titleAr: 'الضوابط الطبية والشرعية في استخدام المعالجة المثلية ومعرفة حدودها',
    titleEn: 'Medical & Ethical Boundaries When Consulting Homeopathic Care',
    titleBn: 'হোমিওপ্যাথি চিকিৎসায় বৈজ্ঞানিক, শারঈ ও নিরাপত্তা সীমাবদ্ধতা',
    summaryUr:
      'عوام الناس میں اکثر "ہومیوپیتھی کا کوئی نقصان نہیں" کا غیر محتاط تصور پایا جاتا ہے، حالانکہ درست تشخیص کے بغیر بیماری کو طول دینا یا الکوحل/ٹنکچر کی غلط مقدار لینا بذاتِ خود بڑا نقصان بن سکتا ہے۔',
    summaryEn:
      'Assuming "zero side effects" can create false complacency. Delaying lab diagnostics or taking unverified alcohol-based tinctures alongside prescription drugs poses genuine clinical risks.',
    summaryBn:
      'অনেকে মনে করেন হোমিওপ্যাথির কোনো পার্শ্বপ্রতিক্রিয়া নেই; কিন্তু সঠিক পরীক্ষা-নিরীক্ষা ছাড়া রোগ পুষে রাখা বা অ্যালকোহলযুক্ত টিংচারের ভুল ব্যবহার ঝুঁকিপূর্ণ হতে পারে।',
    keyPointsUr: [
      'بیماری کی تشخیص پہلے: کسی بھی دائمی علامت (مثلاً مسلسل کھانسی، وزن گھٹنا، سینے کا درد، غیر معمولی خون آنا) کے لیے پہلے مستند ایم بی بی ایس ڈاکٹر سے لیب ٹیسٹ کروائیں۔',
      'مسلسل چلنے والی دوائیں بند نہ کریں: بلڈ پریشر، مرگی، تھائیرائیڈ یا دل کی دوائیں کبھی ازخود بند نہ کریں۔',
      'الکوحل بیس کا لحاظ: ہومیوپیتھک مدر ٹنکچرز اور ڈراپس میں عموماً ریکٹیفائیڈ اسپرٹ/الکوحل شامل ہوتا ہے، لہٰذا فقہی حکم اور بچوں میں حفاظت کے لیے ماہر معالج اور مفتی سے رہنمائی لیں۔',
      'میڈیکل شواہد: بین الاقوامی سائنسی جائزے (Cochrane / NHMRC / WHO Safety Guidelines) اس بات پر زور دیتے ہیں کہ شدید جسمانی امراض میں ثبوت پر مبنی (Evidence-based) علاج کو نظر انداز نہ کیا جائے۔',
    ],
    keyPointsEn: [
      'Diagnose First: Persistent cough, unexplained weight loss, chest pain, or bleeding require modern diagnostic imaging and lab testing first.',
      'Never Stop Prescribed Maintenance Drugs: Do not abruptly discontinue blood pressure, thyroid, cardiac, or anti-seizure medications.',
      'Alcohol Excipient Awareness: Liquid drops and mother tinctures frequently contain ethanol—check infant safety and scholarly Halal guidelines.',
      'Evidence-Based Caution: Major international health reviews advise never delaying proven standard-of-care therapy for serious conditions.',
    ],
    keyPointsBn: [
      'প্রথমে রোগ নির্ণয়: দীর্ঘস্থায়ী কাশি, ওজন কমে যাওয়া বা বুকের ব্যথার জন্য আগে আধুনিক ল্যাব পরীক্ষা করান।',
      'চলমান ওষুধ বন্ধ করবেন না: উচ্চ রক্তচাপ, হৃদরোগ বা থাইরয়েডের ওষুধ হঠাৎ বন্ধ করা বিপজ্জনক।',
      'অ্যালকোহল সতর্কতা: তরল ড্রপ ও মাদার টিংচারে ইথানল থাকতে পারে—শিশু ও শরয়ী বিধানের ক্ষেত্রে সতর্ক থাকুন।',
    ],
    sources: [
      { title: 'Safety Issues in the Preparation of Homeopathic Medicines', authorOrOrg: 'World Health Organization (WHO)' },
      { title: 'National Health & Medical Research Council (NHMRC) Evidence Review', authorOrOrg: 'Australian Government Health Authority' },
    ],
    cautionUr:
      'خبرداری: یہ معلومات صرف آپ کو صحیح اور غلط کے فرق سے آگاہ کرنے کے لیے ہیں۔ کسی بھی دوا کی خوراک، پوٹینسی یا علاج کے انتخاب کے لیے مستند ڈاکٹر سے مشورہ ناگزیر ہے۔',
    cautionEn:
      'Caution: This overview is solely to help you distinguish safe boundaries. Always consult a qualified medical physician before starting, stopping, or combining any treatment.',
    cautionBn:
      'সতর্কতা: এই তথ্য কেবল সঠিক ও ঝুঁকিপূর্ণ দিক সম্পর্কে সচেতন করার জন্য। যেকোনো চিকিৎসার আগে যোগ্য চিকিৎসকের পরামর্শ নিন।',
    readMinutes: 4,
  },

  /* ==========================================================================
     4. ALLOPATHY / MODERN EVIDENCE-BASED MEDICINE (ایلوپیتھی / جدید طبی سائنس)
     ========================================================================== */
  {
    id: 'al-preventive-diagnostics',
    pillar: 'allopathy',
    badgeUr: 'ایلوپیتھی و جدید طب',
    badgeEn: 'Modern Allopathy & Labs',
    badgeBn: 'আধুনিক অ্যালোপ্যাথি ও পরীক্ষা',
    titleUr: 'ایلوپیتھی (جدید طبی سائنس): تشخیص، ویکسینیشن، بنیادی ٹیسٹ اور ایمرجنسی علامات',
    titleAr: 'الطب الحديث (الألوباتي): الفحوصات الأساسية واللقاحات وعلامات الطوارئ الخطيرة',
    titleEn: 'Allopathy & Evidence-Based Medicine: Essential Screening, Hygiene & Emergency Red Flags',
    titleBn: 'অ্যালোপ্যাথি ও আধুনিক চিকিৎসা বিজ্ঞান: প্রতিরোধমূলক পরীক্ষা ও জরুরি সতর্ক সংকেত',
    summaryUr:
      'جدید ایلوپیتھک میڈیسن سائنسی تجربات، لیبارٹری تشخیص، سرجری اور ایمرجنسی میڈیکل سائنس پر قائم ہے جس نے کروڑوں جانوں کو متعدی امراض، زخموں اور پیچیدہ بیماریوں سے بچانے میں اہم کردار ادا کیا ہے۔',
    summaryEn:
      'Modern allopathic medicine rests on clinical trials, microbiology, targeted pharmacology, and emergency surgery—saving millions of lives through accurate diagnosis and rapid intervention.',
    summaryBn:
      'আধুনিক অ্যালোপ্যাথিক চিকিৎসাবিজ্ঞান ল্যাবরেটরি পরীক্ষা, অণুজীববিজ্ঞান, ক্লিনিক্যাল ট্রায়াল এবং জরুরি সার্জারির ওপর ভিত্তি করে গড়ে উঠেছে, যা লক্ষ লক্ষ প্রাণ বাঁচাতে ভূমিকা রাখছে।',
    keyPointsUr: [
      'بنیادی سالانہ طبی معائنہ (Preventive Screening): بلڈ پریشر (120/80 مثالی حد)، فاسٹنگ بلڈ شوگر و HbA1c، لپڈ پروفائل (کولیسٹرول)، سی بی سی (CBC خون کی کمی/انفیکشن) اور گردے جگر کے ٹیسٹ (KFT/LFT)۔',
      'جراثیم اور صفائی کا سائنس (Germ Theory): صابن سے ہاتھ دھونا، صاف پینے کا پانی، ویکسینیشن اور جراثیم سے پاک سرجیکل آلات متعدی امراض روکتے ہیں۔',
      'ایمرجنسی خطرے کی گھنٹیاں (فوراً ہسپتال جائیں): سینے میں دباؤ یا بائیں بازو/جبڑے تک درد، اچانک چہرہ ٹیڑھا ہونا یا زبان لڑکھڑانا (فالج)، سانس بند ہونا، شدید الرجی سوجن، یا تیز بخار مع بے ہوشی۔',
      'مستند مآخذ: عالمی ادارۂ صحت (WHO Model List of Essential Medicines)، ہیریسنز پرنسپلز آف انٹرنل میڈیسن، اور نیشنل ہیلتھ گائیڈلائنز۔',
    ],
    keyPointsEn: [
      'Routine Preventive Screening: Blood pressure check, Fasting Glucose & HbA1c, Lipid Profile, Complete Blood Count (CBC), and Kidney/Liver function tests under physician guidance.',
      'Microbiology & Sanitation: Clean water, handwashing with soap, sterile clinical tools, and evidence-based immunizations drastically reduce mortality.',
      'Emergency Red Flags (Go to ER Immediately): Crushing chest pain, sudden facial droop/arm weakness/slurred speech (stroke), severe shortness of breath, anaphylaxis, or altered consciousness.',
      'Core References: WHO Essential Medicines Guidelines, Harrison’s Principles of Internal Medicine, and peer-reviewed clinical guidelines.',
    ],
    keyPointsBn: [
      'নিয়মিত স্বাস্থ্য পরীক্ষা: রক্তচাপ, ডায়াবেটিস (HbA1c), লিপিড প্রোফাইল, সিবিসি ও কিডনি-লিভার পরীক্ষা চিকিৎসকের পরামর্শে করান।',
      'জরুরি সতর্ক সংকেত (তাৎক্ষণিক হাসপাতালে যান): বুকে তীব্র চাপ বা ব্যথা, হঠাৎ মুখ বেঁকে যাওয়া বা কথা জড়িয়ে যাওয়া (স্ট্রোক), তীব্র শ্বাসকষ্ট বা অজ্ঞান হয়ে যাওয়া।',
    ],
    sources: [
      { title: 'WHO Model List of Essential Medicines & Preventive Care Guidelines', authorOrOrg: 'World Health Organization' },
      { title: 'Harrison’s Principles of Internal Medicine (Reference Compendium)', authorOrOrg: 'McGraw Hill Medical' },
    ],
    cautionUr:
      'خبرداری: کوئی بھی لیب رپورٹ یا علامت خود انٹرنیٹ سے دیکھ کر دوا شروع نہ کریں۔ ایمرجنسی علامات میں گھریلو ٹوٹکوں کا انتظار کیے بغیر فوراً قریبی ہسپتال کے ایمرجنسی وارڈ سے رجوع کریں۔',
    cautionEn:
      'Caution: Never self-diagnose lab reports or start prescription drugs from online reading. In any medical emergency, seek immediate hospital ER care without delay.',
    cautionBn:
      'সতর্কতা: ইন্টারনেট দেখে নিজের রোগ নির্ণয় বা ওষুধ শুরু করবেন না। জরুরি উপসর্গ দেখা দিলে দেরি না করে দ্রুত নিকটস্থ হাসপাতালের জরুরি বিভাগে যান।',
    readMinutes: 6,
  },
  {
    id: 'al-medication-dangers',
    pillar: 'allopathy',
    badgeUr: 'ادویات کے نقصانات سے بچاؤ',
    badgeEn: 'Drug Safety & Stewardship',
    badgeBn: 'ওষুধ ব্যবহারের সতর্কতা',
    titleUr: 'اینٹی بایوٹک مزاحمت، درد کش گولیاں (NSAIDs) اور خود علاجی (Self-Medication) کے خطرات',
    titleAr: 'مخاطر التداوي الذاتي ومقاومة المضادات الحيوية وسوء استخدام المسكنات والستيرويدات',
    titleEn: 'Dangers of Self-Medication: Antibiotic Resistance, Painkiller Kidney Risk & Steroid Misuse',
    titleBn: 'নিজে থেকে ওষুধ খাওয়ার ঝুঁকি: অ্যান্টিবায়োটিক রেজিস্ট্যান্স ও ব্যথানাশকের ক্ষতি',
    summaryUr:
      'ایلوپیتھک دوائیں جتنی مؤثر ہیں، بغیر ڈاکٹر کے مشورے ان کا بے جا استعمال اتنا ہی خطرناک ہو سکتا ہے۔ دنیا بھر میں گردے فیل ہونے، معدے کے السر اور لاعلاج انفیکشن کی بڑی وجہ خود علاجی ہے۔',
    summaryEn:
      'Because modern allopathic drugs are biologically potent, unsupervised self-medication can cause kidney failure, gastric bleeding, steroid toxicity, and antibiotic-resistant superbugs.',
    summaryBn:
      'আধুনিক অ্যালোপ্যাথিক ওষুধ অত্যন্ত শক্তিশালী হওয়ায় ডাক্তারের পরামর্শ ছাড়া এগুলোর অপব্যবহার কিডনি বিকল, পেটের আলসার এবং অ্যান্টিবায়োটিক প্রতিরোধী জীবাণুর জন্ম দেয়।',
    keyPointsUr: [
      'اینٹی بایوٹکس (Antibiotics) کا غلط استعمال: عام نزلہ، زکام اور وائرل بخار میں اینٹی بایوٹک بے اثر ہے؛ بے جا کھانے یا کورس ادھورا چھوڑنے سے بیکٹیریا مضبوط (Superbugs) ہو جاتے ہیں اور آئندہ دوا اثر نہیں کرتی۔',
      'درد کش دوائیں (NSAIDs جیسے Ibuprofen / Diclofenac): ڈاکٹر کی اجازت کے بغیر روزانہ درد کی گولیاں کھانا گردوں کو شدید نقصان (Renal Injury) اور معدے میں خون رسنے (GI Bleeding) کا سبب بنتا ہے۔',
      'اسٹیرائڈز (Steroids): جلد گورا کرنے والی کریموں یا فوری آرام کے لیے غیر ضروری اسٹیرائڈ لینے سے شوگر، ہائی بلڈ پریشر، ہڈیوں کی کمزوری اور مدافعتی نظام تباہ ہوتا ہے۔',
      'دواؤں کا آپس میں ٹکراؤ (Drug Interactions): بیک وقت ایلوپیتھک دوا اور کوئی تیز جڑی بوٹی/سپلیمنٹ لینے سے زہریلا ردِ عمل یا خون پتلا ہو کر بلیڈنگ کا خطرہ بڑھ سکتا ہے۔',
    ],
    keyPointsEn: [
      'Antibiotic Resistance: Antibiotics do NOT treat viral colds or flu; misuse or incomplete courses breed resistant bacteria.',
      'NSAID Painkiller Risks: Chronic unsupervised use of Ibuprofen or Diclofenac can trigger acute kidney injury and stomach ulcers.',
      'Steroid Misuse: Unregulated steroid pills or creams elevate blood sugar/BP, thin bones, and suppress immunity.',
      'Drug–Herb Interactions: Combining prescription drugs (especially anticoagulants/diabetes meds) with herbs without informing your doctor can be hazardous.',
    ],
    keyPointsBn: [
      'অ্যান্টিবায়োটিক রেজিস্ট্যান্স: সাধারণ ভাইরাসজনিত সর্দি-জ্বরে অ্যান্টিবায়োটিক কাজ করে না; ডাক্তারের পরামর্শ ছাড়া খেলে ভবিষ্যতে জীবাণুর বিরুদ্ধে ওষুধ কাজ করা বন্ধ করে দেয়।',
      'ব্যথানাশক (NSAIDs): নিয়মিত পরামর্শহীন ব্যথানাশক ওষুধ কিডনি ও পাকস্থলীর মারাত্মক ক্ষতি করে।',
      'স্টেরয়েডের অপব্যবহার: বিনা পরামর্শে স্টেরয়েড গ্রহণ রক্তচাপ, ডায়াবেটিস ও হাড়ক্ষয়ের ঝুঁকি বহুগুণ বাড়িয়ে দেয়।',
    ],
    sources: [
      { title: 'WHO Global Action Plan on Antimicrobial Resistance (AMR)', authorOrOrg: 'World Health Organization' },
      { title: 'FDA & National Drug Safety Advisories on NSAIDs and Corticosteroids', authorOrOrg: 'Clinical Pharmacology Reference' },
    ],
    cautionUr:
      'انتہائی ضروری خبرداری: کسی میڈیکل اسٹور والے، دوست یا انٹرنیٹ کے کہنے پر کوئی اینٹی بایوٹک، درد کش گولی یا اسٹیرائڈ ہرگز نہ کھائیں۔ ہر دوا، اس کی مقدار اور مدت صرف مستند رجسٹرڈ ڈاکٹر ہی طے کر سکتا ہے۔',
    cautionEn:
      'Critical Caution: Never take antibiotics, strong painkillers, or steroids on advice from friends, unverified posts, or over-the-counter guesswork. Dosage and duration must be determined solely by a licensed physician.',
    cautionBn:
      'অতি জরুরি সতর্কতা: ফার্মেসি বা বন্ধুর কথায় কোনো অ্যান্টিবায়োটিক, ব্যথানাশক বা স্টেরয়েড সেবন করবেন না। প্রতিটি ওষুধের সঠিক মাত্রা একমাত্র নিবন্ধিত চিকিৎসকই নির্ধারণ করবেন।',
    readMinutes: 5,
  },
];

export const DAILY_HYGIENE_HABITS: DailyHygieneHabit[] = [
  {
    id: 'hab-hands',
    sunnahRefUr: 'جامع ترمذی 1846 · بخاری 162',
    sunnahRefEn: 'Tirmidhi 1846 · Bukhari 162',
    titleUr: 'بیدار ہونے، کھانے سے قبل/بعد اور بیت الخلاء کے بعد صابن و پانی سے ہاتھ دھونا',
    titleEn: 'Wash hands thoroughly upon waking, before & after meals, and after restroom use',
    titleBn: 'ঘুম থেকে উঠে, খাওয়ার আগে ও পরে এবং শৌচাগার শেষে হাত ধোয়া',
    medicalBenefitUr: 'جراثیم، پیٹ کے انفیکشن اور فلو کے پھیلاؤ کو 40–50٪ تک روکتا ہے۔',
    medicalBenefitEn: 'Reduces gastrointestinal and respiratory infections by up to 40–50%.',
  },
  {
    id: 'hab-miswak',
    sunnahRefUr: 'صحیح بخاری و مسلم',
    sunnahRefEn: 'Sahih Bukhari & Muslim',
    titleUr: 'مسواک اور روزانہ دو وقت دانتوں و زبان کی صفائی',
    titleEn: 'Daily Miswak and twice-daily brushing / oral care',
    titleBn: 'নিয়মিত মিসওয়াক ও দিনে দুইবার দাঁত ও মুখ পরিষ্কার রাখা',
    medicalBenefitUr: 'منہ کے بیکٹیریا، مسوڑھوں کی سوجن اور دل کی شریانوں کے خطرات کم کرتا ہے۔',
    medicalBenefitEn: 'Protects gums, reduces pathogenic oral bacteria, and supports vascular health.',
  },
  {
    id: 'hab-moderation',
    sunnahRefUr: 'الاعراف 7:31 · ترمذی 2380',
    sunnahRefEn: 'Quran 7:31 · Tirmidhi 2380',
    titleUr: 'معدے کے تین حصے: ایک تہائی غذا، ایک تہائی پانی، ایک تہائی سانس',
    titleEn: 'Prophetic moderation: 1/3 food, 1/3 water, 1/3 breathing space',
    titleBn: 'পরিমিত আহার: পাকস্থলীর এক-তৃতীয়াংশ খাবার, এক-তৃতীয়াংশ পানি ও এক-তৃতীয়াংশ খালি',
    medicalBenefitUr: 'تیزابیت، موٹاپے، انسولین مزاحمت اور سستی سے بچاتا ہے۔',
    medicalBenefitEn: 'Prevents acid reflux, post-meal fatigue, and metabolic overload.',
  },
  {
    id: 'hab-vessels',
    sunnahRefUr: 'صحیح مسلم 2012',
    sunnahRefEn: 'Sahih Muslim 2012',
    titleUr: 'کھانے پینے کے برتن ڈھانپ کر رکھنا اور صاف پانی استعمال کرنا',
    titleEn: 'Keep food and water vessels covered; drink clean filtered/boiled water',
    titleBn: 'খাবার ও পানির পাত্র ঢেকে রাখা এবং বিশুদ্ধ পানি পান করা',
    medicalBenefitUr: 'کیڑے مکوڑوں، گرد و غبار اور پانی سے پھیلنے والی بیماریوں سے تحفظ۔',
    medicalBenefitEn: 'Prevents contamination by insects, dust, and waterborne pathogens.',
  },
  {
    id: 'hab-sleep',
    sunnahRefUr: 'صحیح بخاری 568 (عشاء کے بعد جلد سونا)',
    sunnahRefEn: 'Bukhari 568 (Early sleep after Isha)',
    titleUr: 'عشاء کے بعد جلد آرام اور فجر کے وقت بیداری (7–8 گھنٹے معیاری نیند)',
    titleEn: 'Rest early after Isha and wake for Fajr (7–8 hours restorative sleep)',
    titleBn: 'এশার পর দ্রুত ঘুমানো এবং ফজরের সময় জেগে ওঠা (৭–৮ ঘণ্টা ঘুম)',
    medicalBenefitUr: 'حیاتیاتی گھڑی (Circadian Rhythm)، ہارمونز اور دماغی صفائی کو منظم کرتا ہے۔',
    medicalBenefitEn: 'Aligns circadian rhythm, cortisol balance, and brain glymphatic recovery.',
  },
  {
    id: 'hab-walk',
    sunnahRefUr: 'سنتِ نبوی ﷺ (تیز قدموں سے چلنا)',
    sunnahRefEn: 'Prophetic Habit (Brisk Walking)',
    titleUr: 'روزانہ کم از کم 30 منٹ چہل قدمی یا جسمانی حرکت',
    titleEn: 'At least 30 minutes of daily brisk walking or physical activity',
    titleBn: 'প্রতিদিন অন্তত ৩০ মিনিট হাঁটা বা শারীরিক ব্যায়াম করা',
    medicalBenefitUr: 'بلڈ پریشر، شوگر، جوڑوں کی لچک اور ذہنی تناؤ کو بہتر بناتا ہے۔',
    medicalBenefitEn: 'Improves blood pressure, insulin sensitivity, joint mobility, and mood.',
  },
  {
    id: 'hab-doctor',
    sunnahRefUr: 'ابوداؤد 3875 (حضرت سعدؓ و حارث بن کلدہ)',
    sunnahRefEn: 'Abu Dawud 3875 (Sa’d RA)',
    titleUr: 'بیماری یا دوا سے قبل مستند ڈاکٹر سے مشورہ (خود تجربے سے گریز)',
    titleEn: 'Consult a qualified physician before taking medicines or remedies',
    titleBn: 'অসুস্থতা বা ওষুধ গ্রহণের আগে যোগ্য চিকিৎসকের পরামর্শ নেওয়া',
    medicalBenefitUr: 'غلط دوا، گردے و جگر کے نقصان اور مرض کی پیچیدگی سے بچاتا ہے۔',
    medicalBenefitEn: 'Prevents misdiagnosis, organ toxicity, and dangerous drug interactions.',
  },
];
