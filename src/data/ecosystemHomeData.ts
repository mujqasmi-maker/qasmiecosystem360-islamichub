import { CalculationMethod, Coordinates, Madhab, PrayerTimes } from 'adhan';
import {
  ALL_LANGUAGE_CODES,
  CORE_LANGUAGE_OPTIONS,
  MORE_LANGUAGE_OPTIONS,
  UiLang,
  getLocalizedHomeStrings,
  isRtlLang,
} from './ecosystemLanguages';

export type { UiLang };
export {
  ALL_LANGUAGE_CODES,
  CORE_LANGUAGE_OPTIONS,
  MORE_LANGUAGE_OPTIONS,
  getLocalizedHomeStrings,
  isRtlLang,
};

export interface CityPreset {
  id: string;
  nameUr: string;
  nameEn: string;
  nameBn: string;
  nameAr: string;
  lat: number;
  lng: number;
  method: 'karachi' | 'ummAlQura' | 'dubai' | 'muslimWorldLeague' | 'isna' | 'egyptian';
  timeZone: string;
}

export const CITY_PRESETS: CityPreset[] = [
  { id: 'madinat-zayed', nameUr: 'مدینۃ زاید (UAE)', nameEn: 'Madinat Zayed, UAE', nameBn: 'মাদিনাত জায়েদ, UAE', nameAr: 'مدينة زايد، الإمارات', lat: 23.6522, lng: 53.7052, method: 'dubai', timeZone: 'Asia/Dubai' },
  { id: 'abudhabi', nameUr: 'ابوظہبی (UAE)', nameEn: 'Abu Dhabi, UAE', nameBn: 'আবুধাবি, UAE', nameAr: 'أبو ظبي، الإمارات', lat: 24.4539, lng: 54.3773, method: 'dubai', timeZone: 'Asia/Dubai' },
  { id: 'dubai', nameUr: 'دبئی (UAE)', nameEn: 'Dubai, UAE', nameBn: 'দুবাই, UAE', nameAr: 'دبي، الإمارات', lat: 25.2048, lng: 55.2708, method: 'dubai', timeZone: 'Asia/Dubai' },
  { id: 'sharjah', nameUr: 'شارجہ (UAE)', nameEn: 'Sharjah, UAE', nameBn: 'শারজাহ, UAE', nameAr: 'الشارقة، الإمارات', lat: 25.3463, lng: 55.4209, method: 'dubai', timeZone: 'Asia/Dubai' },
  { id: 'alain', nameUr: 'العین (UAE)', nameEn: 'Al Ain, UAE', nameBn: 'আল আইন, UAE', nameAr: 'العين، الإمارات', lat: 24.1302, lng: 55.8023, method: 'dubai', timeZone: 'Asia/Dubai' },
  { id: 'deoband', nameUr: 'دیوبند (انڈیا)', nameEn: 'Deoband, India', nameBn: 'দেওবন্দ, ভারত', nameAr: 'ديوبند، الهند', lat: 29.6948, lng: 77.6789, method: 'karachi', timeZone: 'Asia/Kolkata' },
  { id: 'delhi', nameUr: 'نئی دہلی (انڈیا)', nameEn: 'New Delhi, India', nameBn: 'নয়াদিল্লি, ভারত', nameAr: 'نيودلهي، الهند', lat: 28.6139, lng: 77.209, method: 'karachi', timeZone: 'Asia/Kolkata' },
  { id: 'lucknow', nameUr: 'لکھنؤ (انڈیا)', nameEn: 'Lucknow, India', nameBn: 'লখনউ, ভারত', nameAr: 'لكناو، الهند', lat: 26.8467, lng: 80.9462, method: 'karachi', timeZone: 'Asia/Kolkata' },
  { id: 'kolkata', nameUr: 'کولکتہ (بنگال)', nameEn: 'Kolkata, India', nameBn: 'কলকাতা, ভারত', nameAr: 'كولكاتا، الهند', lat: 22.5726, lng: 88.3639, method: 'karachi', timeZone: 'Asia/Kolkata' },
  { id: 'mumbai', nameUr: 'ممبئی (انڈیا)', nameEn: 'Mumbai, India', nameBn: 'মুম্বাই, ভারত', nameAr: 'مومباي، الهند', lat: 19.076, lng: 72.8777, method: 'karachi', timeZone: 'Asia/Kolkata' },
  { id: 'dhaka', nameUr: 'ڈھاکہ (بنگلہ دیش)', nameEn: 'Dhaka, Bangladesh', nameBn: 'ঢাকা, বাংলাদেশ', nameAr: 'دكا، بنغلاديش', lat: 23.8103, lng: 90.4125, method: 'karachi', timeZone: 'Asia/Dhaka' },
  { id: 'chattogram', nameUr: 'چٹاگانگ (بنگلہ دیش)', nameEn: 'Chattogram, Bangladesh', nameBn: 'চট্টগ্রাম, বাংলাদেশ', nameAr: 'شيتاغونغ، بنغلاديش', lat: 22.3569, lng: 91.7832, method: 'karachi', timeZone: 'Asia/Dhaka' },
  { id: 'sylhet', nameUr: 'سلہٹ (بنگلہ دیش)', nameEn: 'Sylhet, Bangladesh', nameBn: 'সিলেট, বাংলাদেশ', nameAr: 'سيلهيت، بنغلاديش', lat: 24.8949, lng: 91.8687, method: 'karachi', timeZone: 'Asia/Dhaka' },
  { id: 'karachi', nameUr: 'کراچی (پاکستان)', nameEn: 'Karachi, Pakistan', nameBn: 'করাচি, পাকিস্তান', nameAr: 'كراتشي، باكستان', lat: 24.8607, lng: 67.0011, method: 'karachi', timeZone: 'Asia/Karachi' },
  { id: 'lahore', nameUr: 'لاہور (پاکستان)', nameEn: 'Lahore, Pakistan', nameBn: 'লাহোর, পাকিস্তান', nameAr: 'لاهور، باكستان', lat: 31.5204, lng: 74.3587, method: 'karachi', timeZone: 'Asia/Karachi' },
  { id: 'islamabad', nameUr: 'اسلام آباد (پاکستان)', nameEn: 'Islamabad, Pakistan', nameBn: 'ইসলামাবাদ, পাকিস্তান', nameAr: 'إسلام آباد، باكستان', lat: 33.6844, lng: 73.0479, method: 'karachi', timeZone: 'Asia/Karachi' },
  { id: 'makkah', nameUr: 'مکّۃ المکرّمہ', nameEn: 'Makkah, Saudi Arabia', nameBn: 'মক্কা মুকাররামা', nameAr: 'مكة المكرمة', lat: 21.4225, lng: 39.8262, method: 'ummAlQura', timeZone: 'Asia/Riyadh' },
  { id: 'madinah', nameUr: 'مدینۃ المنوّرہ', nameEn: 'Madinah, Saudi Arabia', nameBn: 'মদীনা মুনাওয়ারা', nameAr: 'المدينة المنورة', lat: 24.4672, lng: 39.6111, method: 'ummAlQura', timeZone: 'Asia/Riyadh' },
  { id: 'london', nameUr: 'لندن (UK)', nameEn: 'London, UK', nameBn: 'লন্ডন, যুক্তরাজ্য', nameAr: 'لندن، بريطانيا', lat: 51.5072, lng: -0.1276, method: 'muslimWorldLeague', timeZone: 'Europe/London' },
  { id: 'new-york', nameUr: 'نیویارک (USA)', nameEn: 'New York, USA', nameBn: 'নিউ ইয়র্ক, যুক্তরাষ্ট্র', nameAr: 'نيويورك، أمريكا', lat: 40.7128, lng: -74.006, method: 'isna', timeZone: 'America/New_York' },
];

