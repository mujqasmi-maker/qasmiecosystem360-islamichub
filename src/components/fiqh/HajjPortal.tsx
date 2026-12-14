import React, { useMemo, useState } from 'react';
import { CalendarDays, Compass, ExternalLink, Printer, Scale, Search } from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale } from '../../data/innerPortalLocales';
import { getPortalLocale } from '../../data/portalLocales';
import {
  HAJJ_DUAS,
  HAJJ_FOUR_IMAMS_ISSUES,
  HAJJ_IHRAM_AND_PROHIBITIONS,
  HAJJ_MANASIK_TIMELINE,
  HAJJ_OBLIGATION_AND_TYPES,
  UMRAH_AND_ZIYARAH,
} from '../../data/hajjData';
import { DetailBlockList, DuaCardsGrid } from './FiqhSharedBlocks';
import { FourImamsPanel } from './FourImamsPanel';

type HajjTab = 'all' | 'types-ihram' | 'manasik' | 'umrah-ziyarah' | 'imams' | 'duas';

interface HajjPortalProps {
  uiLang?: UiLang;
}

export const HajjPortal: React.FC<HajjPortalProps> = ({ uiLang = 'en' }) => {
  const loc = getPortalLocale(uiLang);
  const inner = getInnerLocale(uiLang);
  const [activeTab, setActiveTab] = useState<HajjTab>('all');
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const filteredIssues = useMemo(() => {
    if (!q) return HAJJ_FOUR_IMAMS_ISSUES;
    return HAJJ_FOUR_IMAMS_ISSUES.filter(
      issue =>
        issue.questionTitleUr.toLowerCase().includes(q) ||
        issue.summaryUr.toLowerCase().includes(q) ||
        issue.positions.some(
          p => p.rulingUr.toLowerCase().includes(q) || p.reasoningUr.toLowerCase().includes(q)
        )
    );
  }, [q]);

  const showSection = (tab: HajjTab) => activeTab === 'all' || activeTab === tab;

  const tabs: { id: HajjTab; label: string }[] = [
    { id: 'all', label: loc.hajj.tabAll },
    { id: 'types-ihram', label: loc.hajj.tabIhram },
    { id: 'manasik', label: loc.hajj.tabManasik },
    { id: 'umrah-ziyarah', label: loc.hajj.tabUmrah },
    { id: 'imams', label: loc.hajj.tabImams },
    { id: 'duas', label: loc.hajj.tabDuas },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[var(--hairline)]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] flex-wrap">
            <span>{loc.hajj.kicker}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-[var(--accent)] font-uthmani">
            {loc.hajj.title}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {loc.hajj.subtitle}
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
            placeholder={loc.hajj.searchPlaceholder}
            className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] pe-8 ps-3 py-2 outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>

      {/* 1. Types & Ihram */}
      {showSection('types-ihram') && !q && (
        <section className="space-y-5">
          <div className="flex items-center gap-2 text-lg font-bold text-[var(--ink)]">
            <Compass className="w-5 h-5 text-[var(--accent)]" />
            <h2>{inner.fiqhInner.hajjTypesIhramH2}</h2>
          </div>
          <DetailBlockList blocks={[...HAJJ_OBLIGATION_AND_TYPES, ...HAJJ_IHRAM_AND_PROHIBITIONS]} uiLang={uiLang} />
        </section>
      )}

      {/* 2. Manasik Timeline */}
      {showSection('manasik') && !q && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-bold text-[var(--ink)]">
            <CalendarDays className="w-5 h-5 text-[var(--accent)]" />
            <h2>{inner.fiqhInner.hajjManasikH2}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4" dir="rtl">
            {HAJJ_MANASIK_TIMELINE.map((stage, idx) => (
              <article
                key={idx}
                className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-3"
              >
                <div className="pb-2 border-b border-[var(--hairline)]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[var(--emerald-ink)] font-urdu">{stage.dayUr}</span>
                    <span className="font-num text-[var(--ink-muted)]">{stage.dateUr}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[var(--accent)] mt-1 font-urdu">
                    {stage.titleUr}
                  </h3>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink)] leading-loose list-disc pr-5 font-urdu">
                  {stage.stepsUr.map((step, si) => (
                    <li key={si}>{step}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 3. Umrah & Madinah Ziyarah */}
      {showSection('umrah-ziyarah') && !q && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-[var(--ink)]">
            {inner.fiqhInner.hajjUmrahH2}
          </h2>
          <DetailBlockList blocks={UMRAH_AND_ZIYARAH} uiLang={uiLang} />
        </section>
      )}

      {/* 4. Four Imams Comparative Issues */}
      {(showSection('imams') || Boolean(q)) && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-bold text-[var(--ink)]">
            <Scale className="w-5 h-5 text-[var(--accent)]" />
            <h2>{inner.fiqhInner.hajjImamsH2}</h2>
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

      {/* 5. Duas & Talbiyah */}
      {showSection('duas') && !q && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[var(--ink)]">
            {inner.fiqhInner.hajjDuasH2}
          </h2>
          <DuaCardsGrid duas={HAJJ_DUAS} uiLang={uiLang} />
        </section>
      )}

      {/* Concise Bangla Hajj & Umrah Companion Strip */}
      {(uiLang === 'bn' || uiLang === 'en' || uiLang === 'ur') && (
      <section className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="space-y-1 max-w-2xl" dir="ltr">
          <p className="font-bangla text-xs sm:text-sm font-bold text-[var(--accent)]">
            বাংলা হজ্জ, উমরাহ ও যিয়ারত মাসআলা সহায়িকা
          </p>
          <p className="font-bangla text-xs text-[var(--ink-muted)] leading-relaxed">
            হজ্জের ৩ ফরয (ইহরাম, আরাফায় অবস্থান, তাওয়াফে যিয়ারত), ইফরাদ-কিরান-তামাত্তু হজ্জের নিয়ম এবং মদীনা মুনাওয়ারার আদব বাংলায় অধ্যয়নের জন্য নির্ভরযোগ্য ফিকহ গ্রন্থ:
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
            <span>বেহেশতী জেওর (বাংলা)</span>
          </a>
          <a
            href="https://archive.org/details/HedayaBangla"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bangla px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[var(--emerald-ink)]" />
            <span>আল-হিদায়া বাংলা (কিতাবুল হজ্জ)</span>
          </a>
        </div>
      </section>
      )}
    </div>
  );
};
