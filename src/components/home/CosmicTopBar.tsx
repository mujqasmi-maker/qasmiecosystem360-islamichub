import React, { useEffect, useMemo, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import {
  UiLang,
  getGregorianDateLabel,
  getHijriDateLabel,
  getLocalizedHomeStrings,
} from '../../data/ecosystemHomeData';

interface CosmicTopBarProps {
  uiLang: UiLang;
  suhoorTime: string;
  iftarTime: string;
}

function getLocalGmtLabel(date: Date): string {
  const offsetMin = -date.getTimezoneOffset();
  const sign = offsetMin >= 0 ? '+' : '-';
  const abs = Math.abs(offsetMin);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m === 0 ? `GMT${sign}${h}` : `GMT${sign}${h}:${String(m).padStart(2, '0')}`;
}

export const CosmicTopBar: React.FC<CosmicTopBarProps> = ({
  uiLang,
  suhoorTime,
  iftarTime,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [mobileShowHijri, setMobileShowHijri] = useState<boolean>(true);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const rot = setInterval(() => setMobileShowHijri(prev => !prev), 5000);
    return () => clearInterval(rot);
  }, []);

  const dayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
  const strings = useMemo(() => getLocalizedHomeStrings(uiLang), [uiLang]);
  const hijriStr = useMemo(() => getHijriDateLabel(now, uiLang), [dayKey, uiLang]);
  const gregorianStr = useMemo(() => getGregorianDateLabel(now, uiLang), [dayKey, uiLang]);
  const gmtStr = useMemo(() => getLocalGmtLabel(now), [dayKey]);

  const timeStr = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <div className="no-print">
      {/* DEVOTIONAL STRIP — compact 2-row grid on mobile (<640px), classic 3-card strip on sm+ */}
      <div className="devotional-strip relative z-20">
        <div
          dir="rtl"
          className="max-w-6xl mx-auto grid grid-cols-2 sm:flex sm:items-center sm:justify-center sm:flex-wrap gap-1.5 sm:gap-4 text-center"
        >
          <div className="islamic-card-box sm:flex-1 sm:min-w-[220px]">
            <p className="gold-grad text-[12px] sm:text-xl font-bold m-0 truncate">
              أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ
            </p>
          </div>
          <div className="islamic-card-box sm:flex-1 sm:min-w-[220px]">
            <p className="gold-grad text-[12px] sm:text-xl font-bold m-0 truncate">
              بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ
            </p>
          </div>
          <div className="islamic-card-box col-span-2 sm:flex-1 sm:min-w-[260px]">
            <p className="gold-grad text-[13px] sm:text-xl font-bold m-0">
              اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ
            </p>
          </div>
        </div>
      </div>

      {/* CLOCK & HIJRI CIRCUIT BAR */}
      <div className="circuit-bar-container relative z-20 w-full px-2.5 sm:px-6 py-2 sm:py-4 border-b border-[var(--accent)]/30">
        {/* Mobile Compact Layout (< 640px): Clock Ring side-by-side with 2 slim info pills */}
        <div dir="ltr" className="sm:hidden flex items-center gap-2.5 max-w-md mx-auto">
          <div className="center-clock-ring shrink-0 relative flex items-center justify-center">
            <div className="clock-inner-face text-center">
              <div className="font-num font-extrabold text-[11px] text-[#F1D375] tracking-wide leading-none">
                {timeStr}
              </div>
              <div className="text-[8px] text-[#12A883] font-bold tracking-wider mt-0.5 uppercase leading-none">
                {gmtStr}
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => setMobileShowHijri(prev => !prev)}
              className="circuit-track h-7 rounded-full px-2.5 flex items-center justify-center gap-1.5 text-[11px] font-bold truncate"
              title="Tap to switch Hijri / Gregorian date"
            >
              <Moon className="w-3 h-3 text-[#D4AF37] shrink-0" />
              <span className={mobileShowHijri ? 'text-[#F1D375] truncate' : 'text-[var(--ink)] truncate'}>
                {mobileShowHijri ? hijriStr : gregorianStr}
              </span>
            </button>

            <div className="circuit-track h-7 rounded-full px-2.5 flex items-center justify-evenly gap-2 text-[10px]">
              <span className="font-bold text-[var(--emerald-ink)] flex items-center gap-1 min-w-0 truncate">
                <Sun className="w-3 h-3 text-[var(--accent)] shrink-0" />
                <span>{strings.iftar}:</span>
                <span className="font-num text-[var(--ink)]">{iftarTime}</span>
              </span>
              <span className="h-3.5 w-[1px] bg-[var(--emerald-ink)]/30 shrink-0" />
              <span className="text-[var(--ink-muted)] flex items-center gap-1 min-w-0 truncate">
                <Moon className="w-3 h-3 text-indigo-300 shrink-0" />
                <span>{strings.suhoor}:</span>
                <span className="font-num text-[var(--ink)]">{suhoorTime}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Desktop & Tablet Circuit Bar Layout (>= 640px) — preserves classic balanced design */}
        <div
          dir="ltr"
          className="hidden sm:flex max-w-6xl mx-auto flex-row items-center justify-between relative gap-0"
        >
          {/* Left Track: Hijri + Gregorian */}
          <div className="order-1 flex-1 circuit-track flex flex-row items-center justify-evenly h-14 rounded-full px-4 text-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 text-xs md:text-sm font-bold text-[#F1D375] min-w-0">
              <Moon className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span className="truncate">{hijriStr}</span>
            </div>
            <div className="h-6 w-[1px] bg-[var(--accent)]/30 shrink-0" />
            <div className="text-xs md:text-sm text-[var(--ink)] font-semibold truncate">
              {gregorianStr}
            </div>
          </div>

          <div className="order-2 circuit-wire-bridge w-4 md:w-10 shrink-0" />

          {/* Central Glowing Clock Ring */}
          <div className="order-2 center-clock-ring shrink-0 relative flex items-center justify-center my-[-10px]">
            <div className="clock-inner-face text-center">
              <div className="font-num font-extrabold text-base md:text-lg text-[#F1D375] tracking-wider">
                {timeStr}
              </div>
              <div className="text-[10px] text-[#12A883] font-bold tracking-widest mt-0.5 uppercase">
                {gmtStr}
              </div>
            </div>
          </div>

          <div className="order-2 circuit-wire-bridge w-4 md:w-10 shrink-0" />

          {/* Right Track: Iftar & Suhoor */}
          <div className="order-3 flex-1 circuit-track flex flex-row items-center justify-evenly h-14 rounded-full px-4 text-center gap-3 min-w-0">
            <div className="text-xs md:text-sm font-bold text-[var(--emerald-ink)] flex items-center gap-1.5 min-w-0">
              <Sun className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              <span className="truncate">{strings.iftar}:</span>
              <span className="font-num text-[var(--ink)] font-bold">{iftarTime}</span>
            </div>
            <div className="h-6 w-[1px] bg-[var(--emerald-ink)]/30 shrink-0" />
            <div className="text-xs md:text-sm text-[var(--ink-muted)] flex items-center gap-1.5 min-w-0">
              <Moon className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
              <span className="truncate">{strings.suhoor}:</span>
              <span className="font-num text-[var(--ink)] font-bold">{suhoorTime}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