export interface StreamReciterOption {
  id: string;
  label: string;
  baseUrl: string;
}

export const STREAM_RECITERS: StreamReciterOption[] = [
  { id: 'alafasy', label: 'مشاري راشد العفاسي — Mishary Alafasy', baseUrl: 'https://server8.mp3quran.net/afs' },
  { id: 'sudais', label: 'عبد الرحمن السديس — As-Sudais', baseUrl: 'https://server11.mp3quran.net/sds' },
  { id: 'shuraim', label: 'سعود الشريم — Saud Ash-Shuraim', baseUrl: 'https://server7.mp3quran.net/shur' },
  { id: 'maher', label: 'ماهر المعيقلي — Maher Al-Muaiqly', baseUrl: 'https://server12.mp3quran.net/maher' },
  { id: 'hudhaify', label: 'علي الحذيفي — Ali Al-Hudhaify', baseUrl: 'https://server9.mp3quran.net/hthfi' },
  { id: 'husary', label: 'محمود خليل الحصري — Al-Husary', baseUrl: 'https://server13.mp3quran.net/husr' },
  { id: 'minshawi', label: 'محمد صديق المنشاوي — Al-Minshawi', baseUrl: 'https://server10.mp3quran.net/minsh' },
  { id: 'basit', label: 'عبد الباسط عبد الصمد — Abdul Basit', baseUrl: 'https://server7.mp3quran.net/basit' },
  { id: 'dosari', label: 'ياسر الدوسري — Yasser Al-Dosari', baseUrl: 'https://server11.mp3quran.net/yasser' },
  { id: 'qatami', label: 'ناصر القطامي — Nasser Al-Qatami', baseUrl: 'https://server6.mp3quran.net/qtm' },
  { id: 'shatri', label: 'أبو بكر الشاطري — Abu Bakr Al-Shatri', baseUrl: 'https://server11.mp3quran.net/shatri' },
  { id: 'ajmy', label: 'أحمد العجمي — Ahmad Al-Ajmy', baseUrl: 'https://server10.mp3quran.net/ajm' },
  { id: 'juhany', label: 'عبد الله الجهني — Abdullah Al-Juhany', baseUrl: 'https://server13.mp3quran.net/jhn' },
  { id: 'baleela', label: 'بندر بليلة — Bandar Baleela', baseUrl: 'https://server6.mp3quran.net/balilah' },
  { id: 'ghamdi', label: 'سعد الغامدي — Saad Al-Ghamdi', baseUrl: 'https://server7.mp3quran.net/s_gmd' },
  { id: 'ayyoub', label: 'محمد أيوب — Muhammad Ayyoub', baseUrl: 'https://server8.mp3quran.net/ayyub' },
];

