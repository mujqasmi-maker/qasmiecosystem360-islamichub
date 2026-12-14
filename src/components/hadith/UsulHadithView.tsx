import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, GraduationCap, Library, ScrollText } from 'lucide-react';
import { USUL_HADITH_CHAPTERS } from '../../data/hadithBooksMeta';
import {
  USUL_HADITH_BOOKS,
  USUL_HADITH_TREATISE_SECTIONS,
} from '../../data/usulHadithTreatiseData';
import { ScholarlyBooksLibrary, TreatiseReaderPanel } from '../shared/ScholarlyLibraryView';

type UsulSubTab = 'treatise' | 'terms' | 'books';

export const UsulHadithView: React.FC = () => {
  const [subTab, setSubTab] = useState<UsulSubTab>('treatise');
  const [activeChapterId, setActiveChapterId] = useState<string | null>(USUL_HADITH_CHAPTERS[0].id);
  const [expandedTerm, setExpandedTerm] = useState<Record<string, boolean>>({});

  const chapter = activeChapterId
    ? USUL_HADITH_CHAPTERS.find(c => c.id === activeChapterId) || null
    : null;

  return (
    <div className="space-y-6">
      {/* Sub-Tabs for Treatise, Terminology Glossary & Multilingual Books */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[var(--surface)] border border-[var(--hairline)] no-print">
        <button
          type="button"
          onClick={() => setSubTab('treatise')}
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            subTab === 'treatise'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <ScrollText className="w-4 h-4" />
          <span>مقالہ: اصولِ حدیث، طبقاتِ حدیث و محدثین و روات</span>
        </button>

        <button
          type="button"
          onClick={() => setSubTab(prev => (prev === 'terms' ? 'treatise' : 'terms'))}
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            subTab === 'terms'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>مصطلح الحدیث کے 4 درسی ابواب</span>
        </button>

        <button
          type="button"
          onClick={() => setSubTab(prev => (prev === 'books' ? 'treatise' : 'books'))}
          className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
            subTab === 'books'
              ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <Library className="w-4 h-4" />
          <span>کثیر اللسانی کتب (آن لائن و آف لائن)</span>
        </button>
      </div>

      {/* SUB-TAB 1: COMPREHENSIVE TREATISE ON USUL, TABAQAT AL-HADITH, MUHADDITHIN & RUWAT */}
      {subTab === 'treatise' && (
        <TreatiseReaderPanel
          kickerUr="مقالہ علمی · اصولِ حدیث، تدوینِ سنت، طبقات اور اسماء الرجال"
          titleUr="اصولِ حدیث، حدیث کے طبقات، محدثین کے طبقات اور طبقاتِ رواتِ حدیث (جامع مقالہ)"
          titleBn="উসূলে হাদীস, হাদীস গ্রন্থের তাবাকাত, মুহাদ্দিসীনে কিরামের যুগবিভাগ এবং রাবীদের ১২ স্তর"
          subtitleUr="حجۃ اللہ البالغہ، مقدمہ ابن الصلاح، نخبۃ الفکر، تقریب التہذیب اور قواعد فی علوم الحدیث کی روشنی میں تدوینِ سنت، پانچ طبقاتِ حدیث، سات طبقاتِ محدثین، بارہ طبقاتِ روات، جرح و تعدیل اور طرقِ تحمل کا مستند تحقیقی جائزہ۔"
          sections={USUL_HADITH_TREATISE_SECTIONS}
        />
      )}

      {/* SUB-TAB 2: ORIGINAL 4-CHAPTER TERMINOLOGY GLOSSARY */}
      {subTab === 'terms' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-2">
            <div className="flex items-center gap-2 text-xs text-[var(--emerald-ink)] font-bold">
              <BookOpen className="w-4 h-4" />
              <span>علمِ مصطلح الحدیث و اصولِ اسناد</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--accent)]">
              علمِ اصولِ حدیث — اصطلاحات و تعریفات کے چار ابواب
            </h2>
            <p className="text-sm text-[var(--ink-muted)] leading-loose max-w-3xl">
              حدیثِ نبوی ﷺ کی صحت، ضعف، اسناد کے اتصال و انقطاع اور محدثین کرام کے منہجِ تنقید کو سمجھنے کے لیے چار ابواب پر مشتمل مستند علمی نصاب۔
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {USUL_HADITH_CHAPTERS.map(ch => {
              const isActive = ch.id === activeChapterId;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChapterId(prev => (prev === ch.id ? null : ch.id))}
                  className={`text-right rounded-xl border p-4 transition-colors ${
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--hairline)] bg-[var(--surface)] hover:border-[var(--accent)]/60'
                  }`}
                >
                  <span className="font-num text-xs font-bold text-[var(--accent)]">
                    باب {ch.number}
                  </span>
                  <h3 className="text-sm font-bold text-[var(--ink)] mt-1 leading-snug">
                    {ch.titleUr}
                  </h3>
                </button>
              );
            })}
          </div>

          {chapter && (
            <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-5">
              <div className="pb-4 border-b border-[var(--hairline)] space-y-1">
                <span className="font-num text-xs text-[var(--accent)] font-bold">
                  باب {chapter.number}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--ink)]">{chapter.titleUr}</h3>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)]">{chapter.subtitleUr}</p>
              </div>

              <div className="space-y-4">
                {chapter.terms.map((t, idx) => {
                  const k = `${chapter.id}:${idx}`;
                  const isOpen = expandedTerm[k] ?? true;
                  return (
                    <div
                      key={k}
                      className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-5 space-y-3"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedTerm(prev => ({ ...prev, [k]: !isOpen }))}
                        className="w-full flex items-center justify-between gap-3 text-right"
                      >
                        <div className="space-y-0.5">
                          <p className="font-uthmani text-lg font-bold text-[var(--accent)]">
                            {t.termAr}
                          </p>
                          <h4 className="text-sm sm:text-base font-bold text-[var(--ink)]">
                            {t.termUr}
                          </h4>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[var(--ink-muted)] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[var(--ink-muted)] shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="pt-2 border-t border-[var(--hairline)] space-y-2.5 text-sm leading-loose">
                          <p className="text-[var(--ink)]">{t.definitionUr}</p>
                          <p className="text-xs sm:text-sm text-[var(--emerald-ink)]">
                            <strong>مثال / اصولی ضابطہ: </strong>
                            {t.exampleOrRuleUr}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="pt-3 border-t border-[var(--hairline)] text-xs text-[var(--ink-muted)] leading-relaxed">
                {chapter.referenceNoteUr}
              </p>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: MULTILINGUAL BOOKS SHELF (ONLINE + OFFLINE) */}
      {subTab === 'books' && (
        <ScholarlyBooksLibrary
          headingUr="اصولِ حدیث، طبقات اور اسماء الرجال کی کتب (عربی، اردو، বাংলা، English)"
          subheadingUr="منظومۂ بیقونیہ، نخبۃ الفکر، قواعد فی علوم الحدیث، بنگلہ و انگریزی اصولِ حدیث کی کتب کا براہِ راست مطالعہ اور ایک کلک آف لائن محفوظگی۔"
          books={USUL_HADITH_BOOKS}
        />
      )}
    </div>
  );
};
