import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Loader2,
  Play,
  Printer,
  Volume2,
} from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale, resolveInnerLangBucket } from '../../data/innerPortalLocales';
import { SURAH_LIST } from '../../data/surahMetadata';
import { TAFSIR_EDITIONS } from '../../data/tafsirEditions';
import {
  BookmarkRecord,
  ExtraQuranLang,
  HifzProgressItem,
  HifzStatus,
  SurahRecord,
  getSurah,
  getSurahExtraTranslation,
  getSurahTafsir,
} from '../../services/offlineDb';

interface SurahTafsirReaderProps {
  uiLang?: UiLang;
  surahNumber: number;
  script: 'indopak' | 'uthmani';
  arabicFontSize: number;
  activePlayingKey: string | null;
  bookmarks: BookmarkRecord[];
  hifzProgress: Record<string, HifzProgressItem>;
  selectedTafsirSlug: string;
  onSurahChange: (surah: number) => void;
  onScriptChange: (script: 'indopak' | 'uthmani') => void;
  onTafsirSlugChange: (slug: string) => void;
  onPlayAyah: (surah: number, ayah: number, text: string) => void;
  onOpenTafsir: (surah: number, ayah: number, text: string) => void;
  onToggleBookmarkAyah: (surah: number, ayah: number, page: number, juz: number) => void;
  onUpdateHifzStatus: (key: string, status: HifzStatus) => void;
  onOpenInMushaf: (page: number) => void;
}

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
function toArabicNumeral(n: number): string {
  return String(n)
    .split('')
    .map(d => ARABIC_DIGITS[Number(d)] ?? d)
    .join('');
}

