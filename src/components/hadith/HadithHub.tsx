import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  HardDrive,
  Loader2,
  Printer,
  ScrollText,
  Search,
  Trash2,
  Type,
} from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import {
  QURAN_ARABIC_FONTS,
  QuranArabicFontId,
  URDU_READING_FONTS,
  UrduReadingFontId,
} from '../../data/fontPresets';
import { HADITH_BOOKS, HadithBookId } from '../../data/hadithBooksMeta';
import { getInnerLocale, resolveInnerLangBucket } from '../../data/innerPortalLocales';
import { getPortalLocale } from '../../data/portalLocales';
import {
  BookmarkRecord,
  HadithEntry,
  HadithSearchHit,
  getBookSectionsMap,
  getBookmarks,
  getHadithByNumber,
  getHadithOfflineStats,
  getHadithSection,
  removeBookmark,
  saveBookmark,
  searchOfflineHadith,
} from '../../services/offlineDb';
import { ClassicalBooksView } from './ClassicalBooksView';
import { HadithOfflineManager } from './HadithOfflineManager';
import { UsulHadithView } from './UsulHadithView';

export type HadithTab = 'reader' | 'classical' | 'search-bookmarks' | 'usul' | 'offline';
type BrowseMode = 'section' | 'number';

interface HadithHubProps {
  uiLang?: UiLang;
  initialTab?: HadithTab;
  onConsumeInitialTab?: () => void;
  quranFontId?: QuranArabicFontId;
  urduFontId?: UrduReadingFontId;
  onQuranFontChange?: (id: QuranArabicFontId) => void;
  onUrduFontChange?: (id: UrduReadingFontId) => void;
}

