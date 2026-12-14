export interface SurahMeta {
  number: number;
  arabic: string;
  urdu: string;
  english: string;
  revelation: 'Meccan' | 'Medinan';
  ayahs: number;
  startPage: number;
  juzStart: number;
  juzEnd: number;
  summaryUr: string;
  virtueUr?: string;
}

export const SURAH_LIST: SurahMeta[] = [
  {
    number: 1, arabic: 'الفاتحة', urdu: 'الفاتحہ (کھولنے والی)', english: 'Al-Fatihah',
    revelation: 'Meccan', ayahs: 7, startPage: 1, juzStart: 1, juzEnd: 1,
    summaryUr: 'قرآنِ مجید کی تمہیدی و جامع ترین سورت جس میں توحیدِ ربوبیت، رحمت، آخرت، عبادتِ خالص اور صراطِ مستقیم کی دعا کا خلاصہ بیان ہوا ہے۔',
    virtueUr: 'نبی کریم ﷺ نے اسے «أمّ القرآن» اور «السبع المثاني» قرار دیا؛ اس کے بغیر نماز مکمل نہیں ہوتی۔ (صحیح بخاری)',
  },
  {
    number: 2, arabic: 'البقرة', urdu: 'البقرہ (گائے)', english: 'Al-Baqarah',
    revelation: 'Medinan', ayahs: 286, startPage: 2, juzStart: 1, juzEnd: 3,
    summaryUr: 'قرآن کی سب سے طویل مدنی سورت جو ایمان، تقویٰ، بنی اسرائیل کی تاریخ، تحویلِ قبلہ، روزہ، حج، نکاح و طلاق اور مالی احکام (سود کی حرمت) پر مشتمل ہے۔',
    virtueUr: 'نبی کریم ﷺ نے فرمایا: جس گھر میں سورۃ البقرہ پڑھی جائے وہاں شیطان داخل نہیں ہوتا، اور اس میں قرآن کی عظیم ترین آیت «آیۃ الکرسی» ہے۔ (صحیح مسلم)',
  },
  {
    number: 3, arabic: 'آل عمران', urdu: 'آلِ عمران', english: 'Aal-e-Imran',
    revelation: 'Medinan', ayahs: 200, startPage: 50, juzStart: 3, juzEnd: 4,
    summaryUr: 'توحید، عیسائیت سے علمی مکالمہ (وفدِ نجران)، غزوۂ بدر و اُحد کے اسباق، استقامت، صبر اور اجتماعی وحدت کی تعلیم۔',
    virtueUr: 'قیامت کے دن سورۃ البقرہ اور آلِ عمران دو بادلوں کی طرح اپنے قاری کی شفاعت کریں گی۔ (صحیح مسلم)',
  },
  {
    number: 4, arabic: 'النساء', urdu: 'النساء (عورتیں)', english: 'An-Nisa',
    revelation: 'Medinan', ayahs: 176, startPage: 77, juzStart: 4, juzEnd: 6,
    summaryUr: 'عائلی نظام، یتیموں و خواتین کے حقوق، میراث کے مقررہ حصے، عدلِ اجتماعی اور منافقین کے کردار کا بیان۔',
  },
  {
    number: 5, arabic: 'المائدة', urdu: 'المائدہ (دسترخوان)', english: 'Al-Ma\'idah',
    revelation: 'Medinan', ayahs: 120, startPage: 106, juzStart: 6, juzEnd: 7,
    summaryUr: 'ایفائے عہد، حلال و حرام ذبائح، طہارت و وضو کے فرائض، قصاص، تکمیلِ دین کی آیت اور حضرت عیسیٰؑ کے حواریوں کا واقعہ۔',
  },
  {
    number: 6, arabic: 'الأنعام', urdu: 'الانعام (مویشی)', english: 'Al-An\'am',
    revelation: 'Meccan', ayahs: 165, startPage: 128, juzStart: 7, juzEnd: 8,
    summaryUr: 'توحیدِ خالص، شرک و جاہلی رسومات کی تردید، حضرت ابراہیمؑ کا مناظرہ اور حیات و ممات کی ربوبیت کے دلائل۔',
  },
  {
    number: 7, arabic: 'الأعراف', urdu: 'الاعراف (بلند مقامات)', english: 'Al-A\'raf',
    revelation: 'Meccan', ayahs: 206, startPage: 151, juzStart: 8, juzEnd: 9,
    summaryUr: 'آدم و ابلیس کا واقعہ، انبیائے کرام (نوح، ہود، صالح، لوط، شعیب و موسیٰ علیہم السلام) کی دعوت اور اصحابِ اعراف کا تذکرہ۔',
  },
  {
    number: 8, arabic: 'الأنفال', urdu: 'الانفال (اموالِ غنیمت)', english: 'Al-Anfal',
    revelation: 'Medinan', ayahs: 75, startPage: 177, juzStart: 9, juzEnd: 10,
    summaryUr: 'غزوۂ بدر کے بعد نازل ہونے والی سورت جس میں فتح کے روحانی اسباب، تقویٰ، اطاعتِ رسول ﷺ اور تقسیمِ غنیمت کے اصول بیان ہوئے۔',
  },
  {
    number: 9, arabic: 'التوبة', urdu: 'التوبہ (توبہ)', english: 'At-Tawbah',
    revelation: 'Medinan', ayahs: 129, startPage: 187, juzStart: 10, juzEnd: 11,
    summaryUr: 'بغیر بسم اللہ کے شروع ہونے والی واحد سورت؛ غزوۂ تبوک، منافقین کی نشانیاں، صدقات کے 8 مصارف اور سچی توبہ کی قبولیت کا بیان۔',
  },
  {
    number: 10, arabic: 'يونس', urdu: 'یونس', english: 'Yunus',
    revelation: 'Meccan', ayahs: 109, startPage: 208, juzStart: 11, juzEnd: 11,
    summaryUr: 'وحیِ الٰہی کی صداقت، کائناتی آیات، توکل و شکر، اور قومِ یونسؑ کی اجتماعی توبہ کے نتیجے میں عذاب ٹلنے کا سبق۔',
  },
  {
    number: 11, arabic: 'هود', urdu: 'ہود', english: 'Hud',
    revelation: 'Meccan', ayahs: 123, startPage: 221, juzStart: 11, juzEnd: 12,
    summaryUr: 'انبیائے سابقین کے صبر و استقامت کے واقعات اور «فَاسْتَقِمْ كَمَا أُمِرْتَ» کے ذریعے حق پر جمے رہنے کی تاکید۔',
  },
  {
    number: 12, arabic: 'يوسف', urdu: 'یوسف', english: 'Yusuf',
    revelation: 'Meccan', ayahs: 111, startPage: 235, juzStart: 12, juzEnd: 13,
    summaryUr: '«أَحْسَنَ الْقَصَص» — حضرت یوسفؑ کی مکمل حیاتِ طیبہ، عفت و پاکدامنی، صبر، تدبیر، عفو و درگزر اور نصرتِ الٰہی کا مسلسل بیان۔',
  },
  {
    number: 13, arabic: 'الرعد', urdu: 'الرعد (گرج)', english: 'Ar-Ra\'d',
    revelation: 'Medinan', ayahs: 43, startPage: 249, juzStart: 13, juzEnd: 13,
    summaryUr: 'قرآن کے حق ہونے کے فطری دلائل، حق و باطل کی مثال، اور «أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ» کے ذریعے دلوں کے اطمینان کا راز۔',
  },
  {
    number: 14, arabic: 'إبراهيم', urdu: 'ابراہیم', english: 'Ibrahim',
    revelation: 'Meccan', ayahs: 52, startPage: 255, juzStart: 13, juzEnd: 13,
    summaryUr: 'اندھیروں سے نور کی طرف خروج، کلمۂ طیبہ و خبیثہ کی مثال، شکر پر نعمتوں میں اضافے کا وعدہ اور حضرت ابراہیمؑ کی دعائیں۔',
  },
  {
    number: 15, arabic: 'الحجر', urdu: 'الحجر', english: 'Al-Hijr',
    revelation: 'Meccan', ayahs: 99, startPage: 262, juzStart: 14, juzEnd: 14,
    summaryUr: 'حفاظتِ قرآن کا وعدۂ الٰہی («إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ»)، تخلیقِ کائنات اور اصحابِ حجر کا عبرتناک انجام۔',
  },
  {
    number: 16, arabic: 'النحل', urdu: 'النحل (شہد کی مکھی)', english: 'An-Nahl',
    revelation: 'Meccan', ayahs: 128, startPage: 267, juzStart: 14, juzEnd: 14,
    summaryUr: 'نعمتوں کی سورت — بارش، دودھ، شہد کی مکھی اور انسانی حواس کے ذریعے رب کی شکر گزاری اور دعوتِ دین کی حکمت و موعظت۔',
  },
  {
    number: 17, arabic: 'الإسراء', urdu: 'الاسراء / بنی اسرائیل', english: 'Al-Isra',
    revelation: 'Meccan', ayahs: 111, startPage: 282, juzStart: 15, juzEnd: 15,
    summaryUr: 'معراجِ نبوی ﷺ، والدین کے ساتھ حسنِ سلوک، معاشرتی آداب کے 14 اصول، نمازِ پنجگانہ کے اوقات اور تہجد کی ترغیب۔',
  },
  {
    number: 18, arabic: 'الكهف', urdu: 'الکہف (غار)', english: 'Al-Kahf',
    revelation: 'Meccan', ayahs: 110, startPage: 293, juzStart: 15, juzEnd: 16,
    summaryUr: 'چار فتنوں (دین، مال، علم اور اقتدار) سے حفاظت کے لیے اصحابِ کہف، دو باغوں والے، حضرت موسیٰ و خضرؑ اور ذوالقرنین کے واقعات۔',
    virtueUr: 'جمعہ کے دن سورۃ الکہف پڑھنے والے کے لیے دو جمعوں کے درمیان نور روشن ہو جاتا ہے، اور اس کی ابتدائی یا آخری 10 آیات دجال کے فتنے سے حفاظت ہیں۔ (صحیح مسلم)',
  },
  {
    number: 19, arabic: 'مريم', urdu: 'مریم', english: 'Maryam',
    revelation: 'Meccan', ayahs: 98, startPage: 305, juzStart: 16, juzEnd: 16,
    summaryUr: 'رحمتِ الٰہی کے مظاہر، حضرت زکریا و یحییٰؑ، حضرت مریم و عیسیٰؑ کی ولادت اور انبیائے کرام کی دعاؤں کی قبولیت۔',
  },
  {
    number: 20, arabic: 'طه', urdu: 'طٰہٰ', english: 'Taha',
    revelation: 'Meccan', ayahs: 135, startPage: 312, juzStart: 16, juzEnd: 16,
    summaryUr: 'رسول اللہ ﷺ کی دلجوئی، حضرت موسیٰؑ کی بعثت و تربیت، فرعون سے مکالمہ اور سامری کا فتنہ۔',
  },
  {
    number: 21, arabic: 'الأنبياء', urdu: 'الانبیاء', english: 'Al-Anbiya',
    revelation: 'Meccan', ayahs: 112, startPage: 322, juzStart: 17, juzEnd: 17,
    summaryUr: 'قربِ قیامت کی یاددہانی، تمام انبیاء کی وحدتِ دعوت اور حضور ﷺ کا «رَحْمَةً لِلْعَالَمِينَ» ہونا۔',
  },
  {
    number: 22, arabic: 'الحج', urdu: 'الحج', english: 'Al-Hajj',
    revelation: 'Medinan', ayahs: 78, startPage: 332, juzStart: 17, juzEnd: 17,
    summaryUr: 'زلزلۂ قیامت، احکامِ حج و قربانی، تقویِٰ قلوب اور دفاعِ حق کی اجازت۔',
  },
  {
    number: 23, arabic: 'المؤمنون', urdu: 'المؤمنون', english: 'Al-Mu\'minun',
    revelation: 'Meccan', ayahs: 118, startPage: 342, juzStart: 18, juzEnd: 18,
    summaryUr: 'کامیاب مومنین کی سات صفات، تخلیقِ انسانی کے مراحل اور آخرت میں اعمال کی جوابدہی۔',
  },
  {
    number: 24, arabic: 'النور', urdu: 'النور', english: 'An-Nur',
    revelation: 'Medinan', ayahs: 64, startPage: 350, juzStart: 18, juzEnd: 18,
    summaryUr: 'عفت و پاکدامنی کا معاشرتی نظام، واقعۂ افک، استئذان (گھر میں داخلے کی اجازت)، پردہ و حیا اور آیۃ النور۔',
  },
  {
    number: 25, arabic: 'الفرقان', urdu: 'الفرقان', english: 'Al-Furqan',
    revelation: 'Meccan', ayahs: 77, startPage: 359, juzStart: 18, juzEnd: 19,
    summaryUr: 'حق و باطل میں فرق کرنے والا قرآن، منکرین کے اعتراضات کا جواب اور سورت کے آخر میں «عباد الرحمن» کی سنہری صفات۔',
  },
  {
    number: 26, arabic: 'الشعراء', urdu: 'الشعراء', english: 'Ash-Shu\'ara',
    revelation: 'Meccan', ayahs: 227, startPage: 367, juzStart: 19, juzEnd: 19,
    summaryUr: 'سات انبیاء کی دعوت اور ہر قصے کے بعد رب کی عزت و رحمت کا اعادہ، اور قرآن کی عظمتِ بیان۔',
  },
  {
    number: 27, arabic: 'النمل', urdu: 'النمل (چیونٹی)', english: 'An-Naml',
    revelation: 'Meccan', ayahs: 93, startPage: 377, juzStart: 19, juzEnd: 20,
    summaryUr: 'حضرت داؤد و سلیمانؑ کو عطا کردہ علم و شکر، چیونٹی و ہدہد کا واقعہ اور ملکہ سبا کا قبولِ اسلام۔',
  },
  {
    number: 28, arabic: 'القصص', urdu: 'القصص', english: 'Al-Qasas',
    revelation: 'Meccan', ayahs: 88, startPage: 385, juzStart: 20, juzEnd: 20,
    summaryUr: 'حضرت موسیٰؑ کی پیدائش سے نبوت تک کے واقعات، قارون کا تکبر و انجام اور ہجرت کے وقت حضور ﷺ کو واپسی کی بشارت۔',
  },
  {
    number: 29, arabic: 'العنكبوت', urdu: 'العنکبوت (مکڑی)', english: 'Al-Ankabut',
    revelation: 'Meccan', ayahs: 69, startPage: 396, juzStart: 20, juzEnd: 21,
    summaryUr: 'ایمان کے دعوے پر آزمائش کی سنت، مشرکین کے سہارے کی مکڑی کے جالے سے تشبیہ اور مجاہدۂ حق کی رہنمائی۔',
  },
  {
    number: 30, arabic: 'الروم', urdu: 'الروم', english: 'Ar-Rum',
    revelation: 'Meccan', ayahs: 60, startPage: 404, juzStart: 21, juzEnd: 21,
    summaryUr: 'رومیوں کی چند سال میں فتح کی پیشین گوئی کا پورا ہونا، تخلیق و ازدواج میں اللہ کی نشانیاں اور فطرتِ سلیم کا بیان۔',
  },
  {
    number: 31, arabic: 'لقمان', urdu: 'لقمان', english: 'Luqman',
    revelation: 'Meccan', ayahs: 34, startPage: 411, juzStart: 21, juzEnd: 21,
    summaryUr: 'حضرت لقمان حکیم کی اپنے بیٹے کو عقیدہ، نماز، صبر، تواضع اور اعتدال کی جامع نصیحتیں۔',
  },
  {
    number: 32, arabic: 'السجدة', urdu: 'السجدہ', english: 'As-Sajdah',
    revelation: 'Meccan', ayahs: 30, startPage: 415, juzStart: 21, juzEnd: 21,
    summaryUr: 'تخلیقِ کائنات و انسان، راتوں کو اٹھ کر رب کے حضور سجدہ ریز ہونے والوں کی شان اور آخرت کی تیاری۔',
    virtueUr: 'نبی کریم ﷺ جمعہ کی فجر میں سورۃ السجدہ اور سورۃ الدہر تلاوت فرمایا کرتے تھے۔ (صحیح بخاری)',
  },
  {
    number: 33, arabic: 'الأحزاب', urdu: 'الاحزاب', english: 'Al-Ahzab',
    revelation: 'Medinan', ayahs: 73, startPage: 418, juzStart: 21, juzEnd: 22,
    summaryUr: 'غزوۂ خندق و بنو قریظہ، ازواجِ مطہرات کے فضائل، حجاب و عفت، ختمِ نبوت اور درودِ پاک کا حکم۔',
  },
  {
    number: 34, arabic: 'سبأ', urdu: 'سبا', english: 'Saba',
    revelation: 'Meccan', ayahs: 54, startPage: 428, juzStart: 22, juzEnd: 22,
    summaryUr: 'حضرت داؤد و سلیمانؑ کی شکر گزاری کے مقابلے میں قومِ سبا کی ناشکری اور نتیجے میں باغوں کی بربادی۔',
  },
  {
    number: 35, arabic: 'فاطر', urdu: 'فاطر', english: 'Fatir',
    revelation: 'Meccan', ayahs: 45, startPage: 434, juzStart: 22, juzEnd: 22,
    summaryUr: 'تخلیق کی بداعت، فرشتوں کا نظام، شیطان کی عداوت سے ہوشیاری اور حاملینِ قرآن کے درجات۔',
  },
  {
    number: 36, arabic: 'يس', urdu: 'یٰسین', english: 'Ya-Sin',
    revelation: 'Meccan', ayahs: 83, startPage: 440, juzStart: 22, juzEnd: 23,
    summaryUr: 'قلبِ قرآن — رسالتِ محمدیہ ﷺ کی گواہی، بستی والوں اور حبیبِ نجار کا قصہ، کائنات میں قدرتِ الٰہی کے دلائل اور حشر و نشر کا اثبات۔',
    virtueUr: 'مستند روایات میں سورۃ یٰسین کی تلاوت، تدبر اور نزع کے وقت پڑھنے کی فضیلت وارد ہے۔',
  },
  {
    number: 37, arabic: 'الصافات', urdu: 'الصافات', english: 'As-Saffat',
    revelation: 'Meccan', ayahs: 182, startPage: 446, juzStart: 23, juzEnd: 23,
    summaryUr: 'فرشتوں کی صف بندی، اہلِ جنت و جہنم کا مکالمہ، اور حضرت ابراہیمؑ و اسماعیلؑ کی عظیم قربانی کا واقعہ۔',
  },
  {
    number: 38, arabic: 'ص', urdu: 'صٓ', english: 'Sad',
    revelation: 'Meccan', ayahs: 88, startPage: 453, juzStart: 23, juzEnd: 23,
    summaryUr: 'حضرت داؤدؑ و سلیمانؑ اور حضرت ایوبؑ کا صبر و انابت اور متکبر ابلیس کی سرکشی کا بیان۔',
  },
  {
    number: 39, arabic: 'الزمر', urdu: 'الزمر', english: 'Az-Zumar',
    revelation: 'Meccan', ayahs: 75, startPage: 458, juzStart: 23, juzEnd: 24,
    summaryUr: 'اخلاصِ عبادت، گناہگاروں کے لیے رحمتِ الٰہی سے ناامید نہ ہونے کی عظیم بشارت اور جنتیوں و جہنمیوں کے گروہوں کا بیان۔',
  },
  {
    number: 40, arabic: 'غافر', urdu: 'غافر / المؤمن', english: 'Ghafir',
    revelation: 'Meccan', ayahs: 85, startPage: 467, juzStart: 24, juzEnd: 24,
    summaryUr: 'مغفرت و توبہ کی قبولیت، حاملینِ عرش کی دعائیں، اور آلِ فرعون کے مومن کا حق گو خطبہ۔',
  },
  {
    number: 41, arabic: 'فصلت', urdu: 'فصلت / حٰمٓ السجدہ', english: 'Fussilat',
    revelation: 'Meccan', ayahs: 54, startPage: 477, juzStart: 24, juzEnd: 25,
    summaryUr: 'قرآن کے واضح و مفصل ہونے کا اعلان، اعضاء کی گواہی، نیکی سے برائی کو دفع کرنے کی حکمت اور استقامت کی بشارت۔',
  },
  {
    number: 42, arabic: 'الشورى', urdu: 'الشوریٰ', english: 'Ash-Shura',
    revelation: 'Meccan', ayahs: 53, startPage: 483, juzStart: 25, juzEnd: 25,
    summaryUr: 'تمام انبیا کے دین کی وحدت، مشاورت («أَمْرُهُمْ شُورَىٰ بَيْنَهُمْ»)، صبر و درگزر اور وحی کی تین اقسام۔',
  },
  {
    number: 43, arabic: 'الزخرف', urdu: 'الزخرف', english: 'Az-Zukhruf',
    revelation: 'Meccan', ayahs: 89, startPage: 489, juzStart: 25, juzEnd: 25,
    summaryUr: 'مادی چمک دمک کے مقابلے میں وحی کی دائمی قدروقیمت، باپ دادا کی اندھی تقلید پر تنقید اور متقین کی دائمی دوستی۔',
  },
  {
    number: 44, arabic: 'الدخان', urdu: 'الدخان (دھواں)', english: 'Ad-Dukhan',
    revelation: 'Meccan', ayahs: 59, startPage: 496, juzStart: 25, juzEnd: 25,
    summaryUr: 'لیلۂ مبارکہ میں نزولِ قرآن، قحط و دھویں کا تنبیہی نشان اور متقین کے لیے جنت کا اکرام۔',
  },
  {
    number: 45, arabic: 'الجاثية', urdu: 'الجاثیہ (گھٹنوں کے بل)', english: 'Al-Jathiyah',
    revelation: 'Meccan', ayahs: 37, startPage: 499, juzStart: 25, juzEnd: 25,
    summaryUr: 'زمین و آسمان کی نشانیوں میں غور، شریعتِ حق کی پیروی اور قیامت کے دن امتوں کا گھٹنوں کے بل جمع ہونا۔',
  },
  {
    number: 46, arabic: 'الأحقاف', urdu: 'الاحقاف', english: 'Al-Ahqaf',
    revelation: 'Meccan', ayahs: 35, startPage: 502, juzStart: 26, juzEnd: 26,
    summaryUr: 'والدین کی خدمت و شکر، جنات کی ایک جماعت کا قرآن سن کر ایمان لانا اور اولوالعزم رسولوں کے صبر کی تلقین۔',
  },
  {
    number: 47, arabic: 'محمد', urdu: 'محمد ﷺ', english: 'Muhammad',
    revelation: 'Medinan', ayahs: 38, startPage: 507, juzStart: 26, juzEnd: 26,
    summaryUr: 'دینِ حق کی نصرت، تدبرِ قرآن کی دعوت، منافقین کے رویے اور اطاعتِ رسول ﷺ سے اعمال کی حفاظت۔',
  },
  {
    number: 48, arabic: 'الفتح', urdu: 'الفتح', english: 'Al-Fath',
    revelation: 'Medinan', ayahs: 29, startPage: 511, juzStart: 26, juzEnd: 26,
    summaryUr: 'صلحِ حدیبیہ کو «فتحِ مبین» قرار دینا، بیعتِ رضوان پر اللہ کی رضا اور صحابہ کرامؓ کی تورات و انجیل میں صفات۔',
  },
  {
    number: 49, arabic: 'الحجرات', urdu: 'الحجرات', english: 'Al-Hujurat',
    revelation: 'Medinan', ayahs: 18, startPage: 515, juzStart: 26, juzEnd: 26,
    summaryUr: 'اخلاق و معاشرت کا جامع دستور: ادبِ نبوی ﷺ، خبر کی تحقیق، اصلاحِ ذات البین، تمسخر، بدگمانی، تجسس و غیبت کی حرمت اور تقویٰ کا معیار۔',
  },
  {
    number: 50, arabic: 'ق', urdu: 'قٓ', english: 'Qaf',
    revelation: 'Meccan', ayahs: 45, startPage: 518, juzStart: 26, juzEnd: 26,
    summaryUr: 'موت، قبر اور حشر کا پُر اثر تذکرہ، فرشتوں کا ہر لفظ لکھنا اور رسول اللہ ﷺ کی تسبیح و ذکر سے تسلی۔',
  },
  {
    number: 51, arabic: 'الذاريات', urdu: 'الذاریات', english: 'Adh-Dhariyat',
    revelation: 'Meccan', ayahs: 60, startPage: 520, juzStart: 26, juzEnd: 27,
    summaryUr: 'قیامت کی سچائی، مہمان نوازیِ ابراہیمیؑ اور جن و انس کی تخلیق کا مقصدِ وحید («لِيَعْبُدُونِ»)۔',
  },
  {
    number: 52, arabic: 'الطور', urdu: 'الطور', english: 'At-Tur',
    revelation: 'Meccan', ayahs: 49, startPage: 523, juzStart: 27, juzEnd: 27,
    summaryUr: 'پانچ قسموں کے ساتھ عذاب و جزا کی حقیقت، مشرکین کے الزامات پر عقلی سوالات اور صبر کی تلقین۔',
  },
  {
    number: 53, arabic: 'النجم', urdu: 'النجم (ستارہ)', english: 'An-Najm',
    revelation: 'Meccan', ayahs: 62, startPage: 526, juzStart: 27, juzEnd: 27,
    summaryUr: 'وحیِ نبوی ﷺ کی صداقت، سدرۃ المنتہیٰ کے مشاہدات، جاہلی بتوں کی حقیقت اور «وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ» کا اصول۔',
  },
  {
    number: 54, arabic: 'القمر', urdu: 'القمر (چاند)', english: 'Al-Qamar',
    revelation: 'Meccan', ayahs: 55, startPage: 528, juzStart: 27, juzEnd: 27,
    summaryUr: 'شقِ قمر کا معجزہ، گزشتہ قوموں کے واقعات اور چار بار قرآن کو نصیحت کے لیے آسان کر دینے کا اعلان۔',
  },
  {
    number: 55, arabic: 'الرحمن', urdu: 'الرحمٰن', english: 'Ar-Rahman',
    revelation: 'Medinan', ayahs: 78, startPage: 531, juzStart: 27, juzEnd: 27,
    summaryUr: 'عروس القرآن — قرآن کی تعلیم، تخلیقِ انسان، کائناتی توازن، نعمتوں کے تذکرے اور جنتوں کی تفصیل کے ساتھ «فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ» کی تکرار۔',
  },
  {
    number: 56, arabic: 'الواقعة', urdu: 'الواقعہ', english: 'Al-Waqi\'ah',
    revelation: 'Meccan', ayahs: 96, startPage: 534, juzStart: 27, juzEnd: 27,
    summaryUr: 'قیامت کے دن انسانوں کے تین طبقات (سابقون، اصحاب الیمین، اصحاب الشمال) اور نزع کے وقت کی کیفیت۔',
  },
  {
    number: 57, arabic: 'الحديد', urdu: 'الحدید (لوہا)', english: 'Al-Hadid',
    revelation: 'Medinan', ayahs: 29, startPage: 537, juzStart: 27, juzEnd: 27,
    summaryUr: 'تسبیحِ کائنات، راہِ خدا میں انفاق، مومنین کا نور، خشوعِ قلب اور دنیا کی فانی حقیقت۔',
  },
  {
    number: 58, arabic: 'المجادلة', urdu: 'المجادلہ', english: 'Al-Mujadila',
    revelation: 'Medinan', ayahs: 22, startPage: 542, juzStart: 28, juzEnd: 28,
    summaryUr: 'ظہار کا شرعی کفارہ، مجلس کے آداب، سرگوشی کی حدود اور حزب اللہ کی کامیابی۔',
  },
  {
    number: 59, arabic: 'الحشر', urdu: 'الحشر', english: 'Al-Hashr',
    revelation: 'Medinan', ayahs: 24, startPage: 545, juzStart: 28, juzEnd: 28,
    summaryUr: 'بنو نضیر کا جلاوطن ہونا، مہاجرین و انصار کے ایثار کی تعریف، تقویٰ کی دعوت اور آخری تین آیات میں اسمائے حسنیٰ۔',
  },
  {
    number: 60, arabic: 'الممتحنة', urdu: 'الممتحنہ', english: 'Al-Mumtahanah',
    revelation: 'Medinan', ayahs: 13, startPage: 549, juzStart: 28, juzEnd: 28,
    summaryUr: 'ایمانی وفاداری اور غیر مسلموں سے عدل و احسان کے توازن کا بیان، اور مہاجر خواتین کی بیعت۔',
  },
  {
    number: 61, arabic: 'الصف', urdu: 'الصف', english: 'As-Saff',
    revelation: 'Medinan', ayahs: 14, startPage: 551, juzStart: 28, juzEnd: 28,
    summaryUr: 'قول و عمل میں مطابقت، عیسیٰؑ کی جانب سے «احمد ﷺ» کی بشارت اور نجات دہندہ تجارت کی ترغیب۔',
  },
  {
    number: 62, arabic: 'الجمعة', urdu: 'الجمعہ', english: 'Al-Jumu\'ah',
    revelation: 'Medinan', ayahs: 11, startPage: 553, juzStart: 28, juzEnd: 28,
    summaryUr: 'رسول اللہ ﷺ کی بعثت کے چار مقاصد (تلاوت، تزکیہ، تعلیمِ کتاب و حکمت) اور نمازِ جمعہ کی اہمیت و آداب۔',
  },
  {
    number: 63, arabic: 'المنافقون', urdu: 'المنافقون', english: 'Al-Munafiqun',
    revelation: 'Medinan', ayahs: 11, startPage: 554, juzStart: 28, juzEnd: 28,
    summaryUr: 'منافقین کی باطنی خصلتوں کا پردہ فاش اور موت آنے سے پہلے مال خرچ کرنے اور ذکرِ الٰہی سے غافل نہ ہونے کی تنبیہ۔',
  },
  {
    number: 64, arabic: 'التغابن', urdu: 'التغابن', english: 'At-Taghabun',
    revelation: 'Medinan', ayahs: 18, startPage: 556, juzStart: 28, juzEnd: 28,
    summaryUr: 'قیامت میں ہار جیت کا دن، مصیبت پر قلبی ہدایت، اور ازواج و اولاد کی محبت میں دین سے غفلت نہ برتنے کی ہدایت۔',
  },
  {
    number: 65, arabic: 'الطلاق', urdu: 'الطلاق', english: 'At-Talaq',
    revelation: 'Medinan', ayahs: 12, startPage: 558, juzStart: 28, juzEnd: 28,
    summaryUr: 'طلاقِ مسنون و عدت کے احکام، نفقہ و سکونت، اور «وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا» کے ذریعے تقویٰ پر کشادگی کا وعدہ۔',
  },
  {
    number: 66, arabic: 'التحريم', urdu: 'التحریم', english: 'At-Tahrim',
    revelation: 'Medinan', ayahs: 12, startPage: 560, juzStart: 28, juzEnd: 28,
    summaryUr: 'حلال کو حرام نہ ٹھہرانے کا حکم، اہل و عیال کو جہنم سے بچانے کی ذمہ داری، توبۂ نصوح اور مومن و کافر عورتوں کی مثالیں۔',
  },
  {
    number: 67, arabic: 'الملك', urdu: 'الملک (تبارک الذی)', english: 'Al-Mulk',
    revelation: 'Meccan', ayahs: 30, startPage: 562, juzStart: 29, juzEnd: 29,
    summaryUr: 'موت و حیات کا مقصدِ امتحان، سات آسمانوں کا بے عیب نظام، غیب میں رب کی خشیت اور زمین و پانی جیسی نعمتوں کا احساس۔',
    virtueUr: 'نبی کریم ﷺ سونے سے پہلے سورۃ الملک تلاوت فرماتے تھے؛ یہ تیس آیات والی سورت عذابِ قبر سے بچانے والی اور شفاعت کرنے والی ہے۔ (جامع ترمذی)',
  },
  {
    number: 68, arabic: 'القلم', urdu: 'القلم (نٓ)', english: 'Al-Qalam',
    revelation: 'Meccan', ayahs: 52, startPage: 564, juzStart: 29, juzEnd: 29,
    summaryUr: '«وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ» کے ذریعے اخلاقِ نبوی کی گواہی، باغ والوں کا واقعہ اور عاجزی و انصاف کی تعلیم۔',
  },
  {
    number: 69, arabic: 'الحاقة', urdu: 'الحاقہ', english: 'Al-Haqqah',
    revelation: 'Meccan', ayahs: 52, startPage: 566, juzStart: 29, juzEnd: 29,
    summaryUr: 'قیامت کی یقینی آمد، دائیں اور بائیں ہاتھ میں نامۂ اعمال ملنے کا منظر اور قرآن کی وحیانی صداقت۔',
  },
  {
    number: 70, arabic: 'المعارج', urdu: 'المعارج', english: 'Al-Ma\'arij',
    revelation: 'Meccan', ayahs: 44, startPage: 568, juzStart: 29, juzEnd: 29,
    summaryUr: 'انسانی بے صبری کا علاج نماز کی پابندی، انفاق، حیا، امانت اور سچی گواہی میں مضمر ہے۔',
  },
  {
    number: 71, arabic: 'نوح', urdu: 'نوح', english: 'Nuh',
    revelation: 'Meccan', ayahs: 28, startPage: 570, juzStart: 29, juzEnd: 29,
    summaryUr: 'حضرت نوحؑ کی ساڑھے نو سو سالہ دعوتی جدوجہد، استغفار کی برکات اور والدین و مومنین کے لیے دعا۔',
  },
  {
    number: 72, arabic: 'الجن', urdu: 'الجن', english: 'Al-Jinn',
    revelation: 'Meccan', ayahs: 28, startPage: 572, juzStart: 29, juzEnd: 29,
    summaryUr: 'جنوں کے ایک گروہ کا قرآن سن کر متاثر ہونا اور مساجد کو صرف اللہ کی عبادت کے لیے خاص رکھنے کا حکم۔',
  },
  {
    number: 73, arabic: 'المزمل', urdu: 'المزمل', english: 'Al-Muzzammil',
    revelation: 'Meccan', ayahs: 20, startPage: 574, juzStart: 29, juzEnd: 29,
    summaryUr: 'تہجد و قیام اللیل کی تربیت، «وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا» کے ذریعے ٹھہر ٹھہر کر تلاوت کا حکم اور ذکر و توکل۔',
  },
  {
    number: 74, arabic: 'المدثر', urdu: 'المدثر', english: 'Al-Muddaththir',
    revelation: 'Meccan', ayahs: 56, startPage: 575, juzStart: 29, juzEnd: 29,
    summaryUr: 'دعوتِ حق کے لیے اٹھ کھڑے ہونے کا حکم، باطنی و ظاہری پاکیزگی، اور سقر (جہنم) سے بچنے کی تلقین۔',
  },
  {
    number: 75, arabic: 'القيامة', urdu: 'القیامہ', english: 'Al-Qiyamah',
    revelation: 'Meccan', ayahs: 40, startPage: 577, juzStart: 29, juzEnd: 29,
    summaryUr: 'نفسِ لوامہ کی قسم، انگلیوں کے پوروں تک کو دوبارہ جوڑنے کی قدرت، حفظِ قرآن کا الٰہی ذمہ اور نزع کی حقیقت۔',
  },
  {
    number: 76, arabic: 'الإنسان', urdu: 'الانسان / الدہر', english: 'Al-Insan',
    revelation: 'Medinan', ayahs: 31, startPage: 578, juzStart: 29, juzEnd: 29,
    summaryUr: 'انسان کی تخلیق و اختیارِ شکر و کفر، ابرار کا خالص اللہ کی رضا کے لیے مسکین و یتیم کو کھلانا اور جنت کی نعمتیں۔',
  },
  {
    number: 77, arabic: 'المرسلات', urdu: 'المرسلات', english: 'Al-Mursalat',
    revelation: 'Meccan', ayahs: 50, startPage: 580, juzStart: 29, juzEnd: 29,
    summaryUr: 'فیصلے کے دن جھٹلانے والوں کی ہلاکت کا بار بار انتباہ اور متقین کے لیے سائے اور چشموں کی بشارت۔',
  },
  {
    number: 78, arabic: 'النبأ', urdu: 'النبا (عمّ)', english: 'An-Naba',
    revelation: 'Meccan', ayahs: 40, startPage: 582, juzStart: 30, juzEnd: 30,
    summaryUr: 'عظیم خبر (آخرت) پر دلائلِ قدرت، میزانِ عدل اور اس دن کی تیاری کی دعوت۔',
  },
  {
    number: 79, arabic: 'النازعات', urdu: 'النازعات', english: 'An-Nazi\'at',
    revelation: 'Meccan', ayahs: 46, startPage: 583, juzStart: 30, juzEnd: 30,
    summaryUr: 'روح قبض کرنے والے فرشتوں، موسیٰ و فرعون کے انجام اور نفسانی خواہشات سے بچ کر جنت پانے کا ذکر۔',
  },
  {
    number: 80, arabic: 'عبس', urdu: 'عبس', english: 'Abasa',
    revelation: 'Meccan', ayahs: 42, startPage: 585, juzStart: 30, juzEnd: 30,
    summaryUr: 'طلبِ علم میں اخلاص کی قدر، رزق و بارش میں قدرتِ الٰہی اور قیامت کی نفسا نفسی کا منظر۔',
  },
  {
    number: 81, arabic: 'التكوير', urdu: 'التکویر', english: 'At-Takwir',
    revelation: 'Meccan', ayahs: 29, startPage: 586, juzStart: 30, juzEnd: 30,
    summaryUr: 'قیامت کی کائناتی تبدیلیاں، زندہ درگور بیٹیوں کا سوال اور جبرائیل امینؑ کے ذریعے نزولِ قرآن کی عظمت۔',
  },
  {
    number: 82, arabic: 'الانفطار', urdu: 'الانفطار', english: 'Al-Infitar',
    revelation: 'Meccan', ayahs: 19, startPage: 587, juzStart: 30, juzEnd: 30,
    summaryUr: 'ربِ کریم کی بے پناہ نعمتوں پر غور اور کراماً کاتبین فرشتوں کی نگرانی کا احساس۔',
  },
  {
    number: 83, arabic: 'المطففين', urdu: 'المطففین', english: 'Al-Mutaffifin',
    revelation: 'Meccan', ayahs: 36, startPage: 587, juzStart: 30, juzEnd: 30,
    summaryUr: 'ناپ تول میں کمی کرنے والوں پر وعید، سجین و علیین، اور اعمال کے مطابق دلوں پر زنگ یا نور کا بیان۔',
  },
  {
    number: 84, arabic: 'الانشقاق', urdu: 'الانشقاق', english: 'Al-Inshiqaq',
    revelation: 'Meccan', ayahs: 25, startPage: 589, juzStart: 30, juzEnd: 30,
    summaryUr: 'رب کی طرف انسانی سفر، نامۂ اعمال کا دائیں یا پیٹھ پیچھے سے ملنا اور تدریجی مراحلِ حیات۔',
  },
  {
    number: 85, arabic: 'البروج', urdu: 'البروج', english: 'Al-Buruj',
    revelation: 'Meccan', ayahs: 22, startPage: 590, juzStart: 30, juzEnd: 30,
    summaryUr: 'اصحاب الاخدود کا ایمان افروز واقعہ، مومنین کی ثابت قدمی اور لوحِ محفوظ میں قرآن کی حفاظت۔',
  },
  {
    number: 86, arabic: 'الطارق', urdu: 'الطارق', english: 'At-Tariq',
    revelation: 'Meccan', ayahs: 17, startPage: 591, juzStart: 30, juzEnd: 30,
    summaryUr: 'ہر جان پر نگران فرشتے، انسان کی ابتدا اور قیامت کے دن دلوں کے رازوں کی جانچ۔',
  },
  {
    number: 87, arabic: 'الأعلى', urdu: 'الاعلیٰ', english: 'Al-A\'la',
    revelation: 'Meccan', ayahs: 19, startPage: 591, juzStart: 30, juzEnd: 30,
    summaryUr: 'تسبیحِ رب، وحی کو یاد کرانے کا وعدۂ الٰہی، تزکیۂ نفس اور آخرت کی دائمی کامیابی۔',
    virtueUr: 'نبی کریم ﷺ عیدین اور جمعہ کی نماز میں سورۃ الاعلیٰ اور سورۃ الغاشیہ پڑھا کرتے تھے۔ (صحیح مسلم)',
  },
  {
    number: 88, arabic: 'الغاشية', urdu: 'الغاشیہ', english: 'Al-Ghashiyah',
    revelation: 'Meccan', ayahs: 26, startPage: 592, juzStart: 30, juzEnd: 30,
    summaryUr: 'قیامت کے دن چہروں کی دو کیفیتیں، اونٹ و آسمان و پہاڑ و زمین میں غور اور حسابِ الٰہی۔',
  },
  {
    number: 89, arabic: 'الفجر', urdu: 'الفجر', english: 'Al-Fajr',
    revelation: 'Meccan', ayahs: 30, startPage: 593, juzStart: 30, juzEnd: 30,
    summaryUr: 'عاد و ثمود و فرعون کا عبرتناک انجام، یتیم و مسکین سے بے رخی پر تنبیہ اور «نفسِ مطمئنہ» کو جنت کی ندا۔',
  },
  {
    number: 90, arabic: 'البلد', urdu: 'البلد', english: 'Al-Balad',
    revelation: 'Meccan', ayahs: 20, startPage: 594, juzStart: 30, juzEnd: 30,
    summaryUr: 'انسانی مشقت، نیکی کی دشوار گھاٹی (غلام آزاد کرنا، بھوکے کو کھلانا) اور صبر و رحم کی وصیت۔',
  },
  {
    number: 91, arabic: 'الشمس', urdu: 'الشمس', english: 'Ash-Shams',
    revelation: 'Meccan', ayahs: 15, startPage: 595, juzStart: 30, juzEnd: 30,
    summaryUr: 'سات کائناتی قسموں کے بعد کامیابی کی کنجی: «قَدْ أَفْلَحَ مَن زَكَّاهَا» — جس نے اپنے نفس کو پاک کر لیا وہ فلاح پا گیا۔',
  },
  {
    number: 92, arabic: 'الليل', urdu: 'اللیل', english: 'Al-Layl',
    revelation: 'Meccan', ayahs: 21, startPage: 595, juzStart: 30, juzEnd: 30,
    summaryUr: 'انسانی کوششوں کے دو راستے: سخاوت و تقویٰ سے آسانی کا راستہ، یا بخل و تکذیب سے تنگی کا راستہ۔',
  },
  {
    number: 93, arabic: 'الضحى', urdu: 'الضحیٰ', english: 'Ad-Duha',
    revelation: 'Meccan', ayahs: 11, startPage: 596, juzStart: 30, juzEnd: 30,
    summaryUr: 'نبی کریم ﷺ کی دلجوئی، آخرت کا دنیا سے بہتر ہونا، یتیم و سائل کے ساتھ شفقت اور نعمتِ رب کے تذکرے کا حکم۔',
  },
  {
    number: 94, arabic: 'الشرح', urdu: 'الم نشرح / الشرح', english: 'Ash-Sharh',
    revelation: 'Meccan', ayahs: 8, startPage: 596, juzStart: 30, juzEnd: 30,
    summaryUr: 'شرحِ صدر، ذکرِ نبوی کی بلندی اور دو بار بشارت کہ «بے شک ہر تنگی کے ساتھ آسانی ہے»۔',
  },
  {
    number: 95, arabic: 'التين', urdu: 'التین', english: 'At-Tin',
    revelation: 'Meccan', ayahs: 8, startPage: 597, juzStart: 30, juzEnd: 30,
    summaryUr: 'احسنِ تقویم پر انسان کی پیدائش، اخلاقی پستی سے بچاؤ کے لیے ایمان و عملِ صالح کی ضرورت۔',
  },
  {
    number: 96, arabic: 'العلق', urdu: 'العلق (اقرأ)', english: 'Al-Alaq',
    revelation: 'Meccan', ayahs: 19, startPage: 597, juzStart: 30, juzEnd: 30,
    summaryUr: 'پہلی وحی کی سورت: علم، قلم اور رب کے نام سے پڑھنے کی ابتدا، اور سجدے کے ذریعے قربِ الٰہی۔',
  },
  {
    number: 97, arabic: 'القدر', urdu: 'القدر', english: 'Al-Qadr',
    revelation: 'Meccan', ayahs: 5, startPage: 598, juzStart: 30, juzEnd: 30,
    summaryUr: 'شبِ قدر میں نزولِ قرآن کی عظمت جو ہزار مہینوں کی عبادت سے بہتر ہے۔',
  },
  {
    number: 98, arabic: 'البينة', urdu: 'البینہ', english: 'Al-Bayyinah',
    revelation: 'Medinan', ayahs: 8, startPage: 598, juzStart: 30, juzEnd: 30,
    summaryUr: 'رسول و صحفِ مطہرہ کے ذریعے حق کا واضح ہونا، دین میں اخلاص، نماز، زکوٰۃ اور «خير البرية» کا مقام۔',
  },
  {
    number: 99, arabic: 'الزلزلة', urdu: 'الزلزال', english: 'Az-Zalzalah',
    revelation: 'Medinan', ayahs: 8, startPage: 599, juzStart: 30, juzEnd: 30,
    summaryUr: 'زلزلۂ قیامت، زمین کی گواہی اور ذرہ برابر نیکی و بدی کے وزن کا یقینی حساب۔',
  },
  {
    number: 100, arabic: 'العاديات', urdu: 'العادیات', english: 'Al-Adiyat',
    revelation: 'Meccan', ayahs: 11, startPage: 599, juzStart: 30, juzEnd: 30,
    summaryUr: 'انسان کی ناشکری اور مال کی شدید محبت کا تذکرہ جبکہ قبروں کے راز کھول دیے جائیں گے۔',
  },
  {
    number: 101, arabic: 'القارعة', urdu: 'القارعہ', english: 'Al-Qari\'ah',
    revelation: 'Meccan', ayahs: 11, startPage: 600, juzStart: 30, juzEnd: 30,
    summaryUr: 'کھڑکھڑا دینے والی قیامت اور میزانِ عمل میں نیکیوں کے بھاری یا ہلکے ہونے کا انجام۔',
  },
  {
    number: 102, arabic: 'التكاثر', urdu: 'التکاثر', english: 'At-Takathur',
    revelation: 'Meccan', ayahs: 8, startPage: 600, juzStart: 30, juzEnd: 30,
    summaryUr: 'دنیاوی کثرت کی دوڑ سے غفلت پر تنبیہ اور تمام نعمتوں کے بارے میں بازپرس کی یاددہانی۔',
  },
  {
    number: 103, arabic: 'العصر', urdu: 'العصر', english: 'Al-Asr',
    revelation: 'Meccan', ayahs: 3, startPage: 601, juzStart: 30, juzEnd: 30,
    summaryUr: 'خسارے سے نجات کے چار بنیادی ستون: ایمان، عملِ صالح، حق کی نصیحت اور صبر کی وصیت۔',
    virtueUr: 'امام شافعیؒ فرماتے ہیں: اگر لوگ صرف اسی سورت پر غور کر لیں تو ان کی ہدایت کے لیے کافی ہو جائے۔',
  },
  {
    number: 104, arabic: 'الهمزة', urdu: 'الہمزہ', english: 'Al-Humazah',
    revelation: 'Meccan', ayahs: 9, startPage: 601, juzStart: 30, juzEnd: 30,
    summaryUr: 'طعنہ زنی، غیبت اور دولت کو دائمی سمجھ کر جمع کرنے والوں کی مذمت اور حطمہ کی وعید۔',
  },
  {
    number: 105, arabic: 'الفيل', urdu: 'الفیل', english: 'Al-Fil',
    revelation: 'Meccan', ayahs: 5, startPage: 601, juzStart: 30, juzEnd: 30,
    summaryUr: 'ابابیل کے ذریعے اصحابِ فیل (ابرہہ کے لشکر) سے بیت اللہ کی حفاظت کا واقعہ۔',
  },
  {
    number: 106, arabic: 'قريش', urdu: 'قریش', english: 'Quraysh',
    revelation: 'Meccan', ayahs: 4, startPage: 602, juzStart: 30, juzEnd: 30,
    summaryUr: 'سردی و گرمی کے تجارتی سفر اور امن و رزق کی نعمتوں پر بیت اللہ کے رب کی خالص بندگی کا تقاضا۔',
  },
  {
    number: 107, arabic: 'الماعون', urdu: 'الماعون', english: 'Al-Ma\'un',
    revelation: 'Meccan', ayahs: 7, startPage: 602, juzStart: 30, juzEnd: 30,
    summaryUr: 'یتیم و مسکین کی حق تلفی، غفلت والی ریاکار نماز اور معمولی گھریلو ضرورت کی چیزیں روک لینے کی مذمت۔',
  },
  {
    number: 108, arabic: 'الكوثر', urdu: 'الکوثر', english: 'Al-Kawthar',
    revelation: 'Meccan', ayahs: 3, startPage: 602, juzStart: 30, juzEnd: 30,
    summaryUr: 'نبی کریم ﷺ کو خیرِ کثیر و حوضِ کوثر کی عطا، اور اس کے شکرانے میں نماز اور قربانی کا حکم۔',
  },
  {
    number: 109, arabic: 'الكافرون', urdu: 'الکافرون', english: 'Al-Kafirun',
    revelation: 'Meccan', ayahs: 6, startPage: 603, juzStart: 30, juzEnd: 30,
    summaryUr: 'شرک سے مکمل براءت اور دین میں کسی مداہنت یا سمجھوتے سے دوٹوک انکار۔',
  },
  {
    number: 110, arabic: 'النصر', urdu: 'النصر', english: 'An-Nasr',
    revelation: 'Medinan', ayahs: 3, startPage: 603, juzStart: 30, juzEnd: 30,
    summaryUr: 'فتحِ مکہ اور فوج در فوج قبولِ اسلام کی تکمیل کے موقع پر تسبیح، حمد اور استغفار کا حکم۔',
  },
  {
    number: 111, arabic: 'المسد', urdu: 'المسد / لہب', english: 'Al-Masad',
    revelation: 'Meccan', ayahs: 5, startPage: 603, juzStart: 30, juzEnd: 30,
    summaryUr: 'دعوتِ حق کی شدید عداوت پر ابولہب اور اس کی بیوی کا عبرتناک انجام۔',
  },
  {
    number: 112, arabic: 'الإخلاص', urdu: 'الاخلاص', english: 'Al-Ikhlas',
    revelation: 'Meccan', ayahs: 4, startPage: 604, juzStart: 30, juzEnd: 30,
    summaryUr: 'توحیدِ باری تعالیٰ کا خالص ترین منشور: اللہ یکتا، بے نیاز، اولاد و والدین سے پاک اور بے مثل ہے۔',
    virtueUr: 'نبی کریم ﷺ نے فرمایا: سورۃ الاخلاص ایک تہائی قرآن کے برابر ہے۔ (صحیح بخاری)',
  },
  {
    number: 113, arabic: 'الفلق', urdu: 'الفلق', english: 'Al-Falaq',
    revelation: 'Meccan', ayahs: 5, startPage: 604, juzStart: 30, juzEnd: 30,
    summaryUr: 'مخلوقات کے شر، رات کے اندھیروں، سحر و جادو اور حاسد کے حسد سے اللہ کی پناہ۔',
  },
  {
    number: 114, arabic: 'الناس', urdu: 'الناس', english: 'An-Nas',
    revelation: 'Meccan', ayahs: 6, startPage: 604, juzStart: 30, juzEnd: 30,
    summaryUr: 'انسانوں کے رب، بادشاہ اور معبود کی پناہ میں آنا—وسوسہ ڈالنے والے شیطان اور انسانی وسوسوں سے حفاظت۔',
    virtueUr: 'نبی کریم ﷺ ہر رات سونے سے پہلے اور فرض نمازوں کے بعد معوذات (اخلاص، فلق، ناس) پڑھا کرتے تھے۔ (صحیح بخاری)',
  },
];
