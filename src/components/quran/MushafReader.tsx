import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Maximize2,
  Minimize2,
  Play,
  Volume2,
} from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale, resolveInnerLangBucket } from '../../data/innerPortalLocales';
import { JUZ_LIST } from '../../data/juzMetadata';
import { SURAH_LIST } from '../../data/surahMetadata';
import {
  BookmarkRecord,
  ExtraQuranLang,
  MushafPageAyah,
  downloadFullQuranOffline,
  getMushafPage,
  getSurahExtraTranslation,
} from '../../services/offlineDb';

interface MushafReaderProps {
  uiLang?: UiLang;
  page: number;
  script: 'indopak' | 'uthmani';
  arabicFontSize: number;
  showTranslation: boolean;
  activePlayingKey: string | null;
  bookmarks: BookmarkRecord[];
  onPageChange: (nextPage: number) => void;
  onScriptChange: (script: 'indopak' | 'uthmani') => void;
  onPlayAyah: (surah: number, ayah: number, text: string) => void;
  onOpenTafsir: (surah: number, ayah: number, text: string) => void;
  onToggleBookmarkPage: (page: number, surah: number, juz: number) => void;
  onToggleBookmarkAyah: (surah: number, ayah: number, page: number, juz: number) => void;
  onOfflineComplete: () => void;
}

type HifzTestMode = 'normal' | 'blur' | 'first-word';
type PageLayoutMode = 'mushaf' | 'study';

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
function toArabicNumeral(n: number): string {
  return String(n)
    .split('')
    .map(d => ARABIC_DIGITS[Number(d)] ?? d)
    .join('');
}

function stripLeadingBismillah(text: string, surah: number, ayah: number): string {
  if (surah === 1 || surah === 9 || ayah !== 1) return text;
  // Remove standard Uthmani or IndoPak Bismillah prefix when Surah banner already displays Bismillah
  return text
    .replace(/^\ufeff?بِسْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*/u, '')
    .replace(/^بِسۡمِ\s+اللهِ\s+الرَّحۡمٰنِ\s+الرَّحِيۡمِ\s*/u, '')
    .replace(/^بِسْمِ\s+اللَّهِ\s+الرَّحْمَٰنِ\s+الرَّحِيمِ\s*/u, '')
    .trim();
}

