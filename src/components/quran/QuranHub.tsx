import React, { startTransition, useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  BookMarked,
  BookOpen,
  CheckCircle2,
  HardDrive,
  Library,
  ScrollText,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { Type } from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import {
  QURAN_ARABIC_FONTS,
  QuranArabicFontId,
  URDU_READING_FONTS,
  UrduReadingFontId,
} from '../../data/fontPresets';
import { getInnerLocale, resolveInnerLangBucket } from '../../data/innerPortalLocales';
import { JUZ_LIST } from '../../data/juzMetadata';
import { getPortalLocale } from '../../data/portalLocales';
import { SURAH_LIST } from '../../data/surahMetadata';
import {
  ADAB_QURAN_TREATISE,
  TAJWEED_AND_QURAN_BOOKS,
  TAJWEED_TREATISE,
} from '../../data/tajweedAndQuranTreatisesData';
import { getAyahAudioUrl, RECITERS, TAFSIR_EDITIONS } from '../../data/tafsirEditions';
import {
  BookmarkRecord,
  HifzProgressItem,
  HifzStatus,
  LastReadState,
  SearchHit,
  getAllHifzProgress,
  getBookmarks,
  getLastRead,
  getOfflineStats,
  removeBookmark,
  saveBookmark,
  saveLastRead,
  searchOfflineQuran,
  setHifzProgress,
} from '../../services/offlineDb';
import { ScholarlyBooksLibrary, TreatiseReaderPanel } from '../shared/ScholarlyLibraryView';
import { AudioHifzBar } from './AudioHifzBar';
import { MushafReader } from './MushafReader';
import { SurahTafsirReader } from './SurahTafsirReader';
import { TafsirModal } from './TafsirModal';

export type ReadingTheme = 'night' | 'parchment' | 'paper';
export type WorkspaceTab = 'mushaf' | 'surah' | 'juz-grid' | 'tajweed' | 'adab-quran' | 'search-bookmarks';

interface QuranHubProps {
  uiLang?: UiLang;
  theme: ReadingTheme;
  onThemeChange: (t: ReadingTheme) => void;
  offlineModalOpen: boolean;
  onToggleOfflineModal: () => void;
  offlineDataVersion?: number;
  initialTab?: WorkspaceTab;
  onConsumeInitialTab?: () => void;
  quranFontId?: QuranArabicFontId;
  urduFontId?: UrduReadingFontId;
  onQuranFontChange?: (id: QuranArabicFontId) => void;
  onUrduFontChange?: (id: UrduReadingFontId) => void;
}

export const QuranHub: React.FC<QuranHubProps> = ({
  uiLang = 'en',
  theme,
  onThemeChange,
  offlineModalOpen,
  onToggleOfflineModal,
  offlineDataVersion = 0,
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
  const [tab, setTab] = useState<WorkspaceTab>(initialTab || 'mushaf');

  useEffect(() => {
    if (initialTab) {
      setTab(initialTab);
      onConsumeInitialTab?.();
    }
  }, [initialTab, onConsumeInitialTab]);
  const [script, setScript] = useState<'indopak' | 'uthmani'>('indopak');
  const [mushafPage, setMushafPage] = useState<number>(1);
  const [surahNum, setSurahNum] = useState<number>(1);
  const [arabicFontSize, setArabicFontSize] = useState<number>(28);
  const [showTranslation, setShowTranslation] = useState<boolean>(false);
  const getDefaultTafsirSlug = (bucket: ReturnType<typeof resolveInnerLangBucket>) => {
    if (bucket === 'bn') return 'bn-tafseer-ibn-e-kaseer';
    if (bucket === 'ar') return 'ar-tafsir-muyassar';
    if (bucket === 'ur') return 'ur-tafsir-bayan-ul-quran';
    return 'en-tafsir-maarif-ul-quran';
  };
  const [selectedTafsirSlug, setSelectedTafsirSlug] = useState<string>(() =>
    getDefaultTafsirSlug(langBucket)
  );
  const prevBucketRef = useRef(langBucket);
  useEffect(() => {
    if (prevBucketRef.current !== langBucket) {
      prevBucketRef.current = langBucket;
      setSelectedTafsirSlug(getDefaultTafsirSlug(langBucket));
    }
  }, [langBucket]);

  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [hifzProgress, setHifzProgressState] = useState<Record<string, HifzProgressItem>>({});
  const [lastRead, setLastReadState] = useState<LastReadState | null>(null);
  const [cachedSurahCount, setCachedSurahCount] = useState<number>(0);

  // Audio + Hifz Loop State
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioSurah, setAudioSurah] = useState<number>(1);
  const [audioAyah, setAudioAyah] = useState<number>(1);
  const [audioText, setAudioText] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [reciterId, setReciterId] = useState<string>(RECITERS[0].id);
  const [repeatTarget, setRepeatTarget] = useState<number>(1); // 1, 3, 5, 10, 0 (∞)
  const [repeatCurrent, setRepeatCurrent] = useState<number>(1);
  const [playbackRate, setPlaybackRate] = useState<number>(1);

  // Tafsir Modal
  const [tafsirModal, setTafsirModal] = useState<{
    open: boolean;
    surah: number;
    ayah: number;
  }>({ open: false, surah: 1, ayah: 1 });

  // Offline Search
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHits, setSearchHits] = useState<SearchHit[]>([]);
  const [searchedCount, setSearchedCount] = useState(0);

  const refreshMetadata = async () => {
    const [bms, hp, lr, stats] = await Promise.all([
      getBookmarks(),
      getAllHifzProgress(),
      getLastRead(),
      getOfflineStats(),
    ]);
    setBookmarks(bms);
    setHifzProgressState(hp);
    setLastReadState(lr);
    setCachedSurahCount(stats.cachedSurahsCount);
  };

  useEffect(() => {
    refreshMetadata();
  }, [offlineDataVersion]);

  // Persist Last Read
  useEffect(() => {
    const j = JUZ_LIST.find(x => mushafPage >= x.startPage && mushafPage <= x.endPage)?.juz || 1;
    const state: LastReadState = {
      mode: tab === 'surah' ? 'surah' : 'mushaf',
      surah: surahNum,
      ayah: 1,
      page: mushafPage,
      juz: j,
      script,
      updatedAt: Date.now(),
    };
    saveLastRead(state).catch(() => {});
  }, [mushafPage, surahNum, script, tab]);

  // Audio playback helper
  const startAudioAt = (s: number, a: number, text = '', resetRepeat = true) => {
    const el = audioRef.current;
    if (!el) return;
    setAudioSurah(s);
    setAudioAyah(a);
    if (text) setAudioText(text);
    if (resetRepeat) setRepeatCurrent(1);
    el.src = getAyahAudioUrl(s, a, reciterId);
    el.playbackRate = playbackRate;
    el.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  useEffect(() => {
    if (isPlaying) {
      startAudioAt(audioSurah, audioAyah, audioText, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reciterId]);

  const handleAudioEnded = () => {
    if (repeatTarget === 0 || repeatCurrent < repeatTarget) {
      setRepeatCurrent(c => c + 1);
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
      return;
    }

    // Advance to next ayah
    const meta = SURAH_LIST[audioSurah - 1];
    if (meta && audioAyah < meta.ayahs) {
      startAudioAt(audioSurah, audioAyah + 1, '', true);
    } else if (audioSurah < 114) {
      startAudioAt(audioSurah + 1, 1, '', true);
    } else {
      setIsPlaying(false);
    }
  };

  const handleTogglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else if (el.src) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      startAudioAt(audioSurah, audioAyah, '');
    }
  };

  const handleStopAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    setIsPlaying(false);
  };

  const handleToggleBookmarkPage = async (page: number, surah: number, juz: number) => {
    const id = `page:${page}`;
    if (bookmarks.some(b => b.id === id)) {
      await removeBookmark(id);
    } else {
      const sInfo = SURAH_LIST[surah - 1];
      await saveBookmark({
        id,
        type: 'page',
        surah,
        page,
        juz,
        note: `مصحف صفحہ ${page} (${sInfo?.arabic || ''})`,
        createdAt: Date.now(),
      });
    }
    refreshMetadata();
  };

  const handleToggleBookmarkAyah = async (
    surah: number,
    ayah: number,
    page: number,
    juz: number
  ) => {
    const id = `surah:${surah}:${ayah}`;
    if (bookmarks.some(b => b.id === id)) {
      await removeBookmark(id);
    } else {
      const sInfo = SURAH_LIST[surah - 1];
      await saveBookmark({
        id,
        type: 'ayah',
        surah,
        ayah,
        page,
        juz,
        note: `سورة ${sInfo?.arabic || ''} آیت ${ayah}`,
        createdAt: Date.now(),
      });
    }
    refreshMetadata();
  };

  const handleUpdateHifzStatus = async (key: string, status: HifzStatus) => {
    const existing = hifzProgress[key];
    await setHifzProgress({
      key,
      status,
      revisionCount: (existing?.revisionCount || 0) + (status === 'memorized' ? 1 : 0),
      updatedAt: Date.now(),
    });
    refreshMetadata();
  };

  const handleRunSearch = async (val: string) => {
    setSearchQuery(val);
    if (!val.trim()) {
      setSearchHits([]);
      return;
    }
    const res = await searchOfflineQuran(val, 40);
    setSearchHits(res.hits);
    setSearchedCount(res.searchedSurahs);
  };

  const memorizedSurahsCount = Object.values(hifzProgress).filter(
    h => h.key.startsWith('surah:') && h.status === 'memorized'
  ).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <audio ref={audioRef} onEnded={handleAudioEnded} preload="none" />

      {/* Section Header & Reading Preferences */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[var(--hairline)]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] flex-wrap">
            <span>{loc.quran.kicker}</span>
            <span aria-hidden="true">·</span>
            <span className="font-num">
              {cachedSurahCount >= 114
                ? loc.quran.allSaved
                : `${cachedSurahCount}/114 ${loc.quran.surahsSuffix}`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-num">
              {memorizedSurahsCount} {loc.quran.memorizedSuffix}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-[var(--accent)] font-uthmani">
            {loc.quran.title}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {loc.quran.subtitle}
          </p>
        </div>

        {/* Reading Environment Controls */}
        <div className="flex flex-wrap items-center gap-2 no-print">
          {/* Theme Picker */}
          <div className="flex items-center gap-1 rounded-lg bg-[var(--surface)] p-1 border border-[var(--hairline)]">
            {(
              [
                { id: 'night', label: loc.quran.themeNight },
                { id: 'parchment', label: loc.quran.themeParchment },
                { id: 'paper', label: loc.quran.themePaper },
              ] as { id: ReadingTheme; label: string }[]
            ).map(t => (
              <button
                key={t.id}
                type="button"
                onClick={() => onThemeChange(theme === t.id && t.id !== 'night' ? 'night' : t.id)}
                className={`px-2.5 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  theme === t.id
                    ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Arabic Font Size */}
          <div className="flex items-center gap-1 rounded-lg bg-[var(--surface)] px-2 py-1 border border-[var(--hairline)]">
            <button
              type="button"
              onClick={() => setArabicFontSize(s => Math.max(20, s - 2))}
              className="px-2 py-1 text-xs font-bold text-[var(--ink)] hover:text-[var(--accent)]"
            >
              A-
            </button>
            <span className="text-xs font-num text-[var(--ink-muted)] px-1">{arabicFontSize}</span>
            <button
              type="button"
              onClick={() => setArabicFontSize(s => Math.min(44, s + 2))}
              className="px-2 py-1 text-xs font-bold text-[var(--ink)] hover:text-[var(--accent)]"
            >
              A+
            </button>
          </div>

          {tab === 'mushaf' && (
            <button
              type="button"
              onClick={() => setShowTranslation(v => !v)}
              className={`px-3 py-2 rounded-lg border text-xs transition-colors whitespace-nowrap shrink-0 ${
                showTranslation
                  ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                  : 'border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)]'
              }`}
            >
              {showTranslation ? loc.quran.translationOn : loc.quran.showTranslation}
            </button>
          )}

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

          <button
            type="button"
            aria-expanded={offlineModalOpen}
            onClick={onToggleOfflineModal}
            className={`px-3 py-2 rounded-lg border text-xs font-bold hover:opacity-90 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
              offlineModalOpen
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[#0A0F1D]'
                : 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
            }`}
          >
            {offlineModalOpen ? <X className="w-3.5 h-3.5" /> : <HardDrive className="w-3.5 h-3.5" />}
            <span>{offlineModalOpen ? inner.homeExtra.close : loc.common.offlineLibrary}</span>
          </button>
        </div>
      </div>

      {/* Resume Last Read Strip */}
      {lastRead && (
        <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2 text-xs text-[var(--ink)]">
            <BookOpen className="w-4 h-4 text-[var(--emerald-ink)] shrink-0" />
            <span>
              {loc.quran.resumeLabel}: <strong>Juz {lastRead.juz}</strong> ·{' '}
              <strong className="font-num">P.{lastRead.page}</strong> ·{' '}
              <strong>{SURAH_LIST[lastRead.surah - 1]?.arabic}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMushafPage(lastRead.page);
                setTab('mushaf');
              }}
              className="text-xs font-bold text-[var(--accent)] hover:underline"
            >
              {loc.quran.continueMushaf}
            </button>
            <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
            <button
              type="button"
              onClick={() => {
                setSurahNum(lastRead.surah);
                setTab('surah');
              }}
              className="text-xs font-bold text-[var(--emerald-ink)] hover:underline"
            >
              {loc.quran.openSurahTafsir}
            </button>
          </div>
        </div>
      )}

      {/* Workspace Sub-Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[var(--surface)] border border-[var(--hairline)] no-print">
        <button
          type="button"
          onClick={() => startTransition(() => setTab('mushaf'))}
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'mushaf'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>{loc.quran.tabMushaf}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            startTransition(() => setTab(prev => (prev === 'surah' ? 'mushaf' : 'surah')))
          }
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'surah'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <Library className="w-4 h-4" />
          <span>{loc.quran.tabSurah}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            startTransition(() =>
              setTab(prev => (prev === 'juz-grid' ? 'mushaf' : 'juz-grid'))
            )
          }
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'juz-grid'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{loc.quran.tabJuz}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            startTransition(() => setTab(prev => (prev === 'tajweed' ? 'mushaf' : 'tajweed')))
          }
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'tajweed'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <ScrollText className="w-4 h-4" />
          <span>{loc.quran.tabTajweed}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            startTransition(() =>
              setTab(prev => (prev === 'adab-quran' ? 'mushaf' : 'adab-quran'))
            )
          }
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'adab-quran'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <BookMarked className="w-4 h-4" />
          <span>{loc.quran.tabAdab}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            startTransition(() =>
              setTab(prev =>
                prev === 'search-bookmarks' ? 'mushaf' : 'search-bookmarks'
              )
            )
          }
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'search-bookmarks'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>{loc.quran.tabSearch} ({bookmarks.length})</span>
        </button>
      </div>

      {/* Audio & Hifz Repetition Bar */}
      {tab !== 'tajweed' && tab !== 'adab-quran' && (
        <AudioHifzBar
          uiLang={uiLang}
          surah={audioSurah}
          ayah={audioAyah}
          isPlaying={isPlaying}
          reciterId={reciterId}
          repeatTarget={repeatTarget}
          repeatCurrent={repeatCurrent}
          playbackRate={playbackRate}
          currentText={audioText}
          onReciterChange={setReciterId}
          onRepeatChange={setRepeatTarget}
          onRateChange={setPlaybackRate}
          onTogglePlay={handleTogglePlay}
          onStop={handleStopAudio}
          onPrevAyah={() => {
            if (audioAyah > 1) startAudioAt(audioSurah, audioAyah - 1);
            else if (audioSurah > 1) {
              const prevS = audioSurah - 1;
              startAudioAt(prevS, SURAH_LIST[prevS - 1].ayahs);
            }
          }}
          onNextAyah={() => {
            const max = SURAH_LIST[audioSurah - 1]?.ayahs || 7;
            if (audioAyah < max) startAudioAt(audioSurah, audioAyah + 1);
            else if (audioSurah < 114) startAudioAt(audioSurah + 1, 1);
          }}
        />
      )}

      {/* Active Workspace View */}
      {tab === 'mushaf' && (
        <MushafReader
          uiLang={uiLang}
          page={mushafPage}
          script={script}
          arabicFontSize={arabicFontSize}
          showTranslation={showTranslation}
          activePlayingKey={isPlaying ? `${audioSurah}:${audioAyah}` : null}
          bookmarks={bookmarks}
          onPageChange={setMushafPage}
          onScriptChange={setScript}
          onPlayAyah={(s, a, txt) => startAudioAt(s, a, txt)}
          onOpenTafsir={(s, a) => setTafsirModal({ open: true, surah: s, ayah: a })}
          onToggleBookmarkPage={handleToggleBookmarkPage}
          onToggleBookmarkAyah={handleToggleBookmarkAyah}
          onOfflineComplete={refreshMetadata}
        />
      )}

      {tab === 'surah' && (
        <SurahTafsirReader
          uiLang={uiLang}
          surahNumber={surahNum}
          script={script}
          arabicFontSize={arabicFontSize}
          activePlayingKey={isPlaying ? `${audioSurah}:${audioAyah}` : null}
          bookmarks={bookmarks}
          hifzProgress={hifzProgress}
          selectedTafsirSlug={selectedTafsirSlug}
          onSurahChange={setSurahNum}
          onScriptChange={setScript}
          onTafsirSlugChange={setSelectedTafsirSlug}
          onPlayAyah={(s, a, txt) => startAudioAt(s, a, txt)}
          onOpenTafsir={(s, a) => setTafsirModal({ open: true, surah: s, ayah: a })}
          onToggleBookmarkAyah={handleToggleBookmarkAyah}
          onUpdateHifzStatus={handleUpdateHifzStatus}
          onOpenInMushaf={page => {
            setMushafPage(page);
            setTab('mushaf');
          }}
        />
      )}

      {tab === 'juz-grid' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5">
            <h2 className="text-lg font-bold text-[var(--accent)]">
              {inner.quranInner.juzHeading}
            </h2>
            <p className="text-xs text-[var(--ink-muted)] mt-1">
              {inner.quranInner.juzSub}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {JUZ_LIST.map(j => {
              const status = hifzProgress[`juz:${j.juz}`]?.status || 'none';
              return (
                <div
                  key={j.juz}
                  className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 space-y-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                      <span className="font-num font-bold text-[var(--accent)]">
                        {inner.quranInner.juzPrefix} {j.juz}
                      </span>
                      <span className="font-num">
                        {inner.quranInner.pagesPrefix} {j.startPage}–{j.endPage}
                      </span>
                    </div>
                    <h3 className="font-uthmani text-2xl font-bold text-[var(--ink)] mt-1">
                      {j.arabicName}
                    </h3>
                    <p className="text-xs text-[var(--ink-muted)] mt-1">
                      {inner.quranInner.startsAt}: {SURAH_LIST[j.startSurah - 1]?.arabic} ({j.startSurah}:{j.startAyah})
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--hairline)] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMushafPage(j.startPage);
                        setTab('mushaf');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold hover:opacity-90"
                    >
                      {inner.quranInner.openInMushaf}
                    </button>

                    <select
                      value={status}
                      onChange={e =>
                        handleUpdateHifzStatus(`juz:${j.juz}`, e.target.value as HifzStatus)
                      }
                      className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-2 py-1.5 outline-none cursor-pointer"
                    >
                      <option value="none">{inner.quranInner.statusNone}</option>
                      <option value="reading">{inner.quranInner.statusReading}</option>
                      <option value="memorizing">{inner.quranInner.statusMemorizing}</option>
                      <option value="memorized">{inner.quranInner.statusMemorized}</option>
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'tajweed' && (
        <div className="space-y-8">
          <TreatiseReaderPanel
            kickerUr={TAJWEED_TREATISE.kickerUr}
            titleUr={TAJWEED_TREATISE.titleUr}
            titleBn={TAJWEED_TREATISE.titleBn}
            subtitleUr={TAJWEED_TREATISE.subtitleUr}
            sections={TAJWEED_TREATISE.sections}
          />
          <ScholarlyBooksLibrary
            headingUr={inner.quranInner.tajweedLibTitle}
            subheadingUr={inner.quranInner.tajweedLibSub}
            books={TAJWEED_AND_QURAN_BOOKS.filter(b => b.portal === 'tajweed')}
          />
        </div>
      )}

      {tab === 'adab-quran' && (
        <div className="space-y-8">
          <TreatiseReaderPanel
            kickerUr={ADAB_QURAN_TREATISE.kickerUr}
            titleUr={ADAB_QURAN_TREATISE.titleUr}
            titleBn={ADAB_QURAN_TREATISE.titleBn}
            subtitleUr={ADAB_QURAN_TREATISE.subtitleUr}
            sections={ADAB_QURAN_TREATISE.sections}
          />
          <ScholarlyBooksLibrary
            headingUr={inner.quranInner.adabLibTitle}
            subheadingUr={inner.quranInner.adabLibSub}
            books={TAJWEED_AND_QURAN_BOOKS.filter(
              b => b.portal === 'adab-quran' || b.id === 'book-tajweed-en'
            )}
          />
        </div>
      )}

      {tab === 'search-bookmarks' && (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left: Offline Search */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3">
              <h2 className="text-base font-bold text-[var(--accent)]">
                {inner.quranInner.searchTitle}
              </h2>
              <input
                type="text"
                value={searchQuery}
                onChange={e => handleRunSearch(e.target.value)}
                placeholder={inner.quranInner.searchPlaceholder}
                className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-sm text-[var(--ink)] p-3 outline-none focus:border-[var(--accent)]"
              />
              <p className="text-xs text-[var(--ink-muted)]">
                {searchQuery
                  ? `${searchedCount} · ${searchHits.length}`
                  : inner.quranInner.noMatches}
              </p>
            </div>

            <div className="space-y-3">
              {searchHits.map(hit => {
                const sInfo = SURAH_LIST[hit.surah - 1];
                return (
                  <div
                    key={`${hit.surah}:${hit.ayah}`}
                    className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                      <span className="font-bold text-[var(--accent)]">
                        سورة {sInfo?.arabic} ({hit.surah}:{hit.ayah}) · {inner.quranInner.pageWord} {hit.page}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setMushafPage(hit.page);
                            setTab('mushaf');
                          }}
                          className="text-[var(--accent)] hover:underline font-bold"
                        >
                          {inner.quranInner.openPage}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setTafsirModal({ open: true, surah: hit.surah, ayah: hit.ayah })
                          }
                          className="text-[var(--emerald-ink)] hover:underline font-bold"
                        >
                          {inner.quranInner.tafsirBtn}
                        </button>
                      </div>
                    </div>
                    <p className="font-uthmani text-xl leading-[2.1] text-[var(--mushaf-text)]">
                      {script === 'indopak' ? hit.indopak : hit.uthmani}
                    </p>
                    {hit.urdu && <p dir="rtl" className="text-xs font-urdu text-[var(--ink-muted)]">{hit.urdu}</p>}
                    {hit.bangla && (
                      <p dir="ltr" className="text-xs font-bangla text-[var(--ink)]/90 text-left">
                        {hit.bangla}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Saved Bookmarks */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3">
              <div className="flex items-center gap-2 text-base font-bold text-[var(--accent)]">
                <Bookmark className="w-4 h-4" />
                <span>{loc.quran.tabSearch} ({bookmarks.length})</span>
              </div>

              {bookmarks.length === 0 ? (
                <p className="text-xs text-[var(--ink-muted)] py-4">
                  {inner.quranInner.bookmarkNoteEmpty}
                </p>
              ) : (
                <div className="space-y-2">
                  {bookmarks.map(bm => (
                    <div
                      key={bm.id}
                      className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-3 flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (bm.type === 'page') {
                            setMushafPage(bm.page);
                            setTab('mushaf');
                          } else {
                            setSurahNum(bm.surah);
                            setTab('surah');
                          }
                        }}
                        className="text-start flex-1 min-w-0"
                      >
                        <p className="text-xs font-bold font-urdu text-[var(--ink)] truncate">{bm.note}</p>
                        <p className="text-[11px] font-num text-[var(--ink-muted)]">
                          {inner.quranInner.juzPrefix} {bm.juz} · {inner.quranInner.pageWord} {bm.page}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          await removeBookmark(bm.id);
                          refreshMetadata();
                        }}
                        className="p-1.5 text-[var(--ink-muted)] hover:text-red-400"
                        title="Remove"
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

      {/* Modals */}
      <TafsirModal
        uiLang={uiLang}
        isOpen={tafsirModal.open}
        surah={tafsirModal.surah}
        ayah={tafsirModal.ayah}
        selectedSlug={selectedTafsirSlug}
        onSelectSlug={setSelectedTafsirSlug}
        onPlayAyah={(s, a, txt) => startAudioAt(s, a, txt)}
        onClose={() => setTafsirModal(prev => ({ ...prev, open: false }))}
      />
    </div>
  );
};
