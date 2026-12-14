export type LiteratureLang = 'ar' | 'ur' | 'en' | 'bn' | 'hi';

export type LiteratureCategory =
  | 'history-criticism'
  | 'poetry-sharh'
  | 'satire-humor'
  | 'novels';

export interface LiteratureChapter {
  id: string;
  titleUr: string;
  titleEn: string;
  primaryText: string;
  primaryDir: 'rtl' | 'ltr';
  glossaryOrNotes?: string;
  explanationUr: string;
  explanationEn: string;
  explanationBn?: string;
}

export interface LiteratureWork {
  id: string;
  lang: LiteratureLang;
  category: LiteratureCategory;
  authorUr: string;
  authorEn: string;
  eraOrTypeUr: string;
  eraOrTypeEn: string;
  titlePrimary: string;
  titleUr: string;
  titleEn: string;
  titleBn: string;
  summaryUr: string;
  summaryEn: string;
  summaryBn: string;
  externalSourceName?: string;
  externalUrl?: string;
  chapters: LiteratureChapter[];
  readMinutes: number;
}

export const LITERATURE_LANG_ORDER: {
  code: LiteratureLang;
  labelUr: string;
  labelEn: string;
  labelAr: string;
  labelBn: string;
}[] = [
  { code: 'ar', labelUr: '1. عربی ادب (اولین)', labelEn: '1. Arabic Literature (First)', labelAr: '1. الأدب العربي', labelBn: '১. আরবী সাহিত্য' },
  { code: 'ur', labelUr: '2. اردو ادب', labelEn: '2. Urdu Literature', labelAr: '2. الأدب الأردي', labelBn: '২. উর্দু সাহিত্য' },
  { code: 'en', labelUr: '3. انگریزی ادب', labelEn: '3. English Literature', labelAr: '3. الأدب الإنجليزي', labelBn: '৩. ইংরেজি সাহিত্য' },
  { code: 'bn', labelUr: '4. بنگلہ ساہتیہ', labelEn: '4. Bengali Literature', labelAr: '4. الأدب البنغالي', labelBn: '৪. বাংলা সাহিত্য' },
  { code: 'hi', labelUr: '5. ہندی ساہتیہ', labelEn: '5. Hindi Literature', labelAr: '5. الأدب الهندي', labelBn: '৫. হিন্দি সাহিত্য' },
];

