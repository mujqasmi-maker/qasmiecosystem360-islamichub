export interface TafsirEdition {
  slug: string;
  title: string;
  subtitle: string;
  language: 'ur' | 'bn' | 'ar' | 'en';
  dir: 'rtl' | 'ltr';
}

export const TAFSIR_EDITIONS: TafsirEdition[] = [
  {
    slug: 'ur-tafsir-bayan-ul-quran',
    title: 'بیان القرآن',
    subtitle: 'جامع و مستند اردو تفسیر',
    language: 'ur',
    dir: 'rtl',
  },
  {
    slug: 'ur-tafseer-ibn-e-kaseer',
    title: 'تفسیر ابنِ کثیر',
    subtitle: 'تفسیر بالماثور (اردو)',
    language: 'ur',
    dir: 'rtl',
  },
  {
    slug: 'ur-tafsir-as-saadi-urdu',
    title: 'تفسیر السعدی',
    subtitle: 'آسان و فصیح اردو تفسیر',
    language: 'ur',
    dir: 'rtl',
  },
  {
    slug: 'ur-tazkirul-quran',
    title: 'تذکیر القرآن',
    subtitle: 'مفکرانہ و تدبری اردو تفسیر',
    language: 'ur',
    dir: 'rtl',
  },
  {
    slug: 'bn-tafseer-ibn-e-kaseer',
    title: 'তাফসীর ইবনে কাসীর (বাংলা) — تفسیر ابنِ کثیر بنگلہ',
    subtitle: 'তফসীরে ইবনে কাসীর (তাওহীদ পাবলিকেশন) · تفسیر بالماثور',
    language: 'bn',
    dir: 'ltr',
  },
  {
    slug: 'bn-tafsir-abu-bakr-zakaria',
    title: 'তাফসীরে আবু বকর যাকারিয়া (বাংলা) — تفسیر ابو بکر زکریا',
    subtitle: 'কিং ফাহাদ কুরআন প্রিন্টিং কমপ্লেক্স অনুবাদ ও তাফসীর',
    language: 'bn',
    dir: 'ltr',
  },
  {
    slug: 'bn-tafsir-ahsanul-bayaan',
    title: 'তাফসীর আহসানুল বায়ান (বাংলা) — تفسیر احسن البیان',
    subtitle: 'সহজ ও সংক্ষিপ্ত তাফসীর (বায়ান ফাউন্ডেশন)',
    language: 'bn',
    dir: 'ltr',
  },
  {
    slug: 'bn-tafisr-fathul-majid',
    title: 'তাফসীরে ফাতহুল মাজীদ (বাংলা) — تفسیر فتح المجید',
    subtitle: 'ফাতহুল মাজীদ তাফসীর ও তাওহীদের ব্যাখ্যা',
    language: 'bn',
    dir: 'ltr',
  },
  {
    slug: 'bengali-mokhtasar',
    title: 'আল-মুখতাসার ফী তাফসীরিল কুরআন (বাংলা) — المختصر بنگلہ',
    subtitle: 'কুরআন স্টাডিজ সেন্টার — আয়াত ভিত্তিক সংক্ষিপ্ত তাফসীর',
    language: 'bn',
    dir: 'ltr',
  },
  {
    slug: 'en-tafsir-maarif-ul-quran',
    title: 'معارف القرآن (انگریزی)',
    subtitle: 'مفتی محمد شفیع عثمانیؒ — Maarif-ul-Quran',
    language: 'en',
    dir: 'ltr',
  },
  {
    slug: 'ar-tafsir-muyassar',
    title: 'التفسير الميسر',
    subtitle: 'عربی مختصر و واضح تفسیر',
    language: 'ar',
    dir: 'rtl',
  },
  {
    slug: 'ar-tafsir-al-jalalayn',
    title: 'تفسير الجلالين',
    subtitle: 'درسِ نظامی نصاب — جلال الدین محلی و سیوطیؒ',
    language: 'ar',
    dir: 'rtl',
  },
  {
    slug: 'en-tafisr-ibn-kathir',
    title: 'Tafsir Ibn Kathir (English)',
    subtitle: 'Classical Hadith-based commentary',
    language: 'en',
    dir: 'ltr',
  },
];

export interface ReciterOption {
  id: string;
  folder: string;
  nameUr: string;
  styleUr: string;
}

export const RECITERS: ReciterOption[] = [
  { id: 'husary', folder: 'Husary_128kbps', nameUr: 'شیخ محمود خلیل الحصریؒ', styleUr: 'حفظ و تجوید کے لیے معلمی لہجہ' },
  { id: 'alafasy', folder: 'Alafasy_128kbps', nameUr: 'شیخ مشاری راشد العفاسی', styleUr: 'دلکش ترتیل' },
  { id: 'minshawy', folder: 'Minshawy_Murattal_128kbps', nameUr: 'شیخ محمد صدیق المنشاویؒ', styleUr: 'خوش الحان خشوع' },
  { id: 'abdulbasit', folder: 'Abdul_Basit_Murattal_192kbps', nameUr: 'شیخ عبدالباسط عبدالصمدؒ', styleUr: 'مرتل معیاری قراءت' },
  { id: 'sudais', folder: 'Abdurrahmaan_As-Sudais_192kbps', nameUr: 'شیخ عبدالرحمٰن السدیس', styleUr: 'مسجدِ حرام مکہ' },
  { id: 'shuraim', folder: 'Saood_ash-Shuraym_128kbps', nameUr: 'شیخ سعود الشریم', styleUr: 'مسجدِ حرام مکہ' },
  { id: 'hudhaify', folder: 'Hudhaify_128kbps', nameUr: 'شیخ علی الحذیفی', styleUr: 'مسجدِ نبوی مدینہ' },
  { id: 'mahermuaiqly', folder: 'MaherAlMuaiqly128kbps', nameUr: 'شیخ ماہر المعیقلی', styleUr: 'مسجدِ حرام مکہ' },
];

export function getAyahAudioUrl(surah: number, ayahInSurah: number, reciterId: string): string {
  const reciter = RECITERS.find(r => r.id === reciterId) || RECITERS[0];
  const s = String(surah).padStart(3, '0');
  const a = String(ayahInSurah).padStart(3, '0');
  return `https://everyayah.com/data/${reciter.folder}/${s}${a}.mp3`;
}
