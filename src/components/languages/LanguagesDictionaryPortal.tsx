import React, { startTransition, useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Globe,
  GraduationCap,
  Layers,
  Printer,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { UiLang, isRtlLang } from '../../data/ecosystemLanguages';
import { getInnerLocale, resolveInnerLangBucket } from '../../data/innerPortalLocales';
import {
  DICTIONARY_ENTRIES,
  DictCategory,
  DictionaryEntry,
  LANGUAGE_PHRASES,
  LANGUAGE_TRACKS,
  LanguagePhrase,
  LanguageTrackInfo,
  PhraseCategory,
} from '../../data/languagesDictionaryData';
import {
  OnlineDictionaryResult,
  getLearnedPhraseIds,
  getSavedVocabIds,
  lookupOnlineEnglishDictionary,
  toggleLearnedPhraseId,
  toggleSavedVocabId,
} from '../../services/offlineDb';

export type LanguagesTab = 'dictionary' | 'learn-languages' | 'quran-roots' | 'saved';

interface LanguagesDictionaryPortalProps {
  uiLang?: UiLang;
  initialTab?: LanguagesTab;
  onConsumeInitialTab?: () => void;
}

interface LangPortalCopy {
  kicker: string;
  title: string;
  subtitle: string;
  tabDictionary: string;
  tabLearn: string;
  tabRoots: string;
  tabSaved: string;
  dictSearchPlaceholder: string;
  onlineLookupBtn: string;
  onlineSearching: string;
  onlineNoMatch: string;
  onlineHeading: string;
  allCategories: string;
  catRoots: string;
  catFiqh: string;
  catDaily: string;
  catTech: string;
  phraseAll: string;
  phraseGreetings: string;
  phraseMasjid: string;
  phraseDaily: string;
  phraseNumbers: string;
  flashcardMode: string;
  listMode: string;
  flipCard: string;
  listen: string;
  markLearned: string;
  learnedBadge: string;
  saveWord: string;
  savedWord: string;
  exportVocabTxt: string;
  rootLabel: string;
  exampleLabel: string;
  scriptGuide: string;
  studyTip: string;
  progressLabel: string;
  savedEmpty: string;
  noDictResults: string;
  close: string;
}

function getLangPortalCopy(bucket: ReturnType<typeof resolveInnerLangBucket>): LangPortalCopy {
  switch (bucket) {
    case 'ur':
      return {
        kicker: 'عالمی زبانیں، قرآنی مادے اور کثیر اللسانی لغت پورٹل',
        title: 'زبانیں سیکھیں اور کثیر اللسانی لغت (ڈکشنری)',
        subtitle:
          'عربی، اردو، انگریزی، بنگلہ، ہندی، ترکی، انڈونیشی اور فارسی سیکھنے کا عملی اسٹوڈیو — قرآنی جذور (Roots)، آڈیو تلفظ، فلیش کارڈز اور آن لائن انگلش ڈکشنری سمیت۔',
        tabDictionary: 'لغت و ڈکشنری',
        tabLearn: 'زبانیں سیکھیں (8 زبانیں)',
        tabRoots: 'قرآنی مادے (Roots)',
        tabSaved: 'محفوظ الفاظ',
        dictSearchPlaceholder: 'عربی، اردو، انگریزی یا مادہ تلاش کریں (مثلاً: علم، halal، network)...',
        onlineLookupBtn: 'آن لائن انگلش ڈکشنری میں دیکھیں',
        onlineSearching: 'انگلش لغت تلاش کی جا رہی ہے...',
        onlineNoMatch: 'آن لائن ڈکشنری میں اس لفظ کی کوئی اینٹری نہیں ملی یا انٹرنیٹ منقطع ہے۔',
        onlineHeading: 'آن لائن انگریزی لغت (آف لائن کیش شدہ)',
        allCategories: 'تمام اقسام',
        catRoots: 'قرآنی جذور',
        catFiqh: 'فقہ و عقائد',
        catDaily: 'روزمرہ و علمی',
        catTech: 'کمپیوٹر و سائنس',
        phraseAll: 'تمام جملے',
        phraseGreetings: 'سلام و آداب',
        phraseMasjid: 'مسجد و تعلیم',
        phraseDaily: 'سفر و روزمرہ',
        phraseNumbers: 'گنتی و وقت',
        flashcardMode: 'فلیش کارڈ مشق',
        listMode: 'فہرست دیکھیں',
        flipCard: 'ترجمہ پلٹیں / دیکھیں',
        listen: 'تلفظ سنیں',
        markLearned: 'سیکھ لیا',
        learnedBadge: 'یاد شدہ',
        saveWord: 'الفاظ میں محفوظ کریں',
        savedWord: 'محفوظ شدہ',
        exportVocabTxt: 'لغت TXT ڈاؤن لوڈ',
        rootLabel: 'مادہ:',
        exampleLabel: 'مثال و استعمال',
        scriptGuide: 'رسم الخط و قواعد',
        studyTip: 'عملی مشورہ',
        progressLabel: 'تعلیمی پیش رفت',
        savedEmpty: 'ابھی کوئی لفظ محفوظ نہیں کیا گیا — لغت کارڈ پر بک مارک دبائیں۔',
        noDictResults: 'آف لائن لغت میں کوئی لفظ نہیں ملا؛ انگریزی لفظ ہو تو اوپر آن لائن لغت بٹن دبائیں۔',
        close: 'بند کریں',
      };
    case 'ar':
      return {
        kicker: 'بوابة تعلّم اللغات والمعجم متعدد اللغات',
        title: 'تعلّم اللغات والمعجم والجذور القرآنية',
        subtitle:
          'استوديو عملي لتعلّم العربية والأردية والإنجليزية والبنغالية والهندية والتركية والإندونيسية والفارسية مع الجذور القرآنية والنطق الصوتي والبطاقات التعليمية.',
        tabDictionary: 'المعجم والقاموس',
        tabLearn: 'تعلّم اللغات (8 لغات)',
        tabRoots: 'الجذور القرآنية',
        tabSaved: 'الكلمات المحفوظة',
        dictSearchPlaceholder: 'ابحث بالعربية أو الإنجليزية أو الأردية...',
        onlineLookupBtn: 'بحث في القاموس الإنجليزي المباشر',
        onlineSearching: 'جارٍ البحث في القاموس...',
        onlineNoMatch: 'لم يُعثر على الكلمة أو يلزم اتصال بالإنترنت.',
        onlineHeading: 'نتائج القاموس الإنجليزي (محفوظ محلياً)',
        allCategories: 'كل الأقسام',
        catRoots: 'جذور قرآنية',
        catFiqh: 'مصطلحات فقهية',
        catDaily: 'يومي وعلمي',
        catTech: 'حاسوب وتقنية',
        phraseAll: 'جميع العبارات',
        phraseGreetings: 'التحية والآداب',
        phraseMasjid: 'المسجد والدراسة',
        phraseDaily: 'السفر واليوميات',
        phraseNumbers: 'الأرقام والوقت',
        flashcardMode: 'وضع البطاقات',
        listMode: 'عرض القائمة',
        flipCard: 'اقلب البطاقة',
        listen: 'استمع للنطق',
        markLearned: 'تم التعلّم',
        learnedBadge: 'متقَن',
        saveWord: 'حفظ الكلمة',
        savedWord: 'محفوظة',
        exportVocabTxt: 'تنزيل TXT',
        rootLabel: 'الجذر:',
        exampleLabel: 'مثال واستعمال',
        scriptGuide: 'الخط والقواعد',
        studyTip: 'نصيحة عملية',
        progressLabel: 'نسبة الإنجاز',
        savedEmpty: 'لا توجد كلمات محفوظة بعد.',
        noDictResults: 'لا توجد نتائج مطابقة في المعجم المحلي.',
        close: 'إغلاق',
      };
    case 'bn':
      return {
        kicker: 'ভাষা শিক্ষা, কুরআনিক মূল শব্দ ও বহুভাষিক অভিধান',
        title: 'ভাষা শিক্ষা স্টুডিও ও বহুভাষিক ডিকশনারি',
        subtitle:
          'আরবি, উর্দু, ইংরেজি, বাংলা, হিন্দি, তুর্কি, ইন্দোনেশীয় ও ফারসি শেখার সহজ মাধ্যম — কুরআনিক রুট, অডিও উচ্চারণ, ফ্ল্যাশকার্ড এবং অনলাইন ইংরেজি অভিধানসহ।',
        tabDictionary: 'বহুভাষিক অভিধান',
        tabLearn: 'ভাষা শিখুন (৮ ভাষা)',
        tabRoots: 'কুরআনিক রুট (মূল)',
        tabSaved: 'সংরক্ষিত শব্দ',
        dictSearchPlaceholder: 'আরবি, বাংলা, ইংরেজি বা মূল শব্দ খুঁজুন...',
        onlineLookupBtn: 'অনলাইন ইংরেজি অভিধানে খুঁজুন',
        onlineSearching: 'অনলাইনে খোঁজা হচ্ছে...',
        onlineNoMatch: 'শব্দটি পাওয়া যায়নি বা ইন্টারনেট সংযোগ নেই।',
        onlineHeading: 'অনলাইন ইংরেজি অভিধান (অফলাইনে ক্যাশড)',
        allCategories: 'সকল বিভাগ',
        catRoots: 'কুরআনিক রুট',
        catFiqh: 'ফিকহ ও পরিভাষা',
        catDaily: 'দৈনন্দিন ও শিক্ষা',
        catTech: 'প্রযুক্তি ও বিজ্ঞান',
        phraseAll: 'সকল বাক্য',
        phraseGreetings: 'সালাম ও শিষ্টাচার',
        phraseMasjid: 'মসজিদ ও অধ্যয়ন',
        phraseDaily: 'ভ্রমণ ও দৈনন্দিন',
        phraseNumbers: 'সংখ্যা ও সময়',
        flashcardMode: 'ফ্ল্যাশকার্ড অনুশীলন',
        listMode: 'তালিকা দেখুন',
        flipCard: 'অর্থ দেখুন / উল্টান',
        listen: 'উচ্চারণ শুনুন',
        markLearned: 'শেখা হয়েছে',
        learnedBadge: 'শেখা সম্পন্ন',
        saveWord: 'শব্দ সংরক্ষণ',
        savedWord: 'সংরক্ষিত',
        exportVocabTxt: 'TXT ডাউনলোড',
        rootLabel: 'মূল:',
        exampleLabel: 'উদাহরণ',
        scriptGuide: 'লিপি ও ব্যাকরণ',
        studyTip: 'পড়ার পরামর্শ',
        progressLabel: 'শেখার অগ্রগতি',
        savedEmpty: 'এখনো কোনো শব্দ সংরক্ষণ করা হয়নি।',
        noDictResults: 'অফলাইন অভিধানে কোনো মিল পাওয়া যায়নি।',
        close: 'বন্ধ করুন',
      };
    case 'hi':
      return {
        kicker: 'भाषा शिक्षण, कुरआनी मूल और बहुभाषी शब्दकोश पोर्टल',
        title: 'भाषाएं सीखें और बहुभाषी डिक्शनरी',
        subtitle:
          'अरबी, उर्दू, अंग्रेज़ी, बांग्ला, हिंदी, तुर्की, इंडोनेशियाई और फ़ारसी सीखने का स्टूडियो — कुरआनी धातु (Roots), ऑडियो उच्चारण, फ़्लैशकार्ड और ऑनलाइन डिक्शनरी के साथ।',
        tabDictionary: 'शब्दकोश / डिक्शनरी',
        tabLearn: 'भाषाएं सीखें (8 भाषाएं)',
        tabRoots: 'कुरआनी मूल (Roots)',
        tabSaved: 'सहेजे गए शब्द',
        dictSearchPlaceholder: 'अरबी, हिंदी, उर्दू या अंग्रेज़ी शब्द खोजें...',
        onlineLookupBtn: 'ऑनलाइन अंग्रेज़ी डिक्शनरी देखें',
        onlineSearching: 'खोजा जा रहा है...',
        onlineNoMatch: 'ऑनलाइन डिक्शनरी में शब्द नहीं मिला या इंटरनेट बंद है।',
        onlineHeading: 'ऑनलाइन अंग्रेज़ी डिक्शनरी',
        allCategories: 'सभी श्रेणियां',
        catRoots: 'कुरआनी मूल',
        catFiqh: 'फ़िक़्ह शब्दावली',
        catDaily: 'दैनिक व शैक्षिक',
        catTech: 'कंप्यूटर व विज्ञान',
        phraseAll: 'सभी वाक्य',
        phraseGreetings: 'अभिवादन व शिष्टाचार',
        phraseMasjid: 'मस्जिद व अध्ययन',
        phraseDaily: 'यात्रा व दैनिक',
        phraseNumbers: 'गिनती व समय',
        flashcardMode: 'फ़्लैशकार्ड अभ्यास',
        listMode: 'सूची देखें',
        flipCard: 'कार्ड पलटें',
        listen: 'सुनें',
        markLearned: 'सीख लिया',
        learnedBadge: 'याद किया',
        saveWord: 'सहेजें',
        savedWord: 'सहेजा गया',
        exportVocabTxt: 'TXT डाउनलोड',
        rootLabel: 'मूल:',
        exampleLabel: 'उदाहरण',
        scriptGuide: 'लिपि व नियम',
        studyTip: 'अभ्यास सुझाव',
        progressLabel: 'प्रगति',
        savedEmpty: 'अभी कोई शब्द सहेजा नहीं गया है।',
        noDictResults: 'ऑफ़लाइन शब्दकोश में कोई शब्द नहीं मिला।',
        close: 'बंद करें',
      };
    case 'tr':
      return {
        kicker: 'Dil Öğrenme Stüdyosu ve Çok Dilli Sözlük',
        title: 'Diller ve Çok Dilli Sözlük (Lügat)',
        subtitle:
          'Arapça, Urduca, İngilizce, Bengalce, Hintçe, Türkçe, Endonezce ve Farsça için sesli telaffuz, bilgi kartları, Kur’an kökleri ve çevrimiçi İngilizce sözlük.',
        tabDictionary: 'Sözlük ve Lügat',
        tabLearn: 'Dil Öğren (8 Dil)',
        tabRoots: 'Kur’an Kökleri',
        tabSaved: 'Kayıtlı Kelimeler',
        dictSearchPlaceholder: 'Arapça, Türkçe, İngilizce veya kök arayın...',
        onlineLookupBtn: 'Çevrimiçi İngilizce Sözlükte Ara',
        onlineSearching: 'Aranıyor...',
        onlineNoMatch: 'Sonuç bulunamadı veya bağlantı yok.',
        onlineHeading: 'Çevrimiçi İngilizce Sözlük (Önbelleğe Alındı)',
        allCategories: 'Tümü',
        catRoots: 'Kur’an Kökleri',
        catFiqh: 'Fıkıh Terimleri',
        catDaily: 'Günlük ve Akademik',
        catTech: 'Bilgisayar ve Bilim',
        phraseAll: 'Tüm İfadeler',
        phraseGreetings: 'Selamlaşma',
        phraseMasjid: 'Mescid ve İlim',
        phraseDaily: 'Seyahat ve Günlük',
        phraseNumbers: 'Sayılar ve Zaman',
        flashcardMode: 'Kart Modu',
        listMode: 'Liste Modu',
        flipCard: 'Kartı Çevir',
        listen: 'Dinle',
        markLearned: 'Öğrendim',
        learnedBadge: 'Öğrenildi',
        saveWord: 'Kaydet',
        savedWord: 'Kayıtlı',
        exportVocabTxt: 'TXT İndir',
        rootLabel: 'Kök:',
        exampleLabel: 'Örnek',
        scriptGuide: 'Yazı ve Dil Bilgisi',
        studyTip: 'Çalışma İpucu',
        progressLabel: 'İlerleme',
        savedEmpty: 'Henüz kayıtlı kelime yok.',
        noDictResults: 'Çevrimdışı sözlükte sonuç bulunamadı.',
        close: 'Kapat',
      };
    case 'id':
      return {
        kicker: 'Studio Pembelajaran Bahasa & Kamus Multibahasa',
        title: 'Belajar Bahasa & Kamus Multibahasa',
        subtitle:
          'Kuasai Bahasa Arab, Urdu, Inggris, Bengali, Hindi, Turki, Indonesia, dan Persia dengan akar kata Al-Qur’an, audio pelafalan, kartu kilas, dan kamus Inggris online.',
        tabDictionary: 'Kamus & Leksikon',
        tabLearn: 'Belajar Bahasa (8 Bahasa)',
        tabRoots: 'Akar Kata Qur’ani',
        tabSaved: 'Kosakata Tersimpan',
        dictSearchPlaceholder: 'Cari kata Arab, Indonesia, Inggris, atau akar kata...',
        onlineLookupBtn: 'Cari di Kamus Inggris Online',
        onlineSearching: 'Mencari di kamus online...',
        onlineNoMatch: 'Entri tidak ditemukan atau offline.',
        onlineHeading: 'Kamus Inggris Online (Tersimpan Lokal)',
        allCategories: 'Semua Kategori',
        catRoots: 'Akar Kata Qur’ani',
        catFiqh: 'Istilah Fikih',
        catDaily: 'Harian & Akademik',
        catTech: 'Komputer & Sains',
        phraseAll: 'Semua Frasa',
        phraseGreetings: 'Salam & Adab',
        phraseMasjid: 'Masjid & Belajar',
        phraseDaily: 'Perjalanan & Harian',
        phraseNumbers: 'Angka & Waktu',
        flashcardMode: 'Mode Kartu Kilas',
        listMode: 'Tampilan Daftar',
        flipCard: 'Balik Kartu',
        listen: 'Dengarkan',
        markLearned: 'Sudah Hafal',
        learnedBadge: 'Dikuasai',
        saveWord: 'Simpan Kata',
        savedWord: 'Tersimpan',
        exportVocabTxt: 'Unduh TXT',
        rootLabel: 'Akar:',
        exampleLabel: 'Contoh Pemakaian',
        scriptGuide: 'Aksara & Tata Bahasa',
        studyTip: 'Tips Belajar',
        progressLabel: 'Kemajuan Belajar',
        savedEmpty: 'Belum ada kosakata yang disimpan.',
        noDictResults: 'Tidak ada hasil di kamus offline.',
        close: 'Tutup',
      };
    default:
      return {
        kicker: 'Global Languages, Quranic Roots & Multilingual Lexicon',
        title: 'Languages Learning Studio & Multilingual Dictionary',
        subtitle:
          'Learn Arabic, Urdu, English, Bengali, Hindi, Turkish, Indonesian & Persian with spoken pronunciation, flashcards, Quranic roots, and an offline-cached English dictionary.',
        tabDictionary: 'Multilingual Dictionary',
        tabLearn: 'Learn Languages (8 Tracks)',
        tabRoots: 'Quranic Roots',
        tabSaved: 'Saved Vocabulary',
        dictSearchPlaceholder: 'Search Arabic, English, Urdu, root, or tech term...',
        onlineLookupBtn: 'Lookup Online English Dictionary',
        onlineSearching: 'Searching online English dictionary...',
        onlineNoMatch: 'No entry found online or internet connection is unavailable.',
        onlineHeading: 'Online English Dictionary (Cached Offline)',
        allCategories: 'All Categories',
        catRoots: 'Quranic Roots',
        catFiqh: 'Fiqh & Scholarship',
        catDaily: 'Daily & Academic',
        catTech: 'Computing & Science',
        phraseAll: 'All Phrases',
        phraseGreetings: 'Greetings & Adab',
        phraseMasjid: 'Masjid & Study',
        phraseDaily: 'Travel & Daily',
        phraseNumbers: 'Numbers & Time',
        flashcardMode: 'Flashcard Mode',
        listMode: 'List Mode',
        flipCard: 'Flip Card',
        listen: 'Listen',
        markLearned: 'Mark Learned',
        learnedBadge: 'Learned',
        saveWord: 'Save Word',
        savedWord: 'Saved',
        exportVocabTxt: 'Export TXT',
        rootLabel: 'Root:',
        exampleLabel: 'Usage & Example',
        scriptGuide: 'Script & Grammar',
        studyTip: 'Study Tip',
        progressLabel: 'Learning Progress',
        savedEmpty: 'No saved words yet — bookmark any word from the dictionary to review offline.',
        noDictResults: 'No matching offline entry — try an English word with Online Lookup above.',
        close: 'Close',
      };
  }
}

export const LanguagesDictionaryPortal: React.FC<LanguagesDictionaryPortalProps> = ({
  uiLang = 'en',
  initialTab,
  onConsumeInitialTab,
}) => {
  const bucket = resolveInnerLangBucket(uiLang);
  const copy = useMemo(() => getLangPortalCopy(bucket), [bucket]);
  const inner = getInnerLocale(uiLang);
  const isRtl = isRtlLang(uiLang);
  const isUrduLike = bucket === 'ur';

  const [activeTab, setActiveTab] = useState<LanguagesTab>(initialTab || 'dictionary');
  const [dictQuery, setDictQuery] = useState('');
  const [dictCategory, setDictCategory] = useState<DictCategory | 'all'>('all');

  const [selectedTrack, setSelectedTrack] = useState<LanguageTrackInfo['code']>(
    bucket === 'ur' ? 'ar' : bucket === 'ar' ? 'en' : 'ar'
  );
  const [phraseCategory, setPhraseCategory] = useState<PhraseCategory | 'all'>('all');
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [flashIdx, setFlashIdx] = useState(0);
  const [flashFlipped, setFlashFlipped] = useState(false);

  const [savedVocabIds, setSavedVocabIds] = useState<string[]>([]);
  const [learnedPhraseIds, setLearnedPhraseIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Online English Dictionary Lookup State
  const [onlineLoading, setOnlineLoading] = useState(false);
  const [onlineResult, setOnlineResult] = useState<OnlineDictionaryResult | null>(null);
  const [onlineError, setOnlineError] = useState<string | null>(null);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
      onConsumeInitialTab?.();
    }
  }, [initialTab, onConsumeInitialTab]);

  useEffect(() => {
    getSavedVocabIds().then(setSavedVocabIds).catch(() => {});
    getLearnedPhraseIds().then(setLearnedPhraseIds).catch(() => {});
  }, []);

  const handleToggleTab = (tab: LanguagesTab) => {
    startTransition(() => {
      if (tab === 'dictionary') {
        setActiveTab('dictionary');
      } else {
        setActiveTab(prev => (prev === tab ? 'dictionary' : tab));
      }
    });
  };

  const speakText = (text: string, langCode: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = langCode;
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore synthesis errors
    }
  };

  const playRemoteOrSpeechAudio = (audioUrl: string | undefined, word: string) => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play().catch(() => speakText(word, 'en-US'));
      return;
    }
    speakText(word, 'en-US');
  };

  const handleCopyEntry = (entry: DictionaryEntry) => {
    const payload = `${entry.arabic} (${entry.transliteration})\nUrdu: ${entry.ur}\nEnglish: ${entry.en}\nBangla: ${entry.bn}\nHindi: ${entry.hi}\nTurkish: ${entry.tr}\nIndonesian: ${entry.idLabel}`;
    navigator.clipboard?.writeText(payload).catch(() => {});
    setCopiedId(entry.id);
    window.setTimeout(() => setCopiedId(prev => (prev === entry.id ? null : prev)), 1500);
  };

  const handleToggleVocab = async (id: string) => {
    const updated = await toggleSavedVocabId(id);
    setSavedVocabIds(updated);
  };

  const handleTogglePhrase = async (id: string) => {
    const updated = await toggleLearnedPhraseId(id);
    setLearnedPhraseIds(updated);
  };

  const isEnglishSearchCandidate = useMemo(() => {
    const clean = dictQuery.trim();
    return /^[a-zA-Z-]{2,}$/.test(clean);
  }, [dictQuery]);

  const handleLookupOnlineEnglish = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const targetWord = dictQuery.trim();
    if (!targetWord) return;
    setOnlineLoading(true);
    setOnlineError(null);
    const res = await lookupOnlineEnglishDictionary(targetWord);
    setOnlineLoading(false);
    if (!res) {
      setOnlineResult(null);
      setOnlineError(copy.onlineNoMatch);
    } else {
      setOnlineResult(res);
    }
  };

  const filteredDictionary = useMemo(() => {
    const q = dictQuery.trim().toLowerCase();
    return DICTIONARY_ENTRIES.filter(entry => {
      if (activeTab === 'quran-roots' && entry.category !== 'quranic-roots' && !entry.arabicRoot) {
        return false;
      }
      if (activeTab === 'saved' && !savedVocabIds.includes(entry.id)) {
        return false;
      }
      if (activeTab === 'dictionary' && dictCategory !== 'all' && entry.category !== dictCategory) {
        return false;
      }
      if (!q) return true;
      return (
        entry.arabic.toLowerCase().includes(q) ||
        (entry.arabicRoot && entry.arabicRoot.toLowerCase().includes(q)) ||
        entry.transliteration.toLowerCase().includes(q) ||
        entry.ur.toLowerCase().includes(q) ||
        entry.en.toLowerCase().includes(q) ||
        entry.bn.toLowerCase().includes(q) ||
        entry.hi.toLowerCase().includes(q) ||
        entry.tr.toLowerCase().includes(q) ||
        entry.idLabel.toLowerCase().includes(q)
      );
    });
  }, [activeTab, dictCategory, dictQuery, savedVocabIds]);

  const activeTrackInfo = useMemo(
    () => LANGUAGE_TRACKS.find(t => t.code === selectedTrack) || LANGUAGE_TRACKS[0],
    [selectedTrack]
  );

  const filteredPhrases = useMemo(() => {
    return phraseCategory === 'all'
      ? LANGUAGE_PHRASES
      : LANGUAGE_PHRASES.filter(p => p.category === phraseCategory);
  }, [phraseCategory]);

  const safeFlashIdx = filteredPhrases.length > 0 ? flashIdx % filteredPhrases.length : 0;
  const currentFlashPhrase = filteredPhrases[safeFlashIdx];

  const getPhraseInTrack = (p: LanguagePhrase, track: LanguageTrackInfo['code']): string => {
    switch (track) {
      case 'ar':
        return p.ar;
      case 'ur':
        return p.ur;
      case 'en':
        return p.en;
      case 'bn':
        return p.bn;
      case 'hi':
        return p.hi;
      case 'tr':
        return p.tr;
      case 'id':
        return p.idText;
      case 'fa':
        return p.fa;
    }
  };

  const getUiMeaningForPhrase = (p: LanguagePhrase): string => {
    switch (bucket) {
      case 'ur':
        return p.ur;
      case 'ar':
        return p.ar;
      case 'bn':
        return p.bn;
      case 'hi':
        return p.hi;
      case 'tr':
        return p.tr;
      case 'id':
        return p.idText;
      default:
        return p.en;
    }
  };

  const handleExportTxt = () => {
    const rows = filteredDictionary.map(
      e =>
        `${e.arabic} (${e.transliteration})${e.arabicRoot ? ` [Root: ${e.arabicRoot}]` : ''}\n  Urdu: ${e.ur}\n  English: ${e.en}\n  Bangla: ${e.bn}\n  Hindi: ${e.hi}\n  Turkish: ${e.tr}\n  Indonesian: ${e.idLabel}\n`
    );
    const blob = new Blob(
      [`QASMI ECOSYSTEM 360 — MULTILINGUAL DICTIONARY EXPORT\n\n${rows.join('\n')}`],
      { type: 'text/plain;charset=utf-8' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qasmi-multilingual-dictionary.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const dictCategoryPills: { id: DictCategory | 'all'; label: string }[] = [
    { id: 'all', label: copy.allCategories },
    { id: 'quranic-roots', label: copy.catRoots },
    { id: 'islamic-fiqh', label: copy.catFiqh },
    { id: 'daily-academic', label: copy.catDaily },
    { id: 'tech-science', label: copy.catTech },
  ];

  const phraseCategoryPills: { id: PhraseCategory | 'all'; label: string }[] = [
    { id: 'all', label: copy.phraseAll },
    { id: 'greetings', label: copy.phraseGreetings },
    { id: 'masjid-study', label: copy.phraseMasjid },
    { id: 'daily-travel', label: copy.phraseDaily },
    { id: 'numbers-time', label: copy.phraseNumbers },
  ];

  const learnedPct = Math.round(
    (learnedPhraseIds.length / Math.max(1, LANGUAGE_PHRASES.length)) * 100
  );

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
            <Globe className="w-4 h-4" />
            <span>{copy.kicker}</span>
          </div>
          <h1
            className={`text-2xl sm:text-3xl font-extrabold text-[var(--ink)] ${
              isUrduLike ? 'font-urdu leading-relaxed' : 'font-display'
            }`}
          >
            {copy.title}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{copy.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print shrink-0">
          <button
            type="button"
            onClick={handleExportTxt}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--accent)] text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5 text-[var(--emerald-ink)]" />
            <span>{copy.exportVocabTxt}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--accent)] text-xs font-bold"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>{inner.quranInner.printPdf}</span>
          </button>
        </div>
      </div>

      {/* Top Portal Tabs with strict ON/OFF tap-to-toggle */}
      <div className="flex flex-wrap gap-2 no-print">
        {(
          [
            {
              id: 'dictionary' as LanguagesTab,
              label: `${copy.tabDictionary} (${DICTIONARY_ENTRIES.length})`,
              icon: <BookOpen className="w-4 h-4" />,
            },
            {
              id: 'learn-languages' as LanguagesTab,
              label: copy.tabLearn,
              icon: <GraduationCap className="w-4 h-4" />,
            },
            {
              id: 'quran-roots' as LanguagesTab,
              label: copy.tabRoots,
              icon: <Sparkles className="w-4 h-4" />,
            },
            {
              id: 'saved' as LanguagesTab,
              label: `${copy.tabSaved} (${savedVocabIds.length})`,
              icon: <BookmarkCheck className="w-4 h-4" />,
            },
          ]
        ).map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleToggleTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors duration-100 ${
                isActive
                  ? 'bg-[var(--accent)] text-[#0A0F1D] border-[var(--accent)] shadow-md'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--hairline)] hover:border-[var(--accent)]/60 hover:text-[var(--ink)]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* MODE 1: DICTIONARY / QURAN ROOTS / SAVED VOCAB */}
      {activeTab !== 'learn-languages' && (
        <div className="space-y-5">
          {/* Search & Category Filter Card */}
          <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-4 sm:p-5 space-y-4 no-print">
            <form onSubmit={handleLookupOnlineEnglish} className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[var(--ink-muted)] absolute top-1/2 -translate-y-1/2 start-3" />
                <input
                  type="text"
                  value={dictQuery}
                  onChange={e => setDictQuery(e.target.value)}
                  placeholder={copy.dictSearchPlaceholder}
                  className="w-full ps-9 pe-9 py-2.5 rounded-xl bg-[var(--canvas)] border border-[var(--hairline)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                />
                {dictQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setDictQuery('');
                      setOnlineResult(null);
                      setOnlineError(null);
                    }}
                    className="absolute top-1/2 -translate-y-1/2 end-2.5 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    aria-label={copy.close}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {isEnglishSearchCandidate && (
                <button
                  type="submit"
                  disabled={onlineLoading}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--emerald-ink)] text-[#0A0F1D] text-xs font-extrabold whitespace-nowrap hover:opacity-90 disabled:opacity-60"
                >
                  <Globe className="w-4 h-4" />
                  <span>{onlineLoading ? copy.onlineSearching : copy.onlineLookupBtn}</span>
                </button>
              )}
            </form>

            {activeTab === 'dictionary' && (
              <div className="flex flex-wrap gap-1.5">
                {dictCategoryPills.map(pill => {
                  const active = dictCategory === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setDictCategory(prev =>
                          prev === pill.id && pill.id !== 'all' ? 'all' : pill.id
                        )
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        active
                          ? 'bg-[var(--accent)]/20 border-[var(--accent)] text-[var(--accent)]'
                          : 'bg-[var(--surface-alt)] border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Online English Dictionary Result Panel */}
          {(onlineResult || onlineError) && (
            <div className="rounded-2xl border border-[var(--emerald-ink)]/50 bg-[var(--surface)] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[var(--emerald-ink)]" />
                  <h2 className="text-sm font-bold text-[var(--emerald-ink)]">
                    {copy.onlineHeading}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOnlineResult(null);
                    setOnlineError(null);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--surface-alt)] border border-[var(--hairline)] text-xs font-bold text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{copy.close}</span>
                </button>
              </div>

              {onlineError && <p className="text-sm text-amber-400">{onlineError}</p>}

              {onlineResult && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xl font-extrabold text-[var(--ink)]">
                      {onlineResult.word}
                    </span>
                    {onlineResult.phonetic && (
                      <span className="text-xs px-2 py-0.5 rounded bg-[var(--surface-alt)] text-[var(--accent)] font-mono">
                        {onlineResult.phonetic}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        playRemoteOrSpeechAudio(onlineResult.audioUrl, onlineResult.word)
                      }
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[var(--accent)]/15 text-[var(--accent)] text-xs font-bold hover:bg-[var(--accent)]/25"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{copy.listen}</span>
                    </button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-3">
                    {onlineResult.meanings.map((m, idx) => (
                      <div
                        key={`${m.partOfSpeech}-${idx}`}
                        className="rounded-xl border border-[var(--hairline)] bg-[var(--canvas)]/60 p-3 space-y-1.5"
                      >
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                          {m.partOfSpeech}
                        </div>
                        <ul className="space-y-1.5 text-xs text-[var(--ink)]">
                          {m.definitions.map((d, dIdx) => (
                            <li key={dIdx} className="leading-relaxed">
                              • {d.definition}
                              {d.example && (
                                <span className="block text-[11px] text-[var(--ink-muted)] italic mt-0.5">
                                  “{d.example}”
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Dictionary Entries Grid */}
          {filteredDictionary.length === 0 ? (
            <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--ink-muted)]">
              {activeTab === 'saved' ? copy.savedEmpty : copy.noDictResults}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {filteredDictionary.map(entry => {
                const isSaved = savedVocabIds.includes(entry.id);
                const isCopied = copiedId === entry.id;
                return (
                  <article
                    key={entry.id}
                    className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent)]/50 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              dir="rtl"
                              className="text-2xl font-bold text-[var(--accent)] font-arabic"
                            >
                              {entry.arabic}
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded bg-[var(--surface-alt)] text-[var(--ink-muted)] font-mono">
                              {entry.transliteration}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded border border-[var(--hairline)] text-[var(--emerald-ink)]">
                              {entry.pos}
                            </span>
                          </div>
                          {entry.arabicRoot && (
                            <div className="mt-1 text-xs text-[var(--ink-muted)]">
                              <span className="font-bold text-[var(--ink)]">{copy.rootLabel}</span>{' '}
                              <span dir="rtl" className="font-arabic text-[var(--emerald-ink)] font-bold">
                                {entry.arabicRoot}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-1 no-print shrink-0">
                          <button
                            type="button"
                            onClick={() => speakText(entry.arabic, 'ar-SA')}
                            title={copy.listen}
                            className="p-2 rounded-lg bg-[var(--surface-alt)] border border-[var(--hairline)] text-[var(--accent)] hover:border-[var(--accent)]"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopyEntry(entry)}
                            title="Copy"
                            className="p-2 rounded-lg bg-[var(--surface-alt)] border border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                          >
                            {isCopied ? (
                              <Check className="w-3.5 h-3.5 text-[var(--emerald-ink)]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            aria-pressed={isSaved}
                            onClick={() => handleToggleVocab(entry.id)}
                            title={isSaved ? copy.savedWord : copy.saveWord}
                            className={`p-2 rounded-lg border ${
                              isSaved
                                ? 'bg-[var(--accent)]/20 border-[var(--accent)] text-[var(--accent)]'
                                : 'bg-[var(--surface-alt)] border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                            }`}
                          >
                            {isSaved ? (
                              <BookmarkCheck className="w-3.5 h-3.5" />
                            ) : (
                              <Bookmark className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* 6-Language Translation Matrix */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="rounded-xl bg-[var(--canvas)]/60 border border-white/5 p-2.5">
                          <span className="text-[10px] font-bold text-[var(--accent)] block">
                            اردو (Urdu)
                          </span>
                          <span dir="rtl" className="text-[var(--ink)] font-urdu leading-relaxed block">
                            {entry.ur}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[var(--canvas)]/60 border border-white/5 p-2.5">
                          <span className="text-[10px] font-bold text-[var(--emerald-ink)] block">
                            English
                          </span>
                          <span dir="ltr" className="text-[var(--ink)] font-medium block">
                            {entry.en}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[var(--canvas)]/60 border border-white/5 p-2.5">
                          <span className="text-[10px] font-bold text-[var(--ink-muted)] block">
                            বাংলা (Bangla)
                          </span>
                          <span dir="ltr" className="text-[var(--ink)] block">
                            {entry.bn}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[var(--canvas)]/60 border border-white/5 p-2.5">
                          <span className="text-[10px] font-bold text-[var(--ink-muted)] block">
                            हिन्दी (Hindi)
                          </span>
                          <span dir="ltr" className="text-[var(--ink)] block">
                            {entry.hi}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[var(--canvas)]/60 border border-white/5 p-2.5">
                          <span className="text-[10px] font-bold text-[var(--ink-muted)] block">
                            Türkçe (Turkish)
                          </span>
                          <span dir="ltr" className="text-[var(--ink)] block">
                            {entry.tr}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[var(--canvas)]/60 border border-white/5 p-2.5">
                          <span className="text-[10px] font-bold text-[var(--ink-muted)] block">
                            Bahasa Indonesia
                          </span>
                          <span dir="ltr" className="text-[var(--ink)] block">
                            {entry.idLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)]/60 p-3 text-xs space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                        {copy.exampleLabel}
                      </div>
                      <p dir="rtl" className="text-[var(--ink)] font-urdu leading-relaxed">
                        {entry.exampleUr}
                      </p>
                      <p dir="ltr" className="text-[var(--ink-muted)]">
                        {entry.exampleEn}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* MODE 2: LANGUAGE LEARNING STUDIO (8 LANGUAGES + FLASHCARDS) */}
      {activeTab === 'learn-languages' && (
        <div className="space-y-5">
          {/* Language Selector + Progress */}
          <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {LANGUAGE_TRACKS.map(track => {
                  const selected = selectedTrack === track.code;
                  return (
                    <button
                      key={track.code}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setSelectedTrack(track.code);
                        setFlashFlipped(false);
                      }}
                      className={`px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${
                        selected
                          ? 'bg-[var(--accent)] text-[#0A0F1D] border-[var(--accent)]'
                          : 'bg-[var(--surface-alt)] border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--accent)]/60'
                      }`}
                    >
                      <span>{track.nameNative}</span>
                      <span className="ms-1.5 opacity-80 text-[11px]">
                        ({isUrduLike || bucket === 'ar' ? track.nameUr : track.nameEn})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0 text-xs">
                <span className="text-[var(--ink-muted)] font-bold">{copy.progressLabel}:</span>
                <span className="px-2.5 py-1 rounded-lg bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-extrabold">
                  {learnedPhraseIds.length}/{LANGUAGE_PHRASES.length} ({learnedPct}%)
                </span>
              </div>
            </div>

            {/* Active Track Script & Tip Card */}
            <div className="grid md:grid-cols-2 gap-3 pt-2 border-t border-[var(--hairline)]">
              <div className="rounded-xl bg-[var(--canvas)]/70 border border-white/5 p-3.5 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                  {copy.scriptGuide}
                </div>
                <p className="text-xs text-[var(--ink)] leading-relaxed">
                  {isUrduLike || bucket === 'ar'
                    ? activeTrackInfo.scriptNotesUr
                    : activeTrackInfo.scriptNotesEn}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--canvas)]/70 border border-white/5 p-3.5 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--emerald-ink)]">
                  {copy.studyTip}
                </div>
                <p className="text-xs text-[var(--ink)] leading-relaxed">
                  {isUrduLike || bucket === 'ar' ? activeTrackInfo.tipUr : activeTrackInfo.tipEn}
                </p>
              </div>
            </div>

            {/* Phrase Categories & Flashcard Switch */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex flex-wrap gap-1.5">
                {phraseCategoryPills.map(pill => {
                  const active = phraseCategory === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setPhraseCategory(prev =>
                          prev === pill.id && pill.id !== 'all' ? 'all' : pill.id
                        );
                        setFlashIdx(0);
                        setFlashFlipped(false);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                        active
                          ? 'bg-[var(--accent)]/20 border-[var(--accent)] text-[var(--accent)]'
                          : 'bg-[var(--surface-alt)] border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                aria-pressed={flashcardMode}
                onClick={() => {
                  setFlashcardMode(prev => !prev);
                  setFlashFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold ${
                  flashcardMode
                    ? 'bg-[var(--emerald-ink)] text-[#0A0F1D] border-[var(--emerald-ink)]'
                    : 'bg-[var(--surface-alt)] text-[var(--ink)] border-[var(--hairline)] hover:border-[var(--accent)]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{flashcardMode ? copy.listMode : copy.flashcardMode}</span>
              </button>
            </div>
          </div>

          {/* Interactive Flashcard Deck OR Full Phrase List */}
          {flashcardMode && currentFlashPhrase ? (
            <div className="rounded-2xl border border-[var(--accent)]/50 bg-[var(--surface)] p-6 sm:p-8 max-w-2xl mx-auto space-y-5 text-center">
              <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span className="font-bold text-[var(--accent)]">
                  {activeTrackInfo.nameNative}
                </span>
                <span>
                  {safeFlashIdx + 1} / {filteredPhrases.length}
                </span>
              </div>

              <div
                onClick={() => setFlashFlipped(prev => !prev)}
                className="cursor-pointer rounded-2xl border border-[var(--hairline)] bg-[var(--canvas)]/70 p-6 sm:p-8 space-y-3 min-h-[180px] flex flex-col items-center justify-center"
              >
                <p
                  dir={
                    selectedTrack === 'ar' || selectedTrack === 'ur' || selectedTrack === 'fa'
                      ? 'rtl'
                      : 'ltr'
                  }
                  className="text-xl sm:text-2xl font-bold text-[var(--ink)] leading-relaxed"
                >
                  {getPhraseInTrack(currentFlashPhrase, selectedTrack)}
                </p>
                {selectedTrack === 'ar' && (
                  <p className="text-xs text-[var(--accent)] font-mono">
                    {currentFlashPhrase.arTranslit}
                  </p>
                )}

                {flashFlipped ? (
                  <div className="pt-3 border-t border-[var(--hairline)] w-full space-y-1.5">
                    <p className="text-sm font-bold text-[var(--emerald-ink)]">
                      {getUiMeaningForPhrase(currentFlashPhrase)}
                    </p>
                    <p dir="rtl" className="text-sm font-arabic text-[var(--ink-muted)]">
                      {currentFlashPhrase.ar}
                    </p>
                  </div>
                ) : (
                  <span className="text-xs text-[var(--ink-muted)] pt-2">
                    ({copy.flipCard})
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlashIdx(
                      prev => (prev - 1 + filteredPhrases.length) % filteredPhrases.length
                    );
                    setFlashFlipped(false);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] text-xs font-bold text-[var(--ink)]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setFlashFlipped(prev => !prev)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent)]/15 border border-[var(--accent)] text-xs font-bold text-[var(--accent)]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{copy.flipCard}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      getPhraseInTrack(currentFlashPhrase, selectedTrack),
                      activeTrackInfo.speechLang
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] text-xs font-bold text-[var(--ink)]"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>{copy.listen}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleTogglePhrase(currentFlashPhrase.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-bold ${
                    learnedPhraseIds.includes(currentFlashPhrase.id)
                      ? 'bg-[var(--emerald-ink)] text-[#0A0F1D] border-[var(--emerald-ink)]'
                      : 'bg-[var(--surface-alt)] text-[var(--ink)] border-[var(--hairline)]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {learnedPhraseIds.includes(currentFlashPhrase.id)
                      ? copy.learnedBadge
                      : copy.markLearned}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFlashIdx(prev => (prev + 1) % filteredPhrases.length);
                    setFlashFlipped(false);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] text-xs font-bold text-[var(--ink)]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {filteredPhrases.map(phrase => {
                const isLearned = learnedPhraseIds.includes(phrase.id);
                const targetText = getPhraseInTrack(phrase, selectedTrack);
                return (
                  <div
                    key={phrase.id}
                    className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3 hover:border-[var(--accent)]/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1 flex-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                          {activeTrackInfo.nameNative}
                        </div>
                        <p
                          dir={
                            selectedTrack === 'ar' ||
                            selectedTrack === 'ur' ||
                            selectedTrack === 'fa'
                              ? 'rtl'
                              : 'ltr'
                          }
                          className="text-base sm:text-lg font-bold text-[var(--ink)] leading-relaxed"
                        >
                          {targetText}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 no-print">
                        <button
                          type="button"
                          onClick={() => speakText(targetText, activeTrackInfo.speechLang)}
                          className="p-2 rounded-lg bg-[var(--surface-alt)] border border-[var(--hairline)] text-[var(--accent)] hover:border-[var(--accent)]"
                          title={copy.listen}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          aria-pressed={isLearned}
                          onClick={() => handleTogglePhrase(phrase.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border text-[11px] font-bold ${
                            isLearned
                              ? 'bg-[var(--emerald-ink)]/20 border-[var(--emerald-ink)] text-[var(--emerald-ink)]'
                              : 'bg-[var(--surface-alt)] border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isLearned ? copy.learnedBadge : copy.markLearned}</span>
                        </button>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[var(--canvas)]/60 border border-white/5 p-3 space-y-1.5 text-xs">
                      <div dir="rtl" className="font-arabic text-[var(--accent)] text-sm">
                        {phrase.ar}
                      </div>
                      <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {phrase.arTranslit}
                      </div>
                      <div className="text-[var(--ink)] pt-1 border-t border-white/5">
                        {getUiMeaningForPhrase(phrase)}
                      </div>
                      {bucket !== 'en' && (
                        <div dir="ltr" className="text-[11px] text-[var(--ink-muted)]">
                          {phrase.en}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
