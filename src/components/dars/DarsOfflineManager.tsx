import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  HardDrive,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { DARS_SHURUH_PACKS } from '../../data/darsShuruhPacks';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale } from '../../data/innerPortalLocales';
import {
  DarsStudyPackRecord,
  clearOfflineDarsPacks,
  getOfflineDarsPacks,
  removeOfflineDarsPack,
  saveAllDarsPacksOffline,
  saveDarsPackOffline,
} from '../../services/offlineDb';

interface DarsOfflineManagerProps {
  uiLang?: UiLang;
  onOpenPackInReader: (packId: string) => void;
  onUpdated: () => void;
  onClose?: () => void;
}

export const DarsOfflineManager: React.FC<DarsOfflineManagerProps> = ({
  uiLang = 'en',
  onOpenPackInReader,
  onUpdated,
  onClose,
}) => {
  const inner = getInnerLocale(uiLang);
  const [savedPacks, setSavedPacks] = useState<Record<string, DarsStudyPackRecord>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const loadSaved = async () => {
    const list = await getOfflineDarsPacks();
    const map: Record<string, DarsStudyPackRecord> = {};
    for (const item of list) map[item.id] = item;
    setSavedPacks(map);
  };

  useEffect(() => {
    loadSaved();
  }, []);

  const handleSaveAll = async () => {
    await saveAllDarsPacksOffline(DARS_SHURUH_PACKS);
    await loadSaved();
    onUpdated();
    setStatusMessage(`تمام ${DARS_SHURUH_PACKS.length} متون و مدغم شروحات کے پیک آف لائن ڈیٹابیس میں محفوظ ہو گئے!`);
    setTimeout(() => setStatusMessage(null), 2600);
  };

  const handleClearAll = async () => {
    await clearOfflineDarsPacks();
    await loadSaved();
    onUpdated();
  };

  const handleTogglePack = async (pack: DarsStudyPackRecord) => {
    if (savedPacks[pack.id]) {
      await removeOfflineDarsPack(pack.id);
    } else {
      await saveDarsPackOffline(pack);
    }
    await loadSaved();
    onUpdated();
  };

  const savedCount = Object.keys(savedPacks).length;
  const totalShuruhCount = DARS_SHURUH_PACKS.reduce(
    (sum, p) => sum + p.lessons.reduce((ls, l) => ls + l.commentaries.length, 0),
    0
  );

  // Instant offline/local search across Matn + Translation (Ur/Bn) + All Integrated Shuruh
  const q = searchQuery.trim().toLowerCase();
  const searchResults = q
    ? DARS_SHURUH_PACKS.flatMap(p =>
        p.lessons.flatMap(l => {
          const hit =
            l.titleUr.toLowerCase().includes(q) ||
            l.matnAr.includes(searchQuery.trim()) ||
            l.translationUr.toLowerCase().includes(q) ||
            (l.translationBn?.toLowerCase().includes(q) ?? false) ||
            l.tarkibOrLughatUr.toLowerCase().includes(q) ||
            (l.tarkibOrLughatBn?.toLowerCase().includes(q) ?? false) ||
            l.commentaries.some(
              c =>
                c.sharhNameUr.toLowerCase().includes(q) ||
                c.bodyUr.toLowerCase().includes(q)
            );
          return hit ? [{ pack: p, lesson: l }] : [];
        })
      )
    : [];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--emerald-ink)]">
              <HardDrive className="w-4 h-4" />
              <span>آف لائن درسِ نظامی مکتبہ (IndexedDB)</span>
            </div>
            <h2 className="text-xl font-bold text-[var(--accent)]">
              متون اور متعدد شروحات کو آف لائن محفوظ کریں اور تلاش کریں
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              ہر کتاب کا اصل عربی متن، اردو و بنگلہ (বাংলা) ترجمہ، ترکیب اور متعدد عربی، اردو و بنگلہ درسی شروحات (بشمول فتح القدیر، بنایہ، مراقی الفلاح، شرح جامی، مرقاۃ، مظاہرِ حق، صاوی و العون الخبیر) ایک کلک پر آف لائن محفوظ کیے جا سکتے ہیں۔
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] px-4 py-3 text-center">
              <p className="text-[11px] text-[var(--ink-muted)]">محفوظ شدہ مجموعے</p>
              <p className="text-xl font-num font-bold text-[var(--accent)]">
                {savedCount} / {DARS_SHURUH_PACKS.length}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] px-4 py-3 text-center">
              <p className="text-[11px] text-[var(--ink-muted)]">شامل شروحات</p>
              <p className="text-xl font-num font-bold text-[var(--emerald-ink)]">
                {totalShuruhCount}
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

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleSaveAll}
            className="px-4 py-2.5 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold flex items-center gap-1.5 hover:opacity-90"
          >
            <Download className="w-4 h-4" />
            <span>تمام درسی شروحات پیک ایک کلک میں آف لائن محفوظ کریں</span>
          </button>

          {savedCount > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="px-3.5 py-2.5 rounded-lg border border-[var(--hairline)] text-xs text-[var(--ink-muted)] hover:text-red-400 flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>کیش صاف کریں</span>
            </button>
          )}
        </div>

        {statusMessage && <p className="text-xs font-bold text-[var(--emerald-ink)]">{statusMessage}</p>}
      </div>

      {/* Offline Search Across Matn + All Integrated Shuruh */}
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--accent)]">
          <Search className="w-4 h-4" />
          <span>تمام متون اور مدغم شروحات میں فوری سرچ (عربی، اردو و বাংলা)</span>
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="کوئی اصطلاح تلاش کریں: جیسے غیر منصرف، قراءت، استحسان، ওযু, কিয়াস, নিয়ত..."
          className="w-full rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] text-sm text-[var(--ink)] p-3 outline-none focus:border-[var(--accent)]"
        />

        {q && (
          <div className="space-y-3">
            <p className="text-xs text-[var(--ink-muted)] font-num">
              {searchResults.length} اسباق و شروحات میں نتائج ملے:
            </p>
            {searchResults.map(({ pack, lesson }) => (
              <div
                key={`${pack.id}-${lesson.lessonNum}`}
                className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-4 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="space-y-1 max-w-2xl">
                  <span className="text-[11px] font-bold text-[var(--accent)]">
                    {pack.bookTitleUr} ({pack.darjaUr}) · سبق {lesson.lessonNum}
                  </span>
                  <h4 className="text-sm font-bold text-[var(--ink)]">{lesson.titleUr}</h4>
                  <p className="text-xs text-[var(--ink-muted)] line-clamp-2">
                    {lesson.translationUr}
                  </p>
                  {lesson.translationBn && (
                    <p
                      dir="ltr"
                      className="font-bangla text-xs text-[var(--ink)] line-clamp-2 text-left pt-1"
                    >
                      {lesson.translationBn}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPackInReader(pack.id)}
                  className="px-3.5 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold shrink-0"
                >
                  شروحات سمیت کھولیں
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Individual Offline Packs Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {DARS_SHURUH_PACKS.map(pack => {
          const isSaved = Boolean(savedPacks[pack.id]);
          const shuruhCount = pack.lessons.reduce((s, l) => s + l.commentaries.length, 0);
          return (
            <div
              key={pack.id}
              className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                  <span>
                    {pack.subjectUr} · {pack.darjaUr}
                  </span>
                  <span className="font-num">
                    {pack.lessons.length} اسباق · {shuruhCount} مدغم شروحات
                  </span>
                </div>
                <h3 className="text-base font-bold text-[var(--ink)]">{pack.bookTitleUr}</h3>
                <p className="text-xs text-[var(--ink-muted)]">{pack.authorUr}</p>
              </div>

              <div className="pt-3 border-t border-[var(--hairline)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenPackInReader(pack.id)}
                  className="text-xs font-bold text-[var(--accent)] hover:underline"
                >
                  متن و شروحات کھولیں
                </button>

                <button
                  type="button"
                  onClick={() => handleTogglePack(pack)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                    isSaved
                      ? 'border border-[var(--emerald-ink)]/40 text-[var(--emerald-ink)] bg-[var(--surface-alt)]'
                      : 'bg-[var(--accent)] text-[#0A0F1D]'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>آف لائن محفوظ (حذف)</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>آف لائن محفوظ کریں</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
