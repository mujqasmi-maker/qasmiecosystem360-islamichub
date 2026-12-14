import React, { useEffect, useState } from 'react';
import { CheckCircle2, Download, HardDrive, Loader2, Trash2, X } from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { HADITH_BOOKS, HadithBookId } from '../../data/hadithBooksMeta';
import { getInnerLocale } from '../../data/innerPortalLocales';
import {
  clearOfflineHadithBook,
  downloadFullHadithBookOffline,
  getHadithOfflineStats,
} from '../../services/offlineDb';

interface HadithOfflineManagerProps {
  uiLang?: UiLang;
  onUpdated: () => void;
  onClose?: () => void;
}

export const HadithOfflineManager: React.FC<HadithOfflineManagerProps> = ({
  uiLang = 'en',
  onUpdated,
  onClose,
}) => {
  const inner = getInnerLocale(uiLang);
  const [stats, setStats] = useState<
    Record<HadithBookId, { count: number; isFullBook: boolean; downloadedAt?: number }> | null
  >(null);
  const [busyBook, setBusyBook] = useState<HadithBookId | null>(null);
  const [progressPct, setProgressPct] = useState(0);
  const [progressLabel, setProgressLabel] = useState('');
  const [error, setError] = useState<string | null>(null);

  const loadStats = async () => {
    const s = await getHadithOfflineStats();
    setStats(s);
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleDownloadBook = async (bookId: HadithBookId) => {
    setBusyBook(bookId);
    setProgressPct(5);
    setProgressLabel('ڈاؤن لوڈ شروع ہو رہا ہے...');
    setError(null);
    try {
      await downloadFullHadithBookOffline(bookId, (pct, lbl) => {
        setProgressPct(pct);
        setProgressLabel(lbl);
      });
      await loadStats();
      onUpdated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'کتاب ڈاؤن لوڈ نہیں ہو سکی۔');
    } finally {
      setBusyBook(null);
    }
  };

  const handleDeleteBook = async (bookId: HadithBookId) => {
    await clearOfflineHadithBook(bookId);
    await loadStats();
    onUpdated();
  };

  const totalOfflineHadiths = stats
    ? Object.values(stats).reduce((sum, item) => sum + item.count, 0)
    : 0;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--emerald-ink)]">
              <HardDrive className="w-4 h-4" />
              <span>آف لائن حدیث لائبریری (IndexedDB)</span>
            </div>
            <h2 className="text-xl font-bold text-[var(--accent)] mt-1">
              صحاحِ ستہ اور کتبِ احادیث ایک کلک پر آف لائن محفوظ کریں
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1">
              ریاض الصالحین (1,896 احادیث)، اربعینِ نووی، احادیثِ قدسیہ اور اربعینِ شاہ ولی اللہ مقامی طور پر دستیاب ہیں۔ 8 نمایاں کتب (صحاحِ ستہ، مؤطا و اربعینِ نووی) میں عربی و اردو کے ساتھ مکمل بنگلہ (বাংলা) تراجم بھی آف لائن محفوظ ہو جاتے ہیں۔
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] px-4 py-3 text-center">
              <p className="text-xs text-[var(--ink-muted)]">آف لائن دستیاب احادیث</p>
              <p className="text-2xl font-num font-bold text-[var(--accent)]">
                {totalOfflineHadiths.toLocaleString()}
              </p>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-2 rounded-lg border border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-bold hover:opacity-90 flex items-center gap-1.5"
                aria-label={inner.homeExtra.close}
              >
                <X className="w-4 h-4" />
                <span>{inner.homeExtra.close}</span>
              </button>
            )}
          </div>
        </div>

        {busyBook && (
          <div className="pt-4 space-y-1.5">
            <div className="w-full h-2.5 rounded-full bg-black/30 overflow-hidden">
              <div
                className="h-full bg-[var(--emerald-ink)] transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-xs text-[var(--ink-muted)]">{progressLabel}</p>
          </div>
        )}

        {error && <p className="text-xs text-red-400 pt-2">{error}</p>}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {HADITH_BOOKS.map(book => {
          const st = stats?.[book.id];
          const isBundledOnly = book.id === 'nawawi' || book.id === 'qudsi' || book.id === 'dehlawi';
          const isBusy = busyBook === book.id;

          return (
            <div
              key={book.id}
              className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                  <span>
                    {book.categoryUr}
                    {book.hasBanglaEdition && (
                      <span className="mr-2 text-[var(--emerald-ink)] font-bangla font-semibold">
                        · বাংলা সহ
                      </span>
                    )}
                  </span>
                  <span className="font-num">
                    ~{book.approxHadiths.toLocaleString()} احادیث · ~{book.approxSizeMb} MB
                  </span>
                </div>
                <h3 className="text-base font-bold text-[var(--ink)]">
                  {book.titleUr}{' '}
                  <span className="font-uthmani text-sm text-[var(--accent)] font-normal">
                    ({book.titleAr})
                  </span>
                </h3>
                <p className="text-xs text-[var(--ink-muted)]">
                  {book.compilerUr} ({book.deathHijri}) ·{' '}
                  <span className="font-bangla text-[var(--ink)]">{book.titleBn}</span>
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--hairline)] flex items-center justify-between gap-3">
                <span className="text-xs font-num">
                  {st?.isFullBook ? (
                    <span className="flex items-center gap-1.5 text-[var(--emerald-ink)] font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {isBundledOnly ? 'پہلے سے مکمل شامل' : `مکمل آف لائن (${st.count})`}
                      </span>
                    </span>
                  ) : (
                    <span className="text-[var(--ink-muted)]">
                      {st?.count ? `${st.count} احادیث محفوظ` : 'آن لائن دستیاب'}
                    </span>
                  )}
                </span>

                {!isBundledOnly && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={!!busyBook}
                      onClick={() => handleDownloadBook(book.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                        st?.isFullBook
                          ? 'border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--accent)]'
                          : 'bg-[var(--accent)] text-[#0A0F1D] hover:opacity-90'
                      }`}
                    >
                      {isBusy ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span className="font-num">{progressPct}%</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          <span>{st?.isFullBook ? 'اپ ڈیٹ کریں' : 'مکمل کتاب ڈاؤن لوڈ'}</span>
                        </>
                      )}
                    </button>

                    {st?.isFullBook && (
                      <button
                        type="button"
                        onClick={() => handleDeleteBook(book.id)}
                        className="p-2 rounded-lg border border-[var(--hairline)] text-[var(--ink-muted)] hover:text-red-400"
                        title="آف لائن کتاب حذف کریں"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
