import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import TrackCover from "./TrackCover";

export default function NowPlaying({ track, playing, onToggle, volume, setVolume, onBack, onSkip }) {
  const Icon = volume === 0 ? VolumeX : Volume2;

  return (
    <>
      <div className="absolute bottom-[5.6cqw] left-[3.5cqw] flex items-end gap-[1.5cqw] text-white">
        <TrackCover track={track} className="mb-[5cqw] h-[4.2cqw] w-[8.7cqw]" />
        <div className="uppercase">
          <p className="text-[1.1cqw] text-white/50">Now playing</p>
          <h2 className="text-[2.5cqw] font-bold leading-tight">{track.name}</h2>
          <p className="text-[1.1cqw] font-semibold">{track.artist}</p>

          <div className="mt-[1cqw] flex h-[3cqw] items-center gap-[1.1cqw]">
            <button onClick={() => onSkip(-1)} aria-label="Previous song" className="cursor-pointer">
              <SkipBack className="size-[1.7cqw]" />
            </button>
            <button onClick={onToggle} aria-label={playing ? "Pause" : "Play"} className="grid size-[3cqw] cursor-pointer place-items-center bg-white text-black">
              {playing ? <Pause className="size-[1.7cqw]" /> : <Play className="size-[1.7cqw]" />}
            </button>
            <button onClick={() => onSkip(1)} aria-label="Next song" className="cursor-pointer">
              <SkipForward className="size-[1.7cqw]" />
            </button>
            <label className="flex h-full w-[10.2cqw] items-center gap-[0.8cqw] border border-white/20 bg-black/30 px-[0.8cqw]">
              <Icon className="size-[1.7cqw] shrink-0" />
              <input
                type="range" min="0" max="1" step="0.01" value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Volume" className="w-full min-w-0 accent-white"
              />
            </label>
            <div className="flex h-[1.4cqw] items-center gap-[0.3cqw]" aria-hidden="true">
              {Array.from({ length: 28 }, (_, i) => (
                <span
                  key={i}
                  className="h-full w-[0.22cqw] bg-pink-300 motion-reduce:!animate-none"
                  style={{
                    animation: `eq ${0.6 + (i % 5) * 0.15}s ease-in-out ${-(i % 7) * 0.11}s infinite`,
                    animationPlayState: playing ? "running" : "paused",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={onBack}
        className="absolute bottom-[5.2cqw] right-[3.8cqw] h-[4.1cqw] w-[17.4cqw] cursor-pointer border border-white/25 bg-black/35 text-[1.8cqw] font-bold uppercase text-white hover:bg-white/20"
      >
        All songs
      </button>
    </>
  );
}