export const LITERATURE_WORKS: LiteratureWork[] = [
  /* ==========================================================================
     ARABIC LITERATURE — FIRST PRIORITY (عربی ادب، تنقید، شاعری، طنز و مزاح، ناول)
     ========================================================================== */
  {
    id: 'lit-ar-history-criticism',
    lang: 'ar',
    category: 'history-criticism',
    authorUr: 'الجاحظؒ · ابنِ قتیبہؒ · عبدالقاہر جرجانیؒ · مولانا ابوالحسن علی ندویؒ',
    authorEn: 'Al-Jahiz · Ibn Qutaybah · Al-Jurjani · Abul Hasan Ali Nadwi',
    eraOrTypeUr: 'تاریخِ ادب و اصولِ نقد',
    eraOrTypeEn: 'Literary History & Criticism',
    titlePrimary: 'ما هو الأدب؟ تاريخ الأدب العربي وأصول النقد',
    titleUr: 'ادب کیا ہے؟ عربی ادب کی تاریخی حیثیت اور اصولِ تنقید',
    titleEn: 'What Is Literature? History of Arabic Adab & Classical Literary Criticism',
    titleBn: 'সাহিত্য কী? আরবী সাহিত্যের ইতিহাস ও সমালোচনার মূলনীতি',
    summaryUr:
      'لفظ «ادب» کا لغوی و تاریخی ارتقاء، جاہلی و اسلامی ادوار، عباسی عہد کا علمی عروج، اور عبدالقاہر جرجانیؒ کے «نظریۂ نظم» و تنقید کے بنیادی پیمانے۔',
    summaryEn:
      'Traces the evolution of the term Adab from pre-Islamic hospitality and ethics to Abbasid prose/criticism, Ibn Qutaybah’s objectivity, and Al-Jurjani’s Theory of Construction (Nazm).',
    summaryBn:
      '‘আদব’ শব্দের ঐতিহাসিক বিবর্তন, জাহেলী ও ইসলামী যুগ, আব্বাসীয় যুগের উৎকর্ষ এবং আল-জুরজানীর সাহিত্য সমালোচনা তত্ত্বের বিশদ আলোচনা।',
    externalSourceName: 'Hindawi Foundation (Classical Arabic Library)',
    externalUrl: 'https://www.hindawi.org/books/categories/literature/',
    readMinutes: 8,
    chapters: [
      {
        id: 'ar-crit-1',
        titleUr: 'فصل اول: ادب کی تعریف اور عربی ادب کے پانچ تاریخی ادوار',
        titleEn: 'Chapter 1: Definition of Adab & Five Historical Eras of Arabic Literature',
        primaryDir: 'rtl',
        primaryText:
          'الأَدَبُ فِي أَصْلِ اللُّغَةِ: الدُّعَاءُ إِلَى الطَّعَامِ (المَأْدُبَة)، ثُمَّ اتَّسَعَ لِيَشْمَلَ تَهْذِيبَ النَّفْسِ وَحُسْنَ الْخُلُقِ، ثُمَّ سُمِّيَ بِهِ جَمِيلُ الشِّعْرِ وَالنَّثْرِ الْبَلِيغِ.\n\nعُصُورُ الأَدَبِ الْعَرَبِيِّ خَمْسَةٌ:\n1. الْعَصْرُ الْجَاهِلِيُّ (المُعَلَّقَاتُ وَالْخَطَابَةُ)\n2. عَصْرُ صَدْرِ الإِسْلَامِ (الْقُرْآنُ ذِرْوَةُ الْبَلَاغَةِ، وَخُطَبُ النَّبِيِّ ﷺ وَالصَّحَابَةِ)\n3. الْعَصْرُ الأُمَوِيُّ (الْغَزَلُ، النَّقَائِضُ، وَنَشْأَةُ الرَّسَائِلِ الدِّيوَانِيَّةِ)\n4. الْعَصْرُ الْعَبَّاسِيُّ (الْعَصْرُ الذَّهَبِيُّ: الْجَاحِظُ، الْمُتَنَبِّي، الْحَرِيرِيُّ)\n5. الْعَصْرُ الْحَدِيثُ (النَّهْضَةُ، الرَّافِعِيُّ، النَّدْوِيُّ، شَوْقِي)',
        glossaryOrNotes:
          'مَأْدُبَة: ضیافت و دعوت · تَهْذِيب: شائستگی و تربیت · بَلَاغَة: فصاحت و تاثیرِ کلام',
        explanationUr:
          'لفظ «ادب» ابتدا میں دعوت اور اخلاقی شائستگی کے معنی میں بولا جاتا تھا؛ بعد ازاں اس بہترین نثر و نظم کو ادب کہا جانے لگا جو انسان کے ذوق کو سنوارے اور سچائی کو مؤثر اسلوب میں پیش کرے۔ قرآنِ مجید نے عربی زبان و ادب کو ایک ابدی معیار عطا کیا اور عباسی دور میں الجاحظ کی «البیان والتبیین» اور مولانا ابوالحسن علی ندویؒ کی «مختارات من ادب العرب» جیسے شاہکار وجود میں آئے۔',
        explanationEn:
          'Originally meaning an honorable banquet (Ma’dubah) and moral refinement, Adab grew to signify elevated poetry and eloquent prose. Across five historical eras—Pre-Islamic, Early Islamic (crowned by the Quran’s inimitability), Umayyad, Abbasid Golden Age, and the Modern Renaissance—Arabic Adab unified moral purpose with artistic beauty.',
        explanationBn:
          '‘আদব’ শব্দের আদি অর্থ ছিল অতিথি আপ্যায়ন ও নৈতিক শিষ্টাচার; পরবর্তীতে তা উচ্চমানের গদ্য ও কবিতার নাম হয়ে ওঠে। পাঁচটি ঐতিহাসিক যুগের মধ্য দিয়ে আরবী সাহিত্য বিশ্বসাহিত্যে শীর্ষস্থান দখল করে।',
      },
      {
        id: 'ar-crit-2',
        titleUr: 'فصل دوم: عربی اصولِ تنقید (البیان، نقدِ شعر و نظریۂ نظم)',
        titleEn: 'Chapter 2: Principles of Arabic Literary Criticism (Al-Jahiz to Al-Jurjani)',
        primaryDir: 'rtl',
        primaryText:
          'قَالَ ابْنُ قُتَيْبَةَ فِي «الشِّعْرِ وَالشُّعَرَاءِ»: لَمْ يَقْصُرِ اللَّهُ الْعِلْمَ وَالشِّعْرَ وَالْبَلَاغَةَ عَلَى زَمَنٍ دُونَ زَمَنٍ... بَلْ جَعَلَ ذٰلِكَ مُشْتَرَكًا مَقْسُومًا بَيْنَ عِبَادِهِ.\n\nوَقَرَّرَ عَبْدُ الْقَاهِرِ الْجُرْجَانِيُّ أَنَّ الْفَصَاحَةَ لَا تَكْمُنُ فِي اللَّفْظَةِ الْمُفْرَدَةِ وَلَا فِي الْمَعْنَى الْمُجَرَّدِ، بَلْ فِي «النَّظْمِ» — أَيْ تَرْتِيبِ الْكَلِمَاتِ وَرَبْطِهَا بَعْضِهَا بِبَعْضٍ عَلَى مُقْتَضَى عِلْمِ النَّحْوِ وَمَقَامِ الْحَالِ.',
        glossaryOrNotes:
          'النَّظْم: الفاظ و معانی کی نحوی و فنی ترتیب · مُقْتَضَى الْحَال: موقع محل کے مطابق کلام',
        explanationUr:
          'ادبی تنقید کا مطلب محض کیڑے نکالنا نہیں بلکہ کلام کی خوبیوں اور کمزوریوں کو فنی میزان پر پرکھنا ہے۔ امام ابنِ قتیبہؒ نے فرمایا کہ اچھا ادب کسی پرانے یا نئے زمانے تک محدود نہیں، بلکہ ہر اس کلام کو قبول کیا جائے گا جو معیار پر پورا اترے۔ امام عبدالقاہر جرجانیؒ نے ثابت کیا کہ جملے کا حسن اکیلے لفظ میں نہیں بلکہ «نظم» یعنی الفاظ کی باہمی نحوی و معنوی ترتیب میں ہوتا ہے۔',
        explanationEn:
          'Literary criticism (Naqd) evaluates artistic merit objectively rather than merely finding faults. Ibn Qutaybah famously rejected chronological bias (old vs. new), while Abd al-Qahir al-Jurjani established that eloquence lies in Nazm—the grammatical and semantic harmony among words in context.',
        explanationBn:
          'ইবনে কুতায়বা প্রাচীন ও আধুনিক পক্ষপাত দূর করে নিরপেক্ষ সমালোচনার ভিত্তি স্থাপন করেন এবং আল-জুরজানী ‘নযম’ তত্ত্বের মাধ্যমে প্রমাণ করেন শব্দের পারস্পরিক বিন্যাসেই সাহিত্যের সৌন্দর্য।',
      },
    ],
  },
  {
    id: 'lit-ar-poetry-sharh',
    lang: 'ar',
    category: 'poetry-sharh',
    authorUr: 'امام خلیل بن احمدؒ · امام بوصیریؒ · ابو الطیب متنبی',
    authorEn: 'Al-Khalil ibn Ahmad · Imam al-Busiri · Al-Mutanabbi',
    eraOrTypeUr: 'اصولِ شاعری و شروحات',
    eraOrTypeEn: 'Arabic Prosody & Annotated Poetry',
    titlePrimary: 'علم العروض وأشعار مختارة مع الشرح والتوضيح',
    titleUr: 'عربی اصولِ شاعری (علمِ عروض) اور منتخب اشعار مع مکمل حلِ لغات و تشریح',
    titleEn: 'Arabic Prosody (Ilm al-Arud) & Classic Poems with Word-by-Word Sharh',
    titleBn: 'আরবী ছন্দশাস্ত্র (ইলমুল আরূয) ও ব্যাখ্যাসহ নির্বাচিত কবিতা',
    summaryUr:
      'عربی شاعری کے 16 بحور کا آسان تعارف اور قصیدۂ بردہ و دیوانِ متنبی کے مشہور اشعار کا متن، مشکل الفاظ کے معانی اور سادہ تشریح تاکہ ہر طالب علم آسانی سے لطف اٹھا سکے۔',
    summaryEn:
      'Beginner-friendly guide to Al-Khalil’s 16 Arabic meters (Buhur) plus classic verses from Qasidah al-Burdah and Al-Mutanabbi with clear vocabulary notes and plain explanation.',
    summaryBn:
      'আল-খলীল (রহ.)-এর ১৬টি আরবী ছন্দ পরিচিতি এবং কাসীদায়ে বুরদাহ ও মুতানাব্বীর বিখ্যাত পঙ্‌ক্তিগুলোর শব্দার্থ ও সহজ ব্যাখ্যা।',
    externalSourceName: 'Aldiwan / Hindawi Poetry Archive',
    externalUrl: 'https://www.aldiwan.net/',
    readMinutes: 9,
    chapters: [
      {
        id: 'ar-poet-1',
        titleUr: 'فصل اول: اصولِ شاعری (علمِ عروض و بحور) کا آسان خلاصہ',
        titleEn: 'Chapter 1: Principles of Poetry — Al-Khalil’s Ilm al-Arud Simplified',
        primaryDir: 'rtl',
        primaryText:
          'أَسَّسَ الْخَلِيلُ بْنُ أَحْمَدَ الْفَرَاهِيدِيُّ «عِلْمَ الْعَرُوضِ» لِضَبْطِ أَوْزَانِ الشِّعْرِ الْعَرَبِيِّ، وَجَعَلَهَا فِي سِتَّةَ عَشَرَ بَحْرًا (مِنْ أَشْهَرِهَا: الطَّوِيلُ، الْكَامِلُ، الْبَسِيطُ، الْوَافِرُ، الرَّمَلُ، الْمُتَقَارِبُ).\n\nمِيزَانُ الشِّعْرِ يَقُومُ عَلَى الْحَرَكَاتِ وَالسَّكَنَاتِ (التَّفْعِيلَات: فَعُولُنْ، مَفَاعِيلُنْ، مُتَفَاعِلُنْ، فَاعِلَاتُنْ).',
        glossaryOrNotes:
          'بَحْر: شعر کا وزن و آہنگ · تَفْعِيلَة: وزن ناپنے کا سانچہ · قَافِيَة: شعر کے آخر کی ہم آواز کڑی',
        explanationUr:
          'جیسے موسیقی میں تال ہوتی ہے، ویسے ہی عربی و اردو شاعری میں وزن و بحر کو ناپنے کے علم کو «علمِ عروض» کہتے ہیں۔ امام خلیل بن احمد فراہیدیؒ نے تمام عربی شاعری کا جائزہ لے کر تفعیلات (فَعُولُنْ، مَفَاعِيلُنْ وغیرہ) کے ذریعے 16 بحریں وضع فرمائیں، جن میں سے بیشتر اردو اور فارسی شاعری میں بھی رائج ہیں۔',
        explanationEn:
          'Al-Khalil ibn Ahmad systematized Arabic poetic meter into 16 rhythmic patterns (Buhur) measured through mnemonic syllabic feet (Taf’ilat such as Fa’ulun and Mafa’ilun)—a prosodic framework later adopted into Persian and Urdu poetry as well.',
        explanationBn:
          'ইমাম খলীল ইবনে আহমদ (রহ.) আরবী কবিতার ছন্দ নির্ণয়ের জন্য ১৬টি ‘বাহর’ নির্ধারণ করেন, যা পরবর্তীতে ফারসি ও উর্দু কাব্যেও ব্যবহৃত হয়।',
      },
      {
        id: 'ar-poet-2',
        titleUr: 'فصل دوم: قصیدۂ بردہ (امام بوصیریؒ) اور متنبی کے اشعار مع تشریح',
        titleEn: 'Chapter 2: Qasidah al-Burdah & Al-Mutanabbi with Glossary & Sharh',
        primaryDir: 'rtl',
        primaryText:
          '1) أَمِنْ تَذَكُّرِ جِيرَانٍ بِذِي سَلَمِ ۞ مَزَجْتَ دَمْعًا جَرَى مِنْ مُقْلَةٍ بِدَمِ (البوصيري)\n\n2) أَعَزُّ مَكَانٍ فِي الدُّنَا سَرْجُ سَابِحٍ ۞ وَخَيْرُ جَلِيسٍ فِي الزَّمَانِ كِتَابُ (المتنبي)\n\n3) وَمَنْ يَكُ ذَا فَمٍ مُرٍّ مَرِيضٍ ۞ يَجِدْ مُرًّا بِهِ الْمَاءَ الزُّلَالَا (المتنبي)',
        glossaryOrNotes:
          'مُقْلَة: آنکھ کا ڈھیلا/چشم · سَرْجُ سَابِحٍ: تیز رفتار گھوڑے کی کاٹھی · خَيْرُ جَلِيسٍ: بہترین ہم نشین · الْمَاءُ الزُّلَال: میٹھا شفاف پانی',
        explanationUr:
          'تشریح (1): امام بوصیریؒ فرماتے ہیں: کیا وادیِ ذی سلم کے ہمسایوں (مدینہ منورہ کے احباب) کی یاد میں تم نے آنکھ سے بہنے والے آنسوؤں کو خون میں ملا دیا ہے؟ (شدید محبت و شوق کا استعارہ)۔\nتشریح (2): متنبی کہتا ہے: دنیا میں سب سے معزز مقام تیز رفتار گھوڑے کی پشت (ہمت و سفر) ہے، اور زمانے میں انسان کا سب سے بہترین ساتھی «کتاب» ہے (کیونکہ کتاب نہ دھوکہ دیتی ہے نہ اکتاتی ہے)۔\nتشریح (3): جس شخص کا اپنا منہ بیماری سے کڑوا ہو، اسے صاف اور میٹھا پانی بھی کڑوا لگتا ہے — یعنی تنقید کرنے والا اگر خود تعصب کا بیمار ہو تو اچھی بات میں بھی عیب نکالتا ہے۔',
        explanationEn:
          'Explanation (1): Imam al-Busiri opens his famed eulogy: “Is it from remembering neighbors at Dhi Salam that you mingled tears streaming from the eye with blood?”—expressing deep longing for Madinah.\nExplanation (2): Al-Mutanabbi declares: “The noblest seat in this world is the saddle of a swift steed, and the finest companion in all of time is a book.”\nExplanation (3): “Whoever has a bitter, sick mouth finds even pure sweet water bitter”—meaning a prejudiced critic cannot taste true beauty.',
        explanationBn:
          'ব্যাখ্যা (১): ইমাম বুসীরী (রহ.) মদীনা মুনাওয়ারার প্রতি গভীর ভালোবাসায় অশ্রুসিক্ত স্মৃতির কথা বলছেন। (২) মুতানাব্বী বলেন: পৃথিবীর শ্রেষ্ঠ আসন কর্মোদ্যমের বাহন, আর সর্বযুগের শ্রেষ্ঠ সঙ্গী হলো একটি উত্তম বই। (৩) অসুস্থ ব্যক্তির মুখ তিক্ত থাকলে মিষ্টি পানিও তার কাছে তিতা লাগে।',
      },
    ],
  },
  {
    id: 'lit-ar-satire-novels',
    lang: 'ar',
    category: 'satire-humor',
    authorUr: 'الجاحظؒ (البخلاء) · الحریریؒ (المقامات) · نوادرِ جُحا',
    authorEn: 'Al-Jahiz · Al-Hariri · Classical Arabic Nawadir',
    eraOrTypeUr: 'عربی طنز و مزاح و نوادر',
    eraOrTypeEn: 'Arabic Satire & Literary Wit',
    titlePrimary: 'الأدب الفكاهي والساخر: البخلاء للجاحظ ونوادر جُحا والمقامات',
    titleUr: 'عربی طنز و مزاح: الجاحظ کی «البخلاء» اور نوادرِ جُحا کی لطیف حکایات',
    titleEn: 'Arabic Satire & Wit: Al-Jahiz’s Book of Misers & Classical Anecdotes',
    titleBn: 'আরবী ব্যঙ্গ ও হাস্যরস: আল-জাহিযের আল-বুখালা ও জুহার গল্প',
    summaryUr:
      'عربی ادب میں طنز و مزاح صرف ہنسی مذاق نہیں بلکہ سماجی اصلاح اور انسانی کمزوریوں کی خوبصورت عکاسی ہے۔ الجاحظ اور جُحا کے منتخب لطیفے مع بامقصد تشریح۔',
    summaryEn:
      'Classical Arabic humor pairs sparkling language with gentle social critique—explored through Al-Jahiz’s portraits in Kitab al-Bukhala and timeless Juha parables.',
    summaryBn:
      'আরবী সাহিত্যে ব্যঙ্গ ও রসিকতা কেবল বিনোদন নয়, বরং সমাজ সংশোধনের শৈল্পিক মাধ্যম। আল-জাহিয ও জুহার নির্বাচিত কাহিনী ও শিক্ষা।',
    readMinutes: 6,
    chapters: [
      {
        id: 'ar-sat-1',
        titleUr: 'حکایات: الجاحظ کے کنجوس اور جُحا کا حکیمانہ جواب',
        titleEn: 'Anecdotes: Al-Jahiz’s Misers & Juha’s Wise Reply',
        primaryDir: 'rtl',
        primaryText:
          'حَكَى الْجَاحِظُ فِي «الْبُخَلَاءِ» أَنَّ بَخِيلًا كَانَ يَدْهَنُ وَجْهَهُ بِالشَّحْمِ إِذَا أَرَادَ السَّيْرَ فِي الشَّمْسِ، فَقِيلَ لَهُ: لِمَ تَفْعَلُ ذٰلِكَ؟ قَالَ: لِكَيْ لَا يَجِفَّ مَا بَقِيَ مِنْ دَسَمِ الطَّعَامِ!\n\nوَقِيلَ لِجُحَا: أَيْنَ وَسَطُ الْأَرْضِ؟ فَأَشَارَ إِلَى مَوْضِعِ رِجْلِهِ وَقَالَ: هُنَا! فَإِنْ لَمْ تُصَدِّقُونِي فَقِيسُوهَا بِأَنْفُسِكُمْ!',
        glossaryOrNotes: 'الْبُخَلَاء: کنجوس لوگ · الدَّسَم: چکنائی · فَقِيسُوهَا: خود ناپ کر دیکھ لو',
        explanationUr:
          'الجاحظ نے تیسری صدی ہجری میں معاشرے کے بخیلوں کی نفسیات کو طنز و مزاح کے پیرائے میں قلمبند کیا تاکہ بخل کی قباحت واضح ہو۔ اسی طرح جُحا (ملّا نصیر الدین) سے جب کسی نے مذاق میں پوچھا کہ زمین کا عین مرکز کہاں ہے تو اس نے اپنے پاؤں کی جگہ دکھا کر کہا «یہیں ہے، یقین نہ آئے تو خود ناپ لو!» — یہ حاضرجوابی بے مقصد سوالات کا نہایت دلچسپ جواب ہے۔',
        explanationEn:
          'Al-Jahiz satirized obsessive stinginess in 9th-century Basra so readers laugh while recognizing moral folly. Likewise, when asked jokingly where the exact center of the Earth lay, Juha pointed beneath his own sandal: “Right here—if you doubt me, measure it yourselves!”',
        explanationBn:
          'আল-জাহিয কৃপণতার মনস্তত্ত্বকে রসিকতার মাধ্যমে তুলে ধরেছেন। আর জুহা তাঁর তীক্ষ্ণ উপস্থিতবুদ্ধি দিয়ে অযৌক্তিক প্রশ্নের মজার অথচ গভীর জবাব দিয়েছেন।',
      },
    ],
  },
  {
    id: 'lit-ar-novels',
    lang: 'ar',
    category: 'novels',
    authorUr: 'ابنِ طفیلؒ · نجیب محفوظ · جرجی زیدان',
    authorEn: 'Ibn Tufayl · Naguib Mahfouz · Jurji Zaydan',
    eraOrTypeUr: 'عربی ناولز و کلاسیکی قصص',
    eraOrTypeEn: 'Arabic Novels & Philosophical Fiction',
    titlePrimary: 'الرواية العربية: حي بن يقظان لابن طفيل ورواد الرواية الحديثة',
    titleUr: 'عربی ناول: «حی بن یقظان» (پہلا فلسفیانہ ناول) اور نجیب محفوظ کے شاہکار',
    titleEn: 'Arabic Novels: Hayy ibn Yaqzan (Ibn Tufayl) & Pioneers of Modern Fiction',
    titleBn: 'আরবী উপন্যাস: ইবনে তুফাইলের হাই ইবনে ইয়াকযান ও আধুনিক উপন্যাসের ধারা',
    summaryUr:
      'بارہویں صدی عیسوی میں اندلس کے عالم ابنِ طفیل کا ناول «حی بن یقظان» (جو یورپ کے مشہور ناول رابنسن کروسو کی اصل بنیاد بنا) اور جدید عربی ناول نگاری کا جامع تعارف۔',
    summaryEn:
      'Explores Ibn Tufayl’s 12th-century philosophical island novel Hayy ibn Yaqzan—precursor to Robinson Crusoe—alongside Naguib Mahfouz and Jurji Zaydan’s historical fiction.',
    summaryBn:
      'দ্বাদশ শতাব্দীতে আন্দালুসিয়ার মনীষী ইবনে তুফাইলের বিখ্যাত দার্শনিক উপন্যাস ‘হাই ইবনে ইয়াকযান’ (যা রবিনসন ক্রুসোর অনুপ্রেরণা ছিল) এবং নাজীব মাহফুজের সৃষ্টিকর্মের পরিচয়।',
    externalSourceName: 'Hindawi Arabic Novels Collection',
    externalUrl: 'https://www.hindawi.org/books/categories/novels/',
    readMinutes: 7,
    chapters: [
      {
        id: 'ar-nov-1',
        titleUr: 'حی بن یقظان: ایک تنہا جزیرے سے معرفتِ الٰہی تک کا سفر',
        titleEn: 'Hayy ibn Yaqzan: From a Solitary Island to Rational & Spiritual Discovery',
        primaryDir: 'rtl',
        primaryText:
          'كَانَ «حَيُّ بْنُ يَقْظَانَ» طِفْلًا رَبَّتْهُ ظَبْيَةٌ فِي جَزِيرَةٍ خَالِيَةٍ مِنَ الْبَشَرِ. تَعَلَّمَ الصَّيْدَ وَالنَّارَ وَتَشْرِيحَ الْحَيَوَانِ بِالْعَقْلِ وَالتَّجْرِبَةِ، ثُمَّ تَأَمَّلَ فِي الْكَوَاكِبِ وَحَرَكَةِ الْأَفْلَاكِ حَتَّى أَدْرَكَ أَنَّ لِهٰذَا الْكَوْنِ خَالِقًا حَكِيمًا لَا يُشْبِهُ الْمَخْلُوقَاتِ.',
        glossaryOrNotes: 'ظَبْيَة: ہرنی · تَشْرِيح: اناٹومی/تجزیہ · الْأَفْلَاك: آسمان و مدار',
        explanationUr:
          'اندلس کے حکیم ابنِ طفیل (وفات 1185ء) کا یہ شہرۂ آفاق ناول ثابت کرتا ہے کہ خالص فطرت اور غور و فکر انسان کو خالقِ کائنات کے وجود اور سچائی تک پہنچا سکتے ہیں۔ صدیوں بعد اس کتاب کے لاطینی و انگریزی تراجم نے ڈینیئل ڈیفو کے مشہور ناول «رابنسن کروسو» کی راہ ہموار کی۔ جدید دور میں نجیب محفوظ نے «ثلاثیہ قاہرہ» اور جرجی زیدان نے اسلامی تاریخ پر درجنوں معروف ناول لکھے۔',
        explanationEn:
          'Written in 12th-century Andalusia, Ibn Tufayl’s Hayy ibn Yaqzan follows a child raised by a gazelle on a deserted island who discovers science, astronomy, and the Creator through observation alone. Later translated into Latin and English, it deeply influenced European island fiction. In modern times, Naguib Mahfouz (Cairo Trilogy) won the Nobel Prize and Jurji Zaydan popularized Islamic historical novels.',
        explanationBn:
          'আন্দালুসিয়ার দার্শনিক ইবনে তুফাইল রচিত ‘হাই ইবনে ইয়াকযান’ দেখায় যে বিশুদ্ধ প্রকৃতি ও চিন্তার মাধ্যমে মানুষ বিজ্ঞান ও স্রষ্টার পরিচয়ে পৌঁছাতে পারে। আধুনিক যুগে নাজীব মাহফুজ ও জুরজী যায়দান আরবী উপন্যাসকে বিশ্বদরবারে প্রতিষ্ঠিত করেন।',
      },
    ],
  },

  /* ==========================================================================
     URDU LITERATURE — SECOND PRIORITY (اردو ادب، تنقید، شاعری مع تشریح، طنز و ناول)
     ========================================================================== */
  {
    id: 'lit-ur-criticism-poetry',
    lang: 'ur',
    category: 'poetry-sharh',
    authorUr: 'مولانا حالیؒ · علامہ اقبالؒ · مرزا غالب · میر تقی میر',
    authorEn: 'Maulana Hali · Allama Iqbal · Mirza Ghalib · Mir Taqi Mir',
    eraOrTypeUr: 'اصولِ تنقید و شاعری مع شرح',
    eraOrTypeEn: 'Urdu Criticism & Annotated Classics',
    titlePrimary: 'مقدمۂ شعر و شاعری اور اقبالؒ، غالب و میر کے اشعار مع حلِ لغات و تشریح',
    titleUr: 'اردو تنقید، اصولِ شاعری (ردیف، قافیہ، تشبیہ) اور اقبالؒ و غالب کے اشعار مع تشریح',
    titleEn: 'Urdu Literary Criticism (Hali) & Master Verses by Iqbal, Ghalib & Mir with Sharh',
    titleBn: 'উর্দু সাহিত্য সমালোচনা এবং ইকবাল, গালিব ও মীরের কবিতা ও ব্যাখ্যা',
    summaryUr:
      'مولانا الطاف حسین حالیؒ کی «مقدمۂ شعر و شاعری» کے اصولِ سادگی و حقیقت، غزل و نظم کی پہچان، اور علامہ اقبالؒ، غالب اور میر کے منتخب اشعار کا آسان حلِ لغات و تشریح۔',
    summaryEn:
      'Covers Hali’s critical pillars (simplicity, sincerity, impact), Ghazal structure (Matla, Maqta, Radif, Qafiya), plus annotated couplets by Iqbal, Ghalib, and Mir.',
    summaryBn:
      'মাওলানা হালীর সমালোচনাতত্ত্ব, গযলের নিয়মাবলি (রদীফ-কাফিয়া) এবং আল্লামা ইকবাল, মির্জা গালিব ও মীর তাকী মীরের কবিতার সহজ ব্যাখ্যা।',
    externalSourceName: 'Rekhta Urdu Poetry & Books Library',
    externalUrl: 'https://www.rekhta.org/',
    readMinutes: 9,
    chapters: [
      {
        id: 'ur-poet-1',
        titleUr: 'فصل اول: ادب و تنقید (مولانا حالیؒ کے تین اصول) اور غزل کے بنیادی ارکان',
        titleEn: 'Chapter 1: Hali’s Three Principles & Structure of the Urdu Ghazal',
        primaryDir: 'rtl',
        primaryText:
          'مولانا حالیؒ نے «مقدمۂ شعر و شاعری» میں عمدہ شاعری کی تین بنیادی شرائط بیان فرمائیں:\n1. تخیل (تازہ اور بلند خیال)\n2. کائنات کا مطالعہ (فطرت اور انسانی جذبات کی سچی عکاسی)\n3. تفحصِ الفاظ (سادہ، بامحاورہ اور دلنشین الفاظ کا انتخاب)\n\nغزل کے بنیادی حصے:\n• مطلع: غزل کا پہلا شعر جس کے دونوں مصرعے ہم قافیہ و ہم ردیف ہوں۔\n• قافیہ: ردیف سے پہلے آنے والے ہم آواز الفاظ (جیسے: آتے، جاتے، گاتے)۔\n• ردیف: شعر کے آخر میں بار بار دہرایا جانے والا یکساں لفظ۔\n• مقطع: آخری شعر جس میں شاعر اپنا تخلص استعمال کرے۔',
        glossaryOrNotes: 'تَخَیُّل: قوتِ تصور · تَفَحُّصِ الفاظ: موزوں ترین لفظوں کی تلاش · تخلص: شاعر کا قلمی نام',
        explanationUr:
          'اردو ادب میں تنقید کی باقاعدہ بنیاد 1893ء میں مولانا حالیؒ کے مشہور «مقدمۂ شعر و شاعری» سے پڑی۔ انہوں نے مبالغہ آرائی کے بجائے سچائی، سادگی اور قوم کی اصلاح پر زور دیا۔ اردو شاعری کا لطف اٹھانے کے لیے مطلع، مقطع، ردیف اور قافیہ کی سمجھ قاری کے لیے بنیادی کلید کی حیثیت رکھتی ہے۔',
        explanationEn:
          'Maulana Hali founded systematic Urdu literary criticism in 1893, emphasizing natural imagination, observation of life, and clean diction over artificial exaggeration. Knowing Matla, Qafiya (rhyme), Radif (refrain), and Maqta unlocks how every Urdu Ghazal sings.',
        explanationBn:
          'মাওলানা হালী ১৮৯৩ সালে উর্দু সমালোচনার ভিত্তি স্থাপন করেন। গযলের মতলা, মাকতা, কাফিয়া ও রদীফ জানা থাকলে উর্দু কবিতা সহজে উপভোগ করা যায়।',
      },
      {
        id: 'ur-poet-2',
        titleUr: 'فصل دوم: علامہ اقبالؒ، مرزا غالب اور میر تقی میر کے اشعار مع تشریح',
        titleEn: 'Chapter 2: Selected Verses of Iqbal, Ghalib & Mir with Commentary',
        primaryDir: 'rtl',
        primaryText:
          '1) خودی کو کر بلند اتنا کہ ہر تقدیر سے پہلے\nخدا بندے سے خود پوچھے، بتا تیری رضا کیا ہے (علامہ اقبالؒ)\n\n2) ہزاروں خواہشیں ایسی کہ ہر خواہش پہ دم نکلے\nبہت نکلے مرے ارمان لیکن پھر بھی کم نکلے (مرزا غالب)\n\n3) سرہانے میر کے آہستہ بولو\nابھی ٹک روتے روتے سو گیا ہے (میر تقی میر)',
        glossaryOrNotes: 'خودی: خود شناسی و خودداری · دم نکلنا: جان پر بن آنا · ٹک: ذرا دیر / ابھی ابھی',
        explanationUr:
          'تشریح (1): اقبالؒ فرماتے ہیں کہ انسان اپنے کردار، یقین اور عمل کو اتنا مضبوط و بلند کر لے کہ کائنات کے فیصلے بھی اس کی ایمانی ہمت اور دعا کے موافق ہونے لگیں۔ (یہاں تکبر نہیں بلکہ عبدِ مومن کی عظمتِ عمل مراد ہے)۔\nتشریح (2): غالب انسانی فطرت کی بے قراری بیان کرتے ہیں کہ دل میں اتنی حسرتیں ہیں کہ ہر آرزو جان لیوا معلوم ہوتی ہے؛ زندگی میں بہت سی مرادیں پوری ہوئیں مگر انسانی دل کی پیاس کبھی پوری نہیں بھرتی۔\nتشریح (3): میر کا یہ سہلِ ممتنع (سادہ مگر گہرا) شعر غم اور سکون کے درمیان ایک لطیف تصویر کھینچتا ہے کہ دکھی انسان بڑی مشکل سے روتے روتے سویا ہے، اس کے سرہانے شور نہ کرو۔',
        explanationEn:
          'Explanation (1 - Iqbal): Elevate your moral selfhood and resolve through faith and discipline so strongly that destiny itself bends to your noble prayer and effort.\nExplanation (2 - Ghalib): Human longing is boundless—even after fulfilling many desires, the heart feels far more remained unfulfilled.\nExplanation (3 - Mir): In deceptively simple diction (“Sahl-e-Mumtana”), Mir paints fragile grief finding brief solace in sleep.',
        explanationBn:
          'ব্যাখ্যা (১ - ইকবাল): নিজের আত্মমর্যাদা, ঈমান ও কর্মশক্তিকে এতটা উন্নত করো যেন আল্লাহর ফয়সালাও তোমার সৎ ইচ্ছার অনুকূল হয়। (২ - গালিব): মানুষের আকাঙ্ক্ষা অফুরন্ত। (৩ - মীর): শোকার্ত মানুষের সান্ত্বনার ঘুম না ভাঙানোর কোমল আবেদন।',
      },
    ],
  },
  {
    id: 'lit-ur-satire',
    lang: 'ur',
    category: 'satire-humor',
    authorUr: 'اکبر الٰہ آبادی · پطرس بخاری · مشتاق احمد یوسفی',
    authorEn: 'Akbar Allahabadi · Pitras Bukhari · Mushtaq Ahmad Yusufi',
    eraOrTypeUr: 'اردو طنز و مزاح',
    eraOrTypeEn: 'Urdu Satire & Humor',
    titlePrimary: 'اردو ادب میں طنز و مزاح: اکبر، پطرس اور یوسفی کے منتخب شہکار',
    titleUr: 'اردو طنز و مزاح: پطرس کے مضامین، اکبر الٰہ آبادی کی ظرافت اور یوسفی کی شگفتہ بیانی',
    titleEn: 'Urdu Satire & Humor: Akbar Allahabadi, Pitras Bukhari & Mushtaq Ahmad Yusufi',
    titleBn: 'উর্দু ব্যঙ্গ ও হাস্যরস: আকবর, পিতরাস ও ইউসুফীর রচনা পরিচিতি',
    summaryUr:
      'اردو طنز و مزاح میں تہذیب، اصلاحِ معاشرہ اور شائستہ ظرافت کا حسین امتزاج ملتا ہے—اکبر کے طنزیہ اشعار سے پطرس کی خود پر ہنسنے کی ادا اور یوسفی کے نثری جملوں تک۔',
    summaryEn:
      'Explores civilized Urdu humor and reformist satire—from Akbar Allahabadi’s witty critiques of blind imitation to Pitras Bukhari’s essays and Mushtaq Yusufi’s sparkling prose.',
    summaryBn:
      'উর্দু ব্যঙ্গ সাহিত্যের মার্জিত ধারা—আকবর এলাহাবাদীর সমাজ-সচেতন কবিতা ও পিতরাস বুখারীর সরস প্রবন্ধ।',
    readMinutes: 5,
    chapters: [
      {
        id: 'ur-sat-1',
        titleUr: 'اکبر کا اصلاحی طنز اور پطرس بخاری کی ظریفانہ نثر',
        titleEn: 'Akbar’s Reformist Wit & Pitras Bukhari’s Gentle Humor',
        primaryDir: 'rtl',
        primaryText:
          '• نہ کتابوں سے نہ کالج کے نہ در سے نکلا\nحیرت اس بات پہ ہے علم کدھر سے نکلا (اکبر الٰہ آبادی)\n\n• ہم آہ بھی کرتے ہیں تو ہو جاتے ہیں بدنام\nوہ قتل بھی کرتے ہیں تو چرچا نہیں ہوتا (اکبر الٰہ آبادی)\n\nپطرس بخاری کے مضامین («لاہور کا جغرافیہ»، «مرید پور کا پیر»، «ہاسٹل میں پڑنا») خود اپنی ذات اور طالب علمی کی الجھنوں پر شائستہ ہنسی کا بہترین نمونہ ہیں۔',
        glossaryOrNotes: 'ظرافت: ہنسی مذاق کی لطیف ادا · چرچا: تذکرہ/شہرت · در: دروازہ/مدرسہ',
        explanationUr:
          'اکبر الٰہ آبادی نے اندھی مغربی تقلید اور کھوکھلی ڈگریوں پر گہرا مگر شائستہ طنز کیا، جبکہ پطرس بخاری نے کسی کی دل آزاری کیے بغیر روزمرہ زندگی (سائیکل، کتے، ہاسٹل، امتحانات) سے بے ساختہ مزاح پیدا کیا۔ مشتاق احمد یوسفی نے («چراغ تلے» اور «آبِ گم» میں) اردو زبان کے لطیف ترین محاوراتی مزاح کو عروج بخشا۔',
        explanationEn:
          'Akbar used sharp epigrams to defend cultural dignity against shallow imitation, whereas Pitras Bukhari mastered self-deprecating humor in his famous essays without ever hurting anyone. Mushtaq Ahmad Yusufi later elevated Urdu comic prose to timeless literary art.',
        explanationBn:
          'আকবর এলাহাবাদী অন্ধ অনুকরণের বিরুদ্ধে তীক্ষ্ণ অথচ মার্জিত ব্যঙ্গ করেছেন, আর পিতরাস বুখারী কারো মন না ভেঙে দৈনন্দিন জীবনের সাধারণ ঘটনা থেকে নির্মল হাস্যরস সৃষ্টি করেছেন।',
      },
    ],
  },
  {
    id: 'lit-ur-novels',
    lang: 'ur',
    category: 'novels',
    authorUr: 'ڈپٹی نذیر احمد · منشی پریم چند · عبدالحلیم شرر · قرۃ العین حیدر',
    authorEn: 'Deputy Nazir Ahmad · Premchand · Sharar · Qurratulain Hyder',
    eraOrTypeUr: 'اردو کے مشہور ناولز',
    eraOrTypeEn: 'Classic Urdu Novels',
    titlePrimary: 'تاریخِ اردو ناول: مرآۃ العروس، فردوسِ بریں، گؤدان اور آگ کا دریا',
    titleUr: 'اردو کے شہرۂ آفاق ناول اور ناول نگار: مرآۃ العروس سے آگ کا دریا تک',
    titleEn: 'Iconic Urdu Novels & Authors: From Mir’at-ul-Uroos to Godaan & Aag Ka Darya',
    titleBn: 'বিখ্যাত উর্দু উপন্যাস ও ঔপন্যাসিক: মিরআতুল উরুস থেকে আগ কা দরিয়া',
    summaryUr:
      'اردو کے پہلے ناول «مرآۃ العروس» (1869ء) اور «توبۃ النصوح» سے لے کر عبدالحلیم شرر کے تاریخی ناولوں، منشی پریم چند کے سماجی حقیقت پسندی اور قرۃ العین حیدر کے فکری ناولوں کا مطالعہ۔',
    summaryEn:
      'Survey and readable excerpts from Urdu’s founding novel Mir’at-ul-Uroos (1869), Sharar’s historical fiction Firdaus-e-Bareen, Premchand’s rural realism, and Aag Ka Darya.',
    summaryBn:
      'উর্দুর প্রথম উপন্যাস ‘মিরআতুল উরুস’ (১৮৬৯), শররের ঐতিহাসিক উপন্যাস ও মুন্সী প্রেমচাঁদের সমাজবাস্তবতাবাদী সাহিত্যের সংক্ষিপ্ত পাঠ।',
    externalSourceName: 'Rekhta Classics & Archive.org Urdu Books',
    externalUrl: 'https://www.rekhta.org/ebooks',
    readMinutes: 7,
    chapters: [
      {
        id: 'ur-nov-1',
        titleUr: 'فصل اول: ڈپٹی نذیر احمد (اصلاحی ناول) اور عبدالحلیم شرر (تاریخی ناول)',
        titleEn: 'Chapter 1: Reformist & Historical Pillars of the Urdu Novel',
        primaryDir: 'rtl',
        primaryText:
          'ڈپٹی نذیر احمد (1830–1912ء) اردو کے اولین ناول نگار ہیں۔ ان کا ناول «مرآۃ العروس» (اکبری و اصغری کا کردار) اور «توبۃ النصوح» گھریلو تربیت، کفایت شعاری اور دینی و اخلاقی اصلاح کا آئینہ ہیں۔\n\nعبدالحلیم شرر نے «فردوسِ بریں» میں تاریخی داستان اور سنسنی خیز پلاٹ کو یکجا کیا، جبکہ منشی پریم چند نے «گؤدان» اور «میدانِ عمل» میں دیہاتی کسان کی محنت و سادگی کو امر کر دیا۔',
        glossaryOrNotes: 'اصلاحی ناول: اخلاق و معاشرت سنوارنے والا قصہ · کفایت شعاری: میانہ روی',
        explanationUr:
          'ناول دراصل زندگی کی ایک مکمل نثری تصویر ہے۔ ڈپٹی نذیر احمد نے اردو کو پہلی بار حقیقی انسانی کرداروں (اکبری اور اصغری) سے متعارف کرایا جو محض دیو و پری کی کہانیاں نہیں بلکہ ہمارے گھروں کی جیتی جاگتی تصویریں تھیں۔ بعد ازاں مرزا ہادی رسوا، پریم چند، راجندر سنگھ بیدی اور قرۃ العین حیدر نے اردو ناول کو عالمی معیار تک پہنچایا۔',
        explanationEn:
          'Unlike fantastical Dastans, Deputy Nazir Ahmad introduced lifelike domestic characters (Akbari and Asghari) in 1869, teaching wisdom through realistic storytelling. Later, Premchand, Sharar, Ruswa, and Qurratulain Hyder expanded Urdu fiction into historical and philosophical epics.',
        explanationBn:
          'ডেপুটি নযীর আহমদ রূপকথার বদলে বাস্তব চরিত্র নিয়ে ১৮৬৯ সালে প্রথম উর্দু উপন্যাস রচনা করেন। এরপর প্রেমচাঁদ ও কুররাতুল আইন হায়দার উর্দু কথাসাহিত্যকে বিশ্বমানে নিয়ে যান।',
      },
    ],
  },

  /* ==========================================================================
     ENGLISH LITERATURE — THIRD PRIORITY (انگریزی ادب، تنقید، شاعری مع شرح، ناولز)
     ========================================================================== */
  {
    id: 'lit-en-poetry-criticism',
    lang: 'en',
    category: 'poetry-sharh',
    authorUr: 'ارسطو · ولیم شیکسپیئر · ولیم ورڈزورتھ · رابرٹ فراسٹ',
    authorEn: 'Aristotle · William Shakespeare · William Wordsworth · Robert Frost',
    eraOrTypeUr: 'انگریزی شاعری و تنقید مع تشریح',
    eraOrTypeEn: 'English Criticism & Annotated Poetry',
    titlePrimary: 'English Prosody, Criticism & Classic Poems with Plain Prose Explanation',
    titleUr: 'انگریزی اصولِ شاعری و تنقید، اور شیکسپیئر، ورڈزورتھ و فراسٹ کی نظمیں مع اردو و انگلش تشریح',
    titleEn: 'English Poetics, Sonnets & Classic Verses Explained Line by Line',
    titleBn: 'ইংরেজি কবিতা, ছন্দ ও সমালোচনা — বাংলা ও ইংরেজি ব্যাখ্যাসহ',
    summaryUr:
      'انگریزی شاعری کے وزن (Iambic Pentameter)، سانیٹ (14 سطری نظم) اور مشہور انگریزی اشعار کا آسان حلِ لغات اور اردو و انگریزی میں مفصل تشریح۔',
    summaryEn:
      'Breaks down Iambic Pentameter, Sonnet form, and Literary Criticism (Aristotle to T.S. Eliot) alongside Shakespeare, Wordsworth, and Robert Frost with accessible line-by-line commentary.',
    summaryBn:
      'ইংরেজি সনেট, ছন্দ (Iambic Pentameter) এবং শেক্সপিয়ার, ওয়ার্ডসওয়ার্থ ও রবার্ট ফ্রস্টের বিখ্যাত কবিতার সহজ সরল ব্যাখ্যা।',
    externalSourceName: 'Poetry Foundation & Project Gutenberg',
    externalUrl: 'https://www.gutenberg.org/',
    readMinutes: 8,
    chapters: [
      {
        id: 'en-poet-1',
        titleUr: 'فصل اول: انگریزی شاعری و تنقید کا طریقہ اور سانیٹ کی ساخت',
        titleEn: 'Chapter 1: English Poetics, Criticism & Annotated Classics',
        primaryDir: 'ltr',
        primaryText:
          '“Whose woods these are I think I know.\nHis house is in the village though;\nHe will not see me stopping here\nTo watch his woods fill up with snow...\n\nThe woods are lovely, dark and deep,\nBut I have promises to keep,\nAnd miles to go before I sleep,\nAnd miles to go before I sleep.”\n— Robert Frost (Stopping by Woods on a Snowy Evening)',
        glossaryOrNotes:
          'Woods: جنگل / বন · Promises to keep: زندگی کے فرائض و ذمہ داریاں · Iambic Meter: ہلکے اور بھاری ہجّے (da-DUM) کا تسلسل',
        explanationUr:
          'آسان تشریح (اردو): شاعر برف باری کی شام ایک پُرسکون جنگل کے کنارے رک کر قدرت کے حسن میں کھو جاتا ہے اور سوچتا ہے کہ کاش یہیں ٹھہر جاؤں۔ لیکن فوراً اسے اپنی ذمہ داریاں یاد آتی ہیں اور وہ کہتا ہے: «جنگل خوبصورت، گہرا اور پُراسرار ضرور ہے، مگر مجھ پر کئی وعدے اور فرائض عائد ہیں، اور مجھے سونے (یا موت کی ابدی نیند) سے پہلے ابھی میلوں کا سفر طے کرنا ہے۔» یہ نظم دنیا کی دلکشی کے مقابلے میں فرض شناسی کا لازوال پیغام ہے۔',
        explanationEn:
          'Plain Explanation: Drawn to the quiet beauty of snowy woods, the traveler pauses in peaceful temptation. Yet he reminds himself that life carries duties: beauty cannot excuse abandoning responsibility. Repeating “And miles to go before I sleep” underscores both daily obligations and life’s remaining journey.',
        explanationBn:
          'সরল ব্যাখ্যা: তুষারপাতের সন্ধ্যায় বনের নির্জন সৌন্দর্যে মুগ্ধ হয়েও কবি নিজেকে স্মরণ করিয়ে দেন—তাঁর ওপর অনেক দায়িত্ব ও প্রতিশ্রুতি রয়েছে এবং বিশ্রামের আগে তাঁকে অনেক দূর পথ চলতে হবে।',
      },
      {
        id: 'en-poet-2',
        titleUr: 'فصل دوم: شیکسپیئر (سانیٹ 116) اور انگریزی تنقید (ارسطو تا ایلیٹ)',
        titleEn: 'Chapter 2: Shakespeare’s Sonnet 116 & Key English Critics',
        primaryDir: 'ltr',
        primaryText:
          '“Let me not to the marriage of true minds\nAdmit impediments. Love is not love\nWhich alters when it alteration finds,\nOr bends with the remover to remove:\nO no! it is an ever-fixed mark\nThat looks on tempests and is never shaken.”\n— William Shakespeare (Sonnet 116)',
        glossaryOrNotes:
          'Impediments: رکاوٹیں · Ever-fixed mark: سمندری مینارِ نور (Lighthouse) · Tempests: طوفان',
        explanationUr:
          'آسان تشریح: شیکسپیئر کہتا ہے کہ سچے دلوں کے رشتے میں کوئی رکاوٹ حائل نہیں ہو سکتی۔ وہ محبت یا وفاداری حقیقی نہیں جو حالات یا وقت بدلنے کے ساتھ بدل جائے؛ بلکہ سچی وفا تو سمندر میں کھڑے مضبوط مینارِ نور (Lighthouse) کی مانند ہے جو تند طوفانوں کے سامنے بھی غیر متزلزل رہتی ہے۔ انگریزی تنقید میں ارسطو کی «شعریات (Poetics)» اور ٹی ایس ایلیٹ کے نظریۂ روایت کو بنیادی اہمیت حاصل ہے۔',
        explanationEn:
          'Explanation: True loyalty and sincere affection are not fragile moods that shift when circumstances change; Shakespeare compares steadfast fidelity to a lighthouse standing unshaken amid raging tempests. In criticism, Aristotle’s Poetics (Catharsis/Mimesis), Wordsworth’s Preface, and T.S. Eliot’s essay on Tradition form the core foundation.',
        explanationBn:
          'ব্যাখ্যা: সত্যিকারের ভালোবাসা ও আনুগত্য সময় বা পরিস্থিতির পরিবর্তনে বদলে যায় না; তা সমুদ্রের ঝড়ের মাঝেও অটল বাতিঘরের মতো স্থির থাকে।',
      },
    ],
  },
  {
    id: 'lit-en-satire-novels',
    lang: 'en',
    category: 'novels',
    authorUr: 'چارلس ڈکنز · جین آسٹن · جوناتھن سوئفٹ · جارج آرویل',
    authorEn: 'Charles Dickens · Jane Austen · Jonathan Swift · George Orwell',
    eraOrTypeUr: 'انگریزی ناولز و طنز و مزاح',
    eraOrTypeEn: 'English Novels & Classic Satire',
    titlePrimary: 'A Tale of Two Cities, Pride & Prejudice, Gulliver & Animal Farm',
    titleUr: 'انگریزی ناولز اور طنز و مزاح: ڈکنز، آسٹن، جوناتھن سوئفٹ اور جارج آرویل',
    titleEn: 'Great English Novels & Satires: Dickens, Austen, Swift & Orwell',
    titleBn: 'ইংরেজি ধ্রুপদী উপন্যাস ও ব্যঙ্গ: ডিকেন্স, অস্টেন, সুইফট ও অরওয়েল',
    summaryUr:
      'انگریزی ادب کے عظیم ناولوں («دو شہروں کی کہانی»، «تکبر اور تعصب») اور سوئفٹ و آرویل کے مشہور طنزیہ ناولوں («گلیورز ٹریولز»، «اینیمل فارم») کا اردو، انگریزی اور بنگلہ خلاصہ مع پیغام۔',
    summaryEn:
      'Readable synopsis & literary analysis of Charles Dickens’ A Tale of Two Cities, Jane Austen’s Pride and Prejudice, and Jonathan Swift / George Orwell’s social satires.',
    summaryBn:
      'চার্লস ডিকেন্স, জেন অস্টেন, জোনাথন সুইফট ও জর্জ অরওয়েলের বিশ্বখ্যাত উপন্যাস ও ব্যঙ্গরচনার সারসংক্ষেপ এবং সাহিত্যিক বিশ্লেষণ।',
    externalSourceName: 'Project Gutenberg (Free Public Domain E-Books)',
    externalUrl: 'https://www.gutenberg.org/ebooks/98',
    readMinutes: 7,
    chapters: [
      {
        id: 'en-nov-1',
        titleUr: 'ناول اور طنز: «دو شہروں کی کہانی» اور «گلیور کے اسفار» کا مغز',
        titleEn: 'Dickens’ Moral Contrast & Swift’s Mirror of Satire',
        primaryDir: 'ltr',
        primaryText:
          '“It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity...”\n— Opening lines of A Tale of Two Cities (Charles Dickens, 1859)',
        glossaryOrNotes:
          'Epoch: دور/زمانہ · Incredulity: بے یقینی · Satire: سماجی و سیاسی خامیوں پر ظریفانہ تنقید',
        explanationUr:
          'چارلس ڈکنز اپنے مشہور ناول کا آغاز اس تضاد سے کرتے ہیں کہ ایک ہی عہد میں کہیں علم و امید کی کرنیں تھیں اور کہیں ظلم و جہالت کا اندھیرا۔ یہ ناول لندن اور پیرس کے پس منظر میں قربانی، انصاف اور انسانی ہمدردی کی داستان سناتا ہے۔ جبکہ جوناتھن سوئفٹ نے «گلیورز ٹریولز» (Gulliver’s Travels) میں بونوں (Lilliput) اور دیوقامت انسانوں کے خیالی سفروں کے ذریعے حکمرانوں کے غرور اور بے معنی جنگوں پر زبردست طنز کیا ہے۔',
        explanationEn:
          'Dickens uses sweeping antithesis to portray an era torn between progress and cruelty, building toward themes of self-sacrifice and moral redemption. Meanwhile, Swift’s Gulliver’s Travels disguises biting political satire about human arrogance inside imaginative voyages—demonstrating how English novels combine storytelling with deep ethical critique.',
        explanationBn:
          'ডিকেন্স তাঁর উপন্যাসের শুরুতেই একটি যুগের আলো ও অন্ধকারের বৈপরীত্য তুলে ধরেছেন। অন্যদিকে সুইফট ‘গালিভার্স ট্রাভেলস’-এ কল্পকাহিনীর আড়ালে ক্ষমতার অহংকার ও অন্যায় যুদ্ধের বিরুদ্ধে তীব্র ব্যঙ্গ করেছেন।',
      },
    ],
  },

  /* ==========================================================================
     BENGALI & HINDI SAHITYA — FOURTH PRIORITY (بنگلہ و ہندی ساہتیہ)
     ========================================================================== */
  {
    id: 'lit-bn-sahitya',
    lang: 'bn',
    category: 'poetry-sharh',
    authorUr: 'قاضی نذر الاسلام · رابندر ناتھ ٹیگور · فرّخ احمد · سید مجتبیٰ علی',
    authorEn: 'Kazi Nazrul Islam · Rabindranath Tagore · Farrukh Ahmad · Syed Mujtaba Ali',
    eraOrTypeUr: 'بنگلہ ساہتیہ: شاعری، شرح، طنز و ناول',
    eraOrTypeEn: 'Bengali Poetry, Wit & Novels',
    titlePrimary: 'বাংলা সাহিত্য: নজরুল, রবীন্দ্রনাথ, ফররুখ আহমদ ও সৈয়দ মুজতবা আলী',
    titleUr: 'بنگلہ ساہتیہ: قاضی نذر الاسلام، ٹیگور، فرّخ احمد اور سید مجتبیٰ علی مع اردو و انگریزی تشریح',
    titleEn: 'Bengali Literature: Nazrul, Tagore, Farrukh Ahmad & Mujtaba Ali Explained',
    titleBn: 'বাংলা সাহিত্য: নজরুল, রবীন্দ্রনাথ, ফররুখ আহমদ ও সৈয়দ মুজতবা আলীর সৃষ্টিকর্ম',
    summaryUr:
      'بنگلہ ادب و شاعری کے روشن مینار: قاضی نذر الاسلام کی انقلابی و حمدیہ شاعری، ٹیگور کی گیتانجلی، فرّخ احمد کا «سات ساگرر ماجھی» اور سید مجتبیٰ علی کی شگفتہ مزاح نگاری۔',
    summaryEn:
      'Celebrates Bengali literature across poetry, spiritual lyricism, gentle satire, and classic fiction—including Nazrul Islam, Tagore, Farrukh Ahmad, and Syed Mujtaba Ali with Urdu/English explanations.',
    summaryBn:
      'কাজী নজরুল ইসলামের সাম্যবাদী ও হামদ-নাত, রবীন্দ্রনাথ ঠাকুরের গীতাঞ্জলি, ফররুখ আহমদের ‘সাত সাগরের মাঝি’ এবং সৈয়দ মুজতবা আলীর রম্যরচনার পরিচিতি।',
    externalSourceName: 'Bangla Sahitya & Rabindra Rachanabali Archive',
    externalUrl: 'https://www.ebanglalibrary.com/',
    readMinutes: 7,
    chapters: [
      {
        id: 'bn-poet-1',
        titleUr: 'فصل اول: قاضی نذر الاسلام و ٹیگور کے اشعار مع حلِ لغات و تشریح',
        titleEn: 'Chapter 1: Annotated Bengali Verses (Nazrul Islam & Tagore)',
        primaryDir: 'ltr',
        primaryText:
          '“গাহি সাম্যের গান—\nমানুষের চেয়ে বড় কিছু নাই, নহে কিছু মহীয়ান্‌।”\n(কাজী নজরুল ইসলাম — মানুষ)\n\n“চিত্ত যেথা ভয়শূন্য, উচ্চ যেথা শির,\nজ্ঞান যেথা মুক্ত...”\n(রবীন্দ্রনাথ ঠাকুর — গীতাঞ্জলি / নৈবেদ্য)',
        glossaryOrNotes:
          'সাম্য (Samya): مساوات و برابری · মহীয়ান্‌: عظیم تر · চিত্ত: دل و دماغ · ভয়শূন্য: نڈر و بے خوف',
        explanationUr:
          'تشریح (نذر الاسلام): شاعر مساواتِ انسانی کا نغمہ گاتے ہوئے فرماتا ہے کہ تخلیقی شرف میں انسان سے بڑھ کر کوئی عظمت نہیں؛ ذات پات اور اونچ نیچ کی دیواریں گرا کر سب انسانوں کو یکساں احترام ملنا چاہیے۔ (قاضی نذر الاسلام نے حمد، نعت اور رمضانی شاعری میں بھی «او من رمضانر اوئی روزر شیشے ایلو خوشیر عید» جیسی امر نظمیں لکھی ہیں)۔\nتشریح (ٹیگور): اس دعا میں شاعر ایک ایسے بیدار معاشرے کی تمنا کرتا ہے جہاں دل خوف سے آزاد ہو، سر عزت سے بلند ہو اور علم سب کے لیے کھلا و آزاد ہو۔ بنگلہ طنز و مزاح میں سید مجتبیٰ علی («دیشے بدیشے») اور ناول میں سید ولی اللہ («لال سالو») کا نام سرفہرست ہے۔',
        explanationEn:
          'Explanation: Kazi Nazrul Islam sings of human equality and dignity above caste or wealth barriers (and also gifted Bengali culture immortal Islamic Naats and Eid songs). Tagore’s Gitanjali verse prays for a society where “the mind is without fear and the head is held high, where knowledge is free.” In Bengali humor and fiction, Syed Mujtaba Ali’s travelogues and Syed Waliullah’s Lalsalu stand as classics.',
        explanationBn:
          'ব্যাখ্যা: কাজী নজরুল ইসলাম জাতপাত ভেঙে মানুষের সাম্য ও মর্যাদার জয়গান গেয়েছেন (এবং অসংখ্য ইসলামী গজল ও রমযানের গান রচনা করেছেন)। রবীন্দ্রনাথ ভীতিহীন ও মুক্ত জ্ঞানের সমাজের প্রার্থনা করেছেন। রম্যরচনায় সৈয়দ মুজতবা আলী এবং উপন্যাসে সৈয়দ ওয়ালীউল্লাহ্ (‘লালসালু’) চিরস্মরণীয়।',
      },
    ],
  },
  {
    id: 'lit-hi-sahitya',
    lang: 'hi',
    category: 'novels',
    authorUr: 'منشی پریم چند · کبیر داس · ہری ونش رائے بچن · ہری شنکر پرسائی',
    authorEn: 'Munshi Premchand · Kabir Das · Harivansh Rai Bachchan · Harishankar Parsai',
    eraOrTypeUr: 'ہندی ساہتیہ: دوہے، شرح، طنز و ناول',
    eraOrTypeEn: 'Hindi Literature, Poetry, Satire & Novels',
    titlePrimary: 'हिंदी साहित्य: कबीर के दोहे, प्रेमचंद का गोदान और परसाई का व्यंग्य',
    titleUr: 'ہندی ساہتیہ: کبیر کے دوہے مع تشریح، منشی پریم چند کے ناول (گؤدان) اور پرسائی کا طنز',
    titleEn: 'Hindi Sahitya: Kabir’s Couplets Explained, Premchand’s Godaan & Parsai’s Satire',
    titleBn: 'হিন্দি সাহিত্য: কবীরের দোহা, প্রেমচাঁদের গোদান ও পরসায়ীর ব্যঙ্গরচনা',
    summaryUr:
      'ہندی ساہتیہ کے بنیادی ابواب: کبیر داس کے اخلاقی دوہوں کا سادہ مفہوم، منشی پریم چند کا شہرۂ آفاق ناول «گؤدان» و «پنچ پرمیشور»، اور ہری شنکر پرسائی کی طنزیہ نگارشات۔',
    summaryEn:
      'Covers essential Hindi Sahitya across poetry (Kabir’s moral couplets with Urdu/English explanations), classic fiction (Premchand’s Godaan), and social satire (Harishankar Parsai).',
    summaryBn:
      'কবীর দাসের নৈতিক দোহা (সহজ ব্যাখ্যাসহ), মুন্সী প্রেমচাঁদের কালজয়ী উপন্যাস ‘গোদান’ এবং হরিশঙ্কর পরসায়ীর সমাজ-সমালোচনামূলক ব্যঙ্গরচনার পরিচিতি।',
    externalSourceName: 'Kavita Kosh & Hindi Samay Open Archive',
    externalUrl: 'https://kavitakosh.org/',
    readMinutes: 6,
    chapters: [
      {
        id: 'hi-sah-1',
        titleUr: 'فصل اول: کبیر کا دوہا مع بھاوارتھ اور پریم چند کا ناول «گؤدان»',
        titleEn: 'Chapter 1: Kabir’s Wisdom Couplet & Premchand’s Godaan',
        primaryDir: 'ltr',
        primaryText:
          '“पोथी पढ़ि पढ़ि जग मुआ, पंडित भया न कोय।\nढाई आखर प्रेम का, पढ़े सो पंडित होय॥”\n— संत कबीरदास\n\n“बड़ा हुआ तो क्या हुआ, जैसे पेड़ खजूर।\nपंथी को छाया नहीं, फल लागे अति दूर॥”',
        glossaryOrNotes:
          'पोथी (پوتھی): کتابیں · ढाई आखर: محبت و اخلاق کے ڈھائی حرف · पंथी: مسافر · खजूर: کھجور کا درخت',
        explanationUr:
          'بھاوارتھ / تشریح: (1) محض موٹی موٹی کتابیں رٹ لینے سے کوئی حقیقی عالم یا انسان دوست نہیں بنتا؛ اصل دانشمندی انسانوں سے محبت، اخلاق اور ہمدردی سیکھنے میں ہے۔ (2) کھجور کے درخت کی طرح صرف قد و مرتبہ بڑا ہونے سے کیا فائدہ، اگر مسافر کو اس کا سایہ نہ ملے اور پھل بھی دسترس سے دور ہو — یعنی بڑائی اور علم وہی معتبر ہے جو دوسروں کے کام آئے! منشی پریم چند نے ہندی اور اردو دونوں زبانوں میں «گؤدان» جیسے عظیم ناول لکھ کر دیہاتی مظلوموں کی آواز بلند کی اور ہری شنکر پرسائی نے ہندی طنز و مزاح کو نئی بلندی دی۔',
        explanationEn:
          'Explanation: (1) Merely memorizing stacks of books does not confer true wisdom—real learning shows in humility, love, and compassion. (2) What value is height like a towering palm tree if a weary traveler receives neither shade nor accessible fruit? Greatness is measured by usefulness to humanity. Likewise, Premchand’s Godaan stands as a cornerstone novel in both Hindi and Urdu, while Harishankar Parsai pioneered modern Hindi social satire.',
        explanationBn:
          'ব্যাখ্যা: (১) কেবল বই মুখস্থ করে কেউ প্রকৃত জ্ঞানী হয় না; প্রকৃত জ্ঞান প্রকাশ পায় ভালোবাসা, বিনয় ও মানবিকতায়। (২) খেজুর গাছের মতো কেবল বড় হলে কী লাভ, যদি পথিকের জন্য ছায়া না থাকে—প্রকৃত মহত্ত্ব পরোপকারে। মুন্সী প্রেমচাঁদের ‘গোদান’ হিন্দি ও উর্দু উভয় সাহিত্যের অমর সম্পদ।',
      },
    ],
  },
];
