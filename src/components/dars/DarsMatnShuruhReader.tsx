import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Columns2,
  Copy,
  Download,
  HardDrive,
  Layers,
  Printer,
  Save,
} from 'lucide-react';
import { DARS_SHURUH_PACKS } from '../../data/darsShuruhPacks';
import {
  DarsNoteRecord,
  DarsStudyPackRecord,
  getAllDarsNotes,
  getOfflineDarsPacks,
  saveDarsNote,
  saveDarsPackOffline,
} from '../../services/offlineDb';

type SharhLayoutMode = 'parallel' | 'merged' | 'single';

interface DarsMatnShuruhReaderProps {
  initialPackId?: string;
  onLibraryChanged?: () => void;
}

export const DarsMatnShuruhReader: React.FC<DarsMatnShuruhReaderProps> = ({
  initialPackId,
  onLibraryChanged,
}) => {
  const [packId, setPackId] = useState<string>(initialPackId || DARS_SHURUH_PACKS[0].id);
  const [lessonIndex, setLessonIndex] = useState<number>(0);
  const [layoutMode, setLayoutMode] = useState<SharhLayoutMode>('parallel');
  const [focusedSharhId, setFocusedSharhId] = useState<string>('');
  const [enabledShuruh, setEnabledShuruh] = useState<Record<string, boolean>>({});

  const [showTranslation, setShowTranslation] = useState(true);
  const [showBangla, setShowBangla] = useState(true);
  const [showTarkib, setShowTarkib] = useState(true);
  const [arabicFontSize, setArabicFontSize] = useState<number>(24);

  const [offlinePacksMap, setOfflinePacksMap] = useState<Record<string, DarsStudyPackRecord>>({});
  const [notesMap, setNotesMap] = useState<Record<string, DarsNoteRecord>>({});
  const [personalNote, setPersonalNote] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [noteSavedToast, setNoteSavedToast] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialPackId && DARS_SHURUH_PACKS.some(p => p.id === initialPackId)) {
      setPackId(initialPackId);
      setLessonIndex(0);
    }
  }, [initialPackId]);

  const loadStorage = async () => {
    const [packs, notes] = await Promise.all([getOfflineDarsPacks(), getAllDarsNotes()]);
    const pMap: Record<string, DarsStudyPackRecord> = {};
    for (const p of packs) pMap[p.id] = p;
    setOfflinePacksMap(pMap);
    setNotesMap(notes);
  };

  useEffect(() => {
    loadStorage();
  }, []);

  const canonicalPack: DarsStudyPackRecord =
    DARS_SHURUH_PACKS.find(p => p.id === packId) || DARS_SHURUH_PACKS[0];
  const cachedPack = offlinePacksMap[packId];
  const activePack: DarsStudyPackRecord = cachedPack
    ? {
        ...cachedPack,
        lessons: cachedPack.lessons.map(l => {
          const canonL = canonicalPack.lessons.find(cl => cl.lessonNum === l.lessonNum);
          if (!canonL) return l;
          const existingIds = new Set(l.commentaries.map(c => c.sharhId));
          const extraCommentaries = canonL.commentaries.filter(c => !existingIds.has(c.sharhId));
          return {
            ...l,
            translationBn: l.translationBn || canonL.translationBn,
            tarkibOrLughatBn: l.tarkibOrLughatBn || canonL.tarkibOrLughatBn,
            commentaries: [...l.commentaries, ...extraCommentaries],
          };
        }),
      }
    : canonicalPack;

  const activeLesson = activePack.lessons[lessonIndex] || activePack.lessons[0];
  const isOfflineSaved = Boolean(offlinePacksMap[activePack.id]);

  // Reset sharh toggles & note input when switching lesson/pack
  useEffect(() => {
    const nextEnabled: Record<string, boolean> = {};
    for (const c of activeLesson.commentaries) nextEnabled[c.sharhId] = true;
    setEnabledShuruh(nextEnabled);
    setFocusedSharhId(activeLesson.commentaries[0]?.sharhId || '');
    const noteKey = `pack:${activePack.id}:L${activeLesson.lessonNum}`;
    setPersonalNote(notesMap[noteKey]?.noteUr || '');
  }, [activePack.id, activeLesson.lessonNum, notesMap]);

  const visibleCommentaries = activeLesson.commentaries.filter(c =>
    layoutMode === 'single'
      ? c.sharhId === focusedSharhId
      : enabledShuruh[c.sharhId] !== false
  );

  const handleSavePackOffline = async () => {
    await saveDarsPackOffline(activePack);
    await loadStorage();
    onLibraryChanged?.();
  };

  const handleSavePersonalNote = async () => {
    setSavingNote(true);
    const noteKey = `pack:${activePack.id}:L${activeLesson.lessonNum}`;
    await saveDarsNote({
      bookKey: noteKey,
      completed: notesMap[noteKey]?.completed ?? true,
      noteUr: personalNote,
      updatedAt: Date.now(),
    });
    await loadStorage();
    setSavingNote(false);
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 1800);
  };

  const handleCopyLesson = async () => {
    const parts = [
      `${activePack.bookTitleUr} (${activePack.darjaUr})`,
      `سبق ${activeLesson.lessonNum}: ${activeLesson.titleUr}`,
      '',
      activeLesson.matnAr,
      `ترجمہ: ${activeLesson.translationUr}`,
      activeLesson.translationBn ? `বাংলা অনুবাদ: ${activeLesson.translationBn}` : '',
      `ترکیب/وضاحت: ${activeLesson.tarkibOrLughatUr}`,
      activeLesson.tarkibOrLughatBn ? `তারকীব ও উসূলী নোট: ${activeLesson.tarkibOrLughatBn}` : '',
      '',
      ...visibleCommentaries.map(
        c => `--- ${c.sharhNameUr} (${c.authorUr}) ---\n${c.bodyUr}`
      ),
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(parts.join('\n\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleExportTxt = () => {
    const lines: string[] = [
      `${activePack.bookTitleUr} — ${activePack.authorUr}`,
      `درجہ: ${activePack.darjaUr} | فن: ${activePack.subjectUr}`,
      '='.repeat(54),
      '',
    ];
    for (const l of activePack.lessons) {
      lines.push(`سبق ${l.lessonNum}: ${l.titleUr}`);
      lines.push(l.matnAr);
      lines.push(`ترجمہ: ${l.translationUr}`);
      if (l.translationBn) lines.push(`বাংলা অনুবাদ: ${l.translationBn}`);
      lines.push(`لغت و ترکیب: ${l.tarkibOrLughatUr}`);
      if (l.tarkibOrLughatBn) lines.push(`তারকীব ও ব্যাখ্যা: ${l.tarkibOrLughatBn}`);
      for (const c of l.commentaries) {
        lines.push(`[${c.sharhNameUr} — ${c.authorUr} (${c.typeUr})]`);
        lines.push(c.bodyUr);
      }
      lines.push('');
      lines.push('-'.repeat(40));
      lines.push('');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activePack.id}-matn-shuruh.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Pack Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 no-print">
        {DARS_SHURUH_PACKS.map(p => {
          const active = p.id === activePack.id;
          const saved = Boolean(offlinePacksMap[p.id]);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPackId(p.id);
                setLessonIndex(0);
              }}
              className={`rounded-xl border p-3 text-right transition-colors ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--hairline)] bg-[var(--surface)] hover:border-[var(--accent)]/60'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                <span>{p.darjaUr}</span>
                {saved && <span className="text-[var(--emerald-ink)] font-bold">آف لائن</span>}
              </div>
              <div className="text-xs font-bold text-[var(--ink)] mt-1 truncate">
                {p.bookTitleUr}
              </div>
            </button>
          );
        })}
      </div>

      {/* Toolbar: Lesson Selector + Display Mode + Font Size + Offline */}
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-4 sm:p-5 space-y-4 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--hairline)]">
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
              <span className="font-bold text-[var(--accent)]">{activePack.subjectUr}</span>
              <span aria-hidden="true">·</span>
              <span>{activePack.darjaUr}</span>
              <span aria-hidden="true">·</span>
              <span>{activePack.authorUr}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[var(--ink)]">
              {activePack.bookTitleUr}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isOfflineSaved ? (
              <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--emerald-ink)] px-3 py-1.5 rounded-lg border border-[var(--emerald-ink)]/40 bg-[var(--surface-alt)]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>آف لائن محفوظ</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleSavePackOffline}
                className="px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold flex items-center gap-1.5 hover:opacity-90"
              >
                <HardDrive className="w-3.5 h-3.5" />
                <span>یہ کتاب شروحات سمیت آف لائن محفوظ کریں</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleExportTxt}
              className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>TXT</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] flex items-center gap-1"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>PDF</span>
            </button>
          </div>
        </div>

        {/* Lesson Tabs & Commentary View Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {activePack.lessons.map((l, idx) => (
              <button
                key={l.lessonNum}
                type="button"
                onClick={() => setLessonIndex(idx)}
                className={`px-3 py-1.5 rounded-lg border text-xs transition-colors ${
                  lessonIndex === idx
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                    : 'border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                سبق {l.lessonNum}: {l.titleUr.split('—')[0].slice(0, 32)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-0.5">
              <button
                type="button"
                onClick={() => setLayoutMode('parallel')}
                className={`px-2.5 py-1.5 text-xs rounded-md flex items-center gap-1 whitespace-nowrap ${
                  layoutMode === 'parallel'
                    ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                    : 'text-[var(--ink-muted)]'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>متوازی شروحات</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('merged')}
                className={`px-2.5 py-1.5 text-xs rounded-md flex items-center gap-1 whitespace-nowrap ${
                  layoutMode === 'merged'
                    ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                    : 'text-[var(--ink-muted)]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>مدغم مطالعہ</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('single')}
                className={`px-2.5 py-1.5 text-xs rounded-md flex items-center gap-1 whitespace-nowrap ${
                  layoutMode === 'single'
                    ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                    : 'text-[var(--ink-muted)]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>واحد شرح</span>
              </button>
            </div>

            <div className="flex items-center gap-1 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-2 py-1">
              <button
                type="button"
                onClick={() => setArabicFontSize(s => Math.max(18, s - 2))}
                className="px-1.5 text-xs font-bold"
              >
                A-
              </button>
              <span className="text-xs font-num text-[var(--ink-muted)]">{arabicFontSize}</span>
              <button
                type="button"
                onClick={() => setArabicFontSize(s => Math.min(34, s + 2))}
                className="px-1.5 text-xs font-bold"
              >
                A+
              </button>
            </div>
          </div>
        </div>

        {/* Select Which Shuruh to Integrate */}
        <div className="pt-2 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[var(--accent)]">
              {layoutMode === 'single' ? 'منتخب شرح:' : 'شامل شدہ شروحات (انضمام):'}
            </span>
            {activeLesson.commentaries.map(c => {
              const active =
                layoutMode === 'single'
                  ? focusedSharhId === c.sharhId
                  : enabledShuruh[c.sharhId] !== false;
              return (
                <button
                  key={c.sharhId}
                  type="button"
                  onClick={() => {
                    if (layoutMode === 'single') {
                      setFocusedSharhId(c.sharhId);
                    } else {
                      setEnabledShuruh(prev => ({
                        ...prev,
                        [c.sharhId]: prev[c.sharhId] === false,
                      }));
                    }
                  }}
                  className={`px-3 py-1 rounded-lg border text-xs transition-colors ${
                    active
                      ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                      : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                  }`}
                >
                  {c.sharhNameUr} ({c.typeUr})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowTranslation(v => !v)}
              className={`px-2.5 py-1 rounded-md border text-xs ${
                showTranslation
                  ? 'border-[var(--accent)] text-[var(--accent)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              اردو ترجمہ
            </button>
            <button
              type="button"
              onClick={() => setShowBangla(v => !v)}
              className={`px-2.5 py-1 rounded-md border text-xs font-bangla ${
                showBangla
                  ? 'border-[var(--emerald-ink)] text-[var(--emerald-ink)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              বাংলা অনুবাদ
            </button>
            <button
              type="button"
              onClick={() => setShowTarkib(v => !v)}
              className={`px-2.5 py-1 rounded-md border text-xs ${
                showTarkib
                  ? 'border-[var(--accent)] text-[var(--accent)] font-bold'
                  : 'border-[var(--hairline)] text-[var(--ink-muted)]'
              }`}
            >
              ترکیب و تحقیق
            </button>
          </div>
        </div>
      </div>

      {/* Main Classical Matn Card */}
      <article className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--hairline)]">
          <div>
            <span className="text-xs font-num font-bold text-[var(--emerald-ink)]">
              سبق {activeLesson.lessonNum} از {activePack.lessons.length} · اصل عربی متن
            </span>
            <h3 className="text-base sm:text-xl font-bold text-[var(--ink)] mt-0.5">
              {activeLesson.titleUr}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleCopyLesson}
            className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] flex items-center gap-1.5 no-print"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--emerald-ink)]" />
                <span>مکمل سبق کاپی ہو گیا</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>متن و شروحات کاپی</span>
              </>
            )}
          </button>
        </div>

        <p
          className="font-uthmani text-right leading-[2.2] text-[var(--mushaf-text)] bg-[var(--mushaf-bg)]/60 rounded-xl p-4 sm:p-5 border border-[var(--hairline)]"
          style={{ fontSize: `${arabicFontSize}px` }}
        >
          {activeLesson.matnAr}
        </p>

        {showTranslation && (
          <div className="space-y-1">
            <span className="text-xs font-bold text-[var(--accent)]">بامحاورہ اردو ترجمہ:</span>
            <p className="text-sm sm:text-base text-[var(--ink)] leading-loose">
              {activeLesson.translationUr}
            </p>
          </div>
        )}

        {showBangla && activeLesson.translationBn && (
          <div className="space-y-1 pt-2 border-t border-[var(--hairline)]" dir="ltr">
            <span className="font-bangla text-xs font-bold text-[var(--emerald-ink)] block text-left">
              বাংলা অনুবাদ:
            </span>
            <p className="font-bangla text-sm text-[var(--ink)] leading-relaxed text-left">
              {activeLesson.translationBn}
            </p>
          </div>
        )}

        {showTarkib && (
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] px-4 py-3 text-xs sm:text-sm text-[var(--ink-muted)] leading-loose">
              <strong className="text-[var(--emerald-ink)]">نحوی ترکیب / اصولی نکتہ: </strong>
              {activeLesson.tarkibOrLughatUr}
            </div>
            {showBangla && activeLesson.tarkibOrLughatBn && (
              <div
                dir="ltr"
                className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] px-4 py-3 text-xs sm:text-sm text-[var(--ink-muted)] font-bangla leading-relaxed text-left"
              >
                <strong className="text-[var(--emerald-ink)]">তারকীব ও উসূলী নোট: </strong>
                {activeLesson.tarkibOrLughatBn}
              </div>
            )}
          </div>
        )}
      </article>

      {/* Integrated Multiple Commentaries Zone */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-base sm:text-lg font-bold text-[var(--accent)]">
            مدغم شروحات و حواشی ({visibleCommentaries.length} منتخب شروح)
          </h3>
          <span className="text-xs text-[var(--ink-muted)]">
            بیک وقت متعدد شروحات کا تقابلی و تطبیقی مطالعہ
          </span>
        </div>

        {visibleCommentaries.length === 0 ? (
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--ink-muted)]">
            اوپر سے کم از کم ایک شرح منتخب کریں۔
          </div>
        ) : (
          <div
            className={`grid gap-4 ${
              layoutMode === 'parallel'
                ? visibleCommentaries.length >= 3
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : visibleCommentaries.length === 2
                  ? 'md:grid-cols-2'
                  : 'grid-cols-1'
                : 'grid-cols-1'
            }`}
          >
            {visibleCommentaries.map(c => (
              <section
                key={c.sharhId}
                className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-3">
                  <div className="pb-2 border-b border-[var(--hairline)] space-y-0.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-bold text-[var(--emerald-ink)]">{c.typeUr}</span>
                      <span className="text-[var(--ink-muted)] truncate">{c.authorUr}</span>
                    </div>
                    <h4
                      dir={c.typeUr === 'বাংলা দরসী শরাহ' ? 'ltr' : 'rtl'}
                      className={`text-base font-bold text-[var(--accent)] ${
                        c.typeUr === 'বাংলা দরসী শরাহ' ? 'font-bangla text-left' : ''
                      }`}
                    >
                      {c.sharhNameUr}
                    </h4>
                  </div>

                  <p
                    dir={c.typeUr === 'বাংলা দরসী শরাহ' ? 'ltr' : 'rtl'}
                    className={
                      c.typeUr === 'عربی شرح'
                        ? 'font-uthmani text-lg sm:text-xl leading-[2.1] text-[var(--ink)]'
                        : c.typeUr === 'বাংলা দরসী শরাহ'
                        ? 'font-bangla text-sm leading-relaxed text-left text-[var(--ink)]'
                        : 'text-sm leading-[2.1] text-[var(--ink)]'
                    }
                  >
                    {c.bodyUr}
                  </p>
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* Offline Student Hashiyah / Personal Study Notes */}
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3 no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-[var(--ink)]">
              طالبِ علم کا ذاتی حاشیہ و خلاصہ (آف لائن محفوظ ہوتا ہے)
            </h4>
            <p className="text-xs text-[var(--ink-muted)]">
              اس سبق پر استاذ کے افادات، مشکل الفاظ یا اپنی علمی یادداشت یہاں لکھ کر محفوظ کریں:
            </p>
          </div>
          <button
            type="button"
            disabled={savingNote}
            onClick={handleSavePersonalNote}
            className="px-4 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold flex items-center gap-1.5 hover:opacity-90"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{noteSavedToast ? 'حاشیہ محفوظ ہو گیا!' : 'حاشیہ محفوظ کریں'}</span>
          </button>
        </div>
        <textarea
          rows={3}
          value={personalNote}
          onChange={e => setPersonalNote(e.target.value)}
          placeholder="مثال: اس سبق کا خلاصہ یا استاذِ محترم کی بیان فرمودہ ترکیب یہاں تحریر کریں..."
          className="w-full rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] text-sm text-[var(--ink)] p-3 outline-none focus:border-[var(--accent)] leading-relaxed"
        />
      </div>
    </div>
  );
};
