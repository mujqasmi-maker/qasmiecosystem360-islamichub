import React from 'react';
import { Type, X } from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import {
  QURAN_ARABIC_FONTS,
  QuranArabicFontId,
  URDU_READING_FONTS,
  UrduReadingFontId,
  getQuranFontPreset,
  getUrduFontPreset,
} from '../../data/fontPresets';
import { getInnerLocale, resolveInnerLangBucket } from '../../data/innerPortalLocales';

interface FontStudioPanelProps {
  uiLang: UiLang;
  quranFontId: QuranArabicFontId;
  urduFontId: UrduReadingFontId;
  onQuranFontChange: (id: QuranArabicFontId) => void;
  onUrduFontChange: (id: UrduReadingFontId) => void;
  onClose?: () => void;
  compact?: boolean;
}

export const FontStudioControls: React.FC<FontStudioPanelProps> = ({
  uiLang,
  quranFontId,
  urduFontId,
  onQuranFontChange,
  onUrduFontChange,
  onClose,
  compact = false,
}) => {
  const bucket = resolveInnerLangBucket(uiLang);
  const inner = getInnerLocale(uiLang);
  const fs = inner.fontStudio;

  const getFontLabel = (item: { labelEn: string; labelUr: string; labelAr: string }) => {
    if (bucket === 'ur') return item.labelUr;
    if (bucket === 'ar') return item.labelAr;
    return item.labelEn;
  };

  const activeArabic = getQuranFontPreset(quranFontId);
  const activeUrdu = getUrduFontPreset(urduFontId);

  return (
    <div className={compact ? 'space-y-3' : 'space-y-4'}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs sm:text-sm font-bold text-[var(--accent)] flex items-center gap-1.5">
            <Type className="w-4 h-4" />
            <span>{fs.title}</span>
          </p>
          {!compact && (
            <p className="text-[11px] sm:text-xs text-[var(--ink-muted)] mt-0.5">
              {fs.subtitle}
            </p>
          )}
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink)]"
            aria-label={fs.done}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Arabic Script Picker */}
      <div className="space-y-1.5">
        <label className="block text-[11px] font-bold text-[var(--emerald-ink)]">
          {fs.arabicLabel}
        </label>
        <select
          value={quranFontId}
          onChange={e => onQuranFontChange(e.target.value as QuranArabicFontId)}
          className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-2.5 py-2 outline-none focus:border-[var(--accent)] cursor-pointer"
        >
          {QURAN_ARABIC_FONTS.map(f => (
            <option key={f.id} value={f.id}>
              {getFontLabel(f)}
            </option>
          ))}
        </select>
        {!compact && (
          <p
            dir="rtl"
            className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)]/70 px-3 py-2 text-lg text-center text-[var(--mushaf-text)] font-uthmani"
          >
            {activeArabic.sample}
          </p>
        )}
      </div>

      {/* Urdu Reading & Browser App Font Picker */}
      <div className="space-y-1.5">
        <label className="block text-[11px] font-bold text-[var(--emerald-ink)]">
          {fs.urduLabel}
        </label>
        <select
          value={urduFontId}
          onChange={e => onUrduFontChange(e.target.value as UrduReadingFontId)}
          className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-2.5 py-2 outline-none focus:border-[var(--accent)] cursor-pointer"
        >
          {URDU_READING_FONTS.map(f => (
            <option key={f.id} value={f.id}>
              {getFontLabel(f)}
            </option>
          ))}
        </select>
        {!compact && (
          <p
            dir="rtl"
            className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)]/70 px-3 py-2 text-xs sm:text-sm text-center text-[var(--ink)] font-urdu"
          >
            {activeUrdu.sample}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={() => {
            onQuranFontChange('auto');
            onUrduFontChange('noto-nastaliq');
          }}
          className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] text-[11px] font-bold text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          {fs.resetDefault}
        </button>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold hover:opacity-90"
          >
            {fs.done}
          </button>
        )}
      </div>
    </div>
  );
};