export const HadithHub: React.FC<HadithHubProps> = ({
  uiLang = 'en',
  initialTab,
  onConsumeInitialTab,
  quranFontId = 'auto',
  urduFontId = 'noto-nastaliq',
  onQuranFontChange,
  onUrduFontChange,
}) => {
  const loc = getPortalLocale(uiLang);
  const inner = getInnerLocale(uiLang);
  const langBucket = resolveInnerLangBucket(uiLang);
  const getFontLabel = (item: { labelEn: string; labelUr: string; labelAr: string }) =>
    langBucket === 'ur' ? item.labelUr : langBucket === 'ar' ? item.labelAr : item.labelEn;
  const [tab, setTab] = useState<HadithTab>(initialTab || 'reader');

  useEffect(() => {
    if (initialTab) {
      setTab(initialTab);
      onConsumeInitialTab?.();
    }
  }, [initialTab, onConsumeInitialTab]);
  const [bookId, setBookId] = useState<HadithBookId>('bukhari');
  const [browseMode, setBrowseMode] = useState<BrowseMode>('section');
  const [sectionNum, setSectionNum] = useState<number>(1);
  const [hadithNum, setHadithNum] = useState<number>(1);
  const [jumpInput, setJumpInput] = useState<string>('1');

  const [showArabic, setShowArabic] = useState(true);
  const [showUrdu, setShowUrdu] = useState(true);
  const [showBangla, setShowBangla] = useState(true);
  const [showEnglish, setShowEnglish] = useState(false);
  const [showGrades, setShowGrades] = useState(true);
  const [fontSize, setFontSize] = useState<number>(22);

  const [hadiths, setHadiths] = useState<HadithEntry[]>([]);
  const [sectionTitle, setSectionTitle] = useState<string>('');
  const [sourceBadge, setSourceBadge] = useState<'offline' | 'bundled' | 'network'>('bundled');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [visibleLimit, setVisibleLimit] = useState<number>(25);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [offlineStats, setOfflineStats] = useState<
    Record<HadithBookId, { count: number; isFullBook: boolean }> | null
  >(null);

  // Offline Search
  const [searchQuery, setSearchQuery] = useState('');
  const [searchBookFilter, setSearchBookFilter] = useState<HadithBookId | 'all'>('all');
  const [searchHits, setSearchHits] = useState<HadithSearchHit[]>([]);
  const [searchedInfo, setSearchedInfo] = useState<{ books: number; hadiths: number }>({
    books: 0,
    hadiths: 0,
  });

  const activeBook = HADITH_BOOKS.find(b => b.id === bookId) || HADITH_BOOKS[0];

  const sectionsList = useMemo(() => {
    const rawMap = getBookSectionsMap(bookId);
    const minSec = bookId === 'riyad' ? 0 : 1;
    return Object.entries(rawMap)
      .filter(([k, v]) => !Number.isNaN(Number(k)) && Number(k) >= minSec && Boolean(v))
      .map(([k, v]) => ({ num: Number(k), title: v }))
      .sort((a, b) => a.num - b.num);
  }, [bookId]);

  const refreshMetadata = async () => {
    const [bms, st] = await Promise.all([getBookmarks(), getHadithOfflineStats()]);
    setBookmarks(bms.filter(b => b.type === 'hadith'));
    setOfflineStats(st);
  };

  useEffect(() => {
    refreshMetadata();
  }, []);

  // Load Section or Number whenever parameters change
  useEffect(() => {
    if (tab !== 'reader') return;
    let active = true;
    setLoading(true);
    setError(null);
    setVisibleLimit(25);

    if (browseMode === 'section') {
      getHadithSection(bookId, sectionNum)
        .then(res => {
          if (!active) return;
          setHadiths(res.pack.hadiths);
          setSectionTitle(res.pack.sectionTitle);
          setSourceBadge(res.source);
          setLoading(false);
        })
        .catch(err => {
          if (!active) return;
          setError(err instanceof Error ? err.message : 'احادیث لوڈ نہیں ہو سکیں۔');
          setHadiths([]);
          setLoading(false);
        });
    } else {
      getHadithByNumber(bookId, hadithNum)
        .then(res => {
          if (!active) return;
          setHadiths([res.hadith]);
          setSectionTitle(res.sectionTitle);
          setSourceBadge(res.source);
          setLoading(false);
        })
        .catch(err => {
          if (!active) return;
          setError(err instanceof Error ? err.message : 'حدیث نمبر نہیں ملا۔');
          setHadiths([]);
          setLoading(false);
        });
    }

    return () => {
      active = false;
    };
  }, [bookId, browseMode, sectionNum, hadithNum, tab]);

  const handleSelectBook = (nextId: HadithBookId) => {
    setBookId(nextId);
    setSectionNum(nextId === 'riyad' ? 0 : 1);
    setHadithNum(1);
    setJumpInput('1');
  };

  const handleCopyHadith = async (h: HadithEntry) => {
    const text = [
      `${activeBook.titleUr} (${activeBook.titleBn}) — حدیث #${h.n}`,
      h.ar,
      h.ur ? `اردو ترجمہ: ${h.ur}` : '',
      h.bn ? `বাংলা অনুবাদ: ${h.bn}` : '',
      h.en ? `English: ${h.en}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(`${bookId}:${h.n}`);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleToggleBookmark = async (h: HadithEntry) => {
    const id = `hadith:${bookId}:${h.n}`;
    if (bookmarks.some(b => b.id === id)) {
      await removeBookmark(id);
    } else {
      await saveBookmark({
        id,
        type: 'hadith',
        surah: 0,
        page: h.sec,
        juz: 0,
        bookId,
        hadithNum: h.n,
        note: `${activeBook.titleUr} — حدیث #${h.n}`,
        createdAt: Date.now(),
      });
    }
    refreshMetadata();
  };

  const handleExportTxt = () => {
    if (hadiths.length === 0) return;
    const lines: string[] = [
      `${activeBook.titleUr} | ${activeBook.titleBn} (${activeBook.titleAr})`,
      sectionTitle ? `باب / کتاب: ${sectionTitle}` : '',
      '='.repeat(48),
      '',
    ];
    for (const h of hadiths) {
      lines.push(`[حدیث #${h.n}]`);
      lines.push(h.ar);
      if (h.ur) lines.push(`اردو: ${h.ur}`);
      if (h.bn) lines.push(`বাংলা: ${h.bn}`);
      if (h.en) lines.push(`EN: ${h.en}`);
      lines.push('');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${bookId}-${browseMode === 'section' ? `kitab-${sectionNum}` : `hadith-${hadithNum}`}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSearch = async (q: string, filter: HadithBookId | 'all') => {
    setSearchQuery(q);
    setSearchBookFilter(filter);
    if (!q.trim()) {
      setSearchHits([]);
      return;
    }
    const res = await searchOfflineHadith(q, filter, 45);
    setSearchHits(res.hits);
    setSearchedInfo({ books: res.searchedBooksCount, hadiths: res.searchedHadithsCount });
  };

  const activeBookStats = offlineStats?.[bookId];
  const visibleHadiths = hadiths.slice(0, visibleLimit);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Portal Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[var(--hairline)]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] flex-wrap">
            <span>{loc.hadith.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>
              {activeBookStats?.isFullBook
                ? `${activeBook.titleUr} (${loc.common.offlineBadge})`
                : activeBook.titleUr}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-[var(--accent)] font-uthmani">
            {loc.hadith.title}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {loc.hadith.subtitle}
          </p>
        </div>

        {/* Arabic Font Size + Font Selector Controls */}
        <div className="flex flex-wrap items-center gap-2 no-print">
          {onQuranFontChange && onUrduFontChange && (
            <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[var(--surface)] px-2 py-1 border border-[var(--hairline)]">
              <Type className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              <select
                aria-label={inner.fontStudio.arabicLabel}
                value={quranFontId}
                onChange={e => onQuranFontChange(e.target.value as QuranArabicFontId)}
                className="bg-transparent text-xs text-[var(--ink)] outline-none cursor-pointer max-w-[140px]"
              >
                {QURAN_ARABIC_FONTS.map(f => (
                  <option key={f.id} value={f.id} className="bg-[var(--surface)]">
                    {getFontLabel(f)}
                  </option>
                ))}
              </select>
              <span aria-hidden="true" className="text-[var(--ink-muted)]">|</span>
              <select
                aria-label={inner.fontStudio.urduLabel}
                value={urduFontId}
                onChange={e => onUrduFontChange(e.target.value as UrduReadingFontId)}
                className="bg-transparent text-xs text-[var(--ink)] outline-none cursor-pointer max-w-[140px]"
              >
                {URDU_READING_FONTS.map(f => (
                  <option key={f.id} value={f.id} className="bg-[var(--surface)]">
                    {getFontLabel(f)}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex items-center gap-1 rounded-lg bg-[var(--surface)] px-2 py-1 border border-[var(--hairline)]">
            <button
              type="button"
              onClick={() => setFontSize(s => Math.max(18, s - 2))}
              className="px-2 py-1 text-xs font-bold text-[var(--ink)] hover:text-[var(--accent)]"
            >
              A-
            </button>
            <span className="text-xs font-num text-[var(--ink-muted)] px-1">{fontSize}</span>
            <button
              type="button"
              onClick={() => setFontSize(s => Math.min(36, s + 2))}
              className="px-2 py-1 text-xs font-bold text-[var(--ink)] hover:text-[var(--accent)]"
            >
              A+
            </button>
          </div>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[var(--surface)] border border-[var(--hairline)] no-print">
        <button
          type="button"
          onClick={() => setTab('reader')}
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'reader'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <ScrollText className="w-4 h-4" />
          <span>{loc.hadith.tabReader}</span>
        </button>

        <button
          type="button"
          onClick={() => setTab(prev => (prev === 'classical' ? 'reader' : 'classical'))}
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'classical'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <BookMarked className="w-4 h-4" />
          <span>{loc.hadith.tabClassical}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setTab(prev => (prev === 'search-bookmarks' ? 'reader' : 'search-bookmarks'))
          }
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'search-bookmarks'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>{loc.hadith.tabSearch} ({bookmarks.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setTab(prev => (prev === 'usul' ? 'reader' : 'usul'))}
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'usul'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>{loc.hadith.tabUsul}</span>
        </button>

        <button
          type="button"
          onClick={() => setTab(prev => (prev === 'offline' ? 'reader' : 'offline'))}
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'offline'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <HardDrive className="w-4 h-4" />
          <span>{loc.hadith.tabOffline}</span>
        </button>
      </div>

      {/* TAB 1: READER */}
      {tab === 'reader' && (
        <div className="space-y-5">
          {/* 11 Collections Picker */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 no-print">
            {HADITH_BOOKS.map(b => {
              const active = b.id === bookId;
              const isOff = offlineStats?.[b.id]?.isFullBook;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => handleSelectBook(b.id)}
                  className={`rounded-xl border p-3 text-right transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--hairline)] bg-[var(--surface)] hover:border-[var(--accent)]/60'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                    <span>{b.categoryUr}</span>
                    {isOff && <span className="text-[var(--emerald-ink)] font-bold">آف لائن</span>}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[var(--ink)] mt-1 truncate">
                    {b.titleUr}
                  </div>
                  <div className="font-bangla text-[11px] text-[var(--ink-muted)] truncate mt-0.5" dir="ltr">
                    {b.titleBn}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Scholarly Book Intro Card */}
          <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-[var(--accent)]">{activeBook.compilerUr}</span>
                <span aria-hidden="true">·</span>
                <span>{activeBook.deathHijri}</span>
                <span aria-hidden="true">·</span>
                <span className="font-num">~{activeBook.approxHadiths.toLocaleString()} احادیث</span>
              </div>
              <span className="text-[var(--emerald-ink)] font-bold">
                {sourceBadge === 'offline' || sourceBadge === 'bundled'
                  ? 'آف لائن سے لوڈ شدہ'
                  : 'نیٹ ورک سے کیش شدہ'}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-uthmani text-2xl font-bold text-[var(--ink)]">
                {activeBook.titleUr} — {activeBook.titleAr}
              </h2>
              <span className="font-bangla text-sm font-semibold text-[var(--emerald-ink)]" dir="ltr">
                {activeBook.titleBn}
              </span>
            </div>
            <p className="text-sm text-[var(--ink)] leading-loose">{activeBook.introUr}</p>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-loose pt-1">
              <strong className="text-[var(--accent)]">منہج و خصوصیت: </strong>
              {activeBook.methodologyUr}
            </p>
            {bookId === 'riyad' && (
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <a
                  href="https://archive.org/details/RiyadusSalehinBanglaWithInteractiveLink"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)] hover:opacity-90 font-bangla"
                  dir="ltr"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>রিয়াযুস সালেহীন বাংলা PDF (Archive.org)</span>
                </a>
              </div>
            )}
          </div>

          {/* Controls Bar: Section vs Number + Layer Toggles */}
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 space-y-4 no-print">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Browse Mode Toggle */}
              <div className="flex items-center gap-1 rounded-lg bg-[var(--surface-alt)] p-1 border border-[var(--hairline)]">
                <button
                  type="button"
                  onClick={() => setBrowseMode('section')}
                  className={`px-3 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    browseMode === 'section'
                      ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {inner.hadithInner.byChapter}
                </button>
                <button
                  type="button"
                  onClick={() => setBrowseMode('number')}
                  className={`px-3 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    browseMode === 'number'
                      ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {inner.hadithInner.byNumber}
                </button>
              </div>

              {/* Section / Number Picker */}
              {browseMode === 'section' ? (
                <div className="flex flex-wrap items-center gap-2 flex-1 justify-end">
                  <button
                    type="button"
                    disabled={sectionNum <= (sectionsList[0]?.num ?? 1)}
                    onClick={() => setSectionNum(n => Math.max(sectionsList[0]?.num ?? 1, n - 1))}
                    className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] disabled:opacity-40"
                    title="پچھلا باب"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {sectionsList.length > 0 ? (
                    <select
                      value={sectionNum}
                      onChange={e => setSectionNum(Number(e.target.value))}
                      className="flex-1 sm:flex-none sm:min-w-[260px] max-w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2 outline-none focus:border-[var(--accent)] cursor-pointer"
                    >
                      {sectionsList.map(s => (
                        <option key={s.num} value={s.num}>
                          {s.num}. {s.title}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="text-xs font-num px-3 py-2 rounded-lg bg-[var(--surface-alt)] border border-[var(--hairline)]">
                      مکمل مجموعہ
                    </span>
                  )}

                  <button
                    type="button"
                    disabled={sectionsList.length > 0 && sectionNum >= sectionsList[sectionsList.length - 1].num}
                    onClick={() => setSectionNum(n => n + 1)}
                    className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] disabled:opacity-40"
                    title="اگلا باب"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={e => {
                    e.preventDefault();
                    setHadithNum(Math.max(1, Number(jumpInput) || 1));
                  }}
                  className="flex items-center gap-2"
                >
                  <button
                    type="button"
                    disabled={hadithNum <= 1}
                    onClick={() => {
                      const next = Math.max(1, hadithNum - 1);
                      setHadithNum(next);
                      setJumpInput(String(next));
                    }}
                    className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] disabled:opacity-40"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    value={jumpInput}
                    onChange={e => setJumpInput(e.target.value)}
                    className="w-24 text-center font-num text-xs rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] py-2 px-2 outline-none focus:border-[var(--accent)]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold"
                  >
                    {inner.hadithInner.goBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = hadithNum + 1;
                      setHadithNum(next);
                      setJumpInput(String(next));
                    }}
                    className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Language & Export Toggles */}
            <div className="pt-3 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowArabic(v => !v)}
                  className={`px-3 py-1.5 rounded-lg border text-xs ${
                    showArabic
                      ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                      : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                  }`}
                >
                  {inner.hadithInner.arabicBtn}
                </button>
                {activeBook.hasUrduEdition && (
                  <button
                    type="button"
                    onClick={() => setShowUrdu(v => !v)}
                    className={`px-3 py-1.5 rounded-lg border text-xs ${
                      showUrdu
                        ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                        : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {inner.hadithInner.urduBtn}
                  </button>
                )}
                {activeBook.hasBanglaEdition && (
                  <button
                    type="button"
                    onClick={() => setShowBangla(v => !v)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bangla ${
                      showBangla
                        ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                        : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {inner.hadithInner.banglaBtn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowEnglish(v => !v)}
                  className={`px-3 py-1.5 rounded-lg border text-xs ${
                    showEnglish
                      ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                      : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                  }`}
                >
                  {inner.hadithInner.englishBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setShowGrades(v => !v)}
                  className={`px-3 py-1.5 rounded-lg border text-xs ${
                    showGrades
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                      : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                  }`}
                >
                  {inner.hadithInner.gradesBtn}
                </button>
              </div>

              <div className="flex items-center gap-2">
                {!activeBookStats?.isFullBook && (
                  <button
                    type="button"
                    onClick={() => setTab(prev => (prev === 'offline' ? 'reader' : 'offline'))}
                    className="px-3 py-1.5 rounded-lg border border-[var(--accent)] text-xs font-bold text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                  >
                    {inner.hadithInner.saveBookOffline}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleExportTxt}
                  className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>TXT</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </button>
              </div>
            </div>
          </div>

          {/* Hadith List */}
          <div className="space-y-4">
            {sectionTitle && (
              <div className="flex items-center justify-between px-2 text-xs text-[var(--ink-muted)]">
                <span className="font-bold text-[var(--accent)]">
                  {activeBook.titleUr} — {sectionTitle}
                </span>
                <span className="font-num">{hadiths.length} احادیث</span>
              </div>
            )}

            {loading ? (
              <div className="py-16 flex flex-col items-center justify-center gap-3 text-[var(--ink-muted)]">
                <Loader2 className="w-8 h-8 animate-spin text-[var(--accent)]" />
                <p className="text-sm">{inner.hadithInner.loading}</p>
              </div>
            ) : error ? (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center text-sm text-red-400">
                {error}
              </div>
            ) : visibleHadiths.length === 0 ? (
              <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--ink-muted)]">
                {inner.hadithInner.emptyChapter}
              </div>
            ) : (
              <>
                {visibleHadiths.map(h => {
                  const bmId = `hadith:${bookId}:${h.n}`;
                  const isBookmarked = bookmarks.some(b => b.id === bmId);
                  const isCopied = copiedKey === `${bookId}:${h.n}`;

                  return (
                    <article
                      key={`${bookId}-${h.n}`}
                      className="cv-auto rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--hairline)] text-xs text-[var(--ink-muted)]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-num font-bold text-[var(--accent)]">
                            #{h.n}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{activeBook.titleUr}</span>
                          {showGrades && h.grades.length > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[var(--emerald-ink)] font-medium">
                                {h.grades[0]}
                              </span>
                            </>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 no-print">
                          <button
                            type="button"
                            onClick={() => handleCopyHadith(h)}
                            className="px-2.5 py-1 rounded-md border border-[var(--hairline)] hover:border-[var(--accent)] text-[var(--ink)] flex items-center gap-1"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[var(--emerald-ink)]" />
                                <span>{inner.hadithInner.copiedBtn}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>{inner.hadithInner.copyBtn}</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleBookmark(h)}
                            className={`p-1.5 rounded-md border transition-colors ${
                              isBookmarked
                                ? 'border-[var(--accent)] text-[var(--accent)]'
                                : 'border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                            }`}
                            title="Bookmark"
                          >
                            <Bookmark
                              className="w-3.5 h-3.5"
                              fill={isBookmarked ? 'currentColor' : 'none'}
                            />
                          </button>
                        </div>
                      </div>

                      {showArabic && h.ar && (
                        <p
                          dir="rtl"
                          className="font-uthmani text-right leading-[2.15] text-[var(--mushaf-text)]"
                          style={{ fontSize: `${fontSize}px` }}
                        >
                          {h.ar}
                        </p>
                      )}

                      {showUrdu && h.ur && (
                        <p dir="rtl" className="text-sm sm:text-base font-urdu text-[var(--ink)] leading-loose pt-2 border-t border-[var(--hairline)] text-right">
                          {h.ur}
                        </p>
                      )}

                      {showBangla && h.bn && (
                        <p
                          dir="ltr"
                          className="font-bangla text-sm text-[var(--ink)] leading-relaxed text-left pt-2 border-t border-[var(--hairline)]"
                        >
                          {h.bn}
                        </p>
                      )}

                      {showEnglish && h.en && (
                        <p
                          dir="ltr"
                          className="text-xs sm:text-sm font-ui text-[var(--ink-muted)] leading-relaxed text-left pt-1"
                        >
                          {h.en}
                        </p>
                      )}
                    </article>
                  );
                })}

                {visibleLimit < hadiths.length && (
                  <div className="text-center pt-2 no-print">
                    <button
                      type="button"
                      onClick={() => setVisibleLimit(l => l + 25)}
                      className="px-5 py-2.5 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]"
                    >
                      {inner.hadithInner.loadMore} ({hadiths.length - visibleLimit} {inner.hadithInner.remaining})
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: OFFLINE SEARCH & BOOKMARKS */}
      {tab === 'search-bookmarks' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3">
              <h2 className="text-base font-bold text-[var(--accent)]">
                {inner.hadithInner.searchHeading}
              </h2>
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => handleSearch(e.target.value, searchBookFilter)}
                  placeholder={inner.hadithInner.searchPlaceholder}
                  className="flex-1 min-w-[200px] rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-sm text-[var(--ink)] p-3 outline-none focus:border-[var(--accent)]"
                />
                <select
                  value={searchBookFilter}
                  onChange={e =>
                    handleSearch(searchQuery, e.target.value as HadithBookId | 'all')
                  }
                  className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2 outline-none cursor-pointer"
                >
                  <option value="all">{inner.hadithInner.allBooks}</option>
                  {HADITH_BOOKS.map(b => (
                    <option key={b.id} value={b.id}>
                      {b.titleUr}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-xs text-[var(--ink-muted)]">
                {searchQuery
                  ? `${searchedInfo.books} (${searchedInfo.hadiths.toLocaleString()}) · ${searchHits.length}`
                  : inner.hadithInner.noBookmarks}
              </p>
            </div>

            <div className="space-y-3">
              {searchHits.map(hit => {
                const bMeta = HADITH_BOOKS.find(x => x.id === hit.bookId);
                return (
                  <div
                    key={`${hit.bookId}-${hit.hadith.n}`}
                    className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[var(--accent)]">
                        {bMeta?.titleUr} · #{hit.hadith.n}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setBookId(hit.bookId);
                          setBrowseMode('number');
                          setHadithNum(hit.hadith.n);
                          setJumpInput(String(hit.hadith.n));
                          setTab('reader');
                        }}
                        className="text-[var(--emerald-ink)] font-bold hover:underline"
                      >
                        {inner.hadithInner.openInReader}
                      </button>
                    </div>
                    <p dir="rtl" className="font-uthmani text-lg leading-[2] text-[var(--mushaf-text)] text-right">
                      {hit.hadith.ar}
                    </p>
                    {hit.hadith.ur && (
                      <p dir="rtl" className="text-xs font-urdu text-[var(--ink-muted)] leading-relaxed text-right">
                        {hit.hadith.ur}
                      </p>
                    )}
                    {hit.hadith.bn && (
                      <p
                        dir="ltr"
                        className="font-bangla text-xs text-[var(--ink)] leading-relaxed text-left pt-1 border-t border-[var(--hairline)]"
                      >
                        {hit.hadith.bn}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3">
              <div className="flex items-center gap-2 text-base font-bold text-[var(--accent)]">
                <BookOpen className="w-4 h-4" />
                <span>{inner.hadithInner.savedHadiths} ({bookmarks.length})</span>
              </div>

              {bookmarks.length === 0 ? (
                <p className="text-xs text-[var(--ink-muted)] py-4">
                  {inner.hadithInner.noBookmarks}
                </p>
              ) : (
                <div className="space-y-2">
                  {bookmarks.map(bm => (
                    <div
                      key={bm.id}
                      className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-3 flex items-center justify-between gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (bm.bookId && bm.hadithNum) {
                            setBookId(bm.bookId);
                            setBrowseMode('number');
                            setHadithNum(bm.hadithNum);
                            setJumpInput(String(bm.hadithNum));
                            setTab('reader');
                          }
                        }}
                        className="text-right flex-1 min-w-0"
                      >
                        <p className="text-xs font-bold text-[var(--ink)] truncate">{bm.note}</p>
                        <p className="text-[11px] font-num text-[var(--ink-muted)]">
                          کتاب/باب {bm.page}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          await removeBookmark(bm.id);
                          refreshMetadata();
                        }}
                        className="p-1.5 text-[var(--ink-muted)] hover:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CLASSICAL MASTER WORKS (IHYA, HUJJATULLAH, RAHMATULLAH AL-WASIAH) */}
      {tab === 'classical' && <ClassicalBooksView />}

      {/* TAB 3: USUL AL-HADITH */}
      {tab === 'usul' && <UsulHadithView />}

      {/* TAB 4: OFFLINE LIBRARY MANAGER */}
      {tab === 'offline' && (
        <HadithOfflineManager
          uiLang={uiLang}
          onUpdated={refreshMetadata}
          onClose={() => setTab('reader')}
        />
      )}
    </div>
  );
};
