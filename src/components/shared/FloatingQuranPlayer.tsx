import React, { useState } from 'react';
import {
  Headphones,
  Minus,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
} from 'lucide-react';
import { STREAM_RECITERS, UiLang } from '../../data/ecosystemHomeData';
import { getInnerLocale } from '../../data/innerPortalLocales';
import { SURAH_LIST } from '../../data/surahMetadata';

interface FloatingQuranPlayerProps {
  uiLang: UiLang;
  streamSurah: number;
  streamReciter: string;
  isStreamPlaying: boolean;
  streamError: string | null;
  onSelectSurah: (surah: number) => void;
  onSelectReciter: (reciterId: string) => void;
  onTogglePlay: () => void;
  onStop: () => void;
  onPrevSurah: () => void;
  onNextSurah: () => void;
  onOpenAudioHub?: () => void;
}

export const FloatingQuranPlayer: React.FC<FloatingQuranPlayerProps> = ({
  uiLang,
  streamSurah,
  streamReciter,
  isStreamPlaying,
  streamError,
  onSelectSurah,
  onSelectReciter,
  onTogglePlay,
  onStop,
  onPrevSurah,
  onNextSurah,
  onOpenAudioHub,
}) => {
  const [expanded, setExpanded] = useState(false);
  const inner = getInnerLocale(uiLang);
  const fp = inner.floatingPlayer;
  const surahMeta = SURAH_LIST[streamSurah - 1] || SURAH_LIST[0];
  const reciterMeta =
    STREAM_RECITERS.find(r => r.id === streamReciter) || STREAM_RECITERS[0];

  return (
    <div className="fixed bottom-4 end-4 z-[60] no-print flex flex-col items-end gap-2.5">
      {expanded && (
        <div
          className="w-[min(calc(100vw-2rem),22rem)] rounded-2xl border border-[var(--accent)]/60 bg-[var(--surface)] shadow-2xl p-4 space-y-3"
          role="region"
          aria-label={fp.title}
        >
          {/* Header Row */}
          <div className="flex items-start justify-between gap-2 pb-2 border-b border-[var(--hairline)]">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#12A883] to-[#D4AF37] flex items-center justify-center shrink-0 text-[#0A0F1D]">
                <Volume2 className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[var(--accent)] truncate">
                  {fp.title}
                </p>
                <p className="text-[11px] text-[var(--ink-muted)] truncate">
                  {isStreamPlaying ? fp.playingNow : fp.pausedNow} ·{' '}
                  <span className="font-semibold text-[var(--ink)]">
                    {surahMeta.arabic}
                  </span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="p-1.5 rounded-lg border border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]"
              title={fp.minimize}
              aria-label={fp.minimize}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Selectors */}
          <div className="space-y-2">
            <div>
              <label className="block text-[11px] font-bold text-[var(--ink-muted)] mb-1">
                {fp.surahLabel}
              </label>
              <select
                value={streamSurah}
                onChange={e => onSelectSurah(Number(e.target.value))}
                className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-2.5 py-2 outline-none focus:border-[var(--accent)] cursor-pointer"
              >
                {SURAH_LIST.map(s => (
                  <option key={s.number} value={s.number}>
                    {String(s.number).padStart(3, '0')} · {s.arabic} ({s.urdu})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[var(--ink-muted)] mb-1">
                {fp.reciterLabel}
              </label>
              <select
                value={streamReciter}
                onChange={e => onSelectReciter(e.target.value)}
                className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-2.5 py-2 outline-none focus:border-[var(--accent)] cursor-pointer"
              >
                {STREAM_RECITERS.map(r => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Transport Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrevSurah}
              disabled={streamSurah <= 1}
              className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--accent)] disabled:opacity-35"
              title={fp.prevSurah}
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              className="flex-1 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-90"
            >
              {isStreamPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>{fp.pause}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>{fp.play}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onStop}
              className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] hover:text-red-400"
              title={fp.stop}
            >
              <Square className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onNextSurah}
              disabled={streamSurah >= 114}
              className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--accent)] disabled:opacity-35"
              title={fp.nextSurah}
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>

          {streamError && (
            <p className="text-[11px] text-amber-400 leading-relaxed">{streamError}</p>
          )}

          <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)] pt-1 border-t border-[var(--hairline)]">
            <span className="truncate max-w-[11rem]">{reciterMeta.label}</span>
            {onOpenAudioHub && (
              <button
                type="button"
                onClick={() => {
                  setExpanded(false);
                  onOpenAudioHub();
                }}
                className="font-bold text-[var(--emerald-ink)] hover:underline shrink-0"
              >
                {fp.openAudioHub}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Signature Minimized Emerald-Gold Circular FAB */}
      <button
        type="button"
        onClick={() => setExpanded(prev => !prev)}
        aria-expanded={expanded}
        aria-label={fp.expandAria}
        title={`${fp.title} — ${surahMeta.arabic}`}
        className="group relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#12A883] via-[#34C38F] to-[#D4AF37] text-[#0A0F1D] shadow-[0_8px_24px_rgba(18,168,131,0.45)] border-2 border-[#F1D375]/80 flex items-center justify-center hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
      >
        {isStreamPlaying && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-[#F1D375] animate-ping opacity-45 motion-reduce:animate-none"
          />
        )}
        <Headphones className="w-6 h-6 relative z-10" />
      </button>
    </div>
  );
};
