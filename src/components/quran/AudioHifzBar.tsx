import React from 'react';
import {
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
} from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale } from '../../data/innerPortalLocales';
import { RECITERS } from '../../data/tafsirEditions';
import { SURAH_LIST } from '../../data/surahMetadata';

interface AudioHifzBarProps {
  uiLang?: UiLang;
  surah: number;
  ayah: number;
  isPlaying: boolean;
  reciterId: string;
  repeatTarget: number; // 1, 3, 5, 10, 0 (infinite)
  repeatCurrent: number;
  playbackRate: number;
  currentText: string;
  onReciterChange: (id: string) => void;
  onRepeatChange: (count: number) => void;
  onRateChange: (rate: number) => void;
  onTogglePlay: () => void;
  onStop: () => void;
  onPrevAyah: () => void;
  onNextAyah: () => void;
}

export const AudioHifzBar: React.FC<AudioHifzBarProps> = ({
  uiLang = 'en',
  surah,
  ayah,
  isPlaying,
  reciterId,
  repeatTarget,
  repeatCurrent,
  playbackRate,
  currentText,
  onReciterChange,
  onRepeatChange,
  onRateChange,
  onTogglePlay,
  onStop,
  onPrevAyah,
  onNextAyah,
}) => {
  const inner = getInnerLocale(uiLang);
  const surahInfo = SURAH_LIST[surah - 1] || SURAH_LIST[0];

  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 no-print">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Track Info + Controls */}
        <div className="flex items-center gap-3 min-w-[220px]">
          <button
            type="button"
            onClick={onPrevAyah}
            className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--accent)]"
            title={inner.quranInner.prevPage}
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className="w-10 h-10 rounded-full bg-[var(--accent)] text-[#0A0F1D] flex items-center justify-center hover:opacity-90 transition-opacity shrink-0"
            title={isPlaying ? inner.floatingPlayer.pause : inner.floatingPlayer.play}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onNextAyah}
            className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--accent)]"
            title={inner.quranInner.nextPage}
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onStop}
            className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            title={inner.floatingPlayer.stop}
          >
            <Square className="w-3.5 h-3.5" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
              <Volume2 className="w-3.5 h-3.5 text-[var(--emerald-ink)] shrink-0" />
              <span className="truncate">
                سورة {surahInfo.arabic} · {ayah}
              </span>
            </div>
            {currentText && (
              <p className="text-xs text-[var(--ink-muted)] truncate max-w-[260px] sm:max-w-[360px] font-uthmani">
                {currentText}
              </p>
            )}
          </div>
        </div>

        {/* Hifz Loop & Reciter Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={reciterId}
            onChange={e => onReciterChange(e.target.value)}
            className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-2.5 py-2 outline-none cursor-pointer max-w-[210px]"
            aria-label={inner.floatingPlayer.reciterLabel}
          >
            {RECITERS.map(r => (
              <option key={r.id} value={r.id}>
                {r.nameUr}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-2 py-1">
            <Repeat className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
            <span className="text-[11px] text-[var(--ink-muted)] whitespace-nowrap">
              {inner.quranInner.repeatWord}:
            </span>
            <select
              value={repeatTarget}
              onChange={e => onRepeatChange(Number(e.target.value))}
              className="bg-transparent text-xs font-num font-bold text-[var(--ink)] outline-none cursor-pointer"
            >
              <option value={1}>1×</option>
              <option value={3}>3×</option>
              <option value={5}>5×</option>
              <option value={10}>10×</option>
              <option value={0}>∞</option>
            </select>
            {isPlaying && (
              <span className="text-[11px] font-num text-[var(--emerald-ink)] font-bold">
                ({repeatCurrent}/{repeatTarget === 0 ? '∞' : repeatTarget})
              </span>
            )}
          </div>

          <select
            value={playbackRate}
            onChange={e => onRateChange(Number(e.target.value))}
            className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs font-num text-[var(--ink)] px-2 py-2 outline-none cursor-pointer"
            aria-label="رفتارِ تلاوت"
          >
            <option value={0.75}>0.75×</option>
            <option value={1}>1.0×</option>
            <option value={1.25}>1.25×</option>
          </select>
        </div>
      </div>
    </div>
  );
};