export interface BulletinItem {
  id: string;
  category: 'announcement' | 'article' | 'books';
  dateLabel: string;
  badgeUr: string;
  badgeEn: string;
  titleUr: string;
  titleEn: string;
  titleBn: string;
  summaryUr: string;
  summaryEn: string;
  summaryBn: string;
  portalTarget?: 'quran' | 'hadith' | 'salah' | 'fasting' | 'hajj' | 'dars' | 'calculators';
  subTab?: string;
}

export const FEATURED_BULLETIN_ITEMS: BulletinItem[] = [
  {
    id: 'bulletin-tajweed',
    category: 'article',
    dateLabel: 'New Treatise',
    badgeUr: 'مقالۂ خاص · تجوید و قرآن',
    badgeEn: 'Featured Treatise · Tajweed',
    titleUr: 'تجوید و اصولِ تجوید: قرآن کے ساتھ سر اور دماغ کا تعلق، 17 مخارج و صفات',
    titleEn: 'Tajweed & Usul al-Tajweed: Its Relation to the Quran, 17 Makharij & Sifat',
    titleBn: 'তাজবীদ ও উসূলে তাজবীদ: কুরআনের সাথে সম্পর্ক, ১৭টি মাখরাজ ও সিফাত',
    summaryUr: 'قرآنِ مجید کے ساتھ تجوید کا ناگزیر تعلق، لحنِ جلی و خفی کا شرعی حکم، حروف کے مخارج، صفاتِ لازمہ و عارضہ، رموزِ اوقاف اور 5 زبانوں کی کتبِ تجوید مع آف لائن ریڈنگ۔',
    summaryEn: 'Comprehensive treatise covering Lahn Jali & Khafi rulings, complete 17 Makharij & Sifat tables, Waqf signs, and multilingual Tajweed books for online & offline reading.',
    summaryBn: 'লাহনে জলী ও খফীর শরয়ী বিধান, ১৭টি মাখরাজ ও সিফাতের পূর্ণাঙ্গ ছক, ওয়াকফের চিহ্ন এবং ৫টি ভাষায় অনলাইন ও অফলাইন তাজবীদ গ্রন্থাবলি।',
    portalTarget: 'quran',
    subTab: 'tajweed',
  },
  {
    id: 'bulletin-adab',
    category: 'article',
    dateLabel: 'New Treatise',
    badgeUr: 'مقالہ · احترام و آدابِ قرآن',
    badgeEn: 'Featured Article · Adab of Quran',
    titleUr: 'احترامِ مصحف، تلاوت کی فضیلت، باطنی و ظاہری آداب اور سجداتِ تلاوت',
    titleEn: 'Sanctity of the Mushaf, Virtues of Recitation, Inner/Outer Adab & 14 Sajdahs',
    titleBn: 'মুসহাফের সম্মান, তেলাওয়াতের ফযীলত, বাহ্যিক-আভ্যন্তরীণ আদব ও ১৪ সিজদা',
    summaryUr: 'وضو و طہارتِ مصحف کے فقہی مسائل، بوسیدہ اوراق کا شرعی ادب، ڈیجیٹل موبائل مصحف کے احکام اور تمام 14 سجداتِ تلاوت کا مستند جدول۔',
    summaryEn: 'Fiqh rulings on Wudu for the Mushaf, handling worn pages, digital Mushaf etiquette, 10 inner/outer Adab, and full table of the 14 Sajdahs of recitation.',
    summaryBn: 'অযু ও মুসহাফ স্পর্শের মাসআলা, জীর্ণ পাতার শরয়ী আদব, মোবাইল মুসহাফের বিধান এবং ১৪টি সিজদায়ে তেলাওয়াতের পূর্ণাঙ্গ তালিকা।',
    portalTarget: 'quran',
    subTab: 'adab-quran',
  },
  {
    id: 'bulletin-usul-hadith',
    category: 'books',
    dateLabel: 'New Portal',
    badgeUr: 'مقالہ و کتب · اصول و طبقاتِ حدیث',
    badgeEn: 'Treatise & Library · Usul al-Hadith',
    titleUr: 'اصولِ حدیث، طبقاتِ حدیث (5 طبقات)، طبقاتِ محدثین و 12 طبقاتِ رواتِ حافظ ابن حجر',
    titleEn: 'Usul al-Hadith, Tabaqat al-Hadith, Eras of Muhaddithin & 12 Tabaqat al-Ruwat',
    titleBn: 'উসূলে হাদীস, হাদীস ও মুহাদ্দিসীনের তাবাকাত এবং রাবীদের ১২ স্তর',
    summaryUr: 'تدوینِ حدیث کی تاریخ، شاہ ولی اللہؒ کے 5 طبقات، محدثین کے 7 ادوار، جرح و تعدیل کے مراتب اور مستند عربی، اردو و بنگلہ کتبِ اصولِ حدیث کی آف لائن لائبریری۔',
    summaryEn: 'Full study of Hadith compilation, Shah Waliullah’s 5 tiers, 7 eras of Muhaddithin, Ibn Hajar’s 12 Tabaqat of narrators, and multilingual Usul al-Hadith books.',
    summaryBn: 'হাদীস সংকলনের ইতিহাস, শাহ ওয়ালীউল্লাহ (রহ.)-এর ৫ স্তর, মুহাদ্দিসীনের ৭ যুগ, ইবনে হাজার (রহ.)-এর ১২ স্তর ও বহুভাষিক উসূলে হাদীস গ্রন্থাগার।',
    portalTarget: 'hadith',
    subTab: 'usul',
  },
  {
    id: 'bulletin-ecosystem-suite',
    category: 'announcement',
    dateLabel: 'Announcement',
    badgeUr: 'اعلان · Qasmi Ecosystem 360',
    badgeEn: 'Announcement · Software Suite',
    titleUr: 'مساجد، مدارس، تعلیمی اداروں اور سیکیورٹی سافٹ ویئرز کی مکمل فہرست کی تیاری جاری ہے',
    titleEn: 'Upcoming Software Ecosystem for Masajid, Madaris, Education & Privacy Security',
    titleBn: 'মসজিদ, মাদরাসা, শিক্ষা ও সিকিউরিটি সফটওয়্যার স্যুটের আসন্ন তালিকা',
    summaryUr: 'قاسمی ایکو سسٹم 360 کے تحت مساجد مینجمنٹ، مدارس و دارالافتاء ERP، تعلیمی لائبریری اور لوکل-فرسٹ سیکیورٹی ٹولز تیار کیے جا رہے ہیں جن کی تفصیلی فہرست عنقریب شائع ہوگی۔',
    summaryEn: 'Under the Qasmi Ecosystem 360 umbrella, specialized software for Masajid, Madaris/Darul Ifta, E-Learning, and local-first privacy & security is actively in development.',
    summaryBn: 'কাসেমী ইকোসিস্টেম ৩৬০-এর অধীনে মসজিদ ব্যবস্থাপনা, মাদরাসা ও দারুল ইফতা ERP, শিক্ষা প্ল্যাটফর্ম এবং প্রাইভেসি সিকিউরিটি সফটওয়্যার তৈরি হচ্ছে।',
    portalTarget: 'dars',
  },
];

