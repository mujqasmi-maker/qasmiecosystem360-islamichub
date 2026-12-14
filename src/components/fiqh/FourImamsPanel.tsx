import React, { useState } from 'react';
import { BookOpen, Scale } from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale } from '../../data/innerPortalLocales';

export interface ImamPosition {
  imamKey: 'hanafi' | 'shafii' | 'maliki' | 'hanbali';
  imamNameUr: string;
  eraUr: string;
  rulingUr: string;
  reasoningUr: string;
  citationUr: string;
}

export interface ComparativeFiqhIssue {
  id: string;
  questionTitleUr: string;
  summaryUr: string;
  primaryEvidenceUr: string;
  positions: ImamPosition[];
  practicalConclusionUr: string;
}

interface FourImamsPanelProps {
  issue: ComparativeFiqhIssue;
  uiLang?: UiLang;
}

export const FourImamsPanel: React.FC<FourImamsPanelProps> = ({ issue, uiLang = 'en' }) => {
  const inner = getInnerLocale(uiLang);
  const [selectedImam, setSelectedImam] = useState<'all' | ImamPosition['imamKey']>('all');

  const visiblePositions =
    selectedImam === 'all'
      ? issue.positions
      : issue.positions.filter(p => p.imamKey === selectedImam);

  return (
    <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--hairline)]">
        <div className="space-y-1 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent)]">
            <Scale className="w-4 h-4" />
            <span>{inner.fourImams.badge}</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-[var(--ink)] font-urdu" dir="rtl">
            {issue.questionTitleUr}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed font-urdu" dir="rtl">
            {issue.summaryUr}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-1 no-print">
          <button
            type="button"
            onClick={() => setSelectedImam('all')}
            className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap ${
              selectedImam === 'all'
                ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            {inner.fourImams.allImams}
          </button>
          {issue.positions.map(pos => (
            <button
              key={pos.imamKey}
              type="button"
              onClick={() => setSelectedImam(prev => (prev === pos.imamKey ? 'all' : pos.imamKey))}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap font-urdu ${
                selectedImam === pos.imamKey
                  ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {pos.imamNameUr.replace('امام ', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Quran/Hadith Evidence */}
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] px-4 py-3 text-xs sm:text-sm text-[var(--ink)] leading-loose font-urdu" dir="rtl">
        <strong className="text-[var(--emerald-ink)]">{inner.fourImams.primaryEvidence}</strong>
        {issue.primaryEvidenceUr}
      </div>

      {/* 4 Imams Grid */}
      <div className={`grid gap-3.5 ${selectedImam === 'all' ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
        {visiblePositions.map(pos => (
          <div
            key={pos.imamKey}
            dir="rtl"
            className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-4 flex flex-col justify-between gap-3"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--hairline)]">
                <h4 className="text-sm sm:text-base font-bold text-[var(--accent)] font-urdu">
                  {pos.imamNameUr}
                </h4>
                <span className="text-[11px] font-num text-[var(--ink-muted)]">{pos.eraUr}</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-[var(--ink)] leading-relaxed font-urdu">
                {inner.fourImams.rulingLabel}{pos.rulingUr}
              </p>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-loose font-urdu">
                {pos.reasoningUr}
              </p>
            </div>
            <div className="pt-2 border-t border-[var(--hairline)] flex items-start gap-1.5 text-[11px] text-[var(--emerald-ink)] font-urdu">
              <BookOpen className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{inner.fourImams.referenceLabel}{pos.citationUr}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Practical Summary */}
      <div className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-3 text-xs sm:text-sm text-[var(--ink)] leading-loose font-urdu" dir="rtl">
        <strong className="text-[var(--accent)]">{inner.fourImams.practicalSummary}</strong>
        {issue.practicalConclusionUr}
      </div>
    </div>
  );
};

