import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  HardDrive,
  Loader2,
  Trash2,
  X,
} from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale } from '../../data/innerPortalLocales';
import { JUZ_LIST } from '../../data/juzMetadata';
import { TAFSIR_EDITIONS } from '../../data/tafsirEditions';
import {
  OfflineStats,
  clearOfflineQuranCache,
  clearOfflineTafsirCache,
  downloadFullQuranOffline,
  downloadJuzOffline,
  downloadTafsirEditionOffline,
  getOfflineStats,
} from '../../services/offlineDb';

interface OfflineLibraryModalProps {
  uiLang?: UiLang;
  isOpen: boolean;
  onClose: () => void;
  onDataUpdated: () => void;
}

function formatBytes(bytes: number | null): string {
  if (bytes === null) return 'دستیاب نہیں';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const OfflineLibraryModal: React.FC<OfflineLibraryModalProps> = ({
  uiLang = 'en',
  isOpen,
  onClose,
  onDataUpdated,
}) => {
  const inner = getInnerLocale(uiLang);
  const [stats, setStats] = useState<OfflineStats | null>(null);
  const [quranLoading, setQuranLoading] = useState(false);
  const [quranPct, setQuranPct] = useState(0);
  const [quranMsg, setQuranMsg] = useState('');

  const [juzBusy, setJuzBusy] = useState<number | null>(null);
  const [tafsirBusySlug, setTafsirBusySlug] = useState<string | null>(null);
  const [tafsirProgress, setTafsirProgress] = useState<{ done: number; total: number }>({
    done: 0,
    total: 114,
  });
  const [tafsirLang, setTafsirLang] = useState<'all' | 'ur' | 'bn' | 'ar' | 'en'>('all');
  const abortRef = useRef<AbortController | null>(null);

  const refreshStats = async () => {
    const s = await getOfflineStats();
    setStats(s);
  };

  useEffect(() => {
    if (isOpen) refreshStats();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadFullQuran = async () => {
    setQuranLoading(true);
    setQuranPct(5);
    setQuranMsg('تیاری جاری ہے...');
    try {
      await downloadFullQuranOffline((pct, msg) => {
        setQuranPct(pct);
        setQuranMsg(msg);
      });
      await refreshStats();
      onDataUpdated();
    } catch {
      setQuranMsg('ڈاؤن لوڈ میں مسئلہ پیش آیا — انٹرنیٹ چیک کریں۔');
    } finally {
      setQuranLoading(false);
    }
  };

  const handleDownloadJuz = async (juzNum: number, startSurah: number, endSurah: number) => {
    setJuzBusy(juzNum);
    try {
      await downloadJuzOffline(startSurah, endSurah);
      await refreshStats();
      onDataUpdated();
    } finally {
      setJuzBusy(null);
    }
  };

  const handleDownloadTafsir = async (slug: string) => {
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setTafsirBusySlug(slug);
    setTafsirProgress({ done: 0, total: 114 });
    try {
      await downloadTafsirEditionOffline(
        slug,
        (done, total) => setTafsirProgress({ done, total }),
        ctrl.signal
      );
      await refreshStats();
      onDataUpdated();
    } finally {
      setTafsirBusySlug(null);
      abortRef.current = null;
    }
  };

  const handleClearQuran = async () => {
    await clearOfflineQuranCache();
    await refreshStats();
    onDataUpdated();
  };

  const handleClearTafsir = async () => {
    await clearOfflineTafsirCache();
    await refreshStats();
    onDataUpdated();
  };

  const fullReady = (stats?.cachedSurahsCount || 0) >= 114;

  return (
    <div
      className="fixed inset-0 z-40 flex items-start sm:items-center justify-center bg-black/75 pt-28 sm:pt-32 pb-6 px-3 sm:px-4 overflow-y-auto no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[calc(100vh-8.5rem)] overflow-y-auto rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface)] p-5 sm:p-6 space-y-6 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--hairline)]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--emerald-ink)] font-bold">
              <HardDrive className="w-4 h-4" />
              <span>IndexedDB آف لائن لائبریری منیجر</span>
            </div>
            <h2 className="text-xl font-bold text-[var(--ink)] mt-1">
              قرآنِ مجید (حفظ نسخے) اور تفاسیر آف لائن محفوظ کریں
            </h2>
            <p className="text-xs text-[var(--ink-muted)] mt-1">
              ایک بار ڈاؤن لوڈ کرنے کے بعد تمام 604 صفحات، دونوں رسم الخط، تراجم اور تفاسیر بغیر انٹرنیٹ کے کھلیں گی۔
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg border border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent)] hover:opacity-90 flex items-center gap-1.5 text-xs font-bold shrink-0"
            aria-label={inner.homeExtra.close}
          >
            <X className="w-4 h-4" />
            <span>{inner.homeExtra.close}</span>
          </button>
        </div>

        {/* Storage Metrics Strip */}
        <div className="grid sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-4">
            <p className="text-xs text-[var(--ink-muted)]">محفوظ قرآنی سورتیں</p>
            <p className="text-2xl font-num font-bold text-[var(--accent)] mt-1">
              {stats?.cachedSurahsCount ?? 0} / 114
            </p>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
              {fullReady ? 'مکمل 604 صفحات آف لائن تیار' : '15 بنیادی سورتیں پہلے سے شامل'}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-4">
            <p className="text-xs text-[var(--ink-muted)]">محفوظ تفاسیر (سورتیں)</p>
            <p className="text-2xl font-num font-bold text-[var(--emerald-ink)] mt-1">
              {Object.values(stats?.cachedTafsirCounts || {}).reduce((a, b) => a + b, 0)}
            </p>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
              {Object.keys(stats?.cachedTafsirCounts || {}).length} تفسیری ایڈیشنز
            </p>
          </div>

          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-4">
            <p className="text-xs text-[var(--ink-muted)]">براؤزر اسٹوریج کا استعمال</p>
            <p className="text-2xl font-num font-bold text-[var(--ink)] mt-1">
              {formatBytes(stats?.estimatedBytesUsed ?? null)}
            </p>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
              گنجائش: {formatBytes(stats?.estimatedBytesQuota ?? null)}
            </p>
          </div>
        </div>

        {/* Section 1: 1-Click Full Quran Bundle */}
        <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-[var(--ink)]">
                1. مکمل قرآنِ مجید آف لائن پیکج (حفظ نسخے + تراجم)
              </h3>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                اس میں برصغیر حفاظی خط (Indo-Pak)، 15 سطری مدنی مصحف (عثمانی)، اردو و بنگلہ ترجمہ (مولانا محی الدین خانؒ)، انگریزی ترجمہ اور 604 صفحات شامل ہیں (~6 MB)۔
              </p>
            </div>
            <div className="flex items-center gap-2">
              {fullReady ? (
                <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--emerald-ink)]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>مکمل محفوظ</span>
                </span>
              ) : null}
              <button
                type="button"
                disabled={quranLoading}
                onClick={handleDownloadFullQuran}
                className="px-4 py-2.5 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold hover:opacity-90 flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                {quranLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="font-num">{quranPct}%</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>{fullReady ? 'دوبارہ تازہ کریں' : 'مکمل قرآن ڈاؤن لوڈ کریں'}</span>
                  </>
                )}
              </button>
              {stats && stats.cachedSurahsCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearQuran}
                  className="p-2.5 rounded-lg border border-[var(--hairline)] text-[var(--ink-muted)] hover:text-red-400"
                  title="آف لائن قرآن کیش صاف کریں"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {quranLoading && (
            <div className="space-y-1.5">
              <div className="w-full h-2 rounded-full bg-black/30 overflow-hidden">
                <div
                  className="h-full bg-[var(--emerald-ink)] transition-all duration-200"
                  style={{ width: `${quranPct}%` }}
                />
              </div>
              <p className="text-xs text-[var(--ink-muted)]">{quranMsg}</p>
            </div>
          )}
        </div>

        {/* Section 2: Para-by-Para Quick Save */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[var(--ink)]">
            2. یا پارہ وار منتخب محفوظ کریں (30 پارے)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {JUZ_LIST.map(j => (
              <button
                key={j.juz}
                type="button"
                disabled={juzBusy === j.juz}
                onClick={() => handleDownloadJuz(j.juz, j.surahRange[0], j.surahRange[1])}
                className="p-2.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] hover:border-[var(--accent)] text-right transition-colors flex items-center justify-between gap-1"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink)] truncate">
                    {j.juz}. {j.arabicName}
                  </div>
                  <div className="text-[11px] font-num text-[var(--ink-muted)]">
                    ص {j.startPage}–{j.endPage}
                  </div>
                </div>
                {juzBusy === j.juz ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--accent)] shrink-0" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Section 3: Tafsir Editions Offline Downloader */}
        <div className="space-y-3 pt-2 border-t border-[var(--hairline)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[var(--ink)]">
              3. تفاسیرِ قرآن آف لائن محفوظ کریں (13 اردو، بنگلہ، عربی و انگریزی تفاسیر)
            </h3>
            {Object.keys(stats?.cachedTafsirCounts || {}).length > 0 && (
              <button
                type="button"
                onClick={handleClearTafsir}
                className="text-xs text-[var(--ink-muted)] hover:text-red-400 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>تفاسیر کیش صاف کریں</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'تمام (13)' },
                { id: 'ur', label: 'اردو (4)' },
                { id: 'bn', label: 'বাংলা তাফসীর (5)' },
                { id: 'ar', label: 'عربی (2)' },
                { id: 'en', label: 'English (2)' },
              ] as const
            ).map(f => (
              <button
                key={f.id}
                type="button"
                onClick={() => setTafsirLang(prev => (prev === f.id ? 'all' : f.id))}
                className={`px-2.5 py-1 rounded-md border text-xs transition-colors ${
                  tafsirLang === f.id
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                    : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {TAFSIR_EDITIONS.filter(e => tafsirLang === 'all' || e.language === tafsirLang).map(ed => {
              const count = stats?.cachedTafsirCounts[ed.slug] || 0;
              const isBusy = tafsirBusySlug === ed.slug;
              const isDone = count >= 114;

              return (
                <div
                  key={ed.slug}
                  className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-[var(--ink)] truncate">{ed.title}</h4>
                    <p className="text-xs text-[var(--ink-muted)] truncate">{ed.subtitle}</p>
                    <p className="text-xs font-num text-[var(--accent)] mt-1">
                      {isBusy
                        ? `${tafsirProgress.done} / ${tafsirProgress.total} سورتیں محفوظ ہوئیں...`
                        : `${count} / 114 سورتیں آف لائن`}
                    </p>
                  </div>

                  {isBusy ? (
                    <button
                      type="button"
                      onClick={() => abortRef.current?.abort()}
                      className="px-3 py-1.5 rounded-lg border border-red-400/50 text-xs text-red-400 hover:bg-red-500/10 shrink-0"
                    >
                      روکیں
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!!tafsirBusySlug}
                      onClick={() => handleDownloadTafsir(ed.slug)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shrink-0 ${
                        isDone
                          ? 'border border-[var(--emerald-ink)] text-[var(--emerald-ink)]'
                          : 'bg-[var(--emerald-ink)] text-white hover:opacity-90'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                      <span>{isDone ? 'مکمل' : 'ڈاؤن لوڈ'}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Close Action */}
        <div className="pt-4 border-t border-[var(--hairline)] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold hover:opacity-90 flex items-center gap-1.5"
          >
            <X className="w-3.5 h-3.5" />
            <span>{inner.homeExtra.close}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
