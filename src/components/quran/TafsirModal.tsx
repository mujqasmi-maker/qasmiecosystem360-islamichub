import React, { useEffect, useState } from 'react';
import { BookOpen, Loader2, Volume2, X } from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale, resolveInnerLangBucket } from '../../data/innerPortalLocales';
import { SURAH_LIST } from '../../data/surahMetadata';
import { TAFSIR_EDITIONS } from '../../data/tafsirEditions';
import {
  AyahRecord,
  ExtraQuranLang,
  getSurah,
  getSurahExtraTranslation,
  getSurahTafsir,
} from '../../services/offlineDb';

interface TafsirModalProps {
  uiLang?: UiLang;
  isOpen: boolean;
  surah: number;
  ayah: number;
  selectedSlug: string;
  onSelectSlug: (slug: string) => void;
  onPlayAyah: (surah: number, ayah: number, text: string) => void;
  onClose: () => void;
}

export const TafsirModal: React.FC<TafsirModalProps> = ({
  uiLang = 'en',
  isOpen,
  surah,
  ayah,
  selectedSlug,
  onSelectSlug,
  onPlayAyah,
  onClose,
}) => {
  const inner = getInnerLocale(uiLang);
  const langBucket = resolveInnerLangBucket(uiLang);
  const [ayahObj, setAyahObj] = useState<AyahRecord | null>(null);
  const [extraVerseTr, setExtraVerseTr] = useState<{
    lang: ExtraQuranLang;
    text: string;
  } | null>(null);
  const [tafsirText, setTafsirText] = useState<string>('');
  const [fromOffline, setFromOffline] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [langFilter, setLangFilter] = useState<'all' | 'ur' | 'bn' | 'ar' | 'en'>('all');

  const surahInfo = SURAH_LIST[surah - 1] || SURAH_LIST[0];
  const edition = TAFSIR_EDITIONS.find(e => e.slug === selectedSlug) || TAFSIR_EDITIONS[0];
  const filteredEditions =
    langFilter === 'all' ? TAFSIR_EDITIONS : TAFSIR_EDITIONS.filter(e => e.language === langFilter);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setLoading(true);
    setError(null);
    setExtraVerseTr(null);

    const extraLang: ExtraQuranLang | null =
      langBucket === 'hi' || langBucket === 'tr' || langBucket === 'id' ? langBucket : null;

    Promise.all([
      getSurah(surah),
      getSurahTafsir(selectedSlug, surah),
      extraLang ? getSurahExtraTranslation(surah, extraLang) : Promise.resolve([]),
    ])
      .then(([surahRes, tafsirRes, extraArr]) => {
        if (!active) return;
        const found = surahRes.record.ayahs.find(x => x.numberInSurah === ayah) || null;
        setAyahObj(found);
        setTafsirText(tafsirRes.ayahs[ayah] || '');
        setFromOffline(tafsirRes.fromOffline);
        if (extraLang && extraArr[ayah - 1]) {
          setExtraVerseTr({ lang: extraLang, text: extraArr[ayah - 1] });
        }
        setLoading(false);
      })
      .catch(err => {
        if (!active) return;
        setError(err instanceof Error ? err.message : inner.quranInner.tafsirUnavailable);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, surah, ayah, selectedSlug, langBucket]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-5 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-[var(--hairline)]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
              <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>{inner.quranInner.tafsirModalTitle}</span>
              <span aria-hidden="true">·</span>
              <span className="font-num">
                {surahInfo.arabic} ({surah}:{ayah})
              </span>
              {fromOffline && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--emerald-ink)] font-bold">
                    {inner.quranInner.offlineReadyLabel}
                  </span>
                </>
              )}
            </div>
            <h3 className="text-lg font-bold text-[var(--ink)] mt-1">{edition.title}</h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            aria-label={inner.homeExtra.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Edition Switcher + Language Filter */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: inner.quranInner.tafsirAllLabel },
                { id: 'ur', label: 'اردو (4)' },
                { id: 'bn', label: 'বাংলা তাফসীর (5)' },
                { id: 'ar', label: 'العربية (2)' },
                { id: 'en', label: 'English (2)' },
              ] as const
            ).map(f => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  const next = langFilter === f.id && f.id !== 'all' ? 'all' : f.id;
                  setLangFilter(next);
                  if (next !== 'all') {
                    const firstMatch = TAFSIR_EDITIONS.find(e => e.language === next);
                    if (firstMatch && edition.language !== next) onSelectSlug(firstMatch.slug);
                  }
                }}
                className={`px-2.5 py-1 rounded-md border text-xs transition-colors ${
                  langFilter === f.id
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                    : 'border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <select
              value={selectedSlug}
              onChange={e => onSelectSlug(e.target.value)}
              className="flex-1 min-w-[220px] rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2 outline-none focus:border-[var(--accent)] cursor-pointer"
            >
              {filteredEditions.map(ed => (
                <option key={ed.slug} value={ed.slug}>
                  {ed.title} — {ed.subtitle}
                </option>
              ))}
            </select>

            {ayahObj && (
              <button
                type="button"
                onClick={() => onPlayAyah(surah, ayah, ayahObj.uthmani)}
                className="px-3 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold flex items-center gap-1.5"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{inner.quranInner.reciteBtn}</span>
              </button>
            )}
          </div>
          <p className="text-[11px] text-[var(--ink-muted)]">{inner.quranInner.tafsirClassicalNote}</p>
        </div>

        {/* Ayah Text + Multi-Language Translations */}
        {ayahObj && (
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--mushaf-bg)] p-4 space-y-3">
            <p className="font-uthmani text-2xl sm:text-3xl leading-[2.2] text-right text-[var(--mushaf-text)]">
              {ayahObj.uthmani}
            </p>
            {ayahObj.urdu && (
              <p dir="rtl" className="text-sm font-urdu text-[var(--ink)] leading-loose pt-2 border-t border-[var(--hairline)] text-right">
                {ayahObj.urdu}
              </p>
            )}
            {ayahObj.bangla && (
              <p
                dir="ltr"
                className="text-sm font-bangla text-[var(--ink)] leading-relaxed text-left pt-2 border-t border-[var(--hairline)]/60"
              >
                <span className="text-[11px] font-bold text-[var(--emerald-ink)] mr-2">বাংলা:</span>
                {ayahObj.bangla}
              </p>
            )}
            {extraVerseTr && (
              <p dir="ltr" className="text-xs sm:text-sm font-ui text-[var(--ink)] leading-relaxed text-left pt-1.5 border-t border-[var(--hairline)]/40">
                <span className="text-[11px] font-bold text-[var(--emerald-ink)] uppercase mr-2">
                  {extraVerseTr.lang}:
                </span>
                {extraVerseTr.text}
              </p>
            )}
            {ayahObj.english && (
              <p dir="ltr" className="text-xs font-ui text-[var(--ink-muted)] leading-relaxed text-left">
                {ayahObj.english}
              </p>
            )}
          </div>
        )}

        {/* Tafsir Body */}
        {loading ? (
          <div className="py-10 flex items-center justify-center gap-2 text-[var(--ink-muted)]">
            <Loader2 className="w-5 h-5 animate-spin text-[var(--accent)]" />
            <span className="text-sm">...</span>
          </div>
        ) : error ? (
          <p className="text-sm text-red-400 py-4">{error}</p>
        ) : tafsirText ? (
          <div
            dir={edition.dir}
            className={`text-sm sm:text-base leading-loose text-[var(--ink)] whitespace-pre-line ${
              edition.language === 'bn'
                ? 'font-bangla text-left'
                : edition.language === 'ar'
                ? 'font-uthmani text-right text-lg'
                : edition.dir === 'ltr'
                ? 'font-ui text-left'
                : 'font-urdu text-right'
            }`}
          >
            {tafsirText.replace(/<[^>]+>/g, '')}
          </div>
        ) : (
          <p className="text-sm text-[var(--ink-muted)] py-4">
            {inner.quranInner.tafsirModalUnavailable}
          </p>
        )}
      </div>
    </div>
  );
};