export const SurahTafsirReader: React.FC<SurahTafsirReaderProps> = ({
  uiLang = 'en',
  surahNumber,
  script,
  arabicFontSize,
  activePlayingKey,
  bookmarks,
  hifzProgress,
  selectedTafsirSlug,
  onSurahChange,
  onScriptChange,
  onTafsirSlugChange,
  onPlayAyah,
  onOpenTafsir,
  onToggleBookmarkAyah,
  onUpdateHifzStatus,
  onOpenInMushaf,
}) => {
  const inner = getInnerLocale(uiLang);
  const langBucket = resolveInnerLangBucket(uiLang);
  const [record, setRecord] = useState<SurahRecord | null>(null);
  const [sourceBadge, setSourceBadge] = useState<'offline' | 'bundled' | 'network'>('bundled');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showUrdu, setShowUrdu] = useState(() => langBucket === 'ur' || langBucket === 'ar');
  const [showBangla, setShowBangla] = useState(() => langBucket === 'bn');
  const [showEnglish, setShowEnglish] = useState(() => langBucket === 'en');
  const [showHindi, setShowHindi] = useState(() => langBucket === 'hi');
  const [showTurkish, setShowTurkish] = useState(() => langBucket === 'tr');
  const [showIndonesian, setShowIndonesian] = useState(() => langBucket === 'id');
  const [extraTexts, setExtraTexts] = useState<Record<ExtraQuranLang, string[]>>({
    hi: [],
    tr: [],
    id: [],
  });

  const [showInlineTafsir, setShowInlineTafsir] = useState(false);

  const [tafsirMap, setTafsirMap] = useState<Record<number, string>>({});
  const [tafsirLoading, setTafsirLoading] = useState(false);
  const [expandedTafsirAyah, setExpandedTafsirAyah] = useState<Record<number, boolean>>({});
  const [pageSlice, setPageSlice] = useState(40);

  // Sync primary visible translation automatically when user switches global language
  useEffect(() => {
    setShowUrdu(langBucket === 'ur' || langBucket === 'ar');
    setShowBangla(langBucket === 'bn');
    setShowEnglish(langBucket === 'en');
    setShowHindi(langBucket === 'hi');
    setShowTurkish(langBucket === 'tr');
    setShowIndonesian(langBucket === 'id');
  }, [langBucket]);

  const surahInfo = SURAH_LIST[surahNumber - 1] || SURAH_LIST[0];
  const currentHifz = hifzProgress[`surah:${surahNumber}`]?.status || 'none';
  const selectedEdition = TAFSIR_EDITIONS.find(e => e.slug === selectedTafsirSlug) || TAFSIR_EDITIONS[0];

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    setExpandedTafsirAyah({});
    setPageSlice(40);
    setExtraTexts({ hi: [], tr: [], id: [] });
    getSurah(surahNumber)
      .then(res => {
        if (!active) return;
        setRecord(res.record);
        setSourceBadge(res.source);
        setLoading(false);
      })
      .catch(err => {
        if (!active) return;
        setError(err instanceof Error ? err.message : inner.quranInner.loadingSurah);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [surahNumber]);

  useEffect(() => {
    let active = true;
    const needed: ExtraQuranLang[] = [];
    if (showHindi && extraTexts.hi.length === 0) needed.push('hi');
    if (showTurkish && extraTexts.tr.length === 0) needed.push('tr');
    if (showIndonesian && extraTexts.id.length === 0) needed.push('id');
    if (needed.length === 0) return;

    Promise.all(needed.map(lang => getSurahExtraTranslation(surahNumber, lang).then(list => [lang, list] as const)))
      .then(entries => {
        if (!active) return;
        setExtraTexts(prev => {
          const next = { ...prev };
          for (const [lang, list] of entries) next[lang] = list;
          return next;
        });
      });

    return () => {
      active = false;
    };
  }, [surahNumber, showHindi, showTurkish, showIndonesian, extraTexts.hi.length, extraTexts.tr.length, extraTexts.id.length]);

  useEffect(() => {
    if (!showInlineTafsir && Object.keys(expandedTafsirAyah).length === 0) return;
    let active = true;
    setTafsirLoading(true);
    getSurahTafsir(selectedTafsirSlug, surahNumber)
      .then(res => {
        if (!active) return;
        setTafsirMap(res.ayahs);
        setTafsirLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setTafsirMap({});
        setTafsirLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedTafsirSlug, surahNumber, showInlineTafsir, expandedTafsirAyah]);

  const handleExportTxt = () => {
    if (!record) return;
    const lines: string[] = [
      `سورة ${surahInfo.arabic} (${surahInfo.urdu}) — ${surahInfo.english}`,
      `${surahInfo.revelation === 'Meccan' ? inner.quranInner.meccanLabel : inner.quranInner.medinanLabel} | ${inner.quranInner.versesWord}: ${surahInfo.ayahs}`,
      '='.repeat(48),
      '',
    ];
    for (const a of record.ayahs) {
      const idx = a.numberInSurah - 1;
      lines.push(`[${surahNumber}:${a.numberInSurah}] ${script === 'indopak' ? a.indopak : a.uthmani}`);
      if (a.urdu) lines.push(`اردو: ${a.urdu}`);
      if (a.bangla) lines.push(`বাংলা: ${a.bangla}`);
      if (a.english) lines.push(`EN: ${a.english}`);
      if (extraTexts.hi[idx]) lines.push(`HI: ${extraTexts.hi[idx]}`);
      if (extraTexts.tr[idx]) lines.push(`TR: ${extraTexts.tr[idx]}`);
      if (extraTexts.id[idx]) lines.push(`ID: ${extraTexts.id[idx]}`);
      if (tafsirMap[a.numberInSurah]) {
        lines.push(`${inner.quranInner.tafsirBtn} (${selectedEdition.title}): ${tafsirMap[a.numberInSurah].replace(/<[^>]+>/g, '')}`);
      }
      lines.push('');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Surah-${String(surahNumber).padStart(3, '0')}-${surahInfo.english}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const visibleAyahs = record ? record.ayahs.slice(0, pageSlice) : [];

  return (
    <div className="space-y-5">
      {/* Control Toolbar */}
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 space-y-4 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[260px]">
            <select
              value={surahNumber}
              onChange={e => onSurahChange(Number(e.target.value))}
              className="flex-1 sm:flex-none sm:min-w-[260px] rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2.5 outline-none focus:border-[var(--accent)] cursor-pointer font-medium"
            >
              {SURAH_LIST.map(s => (
                <option key={s.number} value={s.number}>
                  {String(s.number).padStart(3, '0')} · {s.arabic} — {s.english} ({s.ayahs})
                </option>
              ))}
            </select>

            <select
              value={selectedTafsirSlug}
              onChange={e => onTafsirSlugChange(e.target.value)}
              className="flex-1 sm:flex-none sm:min-w-[230px] rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2.5 outline-none focus:border-[var(--accent)] cursor-pointer"
            >
              {TAFSIR_EDITIONS.map(ed => (
                <option key={ed.slug} value={ed.slug}>
                  {ed.title} — {ed.subtitle}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenInMushaf(surahInfo.startPage)}
              className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
            >
              {inner.quranInner.openMushafPage} {surahInfo.startPage}
            </button>
            <button
              type="button"
              onClick={handleExportTxt}
              className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{inner.quranInner.saveTxt}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{inner.quranInner.printPdf}</span>
            </button>
          </div>
        </div>

        {/* Script + 6-Language Translation Toggles */}
        <div className="pt-3 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-[var(--surface-alt)] p-1 border border-[var(--hairline)]">
              <button
                type="button"
                onClick={() => onScriptChange('indopak')}
                className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  script === 'indopak'
                    ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                    : 'text-[var(--ink-muted)]'
                }`}
              >
                {inner.quranInner.scriptIndoPak}
              </button>
              <button
                type="button"
                onClick={() => onScriptChange('uthmani')}
                className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  script === 'uthmani'
                    ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                    : 'text-[var(--ink-muted)]'
                }`}
              >
                {inner.quranInner.scriptMadani}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowUrdu(v => !v)}
              className={`px-2.5 py-1.5 rounded-lg border text-xs transition-colors whitespace-nowrap shrink-0 ${
                showUrdu
                  ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transUrdu}
            </button>
            <button
              type="button"
              onClick={() => setShowBangla(v => !v)}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-bangla transition-colors whitespace-nowrap shrink-0 ${
                showBangla
                  ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transBangla}
            </button>
            <button
              type="button"
              onClick={() => setShowEnglish(v => !v)}
              className={`px-2.5 py-1.5 rounded-lg border text-xs transition-colors whitespace-nowrap shrink-0 ${
                showEnglish
                  ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transEnglish}
            </button>
            <button
              type="button"
              onClick={() => setShowHindi(v => !v)}
              className={`px-2.5 py-1.5 rounded-lg border text-xs transition-colors whitespace-nowrap shrink-0 ${
                showHindi
                  ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transHindi}
            </button>
            <button
              type="button"
              onClick={() => setShowTurkish(v => !v)}
              className={`px-2.5 py-1.5 rounded-lg border text-xs transition-colors whitespace-nowrap shrink-0 ${
                showTurkish
                  ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transTurkish}
            </button>
            <button
              type="button"
              onClick={() => setShowIndonesian(v => !v)}
              className={`px-2.5 py-1.5 rounded-lg border text-xs transition-colors whitespace-nowrap shrink-0 ${
                showIndonesian
                  ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.transIndonesian}
            </button>

            <button
              type="button"
              onClick={() => setShowInlineTafsir(v => !v)}
              className={`px-3 py-1.5 rounded-lg border text-xs transition-colors whitespace-nowrap shrink-0 ${
                showInlineTafsir
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {inner.quranInner.inlineTafsirBtn}
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
            <span>{inner.quranInner.hifzStatusLabel}</span>
            <select
              value={currentHifz}
              onChange={e => onUpdateHifzStatus(`surah:${surahNumber}`, e.target.value as HifzStatus)}
              className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-2.5 py-1.5 outline-none cursor-pointer"
            >
              <option value="none">{inner.quranInner.statusNone}</option>
              <option value="reading">{inner.quranInner.statusReading}</option>
              <option value="memorizing">{inner.quranInner.statusMemorizing}</option>
              <option value="memorized">{inner.quranInner.statusMemorized}</option>
            </select>
          </div>
        </div>

        <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed pt-1 border-t border-[var(--hairline)]/60">
          {inner.quranInner.tafsirClassicalNote}
        </p>
      </div>

      {/* Scholarly Surah Introduction Card */}
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
              <span>
                {surahInfo.revelation === 'Meccan'
                  ? inner.quranInner.meccanLabel
                  : inner.quranInner.medinanLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-num">
                {surahInfo.ayahs} {inner.quranInner.versesWord}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-num">
                {inner.quranInner.juzPrefix}{' '}
                {surahInfo.juzStart === surahInfo.juzEnd
                  ? surahInfo.juzStart
                  : `${surahInfo.juzStart}–${surahInfo.juzEnd}`}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {sourceBadge === 'offline' || sourceBadge === 'bundled'
                  ? inner.quranInner.offlineReadyLabel
                  : inner.quranInner.networkCachedLabel}
              </span>
            </div>
            <h2 className="font-uthmani text-3xl sm:text-4xl font-bold text-[var(--accent)]">
              سُورَةُ {surahInfo.arabic} — {surahInfo.urdu}
            </h2>
          </div>

          {currentHifz === 'memorized' && (
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--emerald-ink)]">
              <CheckCircle2 className="w-4 h-4" />
              <span>{inner.quranInner.statusMemorized}</span>
            </div>
          )}
        </div>

        <p className="text-sm text-[var(--ink)] leading-loose max-w-3xl">
          <strong className="text-[var(--accent)]">{inner.quranInner.introThemesLabel}</strong>
          {surahInfo.summaryUr}
        </p>

        {surahInfo.virtueUr && (
          <p className="text-xs sm:text-sm text-[var(--emerald-ink)] leading-loose max-w-3xl pt-2 border-t border-[var(--hairline)]">
            <strong>{inner.quranInner.virtueLabel}</strong>
            {surahInfo.virtueUr}
          </p>
        )}
      </div>

      {/* Bismillah Banner */}
      {surahNumber !== 1 && surahNumber !== 9 && (
        <div className="text-center py-4 rounded-xl border border-[var(--hairline)] bg-[var(--surface)]">
          <p className="font-uthmani text-2xl sm:text-3xl text-[var(--accent)]">
            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
        </div>
      )}

      {/* Ayahs & Tafsir List */}
      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center gap-3 text-[var(--ink-muted)]">
          <Loader2 className="w-8 h-8 animate-spin text-[var(--accent)]" />
          <p className="text-sm">{inner.quranInner.loadingSurah}</p>
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center text-sm text-red-400">
          {error}
        </div>
      ) : (
        <div className="space-y-4">
          {visibleAyahs.map(a => {
            const key = `${surahNumber}:${a.numberInSurah}`;
            const ayahIdx = a.numberInSurah - 1;
            const arabicText = script === 'indopak' ? a.indopak : a.uthmani;
            const isPlaying = activePlayingKey === key;
            const isBookmarked = bookmarks.some(b => b.id === `surah:${surahNumber}:${a.numberInSurah}`);
            const isExpanded = showInlineTafsir || Boolean(expandedTafsirAyah[a.numberInSurah]);
            const tafsirText = tafsirMap[a.numberInSurah];

            const hiText = extraTexts.hi[ayahIdx];
            const trText = extraTexts.tr[ayahIdx];
            const idText = extraTexts.id[ayahIdx];

            return (
              <div
                key={key}
                className={`cv-auto rounded-xl border p-5 transition-colors ${
                  isPlaying
                    ? 'border-[var(--accent)] bg-[var(--ayah-highlight)]'
                    : 'border-[var(--hairline)] bg-[var(--surface)]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--hairline)] text-xs text-[var(--ink-muted)]">
                  <div className="flex items-center gap-2">
                    <span className="font-num font-bold text-[var(--accent)]">
                      {surahNumber}:{a.numberInSurah}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-num">{inner.quranInner.juzPrefix} {a.juz}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-num">{inner.quranInner.pageWord} {a.page}</span>
                    {a.sajda && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[var(--emerald-ink)] font-bold">
                          {inner.quranInner.sajdaLabel}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 no-print">
                    <button
                      type="button"
                      onClick={() => onPlayAyah(surahNumber, a.numberInSurah, arabicText)}
                      className="px-2.5 py-1.5 rounded-lg border border-[var(--hairline)] hover:border-[var(--accent)] text-[var(--ink)] flex items-center gap-1"
                    >
                      {isPlaying ? <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{inner.quranInner.reciteBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedTafsirAyah(prev => ({
                          ...prev,
                          [a.numberInSurah]: !prev[a.numberInSurah],
                        }))
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-[var(--hairline)] hover:border-[var(--accent)] text-[var(--ink)] flex items-center gap-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{inner.quranInner.tafsirBtn}</span>
                      {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenTafsir(surahNumber, a.numberInSurah, arabicText)}
                      className="px-2.5 py-1.5 rounded-lg border border-[var(--hairline)] hover:border-[var(--accent)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    >
                      {inner.quranInner.openFullWindow}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onToggleBookmarkAyah(surahNumber, a.numberInSurah, a.page, a.juz)
                      }
                      className={`p-1.5 rounded-lg border transition-colors ${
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
                  className={`${
                    script === 'indopak' ? 'font-indopak' : 'font-uthmani'
                  } text-right leading-[2.25] text-[var(--mushaf-text)]`}
                  style={{ fontSize: `${arabicFontSize}px` }}
                >
                  {arabicText}{' '}
                  <span className="text-[var(--accent)] text-[0.76em]">
                    ﴿{toArabicNumeral(a.numberInSurah)}﴾
                  </span>
                </p>

                {showUrdu && a.urdu && (
                  <p dir="rtl" className="mt-3 text-sm sm:text-base font-urdu text-[var(--ink)] leading-loose text-right">
                    {a.urdu}
                  </p>
                )}

                {showBangla && a.bangla && (
                  <p
                    dir="ltr"
                    className="mt-2.5 text-sm sm:text-base font-bangla text-[var(--ink)] leading-relaxed text-left pt-2 border-t border-[var(--hairline)]/60"
                  >
                    <span className="text-[11px] font-bold text-[var(--emerald-ink)] mr-2">
                      বাংলা:
                    </span>
                    {a.bangla}
                  </p>
                )}

                {showEnglish && a.english && (
                  <p dir="ltr" className="mt-2 text-xs sm:text-sm font-ui text-[var(--ink-muted)] leading-relaxed text-left">
                    {a.english}
                  </p>
                )}

                {showHindi && hiText && (
                  <p dir="ltr" className="mt-2 text-xs sm:text-sm font-ui text-[var(--ink)] leading-relaxed text-left pt-1.5 border-t border-[var(--hairline)]/40">
                    <span className="text-[11px] font-bold text-[var(--emerald-ink)] mr-1.5">हिन्दी:</span>
                    {hiText}
                  </p>
                )}

                {showTurkish && trText && (
                  <p dir="ltr" className="mt-2 text-xs sm:text-sm font-ui text-[var(--ink)] leading-relaxed text-left pt-1.5 border-t border-[var(--hairline)]/40">
                    <span className="text-[11px] font-bold text-[var(--emerald-ink)] mr-1.5">Türkçe:</span>
                    {trText}
                  </p>
                )}

                {showIndonesian && idText && (
                  <p dir="ltr" className="mt-2 text-xs sm:text-sm font-ui text-[var(--ink)] leading-relaxed text-left pt-1.5 border-t border-[var(--hairline)]/40">
                    <span className="text-[11px] font-bold text-[var(--emerald-ink)] mr-1.5">Indonesia:</span>
                    {idText}
                  </p>
                )}

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-[var(--hairline)]">
                    <div className="flex items-center justify-between text-xs text-[var(--accent)] font-bold mb-2">
                      <span>
                        {selectedEdition.title} — {a.numberInSurah}
                      </span>
                      {tafsirLoading && !tafsirText && (
                        <span className="flex items-center gap-1 text-[var(--ink-muted)]">
                          <Loader2 className="w-3 h-3 animate-spin" /> ...
                        </span>
                      )}
                    </div>
                    {tafsirText ? (
                      <div
                        dir={selectedEdition.dir}
                        className={`text-sm text-[var(--ink)] leading-loose whitespace-pre-line ${
                          selectedEdition.language === 'bn'
                            ? 'font-bangla text-left'
                            : selectedEdition.language === 'ar'
                            ? 'font-uthmani text-right text-base sm:text-lg'
                            : selectedEdition.dir === 'ltr'
                            ? 'font-ui text-left'
                            : 'font-urdu text-right'
                        }`}
                      >
                        {tafsirText.replace(/<[^>]+>/g, '')}
                      </div>
                    ) : !tafsirLoading ? (
                      <p className="text-xs text-[var(--ink-muted)]">
                        {inner.quranInner.tafsirUnavailable}
                      </p>
                    ) : null}
                  </div>
                )}
              </div>
            );
          })}

          {record && pageSlice < record.ayahs.length && (
            <div className="text-center pt-2 no-print">
              <button
                type="button"
                onClick={() => setPageSlice(p => p + 40)}
                className="px-5 py-2.5 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)] hover:opacity-90"
              >
                {inner.quranInner.loadMoreAyahs} ({record.ayahs.length - pageSlice}{' '}
                {inner.quranInner.remainingAyahs})
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
