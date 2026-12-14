import React, { startTransition, useEffect, useMemo, useState } from 'react';
import {
  Atom,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Download,
  HardDrive,
  Printer,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale, resolveInnerLangBucket } from '../../data/innerPortalLocales';
import { SCIENCE_ARTICLES, ScienceArticle, ScienceCategory } from '../../data/scienceTechData';
import {
  clearSavedScienceArticles,
  getSavedScienceArticleIds,
  saveAllScienceArticleIds,
  toggleSavedScienceArticleId,
} from '../../services/offlineDb';

export type ScienceTab = 'all' | 'quran-science' | 'computer-tech' | 'applied-science' | 'offline';

interface SciencePortalProps {
  uiLang?: UiLang;
  initialTab?: ScienceTab;
  onConsumeInitialTab?: () => void;
}

interface ScienceUiCopy {
  kicker: string;
  title: string;
  subtitle: string;
  tabAll: string;
  tabQuranScience: string;
  tabComputerTech: string;
  tabApplied: string;
  tabOffline: string;
  searchPlaceholder: string;
  saveAllOffline: string;
  clearOffline: string;
  savedOfflineBadge: string;
  saveOfflineBtn: string;
  removeOfflineBtn: string;
  readArticleBtn: string;
  closeArticleBtn: string;
  exportTxt: string;
  quranRefLabel: string;
  keyInsightsLabel: string;
  takeawayLabel: string;
  codeLabel: string;
  offlineEmpty: string;
  minRead: string;
  noResults: string;
}

