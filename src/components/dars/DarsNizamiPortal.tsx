import React, { startTransition, useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Columns2,
  ExternalLink,
  GraduationCap,
  HardDrive,
  Layers,
  Printer,
  Search,
} from 'lucide-react';
import { DARS_SHURUH_PACKS } from '../../data/darsShuruhPacks';
import {
  DARS_SCIENCES,
  DARS_TAKMIL_DATA,
  DARS_YEARS_DATA,
} from '../../data/darsSyllabusData';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale } from '../../data/innerPortalLocales';
import { getPortalLocale } from '../../data/portalLocales';
import {
  DarsNoteRecord,
  getAllDarsNotes,
  getOfflineDarsPacks,
  saveDarsNote,
} from '../../services/offlineDb';
import { DarsMatnShuruhReader } from './DarsMatnShuruhReader';
import { DarsOfflineManager } from './DarsOfflineManager';

type DarsTab = 'syllabus' | 'shuruh-reader' | 'takmil-sciences' | 'offline';

interface DarsNizamiPortalProps {
  uiLang?: UiLang;
  onNavigateHub?: (section: 'quran' | 'hadith') => void;
}

export const DarsNizamiPortal: React.FC<DarsNizamiPortalProps> = ({
  uiLang = 'en',
  onNavigateHub,
}) => {
  const loc = getPortalLocale(uiLang);
  const inner = getInnerLocale(uiLang);
  const [tab, setTab] = useState<DarsTab>('shuruh-reader');
  const [selectedYearId, setSelectedYearId] = useState<number>(1);
  const [selectedPackId, setSelectedPackId] = useState<string>('fiqh-hidayah');
  const [expandedBooks, setExpandedBooks] = useState<Record<string, boolean>>({});
  const [expandedTakmil, setExpandedTakmil] = useState<Record<string, boolean>>({
    'takhassus-hadith': true,
    'tadrib-ifta': true,
  });
  const [syllabusQuery, setSyllabusQuery] = useState('');

  const [notesMap, setNotesMap] = useState<Record<string, DarsNoteRecord>>({});
  const [offlinePacksCount, setOfflinePacksCount] = useState<number>(0);

  const refreshStats = async () => {
    const [notes, packs] = await Promise.all([getAllDarsNotes(), getOfflineDarsPacks()]);
    setNotesMap(notes);
    setOfflinePacksCount(packs.length);
  };

  useEffect(() => {
    refreshStats();
  }, []);

  const totalBooksCount = useMemo(
    () => DARS_YEARS_DATA.reduce((sum, y) => sum + y.books.length, 0),
    []
  );
  const completedBooksCount = useMemo(
    () =>
      Object.entries(notesMap).filter(
        ([k, v]) => !k.startsWith('pack:') && v.completed
      ).length,
    [notesMap]
  );

  const toggleBookCompleted = async (bookKey: string) => {
    const cur = notesMap[bookKey];
    await saveDarsNote({
      bookKey,
      completed: !(cur?.completed),
      noteUr: cur?.noteUr || '',
      updatedAt: Date.now(),
    });
    refreshStats();
  };

  const activeYear =
    DARS_YEARS_DATA.find(y => y.id === selectedYearId) || DARS_YEARS_DATA[0];

  const q = syllabusQuery.trim().toLowerCase();
  const filteredBooksWithYear = useMemo(() => {
    if (!q) {
      return activeYear.books.map(b => ({ year: activeYear, book: b }));
    }
    return DARS_YEARS_DATA.flatMap(y =>
      y.books
        .filter(
          b =>
            b.titleUr.toLowerCase().includes(q) ||
            b.subjectUr.toLowerCase().includes(q) ||
            b.authorUr.toLowerCase().includes(q) ||
            (y.befaqMarhalaBn?.toLowerCase().includes(q) ?? false) ||
            b.shuruhList.some(s => s.toLowerCase().includes(q))
        )
        .map(b => ({ year: y, book: b }))
    );
  }, [activeYear, q]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[var(--hairline)]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] flex-wrap">
            <span>{loc.dars.kicker}</span>
            <span aria-hidden="true">·</span>
            <span className="font-num">
              {offlinePacksCount}/{DARS_SHURUH_PACKS.length} · {completedBooksCount}/{totalBooksCount}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-[var(--accent)] font-uthmani">
            {loc.dars.title}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {loc.dars.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5 no-print"
        >
          <Printer className="w-4 h-4 text-[var(--accent)]" />
          <span>{loc.common.printPdf}</span>
        </button>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[var(--surface)] border border-[var(--hairline)] no-print">
        <button
          type="button"
          onClick={() => startTransition(() => setTab('shuruh-reader'))}
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'shuruh-reader'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <Columns2 className="w-4 h-4" />
          <span>{loc.dars.tabShuruh}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            startTransition(() =>
              setTab(prev => (prev === 'syllabus' ? 'shuruh-reader' : 'syllabus'))
            )
          }
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'syllabus'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>{loc.dars.tabSyllabus}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            startTransition(() =>
              setTab(prev =>
                prev === 'takmil-sciences' ? 'shuruh-reader' : 'takmil-sciences'
              )
            )
          }
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'takmil-sciences'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>{loc.dars.tabTakmil}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            startTransition(() =>
              setTab(prev => (prev === 'offline' ? 'shuruh-reader' : 'offline'))
            )
          }
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            tab === 'offline'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <HardDrive className="w-4 h-4" />
          <span>{loc.dars.tabOffline}</span>
        </button>
      </div>

      {/* TAB 1: INTEGRATED MATN + MULTI-SHURUH READER */}
      {tab === 'shuruh-reader' && (
        <DarsMatnShuruhReader
          initialPackId={selectedPackId}
          onLibraryChanged={refreshStats}
        />
      )}

      {/* TAB 2: 8-YEAR SYLLABUS WITH CLICKABLE EXPANDABLE BOOK CARDS */}
      {tab === 'syllabus' && (
        <div className="space-y-5">
          {/* Intro Note on 6-Year vs 8-Year */}
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] px-4 py-3 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
            <strong className="text-[var(--accent)]">{inner.darsInner.syllabusSourceTitle}</strong>
            {inner.darsInner.syllabusSourceBody}
          </div>

          {/* Search + 8 Year Selector */}
          <div className="space-y-3 no-print">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {DARS_YEARS_DATA.map(y => {
                const isSelected = y.id === selectedYearId && !q;
                return (
                  <button
                    key={y.id}
                    type="button"
                    onClick={() => {
                      setSelectedYearId(y.id);
                      setSyllabusQuery('');
                    }}
                    className={`rounded-xl border p-3 text-center transition-colors ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--hairline)] bg-[var(--surface)] hover:border-[var(--accent)]/60'
                    }`}
                  >
                    <p className="text-sm font-bold text-[var(--ink)] font-urdu">{y.altUr}</p>
                    <p className="text-[11px] font-num text-[var(--ink-muted)]">{inner.darsInner.yearPrefix} {y.id}</p>
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-[var(--ink-muted)] absolute end-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={syllabusQuery}
                onChange={e => setSyllabusQuery(e.target.value)}
                placeholder={inner.darsInner.searchPlaceholder}
                className="w-full rounded-xl border border-[var(--hairline)] bg-[var(--surface)] text-sm text-[var(--ink)] pe-10 ps-4 py-2.5 outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          {/* Year Overview Card */}
          {!q && (
            <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-1.5" dir="rtl">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl font-bold text-[var(--accent)] font-urdu">{activeYear.nameUr}</h2>
                {activeYear.befaqMarhalaBn && (
                  <span
                    dir="ltr"
                    className="font-bangla text-xs font-semibold text-[var(--emerald-ink)]"
                  >
                    {activeYear.befaqMarhalaBn}
                  </span>
                )}
              </div>
              <p className="text-sm text-[var(--ink)] font-urdu">{activeYear.summaryUr}</p>
              {activeYear.noteUr && (
                <p className="text-xs text-[var(--emerald-ink)] pt-1 font-urdu">{activeYear.noteUr}</p>
              )}
            </div>
          )}

          {/* Clickable Book Cards */}
          <div className="space-y-3">
            {filteredBooksWithYear.length === 0 ? (
              <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--ink-muted)]">
                {inner.darsInner.noBookMatch}
              </div>
            ) : (
              filteredBooksWithYear.map(({ year, book }) => {
                const isExpanded = expandedBooks[book.key] ?? true;
                const isDone = Boolean(notesMap[book.key]?.completed);

                return (
                  <article
                    key={book.key}
                    dir="rtl"
                    className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedBooks(prev => ({
                            ...prev,
                            [book.key]: !isExpanded,
                          }))
                        }
                        className="flex-1 text-right space-y-1 min-w-0"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)] font-urdu">
                          <span className="font-bold text-[var(--emerald-ink)]">
                            {book.subjectUr}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{year.altUr}</span>
                          <span aria-hidden="true">·</span>
                          <span>{book.authorUr}</span>
                          <span aria-hidden="true">·</span>
                          <span>{book.eraUr}</span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-[var(--ink)] font-urdu">
                          {book.titleUr}
                        </h3>
                      </button>

                      <div className="flex items-center gap-2 shrink-0 no-print">
                        <button
                          type="button"
                          onClick={() => toggleBookCompleted(book.key)}
                          className={`px-3 py-1.5 rounded-lg border text-xs flex items-center gap-1.5 ${
                            isDone
                              ? 'border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] font-bold'
                              : 'border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink-muted)]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isDone ? inner.darsInner.completedBtn : inner.darsInner.markCompleteBtn}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedBooks(prev => ({
                              ...prev,
                              [book.key]: !isExpanded,
                            }))
                          }
                          className="p-1.5 rounded-lg border border-[var(--hairline)] text-[var(--ink-muted)]"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="pt-3 border-t border-[var(--hairline)] space-y-3">
                        <p className="text-xs sm:text-sm text-[var(--ink)] leading-loose font-urdu">
                          {book.descriptionUr}
                        </p>

                        <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-3.5 space-y-1.5">
                          <p className="text-xs font-bold text-[var(--accent)]">
                            {inner.darsInner.keyShuruhTitle}
                          </p>
                          <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed font-urdu">
                            {book.shuruhList.join('  ·  ')}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 no-print">
                          {book.shuruhPackId && (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedPackId(book.shuruhPackId!);
                                setTab('shuruh-reader');
                              }}
                              className="px-3.5 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold flex items-center gap-1.5 hover:opacity-90"
                            >
                              <Columns2 className="w-3.5 h-3.5" />
                              <span>{inner.darsInner.openInShuruhBtn}</span>
                            </button>
                          )}

                          {book.internalHubLink && onNavigateHub && (
                            <button
                              type="button"
                              onClick={() => onNavigateHub(book.internalHubLink!.section)}
                              className="px-3.5 py-2 rounded-lg border border-[var(--emerald-ink)] text-[var(--emerald-ink)] bg-[var(--surface-alt)] text-xs font-bold flex items-center gap-1.5"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>{book.internalHubLink.label}</span>
                            </button>
                          )}

                          {book.externalUrl && (
                            <a
                              href={book.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3.5 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5"
                            >
                              <ExternalLink className="w-3.5 h-3.5 text-[var(--accent)]" />
                              <span>{inner.darsInner.onlineArabicLibBtn}</span>
                            </a>
                          )}

                          {book.banglaUrl && (
                            <a
                              href={book.banglaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              dir="ltr"
                              className="font-bangla px-3.5 py-2 rounded-lg border border-[var(--emerald-ink)]/50 bg-[var(--surface-alt)] text-xs font-semibold text-[var(--emerald-ink)] hover:border-[var(--emerald-ink)] flex items-center gap-1.5"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>{book.banglaUrlLabel || 'বাংলা শরাহ (PDF)'}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 3: 17 TAKHASSUSAT & 10 FOUNDATIONAL SCIENCES */}
      {tab === 'takmil-sciences' && (
        <div className="space-y-8">
          {/* Part A: 17 Takmilat & Takhassusat */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-lg font-bold text-[var(--accent)]">
              <Award className="w-5 h-5" />
              <h2>{inner.darsInner.takmilHeading}</h2>
            </div>

            <div className="space-y-3" dir="rtl">
              {DARS_TAKMIL_DATA.map((t, idx) => {
                const isOpen = expandedTakmil[t.id] ?? false;
                return (
                  <div
                    key={t.id}
                    className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedTakmil(prev => ({ ...prev, [t.id]: !isOpen }))
                      }
                      className="w-full flex items-center justify-between gap-3 text-right"
                    >
                      <div className="space-y-0.5">
                        <span className="text-xs font-num text-[var(--emerald-ink)] font-bold">
                          {inner.darsInner.levelPrefix} {idx + 1} · {inner.darsInner.durationPrefix} {t.durationUr}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[var(--ink)] font-urdu">
                          {t.nameUr}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--ink-muted)] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="pt-3 border-t border-[var(--hairline)] space-y-4">
                        <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed font-urdu">
                          {t.descriptionUr}
                        </p>
                        {t.sections.map((sec, si) => (
                          <div key={si} className="space-y-2">
                            {sec.titleUr && (
                              <h4 className="text-xs sm:text-sm font-bold text-[var(--accent)] font-urdu">
                                {sec.titleUr}
                              </h4>
                            )}
                            <div className="grid sm:grid-cols-2 gap-2.5">
                              {sec.rows.map((r, ri) => (
                                <div
                                  key={ri}
                                  className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-3 space-y-1"
                                >
                                  <p className="text-xs font-bold text-[var(--emerald-ink)] font-urdu">
                                    {r.subjectUr}
                                  </p>
                                  <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed font-urdu">
                                    {r.booksUr}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Part B: 10 Foundation Sciences Encyclopedia */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-lg font-bold text-[var(--accent)]">
              <Layers className="w-5 h-5" />
              <h2>{inner.darsInner.sciencesHeading}</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4" dir="rtl">
              {DARS_SCIENCES.map(sci => (
                <article
                  key={sci.id}
                  className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--hairline)]">
                    <h3 className="text-base font-bold text-[var(--ink)] font-urdu">{sci.nameUr}</h3>
                    <span className="font-uthmani text-base text-[var(--accent)]">
                      {sci.nameAr}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--ink)] leading-loose font-urdu">
                    {sci.definitionUr}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed font-urdu">
                    <strong className="text-[var(--accent)]">{inner.darsInner.keyMatnsLabel}</strong>
                    {sci.keyBooksUr}
                  </p>
                  <p className="text-xs text-[var(--emerald-ink)] leading-relaxed font-urdu">
                    <strong>{inner.darsInner.benefitLabel}</strong>
                    {sci.benefitUr}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: OFFLINE MANAGER & MULTI-SHURUH SEARCH */}
      {tab === 'offline' && (
        <DarsOfflineManager
          uiLang={uiLang}
          onOpenPackInReader={pId => {
            setSelectedPackId(pId);
            setTab('shuruh-reader');
          }}
          onUpdated={refreshStats}
          onClose={() => setTab('shuruh-reader')}
        />
      )}
    </div>
  );
};
