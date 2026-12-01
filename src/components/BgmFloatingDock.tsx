import { useState } from 'react';
import { ChevronDown, Music, Pause, Play, SkipForward, Volume2 } from 'lucide-react';
import { CHRISTMAS_TRACKS } from '../utils/christmasBgm';

interface BgmFloatingDockProps {
  isPlaying: boolean;
  trackIndex: number;
  volume: number;
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onVolumeChange: (val: number) => void;
}

export function BgmFloatingDock({
  isPlaying,
  trackIndex,
  volume,
  onTogglePlay,
  onNextTrack,
  onVolumeChange,
}: BgmFloatingDockProps) {
  const [expanded, setExpanded] = useState(false);
  const track = CHRISTMAS_TRACKS[trackIndex] ?? CHRISTMAS_TRACKS[0];

  return (
    <div className="fixed bottom-4 left-4 z-30 hidden transition-transform duration-200 sm:block">
      {expanded ? (
        <div className="anim-modal w-64 rounded-2xl border border-[#E5B91C]/50 bg-white/95 p-3 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFFBEB] text-[#9E7B07]">
                <Music className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[9px] font-bold tracking-widest text-[#B01717] uppercase">
                  CHRISTMAS BGM
                </p>
                <p className="truncate text-xs font-bold text-[#141518]">{track.title}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Collapse music player"
              className="btn-press rounded-full p-1 text-black/45 hover:bg-black/5 hover:text-black"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              data-bgm-control="true"
              onClick={onTogglePlay}
              className="btn-press flex h-8 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#141518] px-3 font-mono text-[10px] font-bold tracking-wider text-[#F5C92A] uppercase"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'PAUSE' : 'PLAY'}
            </button>
            <button
              type="button"
              onClick={onNextTrack}
              aria-label="Next Christmas song"
              title="Next track"
              className="btn-press flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-[#F6F7FA] text-[#141518] hover:border-[#E5B91C]"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-2.5 flex items-center gap-2">
            <Volume2 className="h-3.5 w-3.5 shrink-0 text-black/45" />
            <input
              type="range"
              min={0}
              max={0.6}
              step={0.02}
              value={volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              aria-label="Christmas music volume"
              className="h-1.5 w-full cursor-pointer accent-[#E5B91C]"
            />
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-1 rounded-full border border-[#E5B91C]/55 bg-white/95 p-1 pr-2.5 shadow-lg backdrop-blur-md">
          <button
            type="button"
            data-bgm-control="true"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause Christmas BGM' : 'Play Christmas BGM'}
            className="btn-press flex h-8 w-8 items-center justify-center rounded-full bg-[#141518] text-[#F5C92A]"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-[1px]" />}
          </button>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="flex flex-col items-start pl-1 text-left"
            title="Open Christmas BGM controls"
          >
            <span className="font-mono text-[9px] font-bold tracking-wider text-[#9E7B07] uppercase">
              {isPlaying ? 'PLAYING XMAS BGM' : 'TAP FOR XMAS BGM'}
            </span>
            <span className="max-w-[125px] truncate text-[11px] font-semibold text-[#141518]">
              {track.title}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