export const MushafReader: React.FC<MushafReaderProps> = ({
  uiLang = 'en',
  page,
  script,
  arabicFontSize,
  showTranslation,
  activePlayingKey,
  bookmarks,
  onPageChange,
  onScriptChange,
  onPlayAyah,
  onOpenTafsir,
  onToggleBookmarkPage,
  onToggleBookmarkAyah,
  onOfflineComplete,
}) => {
  const inner = getInnerLocale(uiLang);
  const langBucket = resolveInnerLangBucket(uiLang);
  const [ayahs, setAyahs] = useState<MushafPageAyah[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOfflineReady, setIsOfflineReady] = useState(false);
  const [hifzMode, setHifzMode] = useState<HifzTestMode>('normal');
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [layoutMode, setLayoutMode] = useState<PageLayoutMode>('mushaf');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [downloadPct, setDownloadPct] = useState(0);
  const [jumpInput, setJumpInput] = useState(String(page));

  const [showUrdu, setShowUrdu] = useState(() => langBucket === 'ur' || langBucket === 'ar');
  const [showBangla, setShowBangla] = useState(() => langBucket === 'bn');
  const [showEnglish, setShowEnglish] = useState(() => langBucket === 'en');
  const [showHindi, setShowHindi] = useState(() => langBucket === 'hi');
  const [showTurkish, setShowTurkish] = useState(() => langBucket === 'tr');
  const [showIndonesian, setShowIndonesian] = useState(() => langBucket === 'id');
  const [extraBySurah, setExtraBySurah] = useState<
    Record<number, Partial<Record<ExtraQuranLang, string[]>>>
  >({});

  useEffect(() => {
    setShowUrdu(langBucket === 'ur' || langBucket === 'ar');
    setShowBangla(langBucket === 'bn');
    setShowEnglish(langBucket === 'en');
    setShowHindi(langBucket === 'hi');
    setShowTurkish(langBucket === 'tr');
    setShowIndonesian(langBucket === 'id');
  }, [langBucket]);

  useEffect(() => {
    setJumpInput(String(page));
    setRevealedKeys({});
    let active = true;
    setLoading(true);
    setError(null);
    getMushafPage(page)
      .then(res => {
        if (!active) return;
        setAyahs(res.ayahs);
        setIsOfflineReady(res.isOfflineReady);
        setLoading(false);
      })
      .catch(err => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'صفحہ لوڈ نہیں ہو سکا۔');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page]);

  // Keyboard navigation in Mushaf
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft' && page < 604) onPageChange(page + 1);
      if (e.key === 'ArrowRight' && page > 1) onPageChange(page - 1);
      if (e.key === 'Escape' && isFullscreen) setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [page, isFullscreen, onPageChange]);

  const pageMeta = useMemo(() => {
    const first = ayahs[0];
    const juzNum = first?.juz || JUZ_LIST.find(j => page >= j.startPage && page <= j.endPage)?.juz || 1;
    const juzObj = JUZ_LIST[juzNum - 1];
    const surahsOnPage = Array.from(new Set(ayahs.map(a => a.surah))).map(
      num => SURAH_LIST[num - 1]
    );
    const primarySurah = surahsOnPage[0] || SURAH_LIST[0];
    const hizbNum = first ? Math.ceil(first.hizbQuarter / 4) : 1;
    const quarterInHizb = first ? ((first.hizbQuarter - 1) % 4) : 0;
    const quarterLabel = ['الحزب', 'ربع الحزب', 'نصف الحزب', 'ثلاثة أرباع'][quarterInHizb];
    return { juzNum, juzObj, surahsOnPage, primarySurah, hizbNum, quarterLabel };
  }, [ayahs, page]);

  // Lazy-fetch Hindi / Turkish / Indonesian translations for Surahs visible on this page
  useEffect(() => {
    if (!showTranslation || ayahs.length === 0) return;
    const neededLangs: ExtraQuranLang[] = [];
    if (showHindi) neededLangs.push('hi');
    if (showTurkish) neededLangs.push('tr');
    if (showIndonesian) neededLangs.push('id');
    if (neededLangs.length === 0) return;

    const surahNums = Array.from(new Set(ayahs.map(a => a.surah)));
    const tasks: Array<{ surah: number; lang: ExtraQuranLang }> = [];
    for (const s of surahNums) {
      for (const l of neededLangs) {
        if (!extraBySurah[s]?.[l]) {
          tasks.push({ surah: s, lang: l });
        }
      }
    }
    if (tasks.length === 0) return;

    let active = true;
    Promise.all(
      tasks.map(t =>
        getSurahExtraTranslation(t.surah, t.lang).then(list => ({
          surah: t.surah,
          lang: t.lang,
          list,
        }))
      )
    ).then(results => {
      if (!active) return;
      setExtraBySurah(prev => {
        const next = { ...prev };
        for (const r of results) {
          next[r.surah] = { ...(next[r.surah] || {}), [r.lang]: r.list };
        }
        return next;
      });
    });

    return () => {
      active = false;
    };
  }, [showTranslation, ayahs, showHindi, showTurkish, showIndonesian, extraBySurah]);

  const pageBookmarkId = `page:${page}`;
  const isPageBookmarked = bookmarks.some(b => b.id === pageBookmarkId);

  const handleDownloadFull = async () => {
    setDownloadingAll(true);
    setDownloadPct(5);
    try {
      await downloadFullQuranOffline(pct => setDownloadPct(pct));
      setIsOfflineReady(true);
      onOfflineComplete();
      const refreshed = await getMushafPage(page);
      setAyahs(refreshed.ayahs);
    } finally {
      setDownloadingAll(false);
    }
  };

  const toggleReveal = (key: string) => {
    setRevealedKeys(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderAyahText = (a: MushafPageAyah, rawText: string) => {
    const key = `${a.surah}:${a.numberInSurah}`;
    const isRevealed = Boolean(revealedKeys[key]);
    if (hifzMode === 'normal' || isRevealed) {
      return rawText;
    }
    if (hifzMode === 'first-word') {
      const words = rawText.split(/\s+/).filter(Boolean);
      const preview = words.slice(0, 2).join(' ');
      return `${preview}  ••••••`;
    }
    return rawText;
  };

  // Group ayahs into contiguous Surah blocks on this page
  const groupedBlocks = useMemo(() => {
    const groups: { surah: number; items: MushafPageAyah[] }[] = [];
    for (const a of ayahs) {
      const last = groups[groups.length - 1];
      if (!last || last.surah !== a.surah) {
        groups.push({ surah: a.surah, items: [a] });
      } else {
        last.items.push(a);
      }
    }
    return groups;
  }, [ayahs]);

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-[70] overflow-y-auto bg-[var(--canvas)] p-3 sm:p-6'
          : 'space-y-4'
      }
    >
      {/* Top Mushaf Control Deck */}
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Script & Layout Switchers */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-[var(--surface-alt)] p-1 border border-[var(--hairline)]">
              <button
                type="button"
                onClick={() => onScriptChange('indopak')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  script === 'indopak'
                    ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {inner.quranInner.scriptIndoPak}
              </button>
              <button
                type="button"
                onClick={() => onScriptChange('uthmani')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  script === 'uthmani'
                    ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {inner.quranInner.scriptMadani}
              </button>
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-[var(--surface-alt)] p-1 border border-[var(--hairline)]">
              <button
                type="button"
                onClick={() => setLayoutMode('mushaf')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  layoutMode === 'mushaf'
                    ? 'bg-[var(--emerald-ink)] text-white font-bold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {inner.quranInner.mushafMode}
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode(prev => (prev === 'study' ? 'mushaf' : 'study'))}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  layoutMode === 'study'
                    ? 'bg-[var(--emerald-ink)] text-white font-bold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {inner.quranInner.studyMode}
              </button>
            </div>
          </div>

          {/* Hifz Self-Test & Fullscreen Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-[var(--surface-alt)] p-1 border border-[var(--hairline)]">
              <button
                type="button"
                onClick={() => setHifzMode('normal')}
                className={`px-2.5 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  hifzMode === 'normal'
                    ? 'bg-[var(--surface)] text-[var(--ink)] font-semibold shadow-sm'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                {inner.quranInner.hifzNormal}
              </button>
              <button
                type="button"
                onClick={() => setHifzMode(prev => (prev === 'blur' ? 'normal' : 'blur'))}
                className={`px-2.5 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  hifzMode === 'blur'
                    ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <EyeOff className="w-3.5 h-3.5" />
                {inner.quranInner.hifzBlur}
              </button>
              <button
                type="button"
                onClick={() => setHifzMode(prev => (prev === 'first-word' ? 'normal' : 'first-word'))}
                className={`px-2.5 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  hifzMode === 'first-word'
                    ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {inner.quranInner.hifzFirstWord}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsFullscreen(v => !v)}
              className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
              title={isFullscreen ? inner.quranInner.fullscreenExit : inner.quranInner.fullscreenEnter}
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{isFullscreen ? inner.quranInner.fullscreenExit : inner.quranInner.fullscreenEnter}</span>
            </button>
          </div>
        </div>

        {/* Navigation Row: Juz Picker + Page Jumper + Offline Status */}
        <div className="mt-3 pt-3 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Para / Juz Quick Selector */}
            <label className="text-xs text-[var(--ink-muted)] font-medium">{inner.quranInner.juzPrefix}:</label>
            <select
              value={pageMeta.juzNum}
              onChange={e => {
                const j = JUZ_LIST[Number(e.target.value) - 1];
                if (j) onPageChange(j.startPage);
              }}
              className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2 outline-none focus:border-[var(--accent)] cursor-pointer"
            >
              {JUZ_LIST.map(j => (
                <option key={j.juz} value={j.juz}>
                  {j.juz}. {langBucket === 'ur' ? j.urduName : j.arabicName} ({j.startPage}–{j.endPage})
                </option>
              ))}
            </select>

            {/* Surah Quick Jump */}
            <select
              value={pageMeta.primarySurah.number}
              onChange={e => {
                const s = SURAH_LIST[Number(e.target.value) - 1];
                if (s) onPageChange(s.startPage);
              }}
              aria-label={inner.quranInner.openInMushaf}
              className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2 outline-none focus:border-[var(--accent)] cursor-pointer"
            >
              {SURAH_LIST.map(s => (
                <option key={s.number} value={s.number}>
                  {s.number}. {s.arabic} — {langBucket === 'ur' ? s.urdu : s.english} ({s.startPage})
                </option>
              ))}
            </select>
          </div>

          {/* Page Navigation & Offline Pack Action */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => onPageChange(page - 1)}
                className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] disabled:opacity-40 hover:border-[var(--accent)] transition-colors"
                title={inner.quranInner.prevPage}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <form
                onSubmit={e => {
                  e.preventDefault();
                  const val = Math.max(1, Math.min(604, Number(jumpInput) || 1));
                  onPageChange(val);
                }}
                className="flex items-center gap-1"
              >
                <input
                  type="number"
                  min={1}
                  max={604}
                  value={jumpInput}
                  onChange={e => setJumpInput(e.target.value)}
                  className="w-16 text-center font-num text-xs rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] py-2 px-1 outline-none focus:border-[var(--accent)]"
                  aria-label={inner.quranInner.pageWord}
                />
                <span className="text-xs text-[var(--ink-muted)] font-num">/ 604</span>
              </form>
              <button
                type="button"
                disabled={page >= 604}
                onClick={() => onPageChange(page + 1)}
                className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] disabled:opacity-40 hover:border-[var(--accent)] transition-colors"
                title={inner.quranInner.nextPage}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onToggleBookmarkPage(page, pageMeta.primarySurah.number, pageMeta.juzNum)}
              className={`px-3 py-2 rounded-lg border text-xs transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                isPageBookmarked
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                  : 'border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--accent)]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isPageBookmarked ? 'currentColor' : 'none'} />
              <span>{isPageBookmarked ? inner.quranInner.bookmarkedPageBtn : inner.quranInner.bookmarkPageBtn}</span>
            </button>

            {!isOfflineReady && (
              <button
                type="button"
                disabled={downloadingAll}
                onClick={handleDownloadFull}
                className="px-3 py-2 rounded-lg bg-[var(--emerald-ink)] text-white text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                {downloadingAll ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span className="font-num">{downloadPct}%</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>{inner.quranInner.saveFullQuranBtn}</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* 6-Language Translation Toggle Row when Translation View is enabled */}
        {showTranslation && (
          <div className="mt-3 pt-3 border-t border-[var(--hairline)] flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-[var(--ink-muted)] mr-1 font-medium">
              {inner.quranInner.mushafTrHeading}:
            </span>
            <button
              type="button"
              onClick={() => setShowUrdu(v => !v)}
              className={`px-2.5 py-1 rounded-md border text-xs transition-colors ${
                showUrdu
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transUrdu}
            </button>
            <button
              type="button"
              onClick={() => setShowBangla(v => !v)}
              className={`px-2.5 py-1 rounded-md border text-xs transition-colors ${
                showBangla
                  ? 'border-[var(--emerald-ink)] bg-[var(--emerald-soft)] text-[var(--emerald-ink)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transBangla}
            </button>
            <button
              type="button"
              onClick={() => setShowEnglish(v => !v)}
              className={`px-2.5 py-1 rounded-md border text-xs transition-colors ${
                showEnglish
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transEnglish}
            </button>
            <button
              type="button"
              onClick={() => setShowHindi(v => !v)}
              className={`px-2.5 py-1 rounded-md border text-xs transition-colors ${
                showHindi
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transHindi}
            </button>
            <button
              type="button"
              onClick={() => setShowTurkish(v => !v)}
              className={`px-2.5 py-1 rounded-md border text-xs transition-colors ${
                showTurkish
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transTurkish}
            </button>
            <button
              type="button"
              onClick={() => setShowIndonesian(v => !v)}
              className={`px-2.5 py-1 rounded-md border text-xs transition-colors ${
                showIndonesian
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transIndonesian}
            </button>
          </div>
        )}

        {hifzMode !== 'normal' && (
          <div className="mt-3 text-xs text-[var(--accent)] flex items-center justify-between border-t border-[var(--hairline)] pt-2">
            <span>{inner.quranInner.hifzBannerTip}</span>
            <button
              type="button"
              onClick={() => setRevealedKeys({})}
              className="underline hover:opacity-80 font-medium"
            >
              {inner.quranInner.hideAllAyahsBtn}
            </button>
          </div>
        )}
      </div>

      {/* The Mushaf Frame */}
      <div className="mushaf-frame rounded-2xl p-3 sm:p-6 max-w-4xl mx-auto">
        <div className="mushaf-inner-border rounded-xl p-4 sm:p-8">
          {/* Traditional Mushaf Top Header Ribbon */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[var(--hairline)] text-xs text-[var(--ink-muted)]">
            <div className="flex items-center gap-2 font-semibold text-[var(--accent)]">
              <span>الجزء {toArabicNumeral(pageMeta.juzNum)}</span>
              <span aria-hidden="true">·</span>
              <span>{pageMeta.juzObj?.arabicName}</span>
            </div>
            <div className="text-center font-urdu text-sm font-bold text-[var(--ink)]">
              {pageMeta.surahsOnPage.map(s => `سورة ${s.arabic}`).join(' / ')}
            </div>
            <div className="flex items-center gap-2 font-num">
              <span>{inner.quranInner.pageWord} {page}</span>
              <span aria-hidden="true">·</span>
              <span>{pageMeta.quarterLabel} {pageMeta.hizbNum}</span>
            </div>
          </div>

          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center gap-3 text-[var(--ink-muted)]">
              <Loader2 className="w-8 h-8 animate-spin text-[var(--accent)]" />
              <p className="text-sm">{inner.quranInner.loadingPage}</p>
            </div>
          ) : error ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-sm text-red-400">{error}</p>
              <button
                type="button"
                onClick={handleDownloadFull}
                className="px-4 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold"
              >
                {inner.quranInner.saveFullQuranBtn}
              </button>
            </div>
          ) : layoutMode === 'mushaf' ? (
            /* CONTINUOUS FLOWING HAFIZ MUSHAF LAYOUT */
            <div className="space-y-6">
              {groupedBlocks.map(block => {
                const surahInfo = SURAH_LIST[block.surah - 1];
                const startsAtAyah1 = block.items[0]?.numberInSurah === 1;
                return (
                  <div key={`${page}-${block.surah}`} className="space-y-4">
                    {startsAtAyah1 && (
                      <div className="my-3 py-3 px-4 rounded-xl border border-[var(--mushaf-border)] bg-[var(--accent-soft)] text-center space-y-2">
                        <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] px-2">
                          <span>
                            {surahInfo.revelation === 'Meccan'
                              ? inner.quranInner.meccanLabel
                              : inner.quranInner.medinanLabel}
                          </span>
                          <span className="font-uthmani text-xl sm:text-2xl font-bold text-[var(--accent)]">
                            سُورَةُ {surahInfo.arabic}
                          </span>
                          <span className="font-num">{inner.quranInner.versesWord}: {surahInfo.ayahs}</span>
                        </div>
                        {block.surah !== 1 && block.surah !== 9 && (
                          <p
                            className="font-uthmani text-center text-[var(--mushaf-text)] pt-1"
                            style={{ fontSize: `${Math.max(20, arabicFontSize - 2)}px` }}
                          >
                            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                          </p>
                        )}
                      </div>
                    )}

                    <div
                      dir="rtl"
                      className={`${
                        script === 'indopak' ? 'font-indopak' : 'font-uthmani'
                      } text-justify text-[var(--mushaf-text)] select-text`}
                      style={{
                        fontSize: `${arabicFontSize}px`,
                        lineHeight: script === 'indopak' ? 2.35 : 2.2,
                      }}
                    >
                      {block.items.map(a => {
                        const rawText =
                          script === 'indopak'
                            ? stripLeadingBismillah(a.indopak, a.surah, a.numberInSurah)
                            : stripLeadingBismillah(a.uthmani, a.surah, a.numberInSurah);
                        const key = `${a.surah}:${a.numberInSurah}`;
                        const isPlaying = activePlayingKey === key;
                        const isRevealed = Boolean(revealedKeys[key]);
                        const maskedClass =
                          hifzMode === 'blur' && !isRevealed
                            ? 'hifz-masked'
                            : hifzMode === 'first-word' && !isRevealed
                            ? 'cursor-pointer opacity-90'
                            : 'cursor-pointer';

                        return (
                          <React.Fragment key={key}>
                            <span
                              onClick={() => {
                                if (hifzMode !== 'normal') {
                                  toggleReveal(key);
                                } else {
                                  onPlayAyah(a.surah, a.numberInSurah, rawText);
                                }
                              }}
                              onDoubleClick={() => onOpenTafsir(a.surah, a.numberInSurah, rawText)}
                              title="کلک: تلاوت / حفظ ٹیسٹ · ڈبل کلک: تفسیر"
                              className={`inline rounded px-1 transition-colors ${maskedClass} ${
                                isPlaying
                                  ? 'bg-[var(--ayah-highlight)] text-[var(--accent)]'
                                  : 'hover:bg-[var(--ayah-highlight)]'
                              }`}
                            >
                              {renderAyahText(a, rawText)}
                            </span>
                            <span
                              onClick={() => onOpenTafsir(a.surah, a.numberInSurah, rawText)}
                              title={`آیت ${a.numberInSurah} — تفسیر دیکھیں`}
                              className="inline-flex items-center justify-center mx-1.5 text-[0.72em] text-[var(--accent)] cursor-pointer select-none hover:scale-110 transition-transform"
                            >
                              ﴿{toArabicNumeral(a.numberInSurah)}﴾
                            </span>
                            {a.sajda && (
                              <span
                                className="inline-block mx-1 text-xs font-urdu text-[var(--emerald-ink)] font-bold"
                                title={inner.quranInner.sajdaLabel}
                              >
                                ۩ {inner.quranInner.sajdaLabel}
                              </span>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>

                    {showTranslation && (
                      <div className="mt-4 pt-4 border-t border-[var(--hairline)] space-y-2.5">
                        <p className="text-xs font-bold text-[var(--accent)]">
                          {inner.quranInner.mushafTrHeading} ({surahInfo.arabic})
                        </p>
                        {block.items.map(a => {
                          const idx = a.numberInSurah - 1;
                          const hiText = extraBySurah[a.surah]?.hi?.[idx];
                          const trText = extraBySurah[a.surah]?.tr?.[idx];
                          const idText = extraBySurah[a.surah]?.id?.[idx];
                          return (
                            <div key={`tr-${a.surah}:${a.numberInSurah}`} className="space-y-1">
                              {showUrdu && a.urdu && (
                                <p dir="rtl" className="text-sm font-urdu text-[var(--ink-muted)] leading-loose text-right">
                                  <span className="font-num text-xs text-[var(--accent)] ml-1.5">
                                    [{a.numberInSurah}]
                                  </span>
                                  {a.urdu}
                                </p>
                              )}
                              {showBangla && a.bangla && (
                                <p
                                  dir="ltr"
                                  className="text-xs sm:text-sm font-bangla text-[var(--ink)]/90 leading-relaxed text-left"
                                >
                                  <span className="font-num text-[11px] text-[var(--emerald-ink)] mr-1.5">
                                    [{a.numberInSurah}]
                                  </span>
                                  {a.bangla}
                                </p>
                              )}
                              {showEnglish && a.english && (
                                <p dir="ltr" className="text-xs font-ui text-[var(--ink-muted)] leading-relaxed text-left">
                                  <span className="font-num text-[11px] text-[var(--accent)] mr-1.5">
                                    [{a.numberInSurah}]
                                  </span>
                                  {a.english}
                                </p>
                              )}
                              {showHindi && hiText && (
                                <p dir="ltr" className="text-xs sm:text-sm font-ui text-[var(--ink)]/90 leading-relaxed text-left">
                                  <span className="font-num text-[11px] text-[var(--accent)] mr-1.5">
                                    [{a.numberInSurah}]
                                  </span>
                                  {hiText}
                                </p>
                              )}
                              {showTurkish && trText && (
                                <p dir="ltr" className="text-xs sm:text-sm font-ui text-[var(--ink)]/90 leading-relaxed text-left">
                                  <span className="font-num text-[11px] text-[var(--accent)] mr-1.5">
                                    [{a.numberInSurah}]
                                  </span>
                                  {trText}
                                </p>
                              )}
                              {showIndonesian && idText && (
                                <p dir="ltr" className="text-xs sm:text-sm font-ui text-[var(--ink)]/90 leading-relaxed text-left">
                                  <span className="font-num text-[11px] text-[var(--accent)] mr-1.5">
                                    [{a.numberInSurah}]
                                  </span>
                                  {idText}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* LINE-BY-LINE STUDY & HIFZ REVISION VIEW */
            <div className="space-y-4">
              {ayahs.map(a => {
                const surahInfo = SURAH_LIST[a.surah - 1];
                const rawText = script === 'indopak' ? a.indopak : a.uthmani;
                const key = `${a.surah}:${a.numberInSurah}`;
                const isPlaying = activePlayingKey === key;
                const isRevealed = Boolean(revealedKeys[key]);
                const isBookmarked = bookmarks.some(b => b.id === `surah:${a.surah}:${a.numberInSurah}`);
                const idx = a.numberInSurah - 1;
                const hiText = extraBySurah[a.surah]?.hi?.[idx];
                const trText = extraBySurah[a.surah]?.tr?.[idx];
                const idText = extraBySurah[a.surah]?.id?.[idx];

                return (
                  <div
                    key={key}
                    className={`cv-auto rounded-xl border p-4 transition-colors ${
                      isPlaying
                        ? 'border-[var(--accent)] bg-[var(--ayah-highlight)]'
                        : 'border-[var(--hairline)] bg-[var(--surface)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3 text-xs text-[var(--ink-muted)]">
                      <div className="flex items-center gap-2">
                        <span className="font-num font-bold text-[var(--accent)]">
                          {a.surah}:{a.numberInSurah}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{surahInfo.arabic}</span>
                        {a.sajda && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[var(--emerald-ink)] font-bold">۩ {inner.quranInner.sajdaLabel}</span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 no-print">
                        <button
                          type="button"
                          onClick={() => onPlayAyah(a.surah, a.numberInSurah, rawText)}
                          className="px-2.5 py-1 rounded-md border border-[var(--hairline)] hover:border-[var(--accent)] text-[var(--ink)] flex items-center gap-1"
                        >
                          {isPlaying ? <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" /> : <Play className="w-3.5 h-3.5" />}
                          <span>{inner.quranInner.reciteBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenTafsir(a.surah, a.numberInSurah, rawText)}
                          className="px-2.5 py-1 rounded-md border border-[var(--hairline)] hover:border-[var(--accent)] text-[var(--ink)] flex items-center gap-1"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{inner.quranInner.tafsirBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onToggleBookmarkAyah(a.surah, a.numberInSurah, a.page, a.juz)
                          }
                          className={`p-1.5 rounded-md border transition-colors ${
                            isBookmarked
                              ? 'border-[var(--accent)] text-[var(--accent)]'
                              : 'border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                          }`}
                          title="Bookmark"
                        >
                          <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>

                    <p
                      onClick={() => hifzMode !== 'normal' && toggleReveal(key)}
                      className={`${
                        script === 'indopak' ? 'font-indopak' : 'font-uthmani'
                      } text-right leading-[2.2] text-[var(--mushaf-text)] ${
                        hifzMode === 'blur' && !isRevealed ? 'hifz-masked' : ''
                      }`}
                      style={{ fontSize: `${arabicFontSize}px` }}
                    >
                      {renderAyahText(a, rawText)}{' '}
                      <span className="text-[var(--accent)] text-[0.75em]">
                        ﴿{toArabicNumeral(a.numberInSurah)}﴾
                      </span>
                    </p>

                    {showTranslation && (
                      <div className="mt-3 pt-3 border-t border-[var(--hairline)] space-y-2">
                        {showUrdu && a.urdu && (
                          <p dir="rtl" className="text-sm font-urdu text-[var(--ink)] leading-loose text-right">
                            {a.urdu}
                          </p>
                        )}
                        {showBangla && a.bangla && (
                          <p dir="ltr" className="text-sm font-bangla text-[var(--ink)] leading-relaxed text-left">
                            {a.bangla}
                          </p>
                        )}
                        {showEnglish && a.english && (
                          <p dir="ltr" className="text-xs font-ui text-[var(--ink-muted)] leading-relaxed text-left">
                            {a.english}
                          </p>
                        )}
                        {showHindi && hiText && (
                          <p dir="ltr" className="text-sm font-ui text-[var(--ink)] leading-relaxed text-left">
                            {hiText}
                          </p>
                        )}
                        {showTurkish && trText && (
                          <p dir="ltr" className="text-sm font-ui text-[var(--ink)] leading-relaxed text-left">
                            {trText}
                          </p>
                        )}
                        {showIndonesian && idText && (
                          <p dir="ltr" className="text-sm font-ui text-[var(--ink)] leading-relaxed text-left">
                            {idText}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Mushaf Bottom Footer Page Bar */}
          <div className="mt-8 pt-4 border-t border-[var(--hairline)] flex items-center justify-between text-xs text-[var(--ink-muted)]">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="flex items-center gap-1 hover:text-[var(--accent)] disabled:opacity-30 no-print"
            >
              <ChevronRight className="w-4 h-4" />
              <span>{inner.quranInner.prevPage}</span>
            </button>
            <span className="font-num font-semibold text-[var(--accent)]">
              — {toArabicNumeral(page)} —
            </span>
            <button
              type="button"
              disabled={page >= 604}
              onClick={() => onPageChange(page + 1)}
              className="flex items-center gap-1 hover:text-[var(--accent)] disabled:opacity-30 no-print"
            >
              <span>{inner.quranInner.nextPage}</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
