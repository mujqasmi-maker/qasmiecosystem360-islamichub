import React, { useEffect, useState } from 'react';
import { Calculator, Coins, Printer, Scale } from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale } from '../../data/innerPortalLocales';
import { getPortalLocale } from '../../data/portalLocales';
import { MirathCalculator } from './MirathCalculator';
import { ZakatUshrCalculator } from './ZakatUshrCalculator';

interface CalculatorsPortalProps {
  uiLang?: UiLang;
}

export const CalculatorsPortal: React.FC<CalculatorsPortalProps> = ({ uiLang = 'en' }) => {
  const loc = getPortalLocale(uiLang);
  const inner = getInnerLocale(uiLang);
  const [activeTab, setActiveTab] = useState<'mirath' | 'zakat'>('mirath');
  const [lang, setLang] = useState<'ur' | 'bn'>(uiLang === 'bn' ? 'bn' : 'ur');

  useEffect(() => {
    if (uiLang === 'bn') setLang('bn');
    else if (uiLang === 'ur' || uiLang === 'pa' || uiLang === 'sd') setLang('ur');
  }, [uiLang]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[var(--hairline)]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] flex-wrap">
            <span>{loc.calculators.kicker}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-[var(--accent)] font-uthmani">
            {loc.calculators.title}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {loc.calculators.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          {/* Urdu / Bangla Engine Language Toggle */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--surface)] border border-[var(--hairline)]">
            <button
              type="button"
              onClick={() => setLang('ur')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors font-urdu ${
                lang === 'ur'
                  ? 'bg-[var(--accent)] text-[#0A0F1D]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              اردو
            </button>
            <button
              type="button"
              onClick={() => setLang('bn')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors font-bangla ${
                lang === 'bn'
                  ? 'bg-[var(--accent)] text-[#0A0F1D]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              বাংলা
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4 text-[var(--accent)]" />
            <span>{loc.common.printPdf}</span>
          </button>
        </div>
      </div>

      {/* Portal Tool Switcher */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-2 no-print">
        <button
          type="button"
          onClick={() => setActiveTab('mirath')}
          className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'mirath'
              ? 'bg-[var(--accent)] text-[#0A0F1D]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)]'
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>{loc.calculators.tabMirath}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('zakat')}
          className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'zakat'
              ? 'bg-[var(--accent)] text-[#0A0F1D]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)]'
          }`}
        >
          <Coins className="w-4 h-4" />
          <span>{loc.calculators.tabZakat}</span>
        </button>
      </div>

      {/* Main Content */}
      <div className={lang === 'bn' ? 'font-bangla' : 'font-urdu'}>
        {activeTab === 'mirath' ? (
          <MirathCalculator lang={lang} />
        ) : (
          <ZakatUshrCalculator lang={lang} />
        )}
      </div>

      {/* Scholarly Verification Notice */}
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 flex items-start gap-2.5 text-xs text-[var(--ink-muted)] leading-relaxed">
        <Calculator className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
        <div>
          <strong className="text-[var(--ink)]">
            {inner.calcInner.cautionTitle}
          </strong>
          {inner.calcInner.cautionBody}
        </div>
      </div>
    </div>
  );
};

