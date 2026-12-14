import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Moon,
  Printer,
  Scale,
  Search,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale } from '../../data/innerPortalLocales';
import { getPortalLocale } from '../../data/portalLocales';
import {
  FASTING_BREAKERS_AND_MEDICAL,
  FASTING_DUAS,
  FASTING_FOUR_IMAMS_ISSUES,
  FASTING_RUKHSAT_AND_ITIKAF,
  FASTING_SIGNIFICANCE_AND_TYPES,
} from '../../data/fastingData';
import { DetailBlockList, DuaCardsGrid } from './FiqhSharedBlocks';
import { FourImamsPanel } from './FourImamsPanel';
import { PrayerTimesWidget } from './PrayerTimesWidget';

type FastingTab = 'all' | 'types' | 'medical' | 'rukhsat-itikaf' | 'imams' | 'duas';

interface FastingPortalProps {
  uiLang?: UiLang;
}

export const FastingPortal: React.FC<FastingPortalProps> = ({ uiLang = 'en' }) => {
  const loc = getPortalLocale(uiLang);
  const inner = getInnerLocale(uiLang);
  const [activeTab, setActiveTab] = useState<FastingTab>('all');
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const filteredIssues = useMemo(() => {
    if (!q) return FASTING_FOUR_IMAMS_ISSUES;
    return FASTING_FOUR_IMAMS_ISSUES.filter(
      issue =>
        issue.questionTitleUr.toLowerCase().includes(q) ||
        issue.summaryUr.toLowerCase().includes(q) ||
        issue.positions.some(
          p => p.rulingUr.toLowerCase().includes(q) || p.reasoningUr.toLowerCase().includes(q)
        )
    );
  }, [q]);

  const filteredMedical = useMemo(() => {
    if (!q) return FASTING_BREAKERS_AND_MEDICAL.modernMedical;
    return FASTING_BREAKERS_AND_MEDICAL.modernMedical.filter(
      m =>
        m.itemUr.toLowerCase().includes(q) ||
        m.rulingUr.toLowerCase().includes(q) ||
        m.explanationUr.toLowerCase().includes(q)
    );
  }, [q]);

  const showSection = (tab: FastingTab) => activeTab === 'all' || activeTab === tab;

  const tabs: { id: FastingTab; label: string }[] = [
    { id: 'all', label: loc.fasting.tabAll },
    { id: 'types', label: loc.fasting.tabTypes },
    { id: 'medical', label: loc.fasting.tabMedical },
    { id: 'rukhsat-itikaf', label: loc.fasting.tabItikaf },
    { id: 'imams', label: loc.fasting.tabImams },
    { id: 'duas', label: loc.fasting.tabDuas },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[var(--hairline)]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] flex-wrap">
            <span>{loc.fasting.kicker}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-[var(--accent)] font-uthmani">
            {loc.fasting.title}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {loc.fasting.subtitle}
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

      {/* Navigation Tabs + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-2 no-print">
        <div className="flex flex-wrap items-center gap-1">
          {tabs.map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() =>
                setActiveTab(prev => (prev === t.id && t.id !== 'all' ? 'all' : t.id))
              }
              className={`px-3 py-1.5 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 ${
                activeTab === t.id
                  ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] absolute end-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              if (e.target.value.trim()) setActiveTab('all');
            }}
            placeholder={loc.fasting.searchPlaceholder}
            className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] pe-8 ps-3 py-2 outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>

      {/* Suhoor / Iftar Astronomical Clock */}
      {!q && activeTab === 'all' && <PrayerTimesWidget highlightMode="fasting" uiLang={uiLang} />}

      {/* 1. Significance & Types */}
      {showSection('types') && !q && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-bold text-[var(--ink)]">
            <Moon className="w-5 h-5 text-[var(--accent)]" />
            <h2>{inner.fiqhInner.fastingTypesH2}</h2>
          </div>
          <DetailBlockList blocks={FASTING_SIGNIFICANCE_AND_TYPES} uiLang={uiLang} />
        </section>
      )}

      {/* 2. Breakers vs Non-Breakers + Modern Medical Rulings */}
      {(showSection('medical') || Boolean(q)) && (
        <section className="space-y-5">
          {!q && (
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3">
                <div className="flex items-center gap-2 text-base font-bold text-amber-400">
                  <ShieldAlert className="w-5 h-5" />
                  <h3>{inner.fiqhInner.fastingBreakersH3}</h3>
                </div>
                <ul dir="rtl" className="space-y-2 text-xs sm:text-sm text-[var(--ink)] leading-loose list-disc pr-5 font-urdu">
                  {FASTING_BREAKERS_AND_MEDICAL.agreedBreakersUr.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3">
                <div className="flex items-center gap-2 text-base font-bold text-[var(--emerald-ink)]">
                  <CheckCircle2 className="w-5 h-5" />
                  <h3>{inner.fiqhInner.fastingNonBreakersH3}</h3>
                </div>
                <ul dir="rtl" className="space-y-2 text-xs sm:text-sm text-[var(--ink)] leading-loose list-disc pr-5 font-urdu">
                  {FASTING_BREAKERS_AND_MEDICAL.nonBreakersUr.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Modern Medical Rulings */}
          {filteredMedical.length > 0 && (
            <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-base sm:text-lg font-bold text-[var(--accent)]">
                <Stethoscope className="w-5 h-5" />
                <h2>{inner.fiqhInner.fastingMedicalH2}</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4" dir="rtl">
                {filteredMedical.map((m, idx) => (
                  <article
                    key={idx}
                    className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-4 space-y-2"
                  >
                    <h4 className="text-sm sm:text-base font-bold text-[var(--ink)] font-urdu">{m.itemUr}</h4>
                    <p className="text-xs font-bold text-[var(--emerald-ink)] font-urdu">{m.rulingUr}</p>
                    <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-loose font-urdu">
                      {m.explanationUr}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 3. Rukhsat, Fidyah, Suhoor/Iftar & Itikaf */}
      {showSection('rukhsat-itikaf') && !q && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-[var(--ink)]">
            {inner.fiqhInner.fastingRukhsatH2}
          </h2>
          <DetailBlockList blocks={FASTING_RUKHSAT_AND_ITIKAF} uiLang={uiLang} />
        </section>
      )}

      {/* 4. Four Imams Comparative Issues */}
      {(showSection('imams') || Boolean(q)) && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-bold text-[var(--ink)]">
            <Scale className="w-5 h-5 text-[var(--accent)]" />
            <h2>{inner.fiqhInner.fastingImamsH2}</h2>
          </div>

          {filteredIssues.length === 0 ? (
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--ink-muted)]">
              {inner.fiqhInner.salahNoMatch}
            </div>
          ) : (
            <div className="space-y-5">
              {filteredIssues.map(issue => (
                <FourImamsPanel key={issue.id} issue={issue} uiLang={uiLang} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* 5. Duas */}
      {showSection('duas') && !q && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[var(--ink)]">
            {inner.fiqhInner.fastingDuasH2}
          </h2>
          <DuaCardsGrid duas={FASTING_DUAS} uiLang={uiLang} />
        </section>
      )}

      {/* Concise Bangla Fiqh Companion Strip */}
      {(uiLang === 'bn' || uiLang === 'en' || uiLang === 'ur') && (
      <section className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="space-y-1 max-w-2xl" dir="ltr">
          <p className="font-bangla text-xs sm:text-sm font-bold text-[var(--accent)]">
            বাংলা রোযা ও ইতিকাফ মাসআলা সহায়িকা (সেহরি ও ইফতার — ঢাকা/কলকাতা সময়সহ)
          </p>
          <p className="font-bangla text-xs text-[var(--ink-muted)] leading-relaxed">
            উপরের ক্যালকুলেটর থেকে ঢাকা (বাংলাদেশ) বা কলকাতা (পশ্চিমবঙ্গ) নির্বাচন করে সেহরি ও ইফতারের সময় দেখুন। রোযা ভঙ্গের কারণ, ফিদইয়া ও ইতিকাফের বিস্তারিত মাসআলার জন্য বাংলা ফিকহ কিতাব দেখুন:
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2" dir="ltr">
          <a
            href="https://archive.org/details/BeheshtiZeworVol1"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bangla px-3 py-1.5 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)] hover:opacity-90 flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>বেহেশতী জেওর (বাংলা PDF)</span>
          </a>
          <a
            href="https://archive.org/details/HedayaBangla"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bangla px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[var(--emerald-ink)]" />
            <span>আল-হিদায়া বাংলা</span>
          </a>
        </div>
      </section>
      )}
    </div>
  );
};