export interface DailyWisdomItem {
  ar: string;
  en: string;
  ur: string;
  bn: string;
}

export const DAILY_WISDOM_ITEMS: DailyWisdomItem[] = [
  {
    ar: '«فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ»',
    en: 'Which of the favors of your Lord will you deny? (Surah Ar-Rahman 55:13)',
    ur: 'پس تم اپنے رب کی کن کن نعمتوں کو جھٹلاؤ گے؟ (سورۃ الرحمٰن 55:13)',
    bn: 'অতএব তোমরা তোমাদের রবের কোন কোন অনুগ্রহকে অস্বীকার করবে? (সূরা আর-রহমান ৫৫:১৩)',
  },
  {
    ar: '«خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»',
    en: 'The best among you are those who learn the Quran and teach it. (Sahih al-Bukhari 5027)',
    ur: 'تم میں سب سے بہتر وہ ہے جو قرآن سیکھے اور سکھائے۔ (صحیح البخاری 5027)',
    bn: 'তোমাদের মধ্যে সর্বোত্তম সেই ব্যক্তি যে কুরআন শেখে এবং শেখায়। (সহীহ বুখারী ৫০২৭)',
  },
  {
    ar: '«فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا»',
    en: 'Verily, with hardship comes ease. (Surah Ash-Sharh 94:5-6)',
    ur: 'بے شک مشکل کے ساتھ آسانی ہے، یقیناً مشکل کے ساتھ آسانی ہے۔ (سورۃ الم نشرح)',
    bn: 'নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে। (সূরা আল-ইনশিরাহ ৯৪:৫-৬)',
  },
  {
    ar: '«إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»',
    en: 'Actions are judged only by intentions, and every person receives what they intended. (Sahih al-Bukhari 1)',
    ur: 'اعمال کا دارومدار نیتوں پر ہے، اور ہر شخص کے لیے وہی ہے جس کی اس نے نیت کی۔ (صحیح البخاری 1)',
    bn: 'সমস্ত আমল নিয়তের ওপর নির্ভরশীল, এবং প্রত্যেক ব্যক্তি তার নিয়ত অনুযায়ীই প্রতিদান পাবে। (সহীহ বুখারী ১)',
  },
  {
    ar: '«وَقُل رَّبِّ زِدْنِي عِلْمًا»',
    en: 'And say: My Lord, increase me in knowledge. (Surah Taha 20:114)',
    ur: 'اور دعا کیجیے: اے میرے رب! میرے علم میں اضافہ فرما۔ (سورہ طٰہٰ 20:114)',
    bn: 'এবং বলো: হে আমার রব, আমার জ্ঞান বৃদ্ধি করে দিন। (সূরা ত্বহা ২০:১১৪)',
  },
];

