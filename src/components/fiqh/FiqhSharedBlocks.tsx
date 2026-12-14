import React, { useState } from 'react';
import { BookOpen, Check, Copy } from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale } from '../../data/innerPortalLocales';
import { DuaCardItem, FiqhDetailBlock } from '../../data/salahData';

export const DetailBlockList: React.FC<{ blocks: FiqhDetailBlock[]; uiLang?: UiLang }> = ({
  blocks,
}) => {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => (
        <article
          key={i}
          dir="rtl"
          className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--hairline)]">
            <h3 className="text-base sm:text-lg font-bold text-[var(--accent)] font-urdu">
              {block.titleUr}
            </h3>
            {block.badgeUr && (
              <span className="text-xs font-bold text-[var(--emerald-ink)] font-urdu">
                {block.badgeUr}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[var(--ink)] leading-loose font-urdu">
            {block.descriptionUr}
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink)] leading-loose list-disc pr-5 font-urdu">
            {block.bullets.map((b, bi) => (
              <li key={bi}>{b}</li>
            ))}
          </ul>
          {block.evidenceUr && (
            <div className="pt-2 border-t border-[var(--hairline)] flex items-start gap-1.5 text-xs text-[var(--emerald-ink)] font-urdu">
              <BookOpen className="w-3.5 h-3.5 shrink-0 mt-1" />
              <span>{block.evidenceUr}</span>
            </div>
          )}
        </article>
      ))}
    </div>
  );
};

export const DuaCardsGrid: React.FC<{ duas: DuaCardItem[]; uiLang?: UiLang }> = ({
  duas,
  uiLang = 'en',
}) => {
  const inner = getInnerLocale(uiLang);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = async (idx: number, dua: DuaCardItem) => {
    const text = `${dua.titleUr}\n\n${dua.arabic}\n\nترجمہ: ${dua.translationUr}\n(${dua.referenceUr})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {duas.map((d, idx) => (
        <article
          key={idx}
          dir="rtl"
          className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-3"
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2 pb-2 border-b border-[var(--hairline)]">
              <div>
                <span className="text-[11px] font-bold text-[var(--emerald-ink)] font-urdu">
                  {d.occasionUr}
                </span>
                <h4 className="text-sm sm:text-base font-bold text-[var(--ink)] mt-0.5 font-urdu">
                  {d.titleUr}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(idx, d)}
                className="px-2.5 py-1 rounded-md border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1 shrink-0 no-print"
              >
                {copiedIdx === idx ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--emerald-ink)]" />
                    <span>{inner.fiqhInner.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{inner.fiqhInner.copyBtn}</span>
                  </>
                )}
              </button>
            </div>

            <p className="font-uthmani text-xl sm:text-2xl leading-[2.1] text-[var(--mushaf-text)] text-right">
              {d.arabic}
            </p>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-loose pt-2 border-t border-[var(--hairline)] font-urdu">
              {d.translationUr}
            </p>
          </div>
          <p className="text-[11px] text-[var(--accent)] font-medium font-urdu">{d.referenceUr}</p>
        </article>
      ))}
    </div>
  );
};

