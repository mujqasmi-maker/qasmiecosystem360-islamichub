import React, { startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Feather,
  FileText,
  HardDrive,
  Maximize2,
  Minimize2,
  Moon,
  Printer,
  ScrollText,
  Search,
  Smile,
  Sparkles,
  Sun,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { UiLang, isRtlLang } from '../../data/ecosystemLanguages';
import { getInnerLocale, resolveInnerLangBucket } from '../../data/innerPortalLocales';
import {
  LITERATURE_LANG_ORDER,
  LITERATURE_WORKS,
  LiteratureCategory,
  LiteratureLang,
  LiteratureWork,
} from '../../data/literaturePoetryData';
import {
  UserEbookMeta,
  clearSavedLiteratureIds,
  deleteUserEbook,
  getLitReadingProgress,
  getSavedLiteratureIds,
  getUserEbookContent,
  getUserEbooksList,
  saveAllLiteratureIds,
  saveLitReadingProgress,
  saveUserEbook,
  toggleSavedLiteratureId,
} from '../../services/offlineDb';

export type LiteratureTab =
  | 'all'
  | 'history-criticism'
  | 'poetry-sharh'
  | 'satire-humor'
  | 'novels'
  | 'ereader'
  | 'offline';

interface LiteraturePortalProps {
  uiLang?: UiLang;
  initialTab?: LiteratureTab;
  onConsumeInitialTab?: () => void;
}

type PaperTheme = 'day' | 'parchment' | 'night';
type ReadFlowMode = 'paginated' | 'scroll';

interface LiteratureUiCopy {
  kicker: string;
  title: string;
  subtitle: string;
  tabAll: string;
  tabCriticism: string;
  tabPoetry: string;
  tabSatire: string;
  tabNovels: string;
  tabEreader: string;
  tabOffline: string;
  allLanguages: string;
  langPriorityNote: string;
  searchPlaceholder: string;
  saveAllOffline: string;
  clearOffline: string;
  savedOfflineLabel: string;
  saveOfflineBtn: string;
  removeOfflineBtn: string;
  openReaderBtn: string;
  closeReaderBtn: string;
  externalRefLabel: string;
  sharhShowBtn: string;
  sharhHideBtn: string;
  glossaryLabel: string;
  explanationLabel: string;
  modePaginated: string;
  modeScroll: string;
  themeDay: string;
  themeParchment: string;
  themeNight: string;
  chapterLabel: string;
  prevChapter: string;
  nextChapter: string;
  exportTxt: string;
  minRead: string;
  noResults: string;
  offlineEmpty: string;
  vaultTitle: string;
  vaultSubtitle: string;
  uploadBtn: string;
  uploadingLabel: string;
  vaultEmpty: string;
  deleteFile: string;
  openPdfBtn: string;
  openTxtBtn: string;
  pdfFallbackDownload: string;
  smoothEngineBadge: string;
  pageWord: string;
  ofWord: string;
  inBookSearch: string;
}

function getLiteratureUiCopy(
  bucket: ReturnType<typeof resolveInnerLangBucket>
): LiteratureUiCopy {
  switch (bucket) {
    case 'ur':
      return {
        kicker: 'عربی اولیت · اردو · انگریزی · بنگلہ و ہندی ساہتیہ + سموتھ ای ریڈر',
        title: 'ادب و شاعری، تنقید، طنز و مزاح اور ناولز لائبریری',
        subtitle:
          'زبان کی ترتیب: اولاً عربی، پھر اردو، انگریزی اور بنگلہ و ہندی ساہتیہ — ادب کی تعریف و تاریخ، اصولِ تنقید و عروض، حلِ لغات و تشریح کے ساتھ شاعری، طنز و مزاح، مشہور ناولز اور 60fps ہلکا پھلکا آف لائن ای ریڈر و پی ڈی ایف والٹ۔',
        tabAll: 'تمام ابواب',
        tabCriticism: 'تاریخِ ادب و تنقید',
        tabPoetry: 'شاعری، عروض و شرح',
        tabSatire: 'طنز و مزاح',
        tabNovels: 'ناولز و افسانے',
        tabEreader: 'سموتھ ای ریڈر و PDF',
        tabOffline: 'آف لائن محفوظ',
        allLanguages: 'تمام زبانیں',
        langPriorityNote: 'ترجیحی ترتیب: 1. عربی ← 2. اردو ← 3. انگریزی ← 4. بنگلہ ← 5. ہندی',
        searchPlaceholder: 'شاعر، ادیب، ناول، عروض، تنقید یا لفظ تلاش کریں...',
        saveAllOffline: 'تمام کتب آف لائن محفوظ کریں',
        clearOffline: 'آف لائن کیش صاف کریں',
        savedOfflineLabel: 'آف لائن محفوظ',
        saveOfflineBtn: 'آف لائن محفوظ کریں',
        removeOfflineBtn: 'آف لائن ہٹائیں',
        openReaderBtn: 'سموتھ ای ریڈر میں پڑھیں',
        closeReaderBtn: 'ریڈر بند کریں',
        externalRefLabel: 'آن لائن اضافی مآخذ',
        sharhShowBtn: 'حلِ لغات و تشریح دکھائیں',
        sharhHideBtn: 'تشریح چھپائیں',
        glossaryLabel: 'حلِ لغات و اصطلاحات',
        explanationLabel: 'تشریح و توضیح (سادہ نثر میں)',
        modePaginated: 'صفحہ موڈ (فوری)',
        modeScroll: 'اسکرول موڈ (مسلسل)',
        themeDay: 'سفید',
        themeParchment: 'کاغذی',
        themeNight: 'شب',
        chapterLabel: 'فصل / باب',
        prevChapter: 'پچھلا صفحہ',
        nextChapter: 'اگلا صفحہ',
        exportTxt: 'TXT ڈاؤن لوڈ',
        minRead: 'منٹ مطالعہ',
        noResults: 'تلاش کے مطابق کوئی ادبی مواد نہیں ملا۔',
        offlineEmpty:
          'ابھی کوئی کتاب آف لائن محفوظ نہیں ہے — کسی بھی کتاب پر «آف لائن محفوظ کریں» دبائیں۔',
        vaultTitle: 'ذاتی آف لائن PDF اور E-Book ریڈر (مکمل سموتھ 60fps انجن)',
        vaultSubtitle:
          'اپنے فون یا کمپیوٹر سے کوئی بھی PDF، TXT یا Markdown کتاب منتخب کریں؛ یہ براؤزر میں آف لائن محفوظ ہو جائے گی اور بنا کسی اٹکاؤ کے نیٹیو اسکرول/ٹچ انجن سے چلے گی۔',
        uploadBtn: 'PDF / TXT کتاب شامل کریں',
        uploadingLabel: 'محفوظ ہو رہا ہے...',
        vaultEmpty:
          'ابھی کوئی ذاتی PDF یا TXT کتاب شامل نہیں کی گئی۔ اوپر بٹن دبا کر کتاب کھولیں — ماؤس اور انگلی سے اسکرول بالکل رواں رہے گا۔',
        deleteFile: 'حذف کریں',
        openPdfBtn: 'PDF کھولیں',
        openTxtBtn: 'ای ریڈر میں پڑھیں',
        pdfFallbackDownload: 'PDF محفوظ کریں',
        smoothEngineBadge: '60fps لائٹ ویٹ ریڈر (No Lag)',
        pageWord: 'صفحہ',
        ofWord: 'از',
        inBookSearch: 'کتاب کے اندر تلاش...',
      };
    case 'ar':
      return {
        kicker: 'أولوية العربية · الأردية · الإنجليزية · البنغالية والهندية + قارئ إلكتروني فائق السلاسة',
        title: 'مكتبة الأدب والشعر والنقد والفكاهة والروايات',
        subtitle:
          'الترتيب اللغوي المعتمد: العربية أولاً، ثم الأردية، الإنجليزية، والبنغالية والهندية — تاريخ الأدب وأصول النقد، الشعر والعروض مع الشرح وحل الغريب، الفكاهة والروايات، مع قارئ إلكتروني ومستعرض PDF محلي فائق السلاسة.',
        tabAll: 'جميع الأقسام',
        tabCriticism: 'تاريخ الأدب والنقد',
        tabPoetry: 'الشعر والعروض والشرح',
        tabSatire: 'الظرف والفكاهة',
        tabNovels: 'الروايات والأعلام',
        tabEreader: 'القارئ السلس وPDF',
        tabOffline: 'المحفوظات دون إنترنت',
        allLanguages: 'جميع اللغات',
        langPriorityNote: 'الترتيب المعتمد: 1. العربية ← 2. الأردية ← 3. الإنجليزية ← 4. البنغالية ← 5. الهندية',
        searchPlaceholder: 'ابحث عن أديب أو شاعر أو رواية أو مصطلح نقدي...',
        saveAllOffline: 'حفظ الكل دون إنترنت',
        clearOffline: 'مسح المحفوظات',
        savedOfflineLabel: 'محفوظ محلياً',
        saveOfflineBtn: 'حفظ للقراءة دون نت',
        removeOfflineBtn: 'إزالة من المحفوظات',
        openReaderBtn: 'فتح في القارئ السلس',
        closeReaderBtn: 'إغلاق القارئ',
        externalRefLabel: 'مرجع مكتبي إضافي',
        sharhShowBtn: 'إظهار الشرح والمفردات',
        sharhHideBtn: 'إخفاء الشرح',
        glossaryLabel: 'حل المفردات والمصطلحات',
        explanationLabel: 'الشرح والتوضيح الميسر',
        modePaginated: 'تصفح الصفحات',
        modeScroll: 'تمرير متصل',
        themeDay: 'أبيض',
        themeParchment: 'ورقي',
        themeNight: 'ليلي',
        chapterLabel: 'الفصل',
        prevChapter: 'السابق',
        nextChapter: 'التالي',
        exportTxt: 'تصدير TXT',
        minRead: 'دقيقة قراءة',
        noResults: 'لم يتم العثور على نتائج مطابقة.',
        offlineEmpty: 'لا توجد كتب محفوظة محلياً بعد.',
        vaultTitle: 'خزنة الكتب وملفات PDF المحلية (تصفح سلس بدون بطء)',
        vaultSubtitle:
          'أضف ملفات PDF أو TXT أو MD من جهازك ليتم حفظها داخل المتصفح وتصفحها بسلاسة كاملة.',
        uploadBtn: 'إضافة ملف PDF أو TXT',
        uploadingLabel: 'جاري الحفظ...',
        vaultEmpty: 'لم تقم بإضافة كتب شخصية بعد. اختر ملف PDF أو نصاً من جهازك.',
        deleteFile: 'حذف',
        openPdfBtn: 'فتح PDF',
        openTxtBtn: 'فتح في القارئ',
        pdfFallbackDownload: 'تنزيل PDF',
        smoothEngineBadge: 'قارئ خفيف 60fps',
        pageWord: 'صفحة',
        ofWord: 'من',
        inBookSearch: 'بحث داخل الكتاب...',
      };
    case 'bn':
      return {
        kicker: 'আরবী অগ্রাধিকার · উর্দু · ইংরেজি · বাংলা ও হিন্দি সাহিত্য + স্মুথ ই-রিডার',
        title: 'সাহিত্য, কবিতা, সমালোচনা, রম্যরচনা ও উপন্যাস গ্রন্থাগার',
        subtitle:
          'ভাষার অগ্রাধিকার: প্রথমত আরবী, এরপর উর্দু, ইংরেজি এবং বাংলা ও হিন্দি সাহিত্য — সাহিত্যের ইতিহাস ও সমালোচনার মূলনীতি, শব্দার্থ ও ব্যাখ্যাসহ কবিতা ও ছন্দ, রম্যসাহিত্য, ধ্রুপদী উপন্যাস এবং হালকা 60fps অফলাইন পিডিএফ ও ই-বুক রিডার।',
        tabAll: 'সব বিভাগ',
        tabCriticism: 'ইতিহাস ও সমালোচনা',
        tabPoetry: 'কবিতা, ছন্দ ও ব্যাখ্যা',
        tabSatire: 'রম্য ও হাস্যরস',
        tabNovels: 'উপন্যাস ও কথাশিল্প',
        tabEreader: 'স্মুথ ই-রিডার ও PDF',
        tabOffline: 'অফলাইন সংরক্ষিত',
        allLanguages: 'সব ভাষা',
        langPriorityNote: 'অগ্রাধিকার ক্রম: ১. আরবী → ২. উর্দু → ৩. ইংরেজি → ৪. বাংলা → ৫. হিন্দি',
        searchPlaceholder: 'কবি, লেখক, উপন্যাস, ছন্দ বা সমালোচনা খুঁজুন...',
        saveAllOffline: 'সব বই অফলাইনে সেভ করুন',
        clearOffline: 'অফলাইন ক্যাশ মুছুন',
        savedOfflineLabel: 'অফলাইনে সেভ করা',
        saveOfflineBtn: 'অফলাইনে সেভ করুন',
        removeOfflineBtn: 'অফলাইন সরান',
        openReaderBtn: 'স্মুথ ই-রিডারে পড়ুন',
        closeReaderBtn: 'রিডার বন্ধ করুন',
        externalRefLabel: 'সহায়ক অনলাইন সূত্র',
        sharhShowBtn: 'শব্দার্থ ও ব্যাখ্যা দেখুন',
        sharhHideBtn: 'ব্যাখ্যা লুকান',
        glossaryLabel: 'শব্দার্থ ও পরিভাষা',
        explanationLabel: 'সহজ সরল ব্যাখ্যা ও তাৎপর্য',
        modePaginated: 'পৃষ্ঠা মোড',
        modeScroll: 'স্ক্রল মোড',
        themeDay: 'সাদা',
        themeParchment: 'কাগজ',
        themeNight: 'রাত',
        chapterLabel: 'অধ্যায়',
        prevChapter: 'আগের পৃষ্ঠা',
        nextChapter: 'পরের পৃষ্ঠা',
        exportTxt: 'TXT ডাউনলোড',
        minRead: 'মিনিট পাঠ',
        noResults: 'কোনো সাহিত্যকর্ম পাওয়া যায়নি।',
        offlineEmpty: 'এখনো কোনো বই অফলাইনে সংরক্ষণ করা হয়নি।',
        vaultTitle: 'ব্যক্তিগত অফলাইন PDF ও ই-বুক রিডার (ল্যাগ-মুক্ত 60fps)',
        vaultSubtitle:
          'আপনার ডিভাইস থেকে PDF, TXT বা MD ফাইল যোগ করুন — অফলাইনে সংরক্ষিত থাকবে এবং মাউস বা আঙুলের স্পর্শে মসৃণভাবে স্ক্রল হবে।',
        uploadBtn: 'PDF / TXT বই যোগ করুন',
        uploadingLabel: 'সংরক্ষণ হচ্ছে...',
        vaultEmpty: 'এখনো কোনো ব্যক্তিগত PDF বা TXT ফাইল যোগ করা হয়নি।',
        deleteFile: 'মুছুন',
        openPdfBtn: 'PDF খুলুন',
        openTxtBtn: 'ই-রিডারে পড়ুন',
        pdfFallbackDownload: 'PDF ডাউনলোড',
        smoothEngineBadge: 'হালকা 60fps রিডার',
        pageWord: 'পৃষ্ঠা',
        ofWord: '/',
        inBookSearch: 'বইয়ের ভেতরে খুঁজুন...',
      };
    case 'hi':
      return {
        kicker: 'अरबी प्रथम · उर्दू · अंग्रेज़ी · बांग्ला व हिंदी साहित्य + स्मूथ ई-रीडर',
        title: 'साहित्य, कविता, आलोचना, व्यंग्य और उपन्यास पुस्तकालय',
        subtitle:
          'भाषा प्राथमिकता क्रम: सबसे पहले अरबी, फिर उर्दू, अंग्रेज़ी, बांग्ला और हिंदी साहित्य — साहित्य का इतिहास व आलोचना, शब्दार्थ व व्याख्या सहित कविता और छंद, हास्य-व्यंग्य, प्रसिद्ध उपन्यास तथा हल्का 60fps ऑफ़लाइन ई-रीडर एवं PDF वॉल्ट।',
        tabAll: 'सभी विभाग',
        tabCriticism: 'इतिहास व आलोचना',
        tabPoetry: 'कविता, छंद व व्याख्या',
        tabSatire: 'हास्य-व्यंग्य',
        tabNovels: 'उपन्यास व कथाकार',
        tabEreader: 'स्मूथ ई-रीडर व PDF',
        tabOffline: 'ऑफ़लाइन सहेजा गया',
        allLanguages: 'सभी भाषाएँ',
        langPriorityNote: 'प्राथमिकता क्रम: 1. अरबी → 2. उर्दू → 3. अंग्रेज़ी → 4. बांग्ला → 5. हिंदी',
        searchPlaceholder: 'कवि, लेखक, उपन्यास, छंद या शब्द खोजें...',
        saveAllOffline: 'सभी पुस्तकें ऑफ़लाइन सहेजें',
        clearOffline: 'ऑफ़लाइन कैश साफ़ करें',
        savedOfflineLabel: 'ऑफ़लाइन सहेजा गया',
        saveOfflineBtn: 'ऑफ़लाइन सहेजें',
        removeOfflineBtn: 'ऑफ़लाइन हटाएँ',
        openReaderBtn: 'स्मूथ ई-रीडर में पढ़ें',
        closeReaderBtn: 'रीडर बंद करें',
        externalRefLabel: 'अतिरिक्त ऑनलाइन स्रोत',
        sharhShowBtn: 'शब्दार्थ व व्याख्या देखें',
        sharhHideBtn: 'व्याख्या छिपाएँ',
        glossaryLabel: 'कठिन शब्दार्थ व टिप्पणी',
        explanationLabel: 'सरल व्याख्या व भावार्थ',
        modePaginated: 'पृष्ठ मोड',
        modeScroll: 'स्क्रॉल मोड',
        themeDay: 'सफ़ेद',
        themeParchment: 'पर्चमेंट',
        themeNight: 'रात्रि',
        chapterLabel: 'अध्याय',
        prevChapter: 'पिछला पृष्ठ',
        nextChapter: 'अगला पृष्ठ',
        exportTxt: 'TXT डाउनलोड',
        minRead: 'मिनट पठन',
        noResults: 'कोई साहित्यिक सामग्री नहीं मिली।',
        offlineEmpty: 'अभी कोई पुस्तक ऑफ़लाइन सहेजी नहीं गई है।',
        vaultTitle: 'निजी ऑफ़लाइन PDF व ई-बुक रीडर (लैग-मुक्त 60fps)',
        vaultSubtitle:
          'अपने डिवाइस से PDF, TXT या MD पुस्तक जोड़ें — यह ब्राउज़र में ऑफ़लाइन रहेगी और बिना अटके सहजता से स्क्रॉल होगी।',
        uploadBtn: 'PDF / TXT पुस्तक जोड़ें',
        uploadingLabel: 'सहेजा जा रहा है...',
        vaultEmpty: 'अभी कोई निजी PDF या TXT पुस्तक नहीं जोड़ी गई है।',
        deleteFile: 'हटाएँ',
        openPdfBtn: 'PDF खोलें',
        openTxtBtn: 'ई-रीडर में पढ़ें',
        pdfFallbackDownload: 'PDF डाउनलोड',
        smoothEngineBadge: '60fps लाइटवेट रीडर',
        pageWord: 'पृष्ठ',
        ofWord: '/',
        inBookSearch: 'पुस्तक के भीतर खोजें...',
      };
    default:
      return {
        kicker: 'Arabic First · Urdu · English · Bengali & Hindi + Ultra-Smooth E-Reader',
        title: 'Literature, Criticism, Poetry & Sharh, Satire & Novels',
        subtitle:
          'Strict language hierarchy: 1st Arabic, then Urdu, English, Bengali & Hindi — What is Literature & Criticism, Prosody & Poetry with Glossary/Sharh explanations, Classical Satire & Humor, Great Novels, and a zero-lag 60fps Offline PDF & E-Book Reader.',
        tabAll: 'All Sections',
        tabCriticism: 'History & Criticism',
        tabPoetry: 'Poetry, Prosody & Sharh',
        tabSatire: 'Satire & Humor',
        tabNovels: 'Novels & Masters',
        tabEreader: 'Smooth E-Reader & PDF',
        tabOffline: 'Offline Saved',
        allLanguages: 'All Languages',
        langPriorityNote: 'Priority Order: 1. Arabic → 2. Urdu → 3. English → 4. Bengali → 5. Hindi',
        searchPlaceholder: 'Search poet, author, novel, prosody, criticism...',
        saveAllOffline: 'Save All Works Offline',
        clearOffline: 'Clear Offline Cache',
        savedOfflineLabel: 'Saved Offline',
        saveOfflineBtn: 'Save Offline',
        removeOfflineBtn: 'Remove Offline',
        openReaderBtn: 'Open Smooth E-Reader',
        closeReaderBtn: 'Close Reader',
        externalRefLabel: 'Secondary Archive Link',
        sharhShowBtn: 'Show Glossary & Sharh',
        sharhHideBtn: 'Hide Sharh',
        glossaryLabel: 'Vocabulary & Technical Glossary',
        explanationLabel: 'Plain-Prose Explanation (Sharh / Tawzih)',
        modePaginated: 'Page Flip Mode',
        modeScroll: 'Smooth Scroll Mode',
        themeDay: 'Day',
        themeParchment: 'Parchment',
        themeNight: 'Night',
        chapterLabel: 'Chapter',
        prevChapter: 'Previous',
        nextChapter: 'Next',
        exportTxt: 'Download TXT',
        minRead: 'min read',
        noResults: 'No matching literary work found.',
        offlineEmpty: 'No literary works saved offline yet.',
        vaultTitle: 'Personal Offline PDF & E-Book Studio (60fps Zero-Lag Engine)',
        vaultSubtitle:
          'Import local PDF, TXT, or Markdown books into IndexedDB. PDFs render with your browser’s hardware-accelerated native engine so wheel and touch scrolling stay completely fluid.',
        uploadBtn: 'Import PDF / TXT Book',
        uploadingLabel: 'Saving offline...',
        vaultEmpty: 'No local PDF or TXT books imported yet. Add a file above to read offline.',
        deleteFile: 'Delete',
        openPdfBtn: 'Open PDF',
        openTxtBtn: 'Read in E-Reader',
        pdfFallbackDownload: 'Download PDF',
        smoothEngineBadge: '60fps Zero-Lag Engine',
        pageWord: 'Page',
        ofWord: 'of',
        inBookSearch: 'Filter inside book...',
      };
  }
}

function splitPlainTextIntoPages(raw: string, charsPerPage = 1900): string[] {
  const normalized = raw.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [''];
  if (normalized.length <= charsPerPage) return [normalized];

  const paragraphs = normalized.split(/\n\s*\n/);
  const pages: string[] = [];
  let current = '';

  for (const para of paragraphs) {
    if ((current + '\n\n' + para).length > charsPerPage && current.length > 0) {
      pages.push(current.trim());
      current = para;
    } else {
      current = current ? `${current}\n\n${para}` : para;
    }
  }
  if (current.trim()) pages.push(current.trim());
  return pages.length > 0 ? pages : [normalized];
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getLangBadgeLabel(code: LiteratureLang, bucket: ReturnType<typeof resolveInnerLangBucket>): string {
  const match = LITERATURE_LANG_ORDER.find(l => l.code === code);
  if (!match) return code.toUpperCase();
  if (bucket === 'ur') return match.labelUr;
  if (bucket === 'ar') return match.labelAr;
  if (bucket === 'bn') return match.labelBn;
  return match.labelEn;
}

export const LiteraturePortal: React.FC<LiteraturePortalProps> = ({
  uiLang = 'ur',
  initialTab = 'all',
  onConsumeInitialTab,
}) => {
  const bucket = resolveInnerLangBucket(uiLang);
  const inner = getInnerLocale(uiLang);
  const rtl = isRtlLang(uiLang);
  const copy = useMemo(() => getLiteratureUiCopy(bucket), [bucket]);

  const [activeTab, setActiveTab] = useState<LiteratureTab>(initialTab);
  const [selectedLang, setSelectedLang] = useState<'all' | LiteratureLang>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [userEbooks, setUserEbooks] = useState<UserEbookMeta[]>([]);
  const [uploading, setUploading] = useState(false);

  // Active Smooth Reader State (Curated Work OR Imported TXT)
  const [activeWork, setActiveWork] = useState<LiteratureWork | null>(null);
  const [activeTxtBook, setActiveTxtBook] = useState<{
    meta: UserEbookMeta;
    pages: string[];
  } | null>(null);

  // Active Native GPU PDF State
  const [activePdf, setActivePdf] = useState<{
    meta: UserEbookMeta;
    blobUrl: string;
  } | null>(null);
  const activePdfUrlRef = useRef<string | null>(null);

  // Reader Comfort & Typography State
  const [chapterIdx, setChapterIdx] = useState(0);
  const [flowMode, setFlowMode] = useState<ReadFlowMode>('paginated');
  const [paperTheme, setPaperTheme] = useState<PaperTheme>('parchment');
  const [fontSizePx, setFontSizePx] = useState(19);
  const [lineHeight, setLineHeight] = useState<1.75 | 2.0 | 2.25>(2.0);
  const [showSharh, setShowSharh] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [inBookFilter, setInBookFilter] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const readerScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
    if (onConsumeInitialTab) onConsumeInitialTab();
  }, [initialTab, onConsumeInitialTab]);

  useEffect(() => {
    let mounted = true;
    Promise.all([getSavedLiteratureIds(), getUserEbooksList()])
      .then(([saved, ebooks]) => {
        if (!mounted) return;
        setSavedIds(saved);
        setUserEbooks(ebooks);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  // Clean up object URL on unmount or switch
  useEffect(() => {
    return () => {
      if (activePdfUrlRef.current) {
        URL.revokeObjectURL(activePdfUrlRef.current);
        activePdfUrlRef.current = null;
      }
    };
  }, []);

  const handleToggleTab = (tab: LiteratureTab) => {
    startTransition(() => {
      setActiveTab(prev => (prev === tab && tab !== 'all' ? 'all' : tab));
    });
  };

  const handleToggleLang = (lang: 'all' | LiteratureLang) => {
    startTransition(() => {
      setSelectedLang(prev => (prev === lang && lang !== 'all' ? 'all' : lang));
    });
  };

  const closeAllReaders = useCallback(() => {
    setActiveWork(null);
    setActiveTxtBook(null);
    setIsFullscreen(false);
    setInBookFilter('');
    if (activePdfUrlRef.current) {
      URL.revokeObjectURL(activePdfUrlRef.current);
      activePdfUrlRef.current = null;
    }
    setActivePdf(null);
  }, []);

  const openCuratedWork = async (work: LiteratureWork) => {
    closeAllReaders();
    const prog = await getLitReadingProgress(work.id).catch(() => null);
    const startIdx =
      prog && prog.chapterIdx >= 0 && prog.chapterIdx < work.chapters.length
        ? prog.chapterIdx
        : 0;
    setChapterIdx(startIdx);
    setActiveWork(work);
    if (readerScrollRef.current) readerScrollRef.current.scrollTop = 0;
  };

  // Persist reading progress automatically for curated works
  useEffect(() => {
    if (!activeWork) return;
    const total = Math.max(1, activeWork.chapters.length);
    const pct = ((chapterIdx + 1) / total) * 100;
    saveLitReadingProgress(activeWork.id, chapterIdx, pct).catch(() => {});
  }, [activeWork, chapterIdx]);

  // Keyboard Left/Right navigation in paginated mode
  useEffect(() => {
    if (!activeWork && !activeTxtBook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAllReaders();
        return;
      }
      if (flowMode !== 'paginated') return;
      const total = activeWork
        ? activeWork.chapters.length
        : activeTxtBook
          ? activeTxtBook.pages.length
          : 0;
      if (total <= 1) return;
      if (e.key === 'ArrowRight') {
        setChapterIdx(prev => (rtl ? Math.max(0, prev - 1) : Math.min(total - 1, prev + 1)));
      } else if (e.key === 'ArrowLeft') {
        setChapterIdx(prev => (rtl ? Math.min(total - 1, prev + 1) : Math.max(0, prev - 1)));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeWork, activeTxtBook, flowMode, rtl, closeAllReaders]);

  const handleUploadFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      let latestMeta: UserEbookMeta | null = null;
      for (const file of Array.from(files)) {
        latestMeta = await saveUserEbook(file);
      }
      const refreshed = await getUserEbooksList();
      setUserEbooks(refreshed);
      if (latestMeta) {
        await openUserEbook(latestMeta);
      }
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const openUserEbook = async (meta: UserEbookMeta) => {
    const content = await getUserEbookContent(meta.id);
    if (!content) return;
    closeAllReaders();

    if (content.format === 'pdf' && content.buffer) {
      const blob = new Blob([content.buffer], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);
      activePdfUrlRef.current = blobUrl;
      setActivePdf({ meta, blobUrl });
    } else if (content.format === 'txt') {
      const pages = splitPlainTextIntoPages(content.textContent || '');
      const prog = await getLitReadingProgress(meta.id).catch(() => null);
      const startPage =
        prog && prog.chapterIdx >= 0 && prog.chapterIdx < pages.length ? prog.chapterIdx : 0;
      setChapterIdx(startPage);
      setActiveTxtBook({ meta, pages });
    }
  };

  const handleDeleteUserEbook = async (id: string) => {
    const next = await deleteUserEbook(id);
    setUserEbooks(next);
    if (activePdf?.meta.id === id || activeTxtBook?.meta.id === id) {
      closeAllReaders();
    }
  };

  const handleToggleSaveWork = async (id: string) => {
    const next = await toggleSavedLiteratureId(id);
    setSavedIds(next);
  };

  const handleSaveAllWorks = async () => {
    const next = await saveAllLiteratureIds(LITERATURE_WORKS.map(w => w.id));
    setSavedIds(next);
  };

  const handleClearSavedWorks = async () => {
    const next = await clearSavedLiteratureIds();
    setSavedIds(next);
  };

  const handleExportWorkTxt = (work: LiteratureWork) => {
    const lines: string[] = [
      work.titlePrimary,
      `${work.titleUr} | ${work.titleEn}`,
      `${work.authorUr} — ${work.authorEn}`,
      '',
    ];
    for (const ch of work.chapters) {
      lines.push('========================================');
      lines.push(`${ch.titleUr} | ${ch.titleEn}`);
      lines.push('');
      lines.push(ch.primaryText);
      if (ch.glossaryOrNotes) {
        lines.push('');
        lines.push(`[Glossary / حلِ لغات]: ${ch.glossaryOrNotes}`);
      }
      lines.push('');
      lines.push(`[Sharh / تشریح]: ${ch.explanationUr}`);
      lines.push(`[Explanation]: ${ch.explanationEn}`);
      lines.push('');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${work.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Filtered Works preserving strict Arabic -> Urdu -> English -> Bengali -> Hindi priority order
  const filteredWorks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const langRank: Record<LiteratureLang, number> = { ar: 1, ur: 2, en: 3, bn: 4, hi: 5 };

    return LITERATURE_WORKS.filter(work => {
      if (activeTab === 'offline' && !savedIds.includes(work.id)) return false;
      if (
        activeTab !== 'all' &&
        activeTab !== 'offline' &&
        activeTab !== 'ereader' &&
        work.category !== (activeTab as LiteratureCategory)
      ) {
        return false;
      }
      if (selectedLang !== 'all' && work.lang !== selectedLang) return false;

      if (!q) return true;
      const haystack = [
        work.titlePrimary,
        work.titleUr,
        work.titleEn,
        work.titleBn,
        work.authorUr,
        work.authorEn,
        work.summaryUr,
        work.summaryEn,
        work.eraOrTypeUr,
        ...work.chapters.map(
          c =>
            `${c.titleUr} ${c.titleEn} ${c.primaryText} ${c.glossaryOrNotes || ''} ${c.explanationUr} ${c.explanationEn}`
        ),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    }).sort((a, b) => langRank[a.lang] - langRank[b.lang]);
  }, [activeTab, selectedLang, searchQuery, savedIds]);

  const themeClasses: Record<PaperTheme, string> = {
    day: 'bg-white text-slate-900 border-slate-200',
    parchment: 'bg-[#f8f3e7] text-[#292218] border-[#e6dcc4]',
    night: 'bg-slate-950 text-slate-100 border-slate-800',
  };

  const secondaryPanelClasses: Record<PaperTheme, string> = {
    day: 'bg-slate-50 border-slate-200 text-slate-700',
    parchment: 'bg-[#efe6d2] border-[#dfd2b3] text-[#3a3022]',
    night: 'bg-slate-900 border-slate-800 text-slate-300',
  };

  const getWorkTitle = (w: LiteratureWork) => {
    if (bucket === 'bn') return w.titleBn;
    if (bucket === 'en') return w.titleEn;
    if (bucket === 'ar') return w.titlePrimary;
    return w.titleUr;
  };

  const getWorkSummary = (w: LiteratureWork) => {
    if (bucket === 'bn') return w.summaryBn;
    if (bucket === 'en') return w.summaryEn;
    return w.summaryUr;
  };

  return (
    <div dir={rtl ? 'rtl' : 'ltr'} className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header Banner (Clean slate/emerald styling, zero backdrop-blur) */}
      <header className="rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-amber-300">
              <Feather className="h-4 w-4 shrink-0" />
              <span>{copy.kicker}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-white">
              {copy.title}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-emerald-100/90">
              {copy.subtitle}
            </p>
            <div className="pt-1 text-xs font-medium text-amber-200/90">
              {copy.langPriorityNote}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSaveAllWorks}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors cursor-pointer"
            >
              <HardDrive className="h-4 w-4" />
              <span>{copy.saveAllOffline}</span>
            </button>
            {savedIds.length > 0 && (
              <button
                type="button"
                onClick={handleClearSavedWorks}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
                <span>{copy.clearOffline}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Category Tabs — Strict ON/OFF Tap-to-Toggle Behavior */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'all', label: copy.tabAll, icon: BookOpen },
            { id: 'history-criticism', label: copy.tabCriticism, icon: ScrollText },
            { id: 'poetry-sharh', label: copy.tabPoetry, icon: Feather },
            { id: 'satire-humor', label: copy.tabSatire, icon: Smile },
            { id: 'novels', label: copy.tabNovels, icon: BookMarked },
            { id: 'ereader', label: copy.tabEreader, icon: FileText },
            { id: 'offline', label: `${copy.tabOffline} (${savedIds.length})`, icon: HardDrive },
          ] as const
        ).map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleToggleTab(tab.id)}
              aria-pressed={active}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? 'border-emerald-700 bg-emerald-800 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/60'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Strict Language Priority Selector + Universal Search */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleToggleLang('all')}
            aria-pressed={selectedLang === 'all'}
            className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              selectedLang === 'all'
                ? 'border-amber-600 bg-amber-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {copy.allLanguages}
          </button>

          {LITERATURE_LANG_ORDER.map(langItem => {
            const active = selectedLang === langItem.code;
            const label =
              bucket === 'ur'
                ? langItem.labelUr
                : bucket === 'ar'
                  ? langItem.labelAr
                  : bucket === 'bn'
                    ? langItem.labelBn
                    : langItem.labelEn;
            return (
              <button
                key={langItem.code}
                type="button"
                onClick={() => handleToggleLang(langItem.code)}
                aria-pressed={active}
                className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search
            className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 ${
              rtl ? 'right-3.5' : 'left-3.5'
            }`}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            className={`w-full min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none ${
              rtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
            }`}
          />
        </div>
      </div>

      {/* ACTIVE ULTRA-SMOOTH READER (CURATED BOOK OR IMPORTED TXT) */}
      {(activeWork || activeTxtBook) && (
        <section
          className={
            isFullscreen
              ? 'fixed inset-0 z-50 flex flex-col bg-slate-950 p-2 sm:p-4'
              : 'rounded-3xl border border-emerald-300 bg-white shadow-xl overflow-hidden'
          }
        >
          <div
            className={`flex flex-col flex-1 overflow-hidden rounded-2xl border ${
              themeClasses[paperTheme]
            }`}
          >
            {/* Lightweight Non-Blocking Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-current/10 px-4 py-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-700 px-2 py-0.5 text-[11px] font-semibold text-white shrink-0">
                  <Sparkles className="h-3 w-3" />
                  {copy.smoothEngineBadge}
                </span>
                <h2 className="truncate text-sm sm:text-base font-bold">
                  {activeWork ? getWorkTitle(activeWork) : activeTxtBook?.meta.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {/* Scroll vs Paginated Mode */}
                <button
                  type="button"
                  onClick={() =>
                    setFlowMode(m => (m === 'paginated' ? 'scroll' : 'paginated'))
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-current/20 px-2.5 py-1 text-xs font-semibold hover:bg-emerald-600/10 cursor-pointer"
                >
                  <ScrollText className="h-3.5 w-3.5" />
                  <span>
                    {flowMode === 'paginated' ? copy.modePaginated : copy.modeScroll}
                  </span>
                </button>

                {/* Sharh Toggle for Curated Works */}
                {activeWork && (
                  <button
                    type="button"
                    onClick={() => setShowSharh(v => !v)}
                    aria-pressed={showSharh}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      showSharh
                        ? 'border-emerald-700 bg-emerald-700 text-white'
                        : 'border-current/20 hover:bg-emerald-600/10'
                    }`}
                  >
                    {showSharh ? (
                      <Eye className="h-3.5 w-3.5" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5" />
                    )}
                    <span>{showSharh ? copy.sharhHideBtn : copy.sharhShowBtn}</span>
                  </button>
                )}

                {/* Font Size Controls */}
                <div className="inline-flex items-center rounded-lg border border-current/20 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setFontSizePx(s => Math.max(15, s - 2))}
                    className="px-2.5 py-1.5 text-xs font-bold hover:bg-emerald-600/10 cursor-pointer"
                    aria-label="Decrease font size"
                  >
                    A-
                  </button>
                  <span className="px-2 text-xs font-medium opacity-75">{fontSizePx}</span>
                  <button
                    type="button"
                    onClick={() => setFontSizePx(s => Math.min(28, s + 2))}
                    className="px-2.5 py-1.5 text-xs font-bold hover:bg-emerald-600/10 cursor-pointer"
                    aria-label="Increase font size"
                  >
                    A+
                  </button>
                </div>

                {/* Line Spacing Cycle */}
                <button
                  type="button"
                  onClick={() =>
                    setLineHeight(h => (h === 1.75 ? 2.0 : h === 2.0 ? 2.25 : 1.75))
                  }
                  className="min-h-[36px] rounded-lg border border-current/20 px-2.5 py-1 text-xs font-semibold hover:bg-emerald-600/10 cursor-pointer"
                >
                  ↕ {lineHeight}x
                </button>

                {/* Paper Theme Selector */}
                <div className="inline-flex items-center rounded-lg border border-current/20 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setPaperTheme('day')}
                    title={copy.themeDay}
                    className={`p-2 cursor-pointer ${
                      paperTheme === 'day' ? 'bg-emerald-700 text-white' : ''
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaperTheme('parchment')}
                    title={copy.themeParchment}
                    className={`px-2 py-1.5 text-xs font-semibold cursor-pointer ${
                      paperTheme === 'parchment' ? 'bg-amber-700 text-white' : ''
                    }`}
                  >
                    {copy.themeParchment}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaperTheme('night')}
                    title={copy.themeNight}
                    className={`p-2 cursor-pointer ${
                      paperTheme === 'night' ? 'bg-slate-700 text-white' : ''
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* TXT Export & Print */}
                {activeWork && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleExportWorkTxt(activeWork)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-current/20 px-2.5 py-1 text-xs font-semibold hover:bg-emerald-600/10 cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{copy.exportTxt}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-current/20 px-2.5 py-1 text-xs font-semibold hover:bg-emerald-600/10 cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{inner.quranInner.printPdf}</span>
                    </button>
                  </>
                )}

                {/* Fullscreen */}
                <button
                  type="button"
                  onClick={() => setIsFullscreen(v => !v)}
                  className="inline-flex min-h-[36px] items-center justify-center rounded-lg border border-current/20 p-2 hover:bg-emerald-600/10 cursor-pointer"
                  aria-label="Toggle fullscreen"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>

                {/* Explicit Close */}
                <button
                  type="button"
                  onClick={closeAllReaders}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                  <span>{copy.closeReaderBtn}</span>
                </button>
              </div>
            </div>

            {/* In-Book Search + Progress Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-current/10 px-4 py-2 text-xs">
              <div className="flex items-center gap-2 min-w-[200px] flex-1 max-w-xs">
                <Search className="h-3.5 w-3.5 opacity-60 shrink-0" />
                <input
                  type="search"
                  value={inBookFilter}
                  onChange={e => setInBookFilter(e.target.value)}
                  placeholder={copy.inBookSearch}
                  className="w-full bg-transparent py-1 text-xs focus:outline-none"
                />
              </div>
              {activeWork && (
                <div className="flex items-center gap-3 font-medium opacity-80">
                  <span>
                    {copy.chapterLabel} {chapterIdx + 1} {copy.ofWord}{' '}
                    {activeWork.chapters.length}
                  </span>
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-current/15">
                    <div
                      className="h-full bg-emerald-600 transition-all"
                      style={{
                        width: `${Math.round(
                          ((chapterIdx + 1) / Math.max(1, activeWork.chapters.length)) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )}
              {activeTxtBook && (
                <div className="flex items-center gap-3 font-medium opacity-80">
                  <span>
                    {copy.pageWord} {chapterIdx + 1} {copy.ofWord}{' '}
                    {activeTxtBook.pages.length}
                  </span>
                </div>
              )}
            </div>

            {/* Hardware-Composited Zero-Lag Scroll Container */}
            <div
              ref={readerScrollRef}
              style={{
                touchAction: 'pan-y',
                WebkitOverflowScrolling: 'touch',
                overscrollBehavior: 'contain',
              }}
              className={`overflow-y-auto px-5 py-6 sm:px-10 sm:py-8 space-y-8 ${
                isFullscreen ? 'flex-1' : 'max-h-[72vh]'
              }`}
            >
              {activeWork &&
                (flowMode === 'scroll'
                  ? activeWork.chapters
                  : [activeWork.chapters[chapterIdx]].filter(Boolean)
                )
                  .filter(ch => {
                    const q = inBookFilter.trim().toLowerCase();
                    if (!q) return true;
                    return `${ch.titleUr} ${ch.titleEn} ${ch.primaryText} ${ch.glossaryOrNotes || ''} ${ch.explanationUr} ${ch.explanationEn}`
                      .toLowerCase()
                      .includes(q);
                  })
                  .map(ch => (
                    <article
                      key={ch.id}
                      className="mx-auto max-w-3xl space-y-5 border-b border-current/10 pb-8 last:border-b-0"
                    >
                      <div className="space-y-1">
                        <h3 className="text-lg sm:text-xl font-bold">
                          {bucket === 'en' ? ch.titleEn : ch.titleUr}
                        </h3>
                        {bucket !== 'en' && (
                          <p className="text-xs opacity-70" dir="ltr">
                            {ch.titleEn}
                          </p>
                        )}
                      </div>

                      <div
                        dir={ch.primaryDir}
                        style={{ fontSize: `${fontSizePx}px`, lineHeight }}
                        className="whitespace-pre-line font-serif"
                      >
                        {ch.primaryText}
                      </div>

                      {showSharh && ch.glossaryOrNotes && (
                        <div
                          className={`rounded-xl border p-4 text-sm space-y-1.5 ${secondaryPanelClasses[paperTheme]}`}
                        >
                          <div className="text-xs font-bold uppercase tracking-wide text-amber-700">
                            {copy.glossaryLabel}
                          </div>
                          <p className="leading-relaxed">{ch.glossaryOrNotes}</p>
                        </div>
                      )}

                      {showSharh && (
                        <div
                          className={`rounded-xl border p-4 sm:p-5 space-y-2 ${secondaryPanelClasses[paperTheme]}`}
                        >
                          <div className="text-xs font-bold text-emerald-700">
                            {copy.explanationLabel}
                          </div>
                          <p className="text-sm sm:text-base leading-relaxed">
                            {bucket === 'bn' && ch.explanationBn
                              ? ch.explanationBn
                              : bucket === 'en'
                                ? ch.explanationEn
                                : ch.explanationUr}
                          </p>
                        </div>
                      )}
                    </article>
                  ))}

              {activeTxtBook &&
                (flowMode === 'scroll'
                  ? activeTxtBook.pages
                  : [activeTxtBook.pages[chapterIdx]].filter(Boolean)
                ).map((pageText, idx) => (
                  <div
                    key={idx}
                    dir="auto"
                    style={{ fontSize: `${fontSizePx}px`, lineHeight }}
                    className="mx-auto max-w-3xl whitespace-pre-wrap font-serif pb-6 border-b border-current/10 last:border-b-0"
                  >
                    {pageText}
                  </div>
                ))}
            </div>

            {/* Instant Paginated Controls */}
            {flowMode === 'paginated' && (
              <div className="flex items-center justify-between border-t border-current/10 px-4 py-3">
                <button
                  type="button"
                  disabled={chapterIdx <= 0}
                  onClick={() => {
                    setChapterIdx(i => Math.max(0, i - 1));
                    if (readerScrollRef.current) readerScrollRef.current.scrollTop = 0;
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-current/20 px-4 py-2 text-xs font-semibold disabled:opacity-40 hover:bg-emerald-600/10 cursor-pointer"
                >
                  {rtl ? (
                    <ChevronRight className="h-4 w-4" />
                  ) : (
                    <ChevronLeft className="h-4 w-4" />
                  )}
                  <span>{copy.prevChapter}</span>
                </button>

                <span className="text-xs font-semibold opacity-80">
                  {chapterIdx + 1} /{' '}
                  {activeWork
                    ? activeWork.chapters.length
                    : activeTxtBook?.pages.length || 1}
                </span>

                <button
                  type="button"
                  disabled={
                    chapterIdx >=
                    (activeWork
                      ? activeWork.chapters.length - 1
                      : (activeTxtBook?.pages.length || 1) - 1)
                  }
                  onClick={() => {
                    const max = activeWork
                      ? activeWork.chapters.length - 1
                      : (activeTxtBook?.pages.length || 1) - 1;
                    setChapterIdx(i => Math.min(max, i + 1));
                    if (readerScrollRef.current) readerScrollRef.current.scrollTop = 0;
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40 hover:bg-emerald-600 cursor-pointer"
                >
                  <span>{copy.nextChapter}</span>
                  {rtl ? (
                    <ChevronLeft className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ACTIVE NATIVE GPU PDF READER */}
      {activePdf && (
        <section
          className={
            isFullscreen
              ? 'fixed inset-0 z-50 flex flex-col bg-slate-950 p-2 sm:p-4'
              : 'rounded-3xl border border-emerald-300 bg-slate-950 text-white shadow-xl overflow-hidden'
          }
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-3">
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="h-4 w-4 text-amber-400 shrink-0" />
              <span className="truncate text-sm font-bold">{activePdf.meta.title}.pdf</span>
              <span className="rounded bg-emerald-700 px-2 py-0.5 text-[11px] font-semibold text-white">
                {copy.smoothEngineBadge}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={activePdf.blobUrl}
                download={`${activePdf.meta.title}.pdf`}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-100 hover:bg-slate-700"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{copy.pdfFallbackDownload}</span>
              </a>
              <button
                type="button"
                onClick={() => setIsFullscreen(v => !v)}
                className="inline-flex min-h-[36px] items-center justify-center rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-100 hover:bg-slate-700 cursor-pointer"
                aria-label="Toggle fullscreen PDF"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={closeAllReaders}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>{copy.closeReaderBtn}</span>
              </button>
            </div>
          </div>

          <iframe
            title={activePdf.meta.title}
            src={`${activePdf.blobUrl}#toolbar=1&navpanes=0&view=FitH`}
            className={`w-full bg-slate-900 ${isFullscreen ? 'flex-1' : 'h-[76vh]'}`}
          />
        </section>
      )}

      {/* PERSONAL OFFLINE PDF & E-BOOK STUDIO */}
      {(activeTab === 'ereader' || activeTab === 'all') && (
        <section className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-emerald-50/40 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-800">
                <FileText className="h-4 w-4" />
                <span>{copy.smoothEngineBadge}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">{copy.vaultTitle}</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {copy.vaultSubtitle}
              </p>
            </div>

            <div className="shrink-0">
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.md,application/pdf,text/plain"
                multiple
                className="hidden"
                onChange={e => handleUploadFiles(e.target.files)}
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-800 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                <span>{uploading ? copy.uploadingLabel : copy.uploadBtn}</span>
              </button>
            </div>
          </div>

          {userEbooks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-amber-300 bg-white/80 p-5 text-center text-xs sm:text-sm text-slate-600">
              {copy.vaultEmpty}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {userEbooks.map(book => (
                <div
                  key={book.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-900">
                        {book.format}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {formatBytes(book.sizeBytes)}
                      </span>
                    </div>
                    <p className="truncate text-sm font-bold text-slate-900">{book.title}</p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openUserEbook(book)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600 cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{book.format === 'pdf' ? copy.openPdfBtn : copy.openTxtBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteUserEbook(book.id)}
                      className="inline-flex min-h-[36px] items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      aria-label={copy.deleteFile}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* LITERARY WORKS CATALOGUE (Strict Arabic -> Urdu -> English -> Bengali -> Hindi Order) */}
      {activeTab !== 'ereader' && (
        <section className="space-y-4">
          {filteredWorks.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
              {activeTab === 'offline' ? copy.offlineEmpty : copy.noResults}
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {filteredWorks.map(work => {
                const isSaved = savedIds.includes(work.id);
                const primaryRtl = work.lang === 'ar' || work.lang === 'ur';

                return (
                  <article
                    key={work.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm hover:border-emerald-300 transition-colors space-y-4"
                  >
                    <div className="space-y-3">
                      {/* Quiet unboxed metadata line separated with middle dots */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <div className="flex flex-wrap items-center gap-1.5 font-medium">
                          <span className="font-bold text-emerald-800">
                            {getLangBadgeLabel(work.lang, bucket)}
                          </span>
                          <span>·</span>
                          <span>{bucket === 'en' ? work.eraOrTypeEn : work.eraOrTypeUr}</span>
                          <span>·</span>
                          <span>
                            {work.readMinutes} {copy.minRead}
                          </span>
                        </div>
                        {isSaved && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                            <HardDrive className="h-3 w-3" />
                            {copy.savedOfflineLabel}
                          </span>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <h3
                          dir={primaryRtl ? 'rtl' : 'ltr'}
                          className="text-lg sm:text-xl font-bold text-slate-900 leading-snug"
                        >
                          {getWorkTitle(work)}
                        </h3>
                        {work.titlePrimary !== getWorkTitle(work) && (
                          <p
                            dir={primaryRtl ? 'rtl' : 'ltr'}
                            className="text-sm font-medium text-emerald-800/90"
                          >
                            {work.titlePrimary}
                          </p>
                        )}
                        <p className="text-xs font-semibold text-amber-800">
                          {bucket === 'en' ? work.authorEn : work.authorUr}
                        </p>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {getWorkSummary(work)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openCuratedWork(work)}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
                        >
                          <BookOpen className="h-4 w-4" />
                          <span>{copy.openReaderBtn}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleSaveWork(work.id)}
                          aria-pressed={isSaved}
                          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            isSaved
                              ? 'border-emerald-700 bg-emerald-50 text-emerald-800'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <HardDrive className="h-3.5 w-3.5" />
                          <span>{isSaved ? copy.removeOfflineBtn : copy.saveOfflineBtn}</span>
                        </button>
                      </div>

                      {work.externalUrl && (
                        <a
                          href={work.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:border-emerald-300 hover:text-emerald-800"
                        >
                          <span>{work.externalSourceName || copy.externalRefLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