export interface ComputedPrayerSchedule {
  fajr: string;
  ishraq: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  jummah: string;
}

function formatPrayerClock(d: Date, timeZone?: string): string {
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    ...(timeZone ? { timeZone } : {}),
  });
}

export function computeCityPrayerTimes(
  lat: number,
  lng: number,
  method: CityPreset['method'] = 'karachi',
  asrSchool: 'hanafi' | 'shafii' = 'hanafi',
  date: Date = new Date(),
  timeZone?: string
): ComputedPrayerSchedule {
  const coords = new Coordinates(lat, lng);
  const params =
    method === 'ummAlQura'
      ? CalculationMethod.UmmAlQura()
      : method === 'dubai'
      ? CalculationMethod.Dubai()
      : method === 'muslimWorldLeague'
      ? CalculationMethod.MuslimWorldLeague()
      : method === 'isna'
      ? CalculationMethod.NorthAmerica()
      : method === 'egyptian'
      ? CalculationMethod.Egyptian()
      : CalculationMethod.Karachi();

  params.madhab = asrSchool === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi;
  const pt = new PrayerTimes(coords, date, params);
  const ishraqDate = new Date(pt.sunrise.getTime() + 18 * 60 * 1000);

  return {
    fajr: formatPrayerClock(pt.fajr, timeZone),
    ishraq: formatPrayerClock(ishraqDate, timeZone),
    dhuhr: formatPrayerClock(pt.dhuhr, timeZone),
    asr: formatPrayerClock(pt.asr, timeZone),
    maghrib: formatPrayerClock(pt.maghrib, timeZone),
    isha: formatPrayerClock(pt.isha, timeZone),
    jummah: formatPrayerClock(pt.dhuhr, timeZone),
  };
}