function getScienceUiCopy(bucket: ReturnType<typeof resolveInnerLangBucket>): ScienceUiCopy {
  switch (bucket) {
    case 'ur':
      return {
        kicker: 'سائنس، کمپیوٹر ٹیکنالوجی اور قرآنی تدبر پورٹل',
        title: 'سائنس و ٹیکنالوجی — نافع علوم اور قرآن و سائنس',
        subtitle:
          'غیر ضروری تفصیل سے پاک خالص نافع مواد: قرآنِ کریم اور جدید سائنس کا مستند تقابلی مطالعہ، کمپیوٹر و سائبر سیکیورٹی گائیڈز، فلکیاتِ نماز اور آف لائن مضامین۔',
        tabAll: 'تمام موضوعات',
        tabQuranScience: 'قرآن اور سائنس',
        tabComputerTech: 'کمپیوٹر و ٹیکنالوجی',
        tabApplied: 'عملی علوم (فلکیات و حساب)',
        tabOffline: 'آف لائن مضامین',
        searchPlaceholder: 'کسی موضوع، آیت یا ٹیکنالوجی اصطلاح کو تلاش کریں...',
        saveAllOffline: 'تمام مضامین آف لائن محفوظ کریں',
        clearOffline: 'آف لائن کیش صاف کریں',
        savedOfflineBadge: 'آف لائن محفوظ',
        saveOfflineBtn: 'آف لائن محفوظ کریں',
        removeOfflineBtn: 'آف لائن ہٹائیں',
        readArticleBtn: 'مکمل مضمون پڑھیں',
        closeArticleBtn: 'مضمون بند کریں',
        exportTxt: 'TXT ڈاؤن لوڈ',
        quranRefLabel: 'قرآنی حوالہ و متن',
        keyInsightsLabel: 'اہم علمی و سائنسی نکات',
        takeawayLabel: 'عملی خلاصہ',
        codeLabel: 'عملی فارمولا / کمانڈ',
        offlineEmpty: 'ابھی کوئی سائنسی مضمون آف لائن محفوظ نہیں کیا گیا — اوپر والے بٹن سے محفوظ کریں یا کسی مضمون پر محفوظ کلک کریں۔',
        minRead: 'منٹ مطالعہ',
        noResults: 'تلاش کے مطابق کوئی مضمون نہیں ملا۔',
      };
    case 'ar':
      return {
        kicker: 'بوابة العلوم النافعة والتقنية والقرآن والعلم',
        title: 'العلوم والتقنية — القرآن والعلم والحاسوب',
        subtitle:
          'دراسة مقارنة موثقة بين القرآن الكريم والعلوم الحديثة، وأدلة تقنية عملية في الحاسوب والأمن السيبراني وعلم الميقات دون حشو غير مفيد.',
        tabAll: 'جميع الموضوعات',
        tabQuranScience: 'القرآن والعلم',
        tabComputerTech: 'الحاسوب والتقنية',
        tabApplied: 'العلوم التطبيقية والميقات',
        tabOffline: 'المقالات المحفوظة',
        searchPlaceholder: 'ابحث في المقالات العلمية أو التقنية...',
        saveAllOffline: 'حفظ جميع المقالات دون إنترنت',
        clearOffline: 'مسح المحفوظات',
        savedOfflineBadge: 'محفوظ دون إنترنت',
        saveOfflineBtn: 'حفظ دون إنترنت',
        removeOfflineBtn: 'إزالة من المحفوظات',
        readArticleBtn: 'قراءة المقال كاملاً',
        closeArticleBtn: 'إغلاق المقال',
        exportTxt: 'تنزيل TXT',
        quranRefLabel: 'المرجع القرآني',
        keyInsightsLabel: 'النقاط العلمية الأساسية',
        takeawayLabel: 'الخلاصة العملية',
        codeLabel: 'معادلة أو أمر عملي',
        offlineEmpty: 'لا توجد مقالات محفوظة بعد — اضغط حفظ الكل أو احفظ أي مقال للقراءة دون إنترنت.',
        minRead: 'دقائق',
        noResults: 'لم يتم العثور على مقالات مطابقة.',
      };
    case 'bn':
      return {
        kicker: 'বিজ্ঞান, কম্পিউটার প্রযুক্তি ও কুরআনিক গবেষণা পোর্টাল',
        title: 'বিজ্ঞান ও প্রযুক্তি — কুরআন, কম্পিউটার ও ফলিত জ্ঞান',
        subtitle:
          'অপ্রয়োজনীয় তথ্য বর্জন করে বিশুদ্ধ ও উপকারী জ্ঞান: কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক অধ্যয়ন, কম্পিউটার ও সাইবার নিরাপত্তা এবং অফলাইন নিবন্ধ।',
        tabAll: 'সকল বিষয়',
        tabQuranScience: 'কুরআন ও বিজ্ঞান',
        tabComputerTech: 'কম্পিউটার ও প্রযুক্তি',
        tabApplied: 'ফলিত বিজ্ঞান ও মীকাত',
        tabOffline: 'অফলাইন নিবন্ধ',
        searchPlaceholder: 'বিজ্ঞান বা প্রযুক্তি বিষয় খুঁজুন...',
        saveAllOffline: 'সব নিবন্ধ অফলাইনে সংরক্ষণ করুন',
        clearOffline: 'অফলাইন ক্যাশ মুছুন',
        savedOfflineBadge: 'অফলাইন সংরক্ষিত',
        saveOfflineBtn: 'অফলাইনে সংরক্ষণ',
        removeOfflineBtn: 'অফলাইন সরান',
        readArticleBtn: 'পূর্ণ নিবন্ধ পড়ুন',
        closeArticleBtn: 'নিবন্ধ বন্ধ করুন',
        exportTxt: 'TXT ডাউনলোড',
        quranRefLabel: 'কুরআনিক সূত্র',
        keyInsightsLabel: 'মূল বৈজ্ঞানিক ও তাত্ত্বিক তথ্য',
        takeawayLabel: 'ব্যবহারিক সারসংক্ষেপ',
        codeLabel: 'সূত্র / কমান্ড উদাহরণ',
        offlineEmpty: 'এখনো কোনো নিবন্ধ অফলাইনে সংরক্ষিত হয়নি।',
        minRead: 'মিনিট পাঠ',
        noResults: 'কোনো মিল খুঁজে পাওয়া যায়নি।',
      };
    case 'hi':
      return {
        kicker: 'विज्ञान, कंप्यूटर तकनीक और कुरआन तुलनात्मक पोर्टल',
        title: 'विज्ञान और तकनीक — उपयोगी ज्ञान व डिजिटल गाइड',
        subtitle:
          'केवल उपयोगी और प्रामाणिक सामग्री: कुरआन और आधुनिक विज्ञान का तुलनात्मक अध्ययन, कंप्यूटर व साइबर सुरक्षा, और इस्लामी खगोल विज्ञान।',
        tabAll: 'सभी विषय',
        tabQuranScience: 'कुरआन और विज्ञान',
        tabComputerTech: 'कंप्यूटर और तकनीक',
        tabApplied: 'व्यावहारिक विज्ञान',
        tabOffline: 'ऑफ़लाइन लेख',
        searchPlaceholder: 'विषय या तकनीकी शब्द खोजें...',
        saveAllOffline: 'सभी लेख ऑफ़लाइन सहेजें',
        clearOffline: 'कैश साफ़ करें',
        savedOfflineBadge: 'ऑफ़लाइन सहेजा गया',
        saveOfflineBtn: 'ऑफ़लाइन सहेजें',
        removeOfflineBtn: 'ऑफ़लाइन हटाएं',
        readArticleBtn: 'पूरा लेख पढ़ें',
        closeArticleBtn: 'लेख बंद करें',
        exportTxt: 'TXT डाउनलोड',
        quranRefLabel: 'कुरआनी संदर्भ',
        keyInsightsLabel: 'मुख्य वैज्ञानिक बिंदु',
        takeawayLabel: 'व्यावहारिक निष्कर्ष',
        codeLabel: 'सूत्र / कमांड',
        offlineEmpty: 'अभी कोई लेख ऑफ़लाइन सहेजा नहीं गया है।',
        minRead: 'मिनट पठन',
        noResults: 'कोई लेख नहीं मिला।',
      };
    case 'tr':
      return {
        kicker: 'Bilim, Bilgisayar Teknolojisi ve Kur’an Çalışmaları',
        title: 'Bilim ve Teknoloji — Faydalı İlim ve Dijital Rehber',
        subtitle:
          'Gereksiz bilgiden arındırılmış özlü kaynaklar: Kur’an ve modern bilim karşılaştırması, bilgisayar ve siber güvenlik rehberleri, vakit astronomisi.',
        tabAll: 'Tüm Konular',
        tabQuranScience: 'Kur’an ve Bilim',
        tabComputerTech: 'Bilgisayar ve Teknoloji',
        tabApplied: 'Uygulamalı İlimler',
        tabOffline: 'Çevrimdışı Makaleler',
        searchPlaceholder: 'Konu veya teknik terim arayın...',
        saveAllOffline: 'Tüm Makaleleri Çevrimdışı Kaydet',
        clearOffline: 'Önbelleği Temizle',
        savedOfflineBadge: 'Çevrimdışı Kayıtlı',
        saveOfflineBtn: 'Çevrimdışı Kaydet',
        removeOfflineBtn: 'Kaldır',
        readArticleBtn: 'Makaleyi Oku',
        closeArticleBtn: 'Makaleyi Kapat',
        exportTxt: 'TXT İndir',
        quranRefLabel: 'Kur’an Referansı',
        keyInsightsLabel: 'Temel Bilimsel Noktalar',
        takeawayLabel: 'Pratik Özet',
        codeLabel: 'Formül / Komut',
        offlineEmpty: 'Henüz çevrimdışı makale kaydedilmedi.',
        minRead: 'dk okuma',
        noResults: 'Eşleşen makale bulunamadı.',
      };
    case 'id':
      return {
        kicker: 'Portal Sains, Teknologi Komputer & Studi Al-Qur’an',
        title: 'Sains & Teknologi — Ilmu Bermanfaat & Literasi Digital',
        subtitle:
          'Materi terfokus tanpa informasi berlebihan: kajian komparatif Al-Qur’an & sains modern, panduan komputer & keamanan siber, serta ilmu falak.',
        tabAll: 'Semua Topik',
        tabQuranScience: 'Al-Qur’an & Sains',
        tabComputerTech: 'Komputer & Teknologi',
        tabApplied: 'Sains Terapan & Falak',
        tabOffline: 'Artikel Offline',
        searchPlaceholder: 'Cari topik sains atau teknologi...',
        saveAllOffline: 'Simpan Semua Artikel Offline',
        clearOffline: 'Hapus Cache Offline',
        savedOfflineBadge: 'Tersimpan Offline',
        saveOfflineBtn: 'Simpan Offline',
        removeOfflineBtn: 'Hapus Offline',
        readArticleBtn: 'Baca Artikel Lengkap',
        closeArticleBtn: 'Tutup Artikel',
        exportTxt: 'Unduh TXT',
        quranRefLabel: 'Rujukan Al-Qur’an',
        keyInsightsLabel: 'Poin Ilmiah Utama',
        takeawayLabel: 'Kesimpulan Praktis',
        codeLabel: 'Rumus / Perintah',
        offlineEmpty: 'Belum ada artikel yang disimpan offline.',
        minRead: 'menit baca',
        noResults: 'Tidak ada artikel yang cocok.',
      };
    default:
      return {
        kicker: 'Useful Sciences, Computing & Quranic Reflection Portal',
        title: 'Science & Tech — Quran & Science, Computing & Applied Knowledge',
        subtitle:
          'Focused, practical knowledge without trivia: verified Quran & modern science comparisons, computing & cybersecurity guides, Islamic astronomy, and offline study articles.',
        tabAll: 'All Topics',
        tabQuranScience: 'Quran & Science',
        tabComputerTech: 'Computer & Tech',
        tabApplied: 'Applied Sciences',
        tabOffline: 'Offline Articles',
        searchPlaceholder: 'Search any topic, verse, or computing term...',
        saveAllOffline: 'Save All Articles Offline',
        clearOffline: 'Clear Offline Cache',
        savedOfflineBadge: 'Saved Offline',
        saveOfflineBtn: 'Save Offline',
        removeOfflineBtn: 'Remove Offline',
        readArticleBtn: 'Read Full Article',
        closeArticleBtn: 'Close Article',
        exportTxt: 'Export TXT',
        quranRefLabel: 'Quranic Reference',
        keyInsightsLabel: 'Key Scientific & Scholarly Insights',
        takeawayLabel: 'Practical Takeaway',
        codeLabel: 'Reference Formula / Command',
        offlineEmpty: 'No articles saved offline yet — click Save All or bookmark individual articles.',
        minRead: 'min read',
        noResults: 'No matching articles found.',
      };
  }
}

