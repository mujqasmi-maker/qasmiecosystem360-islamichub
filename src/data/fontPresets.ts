export type QuranArabicFontId =
  | 'auto'
  | 'scheherazade'
  | 'amiri-quran'
  | 'lateef'
  | 'noto-naskh'
  | 'amiri';

export type UrduReadingFontId =
  | 'noto-nastaliq'
  | 'gulzar'
  | 'jameel-noori'
  | 'urdu-naskh'
  | 'amiri-urdu';

export interface FontPresetOption<T extends string> {
  id: T;
  labelEn: string;
  labelUr: string;
  labelAr: string;
  cssFamily: string;
  sample: string;
}

export const QURAN_ARABIC_FONTS: FontPresetOption<QuranArabicFontId>[] = [
  {
    id: 'auto',
    labelEn: 'Auto (Indo-Pak / Madani)',
    labelUr: 'خودکار (حفاظی / مدنی)',
    labelAr: 'تلقائي (حسب المصحف)',
    cssFamily: '',
    sample: 'بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ',
  },
  {
    id: 'scheherazade',
    labelEn: 'Scheherazade New (Indo-Pak)',
    labelUr: 'شہرزاد (برصغیر قرآنی خط)',
    labelAr: 'خط شهرزاد (نسخ هندي)',
    cssFamily: "'Scheherazade New', 'Amiri Quran', 'Amiri', serif",
    sample: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
  },
  {
    id: 'amiri-quran',
    labelEn: 'Amiri Quran (Madani Uthmani)',
    labelUr: 'امیری قرآن (مدنی مصحف)',
    labelAr: 'أميري قرآن (الرسم العثماني)',
    cssFamily: "'Amiri Quran', 'Scheherazade New', 'Amiri', serif",
    sample: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ',
  },
  {
    id: 'lateef',
    labelEn: 'Lateef (Clear South Asian)',
    labelUr: 'لطیف (واضح برصغیری خط)',
    labelAr: 'خط لطيف (واضح)',
    cssFamily: "'Lateef', 'Scheherazade New', 'Amiri', serif",
    sample: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
  },
  {
    id: 'noto-naskh',
    labelEn: 'Noto Naskh Arabic (Modern Crisp)',
    labelUr: 'نوٹو نسخ عربی (جدید صاف خط)',
    labelAr: 'نوتو نسخ (حديث واضح)',
    cssFamily: "'Noto Naskh Arabic', 'Amiri', serif",
    sample: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
  },
  {
    id: 'amiri',
    labelEn: 'Amiri (Classical Book Naskh)',
    labelUr: 'امیری کلاسیکل (کتابی خط)',
    labelAr: 'خط أميري الكلاسيكي',
    cssFamily: "'Amiri', 'Amiri Quran', serif",
    sample: 'رَبِّ زِدْنِي عِلْمًا',
  },
];

export const URDU_READING_FONTS: FontPresetOption<UrduReadingFontId>[] = [
  {
    id: 'noto-nastaliq',
    labelEn: 'Noto Nastaliq Urdu (Classic)',
    labelUr: 'نوٹو نستعلیق اردو (معیاری)',
    labelAr: 'نوتو نستعليق أردو',
    cssFamily: "'Noto Nastaliq Urdu', 'Gulzar', 'Amiri', serif",
    sample: 'قرآن و حدیث اور تفسیر کے مطالعہ کے لیے نستعلیق خط',
  },
  {
    id: 'gulzar',
    labelEn: 'Gulzar (Literary Book Nastaliq)',
    labelUr: 'گُلزار نستعلیق (کتابی پرنٹ)',
    labelAr: 'خط كلزار (نستعليق مطبعي)',
    cssFamily: "'Gulzar', 'Noto Nastaliq Urdu', 'Amiri', serif",
    sample: 'تفسیر، حدیث اور فقہی مسائل کی خوبصورت کتابی تحریر',
  },
  {
    id: 'jameel-noori',
    labelEn: 'Jameel Noori / System Nastaleeq',
    labelUr: 'جمیل نوری / علوی نستعلیق (ڈیوائس فونٹ)',
    labelAr: 'جميل نوري نستعليق',
    cssFamily:
      "'Jameel Noori Nastaleeq', 'Alvi Nastaleeq', 'Fajer Noori Nastalique', 'Noto Nastaliq Urdu', serif",
    sample: 'اگر ڈیوائس میں جمیل نوری موجود ہو تو وہی فعال ہوگا',
  },
  {
    id: 'urdu-naskh',
    labelEn: 'Noto Naskh Urdu (Fast Compact)',
    labelUr: 'نوٹو نسخ اردو (تیز و واضح)',
    labelAr: 'نوتو نسخ (سريع ومريح)',
    cssFamily: "'Noto Naskh Arabic', 'Poppins', sans-serif",
    sample: 'مختصر اور واضح نسخ خط برائے براؤزر و مطالعہ',
  },
  {
    id: 'amiri-urdu',
    labelEn: 'Amiri Naskh (Traditional Scholarly)',
    labelUr: 'امیری نسخ (علمی و روایتی)',
    labelAr: 'أميري نسخ',
    cssFamily: "'Amiri', 'Noto Naskh Arabic', serif",
    sample: 'درسِ نظامی اور متون کے ساتھ روایتی خطاطی انداز',
  },
];

export const QURAN_FONT_STORAGE_KEY = 'qasmi_quran_font';
export const URDU_FONT_STORAGE_KEY = 'qasmi_urdu_font';

export function getQuranFontPreset(id: string | null | undefined): FontPresetOption<QuranArabicFontId> {
  return QURAN_ARABIC_FONTS.find(f => f.id === id) || QURAN_ARABIC_FONTS[0];
}

export function getUrduFontPreset(id: string | null | undefined): FontPresetOption<UrduReadingFontId> {
  return URDU_READING_FONTS.find(f => f.id === id) || URDU_READING_FONTS[0];
}