export function getHijriDateLabel(date: Date = new Date(), lang: UiLang = 'en'): string {
  try {
    const locale =
      lang === 'ar' || lang === 'fa' || lang === 'ps' || lang === 'sd'
        ? 'ar-SA-u-ca-islamic-umalqura'
        : 'en-GB-u-ca-islamic-umalqura';
    const formatted = new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
    return formatted.includes('AH') || locale.startsWith('ar') ? formatted : `${formatted} AH`;
  } catch {
    return date.toLocaleDateString();
  }
}

export function getGregorianDateLabel(date: Date = new Date(), lang: UiLang = 'en'): string {
  const localeMap: Partial<Record<UiLang, string>> = {
    ar: 'ar-SA',
    bn: 'bn-BD',
    hi: 'hi-IN',
    tr: 'tr-TR',
    id: 'id-ID',
    ms: 'ms-MY',
    fr: 'fr-FR',
    zh: 'zh-CN',
    ta: 'ta-IN',
    ml: 'ml-IN',
  };
  const locale = localeMap[lang] || 'en-US';
  return date.toLocaleDateString(locale, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export interface CurrencyOption {
  code: string;
  label: string;
  fallbackPerUsd: number;
}

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { code: 'AED', label: 'AED — UAE Dirham', fallbackPerUsd: 3.6725 },
  { code: 'SAR', label: 'SAR — Saudi Riyal', fallbackPerUsd: 3.75 },
  { code: 'INR', label: 'INR — Indian Rupee', fallbackPerUsd: 84.8 },
  { code: 'PKR', label: 'PKR — Pakistani Rupee', fallbackPerUsd: 278.5 },
  { code: 'BDT', label: 'BDT — Bangladeshi Taka', fallbackPerUsd: 119.5 },
  { code: 'USD', label: 'USD — US Dollar', fallbackPerUsd: 1 },
  { code: 'GBP', label: 'GBP — British Pound', fallbackPerUsd: 0.785 },
  { code: 'EUR', label: 'EUR — Euro', fallbackPerUsd: 0.945 },
  { code: 'QAR', label: 'QAR — Qatari Riyal', fallbackPerUsd: 3.64 },
  { code: 'KWD', label: 'KWD — Kuwaiti Dinar', fallbackPerUsd: 0.307 },
  { code: 'OMR', label: 'OMR — Omani Rial', fallbackPerUsd: 0.3845 },
  { code: 'MYR', label: 'MYR — Malaysian Ringgit', fallbackPerUsd: 4.42 },
];

export const ECOSYSTEM_SOFTWARE_ROADMAP = [
  {
    id: 'masajid',
    titleEn: 'Masjid Management Suite',
    titleUr: 'مساجد مینجمنٹ سسٹم',
    descUr: 'نماز کے اوقات، امام و مؤذن شیڈول، مسجد فنڈ/چندہ حساب اور اعلاناتی ڈسپلے کا جامع نظام۔',
    descEn: 'Prayer display boards, congregation scheduling, and transparent Masjid ledger tools.',
  },
  {
    id: 'madaris',
    titleEn: 'Madrasa & Darul Ifta ERP',
    titleUr: 'مدارس و دارالافتاء سافٹ ویئر',
    descUr: 'طلبہ داخلہ، حاضری، حفظ و درسِ نظامی امتحانات، درجات اور فتاویٰ آرکائیو مینجمنٹ۔',
    descEn: 'Admissions, Hifz & Dars-e-Nizami grading, attendance, and Darul Ifta fatwa archive.',
  },
  {
    id: 'education',
    titleEn: 'Islamic Educational Suite',
    titleUr: 'تعلیمی و تحقیقی ای لرننگ',
    descUr: 'کثیر اللسانی آن لائن و آف لائن مکتبہ، تجوید مشق اور تدریسی نصاب پلیٹ فارم۔',
    descEn: 'Multilingual offline scholarly libraries, Tajweed drills, and curriculum platforms.',
  },
  {
    id: 'security',
    titleEn: 'Privacy & Security Utilities',
    titleUr: 'پرائیویسی و سیکیورٹی سافٹ ویئر',
    descUr: 'لوکل-فرسٹ ڈیٹا تحفظ، خاندانی و ادارہ جاتی محفوظ بیک اپ اور آف لائن کمیونیکیشن ٹولز (عنقریب)۔',
    descEn: 'Local-first privacy tools, institutional backup integrity, and secure utilities (launching soon).',
  },
];
