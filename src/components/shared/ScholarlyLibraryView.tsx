import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  HardDrive,
  Library,
  Printer,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { TreatiseSection } from '../../data/tajweedAndQuranTreatisesData';
import {
  ScholarlyBookLang,
  ScholarlyBookRecord,
  getOfflineScholarlyBooks,
  removeOfflineScholarlyBook,
  saveAllScholarlyBooksOffline,
  saveScholarlyBookOffline,
} from '../../services/offlineDb';

interface TreatiseReaderPanelProps {
  kickerUr: string;
  titleUr: string;
  titleBn?: string;
  subtitleUr: string;
  sections: TreatiseSection[];
}

export const TreatiseReaderPanel: React.FC<TreatiseReaderPanelProps> = ({
  kickerUr,
  titleUr,
  titleBn,
  subtitleUr,
  sections,
}) => {
  const [selectedSectionId, setSelectedSectionId] = useState<string>('all');
  const [showBangla, setShowBangla] = useState<boolean>(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleSections =
    selectedSectionId === 'all'
      ? sections
      : sections.filter(s => s.id === selectedSectionId);

  const handleCopySection = async (sec: TreatiseSection) => {
    const lines = [
      `${sec.number}. ${sec.titleUr}`,
      sec.titleAr,
      sec.leadUr,
      sec.ayahOrHadithAr || '',
      ...sec.paragraphsUr,
      sec.summaryBn ? `বাংলা সারসংক্ষেপ:\n${sec.summaryBn}` : '',
      sec.keyTakeawayUr,
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(lines.join('\n\n'));
      setCopiedId(sec.id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleDownloadTreatiseTxt = () => {
    const lines: string[] = [titleUr, titleBn || '', subtitleUr, '='.repeat(60), ''];
    for (const sec of sections) {
      lines.push(`[${sec.number}] ${sec.titleUr}`);
      lines.push(sec.titleAr);
      if (sec.titleBn) lines.push(sec.titleBn);
      lines.push('');
      lines.push(sec.leadUr);
      if (sec.ayahOrHadithAr) lines.push(sec.ayahOrHadithAr);
      lines.push(...sec.paragraphsUr);
      if (sec.tableHeaders && sec.tableRows) {
        lines.push(sec.tableHeaders.join(' | '));
        for (const row of sec.tableRows) lines.push(row.join(' | '));
      }
      if (sec.summaryBn) lines.push(`বাংলা: ${sec.summaryBn}`);
      lines.push(`خلاصہ: ${sec.keyTakeawayUr}`);
      lines.push('-'.repeat(48));
      lines.push('');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `maqala-${sections[0]?.id || 'islamic-hub'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Editorial Treatise Header */}
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--hairline)]">
          <div className="space-y-1.5 max-w-3xl">
            <p className="text-xs font-bold text-[var(--emerald-ink)]">{kickerUr}</p>
            <h2 className="text-xl sm:text-3xl font-bold text-[var(--accent)] leading-snug">
              {titleUr}
            </h2>
            {titleBn && (
              <p dir="ltr" className="font-bangla text-xs sm:text-sm text-[var(--ink)]/85 text-left">
                {titleBn}
              </p>
            )}
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-loose pt-1">
              {subtitleUr}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => setShowBangla(v => !v)}
              className={`px-3 py-2 rounded-lg border text-xs font-bangla transition-colors whitespace-nowrap shrink-0 ${
                showBangla
                  ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                  : 'border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink-muted)]'
              }`}
            >
              {showBangla ? 'বাংলা সারসংক্ষেপ: آن' : 'বাংলা সারসংক্ষেপ'}
            </button>
            <button
              type="button"
              onClick={handleDownloadTreatiseTxt}
              className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>مقالہ ڈاؤن لوڈ (TXT)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>PDF / پرنٹ</span>
            </button>
          </div>
        </div>

        {/* Chapter Filter Ribbon */}
        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => setSelectedSectionId('all')}
            className={`px-3 py-1.5 rounded-lg border text-xs transition-colors whitespace-nowrap shrink-0 ${
              selectedSectionId === 'all'
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[#0A0F1D] font-bold'
                : 'border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            مکمل مقالہ ({sections.length} ابواب)
          </button>
          {sections.map(sec => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSelectedSectionId(sec.id)}
              className={`px-3 py-1.5 rounded-lg border text-xs transition-colors max-w-full truncate ${
                selectedSectionId === sec.id
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                  : 'border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <span className="font-num ml-1">{sec.number}.</span>
              <span>{sec.titleUr.split('—')[0].trim()}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Treatise Chapters */}
      <div className="space-y-6">
        {visibleSections.map(sec => (
          <article
            key={sec.id}
            className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--hairline)]">
              <div className="space-y-1 max-w-3xl">
                <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="font-num font-bold text-[var(--accent)]">فصل {sec.number}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-uthmani text-sm text-[var(--emerald-ink)]">{sec.titleAr}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--ink)] leading-snug">
                  {sec.titleUr}
                </h3>
                {showBangla && sec.titleBn && (
                  <p dir="ltr" className="font-bangla text-xs font-semibold text-[var(--emerald-ink)] text-left">
                    {sec.titleBn}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleCopySection(sec)}
                className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5 no-print shrink-0"
              >
                {copiedId === sec.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--emerald-ink)]" />
                    <span>کاپی ہو گیا</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>فصل کاپی کریں</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-sm sm:text-base font-medium text-[var(--accent)] leading-relaxed">
              {sec.leadUr}
            </p>

            {sec.ayahOrHadithAr && (
              <div className="py-4 px-4 border-y border-[var(--hairline)] bg-[var(--surface-alt)]/60 rounded-xl space-y-1 text-center">
                <p className="font-uthmani text-xl sm:text-2xl leading-[2.1] text-[var(--mushaf-text)]">
                  {sec.ayahOrHadithAr}
                </p>
                {sec.ayahOrHadithSource && (
                  <p className="text-xs text-[var(--ink-muted)]">{sec.ayahOrHadithSource}</p>
                )}
              </div>
            )}

            <div className="space-y-3 text-sm sm:text-[15px] text-[var(--ink)] leading-[2.05]">
              {sec.paragraphsUr.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {sec.tableHeaders && sec.tableRows && (
              <div className="overflow-x-auto rounded-xl border border-[var(--hairline)]">
                <table className="w-full text-right text-xs sm:text-sm border-collapse">
                  <thead className="bg-[var(--surface-alt)] border-b border-[var(--hairline)]">
                    <tr>
                      {sec.tableHeaders.map((h, hi) => (
                        <th
                          key={hi}
                          className="px-3.5 py-2.5 font-bold text-[var(--accent)] whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline)]">
                    {sec.tableRows.map((row, ri) => (
                      <tr key={ri} className="hover:bg-[var(--surface-alt)]/50">
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`px-3.5 py-2.5 leading-relaxed ${
                              ci === 0 ? 'font-bold text-[var(--ink)]' : 'text-[var(--ink-muted)]'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {showBangla && sec.summaryBn && (
              <div
                dir="ltr"
                className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-4 text-left space-y-1"
              >
                <p className="font-bangla text-xs font-bold text-[var(--emerald-ink)]">
                  বাংলা সারসংক্ষেপ:
                </p>
                <p className="font-bangla text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
                  {sec.summaryBn}
                </p>
              </div>
            )}

            <p className="pt-3 border-t border-[var(--hairline)] text-xs sm:text-sm font-medium text-[var(--emerald-ink)] leading-relaxed">
              {sec.keyTakeawayUr}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   MULTILINGUAL ONLINE & OFFLINE BOOKS SHELF + IN-APP READER
   ============================================================================ */

interface ScholarlyBooksLibraryProps {
  headingUr: string;
  subheadingUr: string;
  books: ScholarlyBookRecord[];
}

export const ScholarlyBooksLibrary: React.FC<ScholarlyBooksLibraryProps> = ({
  headingUr,
  subheadingUr,
  books,
}) => {
  const [langFilter, setLangFilter] = useState<'all' | ScholarlyBookLang>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [offlineMap, setOfflineMap] = useState<Record<string, ScholarlyBookRecord>>({});
  const [activeBookId, setActiveBookId] = useState<string | null>(books[0]?.id || null);
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);

  const [showArabic, setShowArabic] = useState(true);
  const [showUrdu, setShowUrdu] = useState(true);
  const [showBangla, setShowBangla] = useState(true);
  const [showEnglish, setShowEnglish] = useState(true);
  const [arabicSize, setArabicSize] = useState<number>(24);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [copiedChapter, setCopiedChapter] = useState(false);

  const loadOfflineBooks = async () => {
    const saved = await getOfflineScholarlyBooks();
    const map: Record<string, ScholarlyBookRecord> = {};
    for (const item of saved) map[item.id] = item;
    setOfflineMap(map);
  };

  useEffect(() => {
    loadOfflineBooks();
  }, []);

  const showToastMsg = (msg: string) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(null), 2400);
  };

  const handleSaveOne = async (book: ScholarlyBookRecord) => {
    await saveScholarlyBookOffline(book);
    await loadOfflineBooks();
    showToastMsg(`«${book.titleUr}» آف لائن مطالعے کے لیے محفوظ ہو گئی۔`);
  };

  const handleRemoveOne = async (bookId: string) => {
    await removeOfflineScholarlyBook(bookId);
    await loadOfflineBooks();
    showToastMsg('کتاب آف لائن کیش سے ہٹا دی گئی۔');
  };

  const handleSaveAllSectionBooks = async () => {
    await saveAllScholarlyBooksOffline(books);
    await loadOfflineBooks();
    showToastMsg(`تمام ${books.length} کثیر اللسانی کتب آف لائن محفوظ ہو گئیں!`);
  };

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books.filter(b => {
      const langMatch =
        langFilter === 'all' ||
        b.language === langFilter ||
        (b.language === 'multi' && (langFilter === 'ar' || langFilter === 'ur' || langFilter === 'bn'));
      if (!langMatch) return false;
      if (!q) return true;
      return (
        b.titleUr.toLowerCase().includes(q) ||
        b.titleAr.toLowerCase().includes(q) ||
        (b.titleBn?.toLowerCase().includes(q) ?? false) ||
        b.authorUr.toLowerCase().includes(q) ||
        b.descriptionUr.toLowerCase().includes(q) ||
        b.chapters.some(
          c =>
            c.titleUr.toLowerCase().includes(q) ||
            c.bodyUr.toLowerCase().includes(q) ||
            (c.bodyBn?.toLowerCase().includes(q) ?? false) ||
            (c.bodyEn?.toLowerCase().includes(q) ?? false) ||
            (c.matnAr?.includes(searchQuery.trim()) ?? false)
        )
      );
    });
  }, [books, langFilter, searchQuery]);

  const savedInScopeCount = books.filter(b => Boolean(offlineMap[b.id])).length;

  const activeBookRaw = activeBookId
    ? books.find(b => b.id === activeBookId) || offlineMap[activeBookId] || null
    : null;
  const activeBook = activeBookRaw
    ? offlineMap[activeBookRaw.id] || activeBookRaw
    : null;
  const activeChapter = activeBook
    ? activeBook.chapters[activeChapterIdx] || activeBook.chapters[0]
    : null;

  const handleExportBookTxt = (book: ScholarlyBookRecord) => {
    const lines: string[] = [
      book.titleUr,
      book.titleAr,
      book.titleBn || '',
      `${book.authorUr} (${book.eraUr}) — زبان: ${book.languageLabelUr}`,
      '='.repeat(54),
      '',
    ];
    for (const ch of book.chapters) {
      lines.push(`[باب ${ch.chapterNum}] ${ch.titleUr}`);
      if (ch.titleBn) lines.push(ch.titleBn);
      if (ch.matnAr) lines.push(`\n${ch.matnAr}`);
      if (ch.bodyUr) lines.push(`\nاردو:\n${ch.bodyUr}`);
      if (ch.bodyBn) lines.push(`\nবাংলা:\n${ch.bodyBn}`);
      if (ch.bodyEn) lines.push(`\nEnglish:\n${ch.bodyEn}`);
      if (ch.keyRuleUr) lines.push(`\nاصولی فائدہ: ${ch.keyRuleUr}`);
      lines.push('\n' + '-'.repeat(40) + '\n');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${book.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyChapter = async () => {
    if (!activeBook || !activeChapter) return;
    const parts = [
      `${activeBook.titleUr} — باب ${activeChapter.chapterNum}: ${activeChapter.titleUr}`,
      activeChapter.matnAr || '',
      activeChapter.bodyUr || '',
      activeChapter.bodyBn || '',
      activeChapter.bodyEn || '',
      activeChapter.keyRuleUr || '',
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(parts.join('\n\n'));
      setCopiedChapter(true);
      setTimeout(() => setCopiedChapter(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const availableLangFilters: { id: 'all' | ScholarlyBookLang; label: string }[] = [
    { id: 'all', label: `تمام زبانیں (${books.length})` },
    { id: 'ar', label: 'عربی متون' },
    { id: 'ur', label: 'اردو کتب' },
    { id: 'bn', label: 'বাংলা বই' },
    { id: 'en', label: 'English' },
    ...(books.some(b => b.language === 'fa') ? [{ id: 'fa' as const, label: 'فارسی' }] : []),
  ];

  return (
    <div className="space-y-6">
      {/* Library Controls Banner */}
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--emerald-ink)]">
              <Library className="w-4 h-4" />
              <span>آن لائن مطالعہ اور آف لائن IndexedDB مکتبہ</span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold text-[var(--accent)]">{headingUr}</h3>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {subheadingUr}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 no-print">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] px-4 py-2.5 text-center">
              <p className="text-[11px] text-[var(--ink-muted)]">آف لائن محفوظ کتب</p>
              <p className="text-lg font-num font-bold text-[var(--accent)]">
                {savedInScopeCount} / {books.length}
              </p>
            </div>
            <button
              type="button"
              onClick={handleSaveAllSectionBooks}
              className="px-4 py-2.5 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold flex items-center gap-1.5 hover:opacity-90 whitespace-nowrap shrink-0"
            >
              <HardDrive className="w-4 h-4" />
              <span>اس سیکشن کی تمام کتب آف لائن محفوظ کریں</span>
            </button>
          </div>
        </div>

        {statusToast && (
          <div className="rounded-xl border border-[var(--emerald-ink)]/40 bg-[var(--emerald-ink)]/10 px-4 py-2.5 text-xs font-bold text-[var(--emerald-ink)] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusToast}</span>
          </div>
        )}

        {/* Language Tabs + Search */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--hairline)] no-print">
          <div className="flex flex-wrap items-center gap-1.5">
            {availableLangFilters.map(lf => (
              <button
                key={lf.id}
                type="button"
                onClick={() =>
                  setLangFilter(prev => (prev === lf.id && lf.id !== 'all' ? 'all' : lf.id))
                }
                className={`px-3 py-1.5 rounded-lg border text-xs transition-colors whitespace-nowrap shrink-0 ${
                  langFilter === lf.id
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                    : 'border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {lf.label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 sm:max-w-xs min-w-[210px]">
            <Search className="w-4 h-4 text-[var(--ink-muted)] absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="کتاب، مصنف یا عربی/اردو/বাংলা متن تلاش کریں..."
              className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] pr-9 pl-3 py-2 outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>
      </div>

      {/* Interactive Book Cards */}
      <div className="grid md:grid-cols-2 gap-4 no-print">
        {filteredBooks.length === 0 ? (
          <div className="md:col-span-2 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--ink-muted)]">
            اس زبان یا تلاش کے مطابق کوئی کتاب نہیں ملی — فلٹر تبدیل کر کے دیکھیں۔
          </div>
        ) : (
          filteredBooks.map(book => {
            const isSaved = Boolean(offlineMap[book.id]);
            const isOpen = activeBook?.id === book.id;
            return (
              <article
                key={book.id}
                className={`rounded-2xl border p-5 space-y-3 flex flex-col justify-between transition-colors ${
                  isOpen
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--hairline)] bg-[var(--surface)]'
                }`}
              >
                <div className="space-y-2">
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold text-[var(--accent)]">{book.languageLabelUr}</span>
                      <span aria-hidden="true">·</span>
                      <span>{book.categoryUr}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-num">{book.chapters.length} ابواب</span>
                    </div>
                    {isSaved && (
                      <span className="font-bold text-[var(--emerald-ink)] flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>آف لائن محفوظ</span>
                      </span>
                    )}
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-[var(--ink)] leading-snug">
                    {book.titleUr}
                  </h4>
                  <p className="font-uthmani text-base text-[var(--accent)]">{book.titleAr}</p>
                  {book.titleBn && (
                    <p dir="ltr" className="font-bangla text-xs text-[var(--emerald-ink)] text-left">
                      {book.titleBn}
                    </p>
                  )}
                  <p className="text-xs text-[var(--ink-muted)]">
                    {book.authorUr} · {book.eraUr}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--ink)]/90 leading-relaxed">
                    {book.descriptionUr}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-[var(--hairline)] flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveBookId(prev => (prev === book.id ? null : book.id));
                      setActiveChapterIdx(0);
                    }}
                    className="px-3.5 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold flex items-center gap-1.5 hover:opacity-90 whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isOpen ? 'ریڈر بند کریں (کھلی ہے)' : 'آن لائن / آف لائن پڑھیں'}</span>
                  </button>

                  {isSaved ? (
                    <button
                      type="button"
                      onClick={() => handleRemoveOne(book.id)}
                      className="px-3 py-2 rounded-lg border border-[var(--emerald-ink)]/50 bg-[var(--surface-alt)] text-xs font-bold text-[var(--emerald-ink)] hover:border-red-400 hover:text-red-400 flex items-center gap-1.5 whitespace-nowrap shrink-0"
                      title="آف لائن کیش سے حذف کریں"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>محفوظ شدہ (ہٹائیں)</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSaveOne(book)}
                      className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <HardDrive className="w-3.5 h-3.5 text-[var(--emerald-ink)]" />
                      <span>آف لائن محفوظ کریں</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleExportBookTxt(book)}
                    className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>TXT</span>
                  </button>

                  {book.externalReadUrl && (
                    <a
                      href={book.externalReadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink-muted)] hover:text-[var(--accent)] flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>شاملہ آن لائن</span>
                    </a>
                  )}

                  {book.externalPdfUrl && (
                    <a
                      href={book.externalPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--emerald-ink)] hover:border-[var(--emerald-ink)] flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{book.externalSourceLabel || 'مکمل PDF'}</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Integrated In-App Book Reader */}
      {activeBook && activeChapter && (
        <section className="rounded-2xl border border-[var(--accent)]/60 bg-[var(--surface)] p-6 space-y-5">
          {/* Reader Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--hairline)]">
            <div className="space-y-1 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                <span className="font-bold text-[var(--emerald-ink)]">
                  {offlineMap[activeBook.id] ? 'آف لائن کیش سے لوڈ شدہ' : 'آن لائن مطالعہ'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeBook.languageLabelUr}</span>
                <span aria-hidden="true">·</span>
                <span>{activeBook.authorUr}</span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold text-[var(--accent)]">
                {activeBook.titleUr}
              </h3>
              <p className="font-uthmani text-base text-[var(--ink-muted)]">{activeBook.titleAr}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print">
              <div className="flex items-center gap-1 rounded-lg bg-[var(--surface-alt)] px-2 py-1 border border-[var(--hairline)]">
                <button
                  type="button"
                  onClick={() => setArabicSize(s => Math.max(18, s - 2))}
                  className="px-2 py-0.5 text-xs font-bold text-[var(--ink)]"
                >
                  A-
                </button>
                <span className="text-xs font-num text-[var(--ink-muted)]">{arabicSize}</span>
                <button
                  type="button"
                  onClick={() => setArabicSize(s => Math.min(38, s + 2))}
                  className="px-2 py-0.5 text-xs font-bold text-[var(--ink)]"
                >
                  A+
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyChapter}
                className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] flex items-center gap-1"
              >
                {copiedChapter ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--emerald-ink)]" />
                    <span>کاپی</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>کاپی</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleExportBookTxt(activeBook)}
                className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>مکمل کتاب TXT</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] flex items-center gap-1"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveBookId(null)}
                className="p-1.5 rounded-lg border border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                title="ریڈر بند کریں"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chapter Navigation + Language Layer Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-3 no-print">
            <div className="flex flex-wrap items-center gap-1.5">
              {activeBook.chapters.map((ch, idx) => (
                <button
                  key={ch.chapterNum}
                  type="button"
                  onClick={() => setActiveChapterIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg border text-xs transition-colors whitespace-nowrap shrink-0 ${
                    idx === activeChapterIdx
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[#0A0F1D] font-bold'
                      : 'border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink-muted)]'
                  }`}
                >
                  باب {ch.chapterNum}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {activeChapter.matnAr && (
                <button
                  type="button"
                  onClick={() => setShowArabic(v => !v)}
                  className={`px-2.5 py-1 rounded-md border text-xs ${
                    showArabic
                      ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                      : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                  }`}
                >
                  عربی متن
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowUrdu(v => !v)}
                className={`px-2.5 py-1 rounded-md border text-xs ${
                  showUrdu
                    ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                    : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                }`}
              >
                اردو
              </button>
              {activeChapter.bodyBn && (
                <button
                  type="button"
                  onClick={() => setShowBangla(v => !v)}
                  className={`px-2.5 py-1 rounded-md border text-xs font-bangla ${
                    showBangla
                      ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                      : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                  }`}
                >
                  বাংলা
                </button>
              )}
              {activeChapter.bodyEn && (
                <button
                  type="button"
                  onClick={() => setShowEnglish(v => !v)}
                  className={`px-2.5 py-1 rounded-md border text-xs ${
                    showEnglish
                      ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                      : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                  }`}
                >
                  English
                </button>
              )}
            </div>
          </div>

          {/* Active Chapter Body */}
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-5 sm:p-6 space-y-4">
            <div className="pb-3 border-b border-[var(--hairline)] space-y-1">
              <h4 className="text-base sm:text-lg font-bold text-[var(--ink)]">
                باب {activeChapter.chapterNum}: {activeChapter.titleUr}
              </h4>
              {activeChapter.titleBn && (
                <p dir="ltr" className="font-bangla text-xs font-semibold text-[var(--emerald-ink)] text-left">
                  {activeChapter.titleBn}
                </p>
              )}
            </div>

            {showArabic && activeChapter.matnAr && (
              <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 sm:p-5">
                <p
                  className="font-uthmani whitespace-pre-line text-right leading-[2.2] text-[var(--mushaf-text)]"
                  style={{ fontSize: `${arabicSize}px` }}
                >
                  {activeChapter.matnAr}
                </p>
              </div>
            )}

            {showUrdu && activeChapter.bodyUr && (
              <p className="text-sm sm:text-base text-[var(--ink)] leading-[2.05] whitespace-pre-line">
                {activeChapter.bodyUr}
              </p>
            )}

            {showBangla && activeChapter.bodyBn && (
              <div
                dir="ltr"
                className="pt-3 border-t border-[var(--hairline)] font-bangla text-xs sm:text-sm text-[var(--ink)] leading-relaxed whitespace-pre-line text-left"
              >
                {activeChapter.bodyBn}
              </div>
            )}

            {showEnglish && activeChapter.bodyEn && (
              <div
                dir="ltr"
                className="pt-3 border-t border-[var(--hairline)] font-ui text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed whitespace-pre-line text-left"
              >
                {activeChapter.bodyEn}
              </div>
            )}

            {activeChapter.keyRuleUr && (
              <p className="pt-3 border-t border-[var(--hairline)] text-xs sm:text-sm font-medium text-[var(--accent)] leading-relaxed">
                <strong>اصولی فائدہ: </strong>
                {activeChapter.keyRuleUr}
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