export const SciencePortal: React.FC<SciencePortalProps> = ({
  uiLang = 'en',
  initialTab,
  onConsumeInitialTab,
}) => {
  const bucket = resolveInnerLangBucket(uiLang);
  const inner = getInnerLocale(uiLang);
  const copy = getScienceUiCopy(bucket);
  const isUrduLike = bucket === 'ur' || bucket === 'ar';
  const isBn = bucket === 'bn';

  const [tab, setTab] = useState<ScienceTab>(initialTab || 'all');
  const [query, setQuery] = useState('');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(
    SCIENCE_ARTICLES[0]?.id || null
  );
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    if (initialTab) {
      setTab(initialTab);
      onConsumeInitialTab?.();
    }
  }, [initialTab, onConsumeInitialTab]);

  useEffect(() => {
    getSavedScienceArticleIds().then(setSavedIds);
  }, []);

  const getTitle = (a: ScienceArticle) =>
    isUrduLike ? (bucket === 'ar' ? `${a.titleAr} — ${a.titleUr}` : a.titleUr) : isBn ? a.titleBn : a.titleEn;

  const getSummary = (a: ScienceArticle) =>
    isUrduLike ? a.summaryUr : isBn ? a.summaryBn : a.summaryEn;

  const getBadge = (a: ScienceArticle) =>
    isUrduLike ? a.badgeUr : isBn ? a.badgeBn : a.badgeEn;

  const getPoints = (a: ScienceArticle) =>
    isUrduLike ? a.keyPointsUr : isBn ? a.keyPointsBn : a.keyPointsEn;

  const getTakeaway = (a: ScienceArticle) =>
    isUrduLike ? a.practicalTakeawayUr : isBn ? a.practicalTakeawayBn : a.practicalTakeawayEn;

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCIENCE_ARTICLES.filter(a => {
      if (tab === 'offline' && !savedIds.includes(a.id)) return false;
      if (
        (tab === 'quran-science' || tab === 'computer-tech' || tab === 'applied-science') &&
        a.category !== (tab as ScienceCategory)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        a.titleUr.toLowerCase().includes(q) ||
        a.titleEn.toLowerCase().includes(q) ||
        a.titleBn.toLowerCase().includes(q) ||
        a.titleAr.includes(query.trim()) ||
        a.summaryUr.toLowerCase().includes(q) ||
        a.summaryEn.toLowerCase().includes(q) ||
        a.keyPointsUr.some(p => p.toLowerCase().includes(q)) ||
        a.keyPointsEn.some(p => p.toLowerCase().includes(q))
      );
    });
  }, [tab, query, savedIds]);

  const activeArticle = useMemo(
    () => SCIENCE_ARTICLES.find(a => a.id === activeArticleId) || null,
    [activeArticleId]
  );

  const handleExportTxt = (a: ScienceArticle) => {
    const lines = [
      getTitle(a),
      `${getBadge(a)}`,
      '='.repeat(50),
      '',
      getSummary(a),
      '',
    ];
    if (a.quranRef) {
      lines.push(`[${a.quranRef.surahAyah}]`);
      lines.push(a.quranRef.arabic);
      lines.push(isUrduLike ? a.quranRef.translationUr : isBn ? a.quranRef.translationBn : a.quranRef.translationEn);
      lines.push('');
    }
    lines.push(copy.keyInsightsLabel + ':');
    getPoints(a).forEach((p, idx) => lines.push(`${idx + 1}. ${p}`));
    lines.push('');
    lines.push(`${copy.takeawayLabel}: ${getTakeaway(a)}`);
    if (a.codeOrFormula) {
      lines.push('');
      lines.push(a.codeOrFormula.label + ':');
      lines.push(a.codeOrFormula.snippet);
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${a.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[var(--hairline)]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[var(--emerald-ink)] font-bold flex-wrap">
            <Atom className="w-4 h-4" />
            <span>{copy.kicker}</span>
            <span aria-hidden="true">·</span>
            <span className="font-num text-[var(--ink-muted)]">
              {savedIds.length}/{SCIENCE_ARTICLES.length} {copy.savedOfflineBadge}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-[var(--accent)] font-uthmani">
            {copy.title}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{copy.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={async () => {
              const allIds = SCIENCE_ARTICLES.map(a => a.id);
              const next = await saveAllScienceArticleIds(allIds);
              setSavedIds(next);
            }}
            className="px-3.5 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold hover:opacity-90 flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{copy.saveAllOffline}</span>
          </button>

          {savedIds.length > 0 && (
            <button
              type="button"
              onClick={async () => {
                const next = await clearSavedScienceArticles();
                setSavedIds(next);
              }}
              className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-xs text-[var(--ink-muted)] hover:text-red-400 flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{copy.clearOffline}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>PDF</span>
          </button>
        </div>
      </div>

      {/* Sub-Navigation Tabs (Tap-to-Toggle ON/OFF) */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[var(--surface)] border border-[var(--hairline)] no-print">
        {(
          [
            { id: 'all', label: copy.tabAll, icon: <Sparkles className="w-4 h-4" /> },
            { id: 'quran-science', label: copy.tabQuranScience, icon: <BookOpen className="w-4 h-4" /> },
            { id: 'computer-tech', label: copy.tabComputerTech, icon: <Cpu className="w-4 h-4" /> },
            { id: 'applied-science', label: copy.tabApplied, icon: <Compass className="w-4 h-4" /> },
            {
              id: 'offline',
              label: `${copy.tabOffline} (${savedIds.length})`,
              icon: <HardDrive className="w-4 h-4" />,
            },
          ] as const
        ).map(t => (
          <button
            key={t.id}
            type="button"
            onClick={() =>
              startTransition(() =>
                setTab(prev => (prev === t.id && t.id !== 'all' ? 'all' : t.id))
              )
            }
            className={`px-3.5 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
              tab === t.id
                ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}

        {tab === 'offline' && (
          <button
            type="button"
            onClick={() => setTab('all')}
            className="ms-auto px-3 py-1.5 rounded-lg border border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-bold flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" />
            <span>{inner.homeExtra.close}</span>
          </button>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative no-print">
        <Search className="w-4 h-4 text-[var(--ink-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={copy.searchPlaceholder}
          className="w-full rounded-xl border border-[var(--hairline)] bg-[var(--surface)] text-sm text-[var(--ink)] ps-10 pe-10 py-2.5 outline-none focus:border-[var(--accent)]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label={inner.homeExtra.close}
            className="absolute top-1/2 -translate-y-1/2 end-3 text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Main Split Grid: Article Cards + Detailed Reader Panel */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Cards List */}
        <div className={`${activeArticle ? 'lg:col-span-5' : 'lg:col-span-12'} grid gap-3`}>
          {filteredArticles.length === 0 ? (
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--ink-muted)]">
              {tab === 'offline' ? copy.offlineEmpty : copy.noResults}
            </div>
          ) : (
            filteredArticles.map(article => {
              const isSelected = activeArticleId === article.id;
              const isSaved = savedIds.includes(article.id);
              return (
                <div
                  key={article.id}
                  className={`cv-auto rounded-xl border p-4 space-y-3 transition-colors ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--hairline)] bg-[var(--surface)] hover:border-[var(--accent)]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="madhab-tag">{getBadge(article)}</span>
                    <div className="flex items-center gap-2">
                      {isSaved && (
                        <span className="text-[var(--emerald-ink)] font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{copy.savedOfflineBadge}</span>
                        </span>
                      )}
                      <span className="font-num text-[var(--ink-muted)]">
                        {article.readMinutes} {copy.minRead}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveArticleId(prev => (prev === article.id ? null : article.id))
                    }
                    className="w-full text-start space-y-1.5"
                  >
                    <h3 className="text-base font-bold text-[var(--ink)] leading-snug">
                      {getTitle(article)}
                    </h3>
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed line-clamp-3">
                      {getSummary(article)}
                    </p>
                  </button>

                  <div className="pt-2 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-2 no-print">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveArticleId(prev => (prev === article.id ? null : article.id))
                      }
                      className="text-xs font-bold text-[var(--accent)] hover:underline"
                    >
                      {isSelected ? copy.closeArticleBtn : copy.readArticleBtn}
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        const next = await toggleSavedScienceArticleId(article.id);
                        setSavedIds(next);
                      }}
                      className={`px-2.5 py-1 rounded-md border text-[11px] font-bold flex items-center gap-1 transition-colors ${
                        isSaved
                          ? 'border-[var(--emerald-ink)]/50 text-[var(--emerald-ink)] bg-[var(--surface-alt)]'
                          : 'border-[var(--hairline)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {isSaved ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <HardDrive className="w-3 h-3" />
                      )}
                      <span>{isSaved ? copy.removeOfflineBtn : copy.saveOfflineBtn}</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Full Article Reader */}
        {activeArticle && (
          <article className="lg:col-span-7 rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface)] p-5 sm:p-7 space-y-5 lg:sticky lg:top-32">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--hairline)]">
              <div className="space-y-1.5">
                <span className="madhab-tag">{getBadge(activeArticle)}</span>
                <h2 className="text-lg sm:text-2xl font-bold text-[var(--accent)] leading-snug">
                  {getTitle(activeArticle)}
                </h2>
                <p className="text-xs text-[var(--ink-muted)] font-uthmani">
                  {activeArticle.titleAr}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 no-print">
                <button
                  type="button"
                  onClick={() => handleExportTxt(activeArticle)}
                  className="px-2.5 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1"
                  title={copy.exportTxt}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">TXT</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveArticleId(null)}
                  className="px-2.5 py-1.5 rounded-lg border border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-bold flex items-center gap-1"
                  aria-label={copy.closeArticleBtn}
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{inner.homeExtra.close}</span>
                </button>
              </div>
            </div>

            <p className="text-sm text-[var(--ink)] leading-relaxed">{getSummary(activeArticle)}</p>

            {activeArticle.quranRef && (
              <div className="rounded-xl border border-[var(--mushaf-border)] bg-[var(--accent-soft)] p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-[var(--accent)]">
                  <span>{copy.quranRefLabel}</span>
                  <span className="font-num">{activeArticle.quranRef.surahAyah}</span>
                </div>
                <p
                  dir="rtl"
                  className="font-uthmani text-xl sm:text-2xl leading-[2.2] text-[var(--mushaf-text)] text-right"
                >
                  {activeArticle.quranRef.arabic}
                </p>
                <p
                  dir={isUrduLike ? 'rtl' : 'ltr'}
                  className={`text-xs sm:text-sm text-[var(--ink)] leading-relaxed ${
                    isUrduLike ? 'font-urdu text-right' : isBn ? 'font-bangla text-left' : 'text-left'
                  }`}
                >
                  {isUrduLike
                    ? activeArticle.quranRef.translationUr
                    : isBn
                    ? activeArticle.quranRef.translationBn
                    : activeArticle.quranRef.translationEn}
                </p>
              </div>
            )}

            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-[var(--emerald-ink)]">
                {copy.keyInsightsLabel}
              </h3>
              <ul className="space-y-2.5">
                {getPoints(activeArticle).map((pt, i) => (
                  <li
                    key={i}
                    className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-4 py-3 text-xs sm:text-sm text-[var(--ink)] leading-relaxed"
                  >
                    <span className="font-num font-bold text-[var(--accent)] me-2">
                      {i + 1}.
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            {activeArticle.codeOrFormula && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent)]">
                  <Code2 className="w-4 h-4" />
                  <span>
                    {copy.codeLabel}: {activeArticle.codeOrFormula.label}
                  </span>
                </div>
                <pre
                  dir="ltr"
                  className="rounded-xl border border-[var(--hairline)] bg-[#0A0F1D] text-[#E2E8F0] p-4 text-xs font-mono overflow-x-auto leading-relaxed"
                >
                  {activeArticle.codeOrFormula.snippet}
                </pre>
              </div>
            )}

            <div className="rounded-xl border border-[var(--emerald-ink)]/40 bg-[var(--surface-alt)] p-4 text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
              <strong className="text-[var(--emerald-ink)] me-1.5">
                {copy.takeawayLabel}:
              </strong>
              {getTakeaway(activeArticle)}
            </div>
          </article>
        )}
      </div>
    </div>
  );
};
