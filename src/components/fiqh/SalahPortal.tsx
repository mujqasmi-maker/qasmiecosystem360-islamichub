import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  Droplets,
  ExternalLink,
  Printer,
  Scale,
  Search,
  Sparkles,
} from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale } from '../../data/innerPortalLocales';
import { getPortalLocale } from '../../data/portalLocales';
import {
  SALAH_COMMON_MISTAKES,
  SALAH_DUAS,
  SALAH_FOUR_IMAMS_ISSUES,
  SALAH_GHUSL_GUIDE,
  SALAH_KHUF_TAYAMMUM,
  SALAH_PILLARS_GUIDE,
  SALAH_TAHARAH_BLOCKS,
  SALAH_WUDU_RULES,
} from '../../data/salahData';
import { DetailBlockList, DuaCardsGrid } from './FiqhSharedBlocks';
import { FourImamsPanel } from './FourImamsPanel';
import { PrayerTimesWidget } from './PrayerTimesWidget';

type SalahTab =
  | 'all'
  | 'times'
  | 'taharah-wudu'
  | 'ghusl-tayammum'
  | 'salah-arkan'
  | 'imams'
  | 'duas-mistakes';

interface SalahPortalProps {
  uiLang?: UiLang;
}

export const SalahPortal: React.FC<SalahPortalProps> = ({ uiLang = 'en' }) => {
  const loc = getPortalLocale(uiLang);
  const inner = getInnerLocale(uiLang);
  const [activeTab, setActiveTab] = useState<SalahTab>('all');
  const [wuduSubTab, setWuduSubTab] = useState<'fard' | 'sunnah' | 'nawaqidh' | null>('fard');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const filteredIssues = useMemo(() => {
    if (!q) return SALAH_FOUR_IMAMS_ISSUES;
    return SALAH_FOUR_IMAMS_ISSUES.filter(
      issue =>
        issue.questionTitleUr.toLowerCase().includes(q) ||
        issue.summaryUr.toLowerCase().includes(q) ||
        issue.positions.some(
          p => p.rulingUr.toLowerCase().includes(q) || p.reasoningUr.toLowerCase().includes(q)
        )
    );
  }, [q]);

  const showSection = (tab: SalahTab) => activeTab === 'all' || activeTab === tab;

  const tabs: { id: SalahTab; label: string }[] = [
    { id: 'all', label: loc.salah.tabAll },
    { id: 'times', label: loc.salah.tabTimes },
    { id: 'taharah-wudu', label: loc.salah.tabTaharah },
    { id: 'ghusl-tayammum', label: loc.salah.tabGhusl },
    { id: 'salah-arkan', label: loc.salah.tabArkan },
    { id: 'imams', label: loc.salah.tabImams },
    { id: 'duas-mistakes', label: loc.salah.tabDuas },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[var(--hairline)]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] flex-wrap">
            <span>{loc.salah.kicker}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-[var(--accent)] font-uthmani">
            {loc.salah.title}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {loc.salah.subtitle}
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

      {/* Section Navigation + Filter */}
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
            placeholder={loc.salah.searchPlaceholder}
            className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] pe-8 ps-3 py-2 outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>

      {/* 1. Prayer Times */}
      {showSection('times') && !q && (
        <section className="space-y-3">
          <PrayerTimesWidget highlightMode="salah" uiLang={uiLang} />
        </section>
      )}

      {/* 2. Taharah, Wudu & Masah */}
      {showSection('taharah-wudu') && !q && (
        <section className="space-y-5">
          <div className="flex items-center gap-2 text-lg font-bold text-[var(--ink)]">
            <Droplets className="w-5 h-5 text-[var(--accent)]" />
            <h2>{inner.fiqhInner.salahTaharahH2}</h2>
          </div>

          <DetailBlockList blocks={SALAH_TAHARAH_BLOCKS} uiLang={uiLang} />

          {/* Interactive Wudu Box */}
          <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--hairline)]">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--accent)]">
                  {inner.fiqhInner.salahWuduBoxTitle}
                </h3>
                <p className="text-xs text-[var(--ink-muted)]">
                  {inner.fiqhInner.salahWuduBoxSub}
                </p>
              </div>
              <div className="flex items-center gap-1 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-1 no-print">
                <button
                  type="button"
                  onClick={() => setWuduSubTab(prev => (prev === 'fard' ? null : 'fard'))}
                  className={`px-3 py-1.5 text-xs rounded-md ${
                    wuduSubTab === 'fard'
                      ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {inner.fiqhInner.wuduFard}
                </button>
                <button
                  type="button"
                  onClick={() => setWuduSubTab(prev => (prev === 'sunnah' ? null : 'sunnah'))}
                  className={`px-3 py-1.5 text-xs rounded-md ${
                    wuduSubTab === 'sunnah'
                      ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {inner.fiqhInner.wuduSunnah}
                </button>
                <button
                  type="button"
                  onClick={() => setWuduSubTab(prev => (prev === 'nawaqidh' ? null : 'nawaqidh'))}
                  className={`px-3 py-1.5 text-xs rounded-md ${
                    wuduSubTab === 'nawaqidh'
                      ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {inner.fiqhInner.wuduNawaqidh}
                </button>
              </div>
            </div>

            {wuduSubTab && (
              <ul dir="rtl" className="space-y-2.5 text-xs sm:text-sm text-[var(--ink)] leading-loose list-disc pr-5 font-urdu">
                {SALAH_WUDU_RULES[wuduSubTab].map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
          </div>

          <DetailBlockList blocks={SALAH_KHUF_TAYAMMUM.slice(0, 2)} uiLang={uiLang} />
        </section>
      )}

      {/* 3. Ghusl & Tayammum */}
      {showSection('ghusl-tayammum') && !q && (
        <section className="space-y-5">
          <div className="flex items-center gap-2 text-lg font-bold text-[var(--ink)]">
            <BookOpenCheck className="w-5 h-5 text-[var(--accent)]" />
            <h2>{inner.fiqhInner.salahGhuslH2}</h2>
          </div>
          <DetailBlockList blocks={[...SALAH_GHUSL_GUIDE, SALAH_KHUF_TAYAMMUM[2]]} uiLang={uiLang} />
        </section>
      )}

      {/* 4. Conditions & Pillars of Salah */}
      {showSection('salah-arkan') && !q && (
        <section className="space-y-5">
          <div className="flex items-center gap-2 text-lg font-bold text-[var(--ink)]">
            <Sparkles className="w-5 h-5 text-[var(--accent)]" />
            <h2>{inner.fiqhInner.salahArkanH2}</h2>
          </div>
          <DetailBlockList blocks={SALAH_PILLARS_GUIDE} uiLang={uiLang} />
        </section>
      )}

      {/* 5. Four Imams Comparative Fiqh (Zero Coming Soon) */}
      {(showSection('imams') || Boolean(q)) && (
        <section className="space-y-5">
          <div className="flex items-center gap-2 text-lg font-bold text-[var(--ink)]">
            <Scale className="w-5 h-5 text-[var(--accent)]" />
            <h2>{inner.fiqhInner.salahImamsH2}</h2>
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

      {/* 6. Common Mistakes & Masnoon Duas */}
      {showSection('duas-mistakes') && !q && (
        <section className="space-y-5">
          <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-base sm:text-lg font-bold text-[var(--accent)]">
              <AlertTriangle className="w-5 h-5" />
              <h2>{inner.fiqhInner.salahMistakesH2}</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-3" dir="rtl">
              {SALAH_COMMON_MISTAKES.map((m, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-4 space-y-1.5"
                >
                  <p className="text-xs sm:text-sm font-bold text-amber-400 font-urdu">
                    {inner.fiqhInner.mistakePrefix}{m.mistakeUr}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--ink)] leading-loose font-urdu">
                    <strong className="text-[var(--emerald-ink)]">{inner.fiqhInner.correctionPrefix}</strong>
                    {m.correctionUr}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[var(--ink)]">
              {inner.fiqhInner.salahDuasH2}
            </h2>
            <DuaCardsGrid duas={SALAH_DUAS} uiLang={uiLang} />
          </div>
        </section>
      )}

      {/* Concise Bangla Fiqh Companion Strip */}
      {(uiLang === 'bn' || uiLang === 'en' || uiLang === 'ur') && (
      <section className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="space-y-1 max-w-2xl" dir="ltr">
          <p className="font-bangla text-xs sm:text-sm font-bold text-[var(--accent)]">
            বাংলা ফিকহ ও মাসআলা সহায়িকা (পবিত্রতা, ওযু ও নামায)
          </p>
          <p className="font-bangla text-xs text-[var(--ink-muted)] leading-relaxed">
            ওযুর ৪ ফরয (মুখ ধোয়া, কনুইসহ হাত, মাথার চার ভাগের এক ভাগ মসেহ, টাখনুসহ পা ধোয়া), নামাযের ১৩ ফরয (আহকাম ও আরকান) এবং বাংলা ও হানাফী ফিকহ কিতাবসমূহের বিস্তারিত রেফারেন্স:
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
            href="https://archive.org/details/Fiqh-byAzharmea"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bangla px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[var(--emerald-ink)]" />
            <span>ফিকহ কিতাব সংকলন (বাংলা)</span>
          </a>
        </div>
      </section>
      )}
    </div>
  );
};
