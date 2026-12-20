import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import TrackSelect from "./TrackSelect";
import NowPlaying from "./NowPlaying";
import { tracks, backgrounds } from "./tracks";

export default function App() {
  const audio = useRef(null);
  const [screen, setScreen] = useState("select");
  const [index, setIndex] = useState(2); // highlighted track
  const [tuned, setTuned] = useState(2); // track loaded in the player
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  const selecting = screen === "select";
  const track = tracks[tuned];

  const skip = (d) => {
    const next = (tuned + d + tracks.length) % tracks.length;
    setTuned(next);
    setIndex(next);
    setProgress(0);
    setPlaying(true);
  };

  useEffect(() => {
    audio.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (playing) audio.current.play().catch(() => setPlaying(false));
    else audio.current.pause();
  }, [playing, tuned]);

  const tune = () => {
    if (index !== tuned) setProgress(0);
    setTuned(index);
    setPlaying(true);
    setScreen("playing");
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT") return;
      const step = (d) => setIndex((i) => (i + d + tracks.length) % tracks.length);
      if (selecting && (e.key === "ArrowLeft" || e.key === "q")) step(-1);
      if (selecting && (e.key === "ArrowRight" || e.key === "e")) step(1);
      if (selecting && e.key === "Enter" && e.target.tagName !== "BUTTON") tune();
      if (e.key === "Escape") setScreen("select");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const seek = (e) => {
    const value = Number(e.target.value);
    const { duration } = audio.current;
    if (!Number.isFinite(duration)) return;
    audio.current.currentTime = (value / 100) * duration;
    setProgress(value);
  };

  const round = "grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-slate-900 sm:size-15";

  return (
    <main className="grid min-h-screen place-items-center p-4 w-full">
      <div className="w-full max-w-[61cqw]">
        <div className="relative aspect-[16/10]  rounded-2xl border border-white/20 bg-gradient-to-b from-sky-800 to-slate-900 shadow-2xl [container-type:inline-size]">
          <div
            className={` absolute inset-0 bg-cover bg-center transition ${selecting ? "scale-98 blur-[3px]" : ""}`}
            style={{ backgroundImage: `url(${selecting ? backgrounds.player : backgrounds.tunedIn})` }}
          />
          <div className={`absolute inset-4 ${selecting ? "bg-black/40" : "bg-gradient-to-t from-black/70 via-transparent to-black/30"}`} />

          <header className="absolute left-[3.7cqw] right-[3.7cqw] top-[3.8cqw] flex items-start text-white uppercase">
            <div className="grid h-[6.2cqw] w-[7.8cqw] place-items-center rounded-md text-[3cqw] font-extrabold italic">
              <img src="./images/Logo.webp" alt="Logo" />
            </div>
            <div className="ml-[3cqw]">
              <h1 className="text-[4.8cqw] font-extrabold italic leading-none">Player</h1>
              <p className="text-[1.1cqw] font-semibold tracking-wider">The sound of the coast</p>
            </div>
            <p className="ml-auto mt-[0.6cqw] text-[1.2cqw] font-bold">Sunset Bay</p>
          </header>

          {selecting ? (
            <TrackSelect index={index} setIndex={setIndex} onTune={tune} />
          ) : (
            <NowPlaying
              track={track} playing={playing} onToggle={() => setPlaying(!playing)}
              volume={volume} setVolume={setVolume}
              onSkip={skip}
              onBack={() => { setIndex(tuned); setScreen("select"); }}
            />
          )}

          <footer className="pointer-events-none absolute bottom-[2.6cqw] left-[3.5cqw] right-[3.8cqw] flex justify-between text-[1cqw] font-bold uppercase text-white/70">
            <span>Coast Drive Music</span>
            <span>Independent music player</span>
          </footer>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button className={round} onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}>
            {playing ? <Pause /> : <Play />}
          </button>
          <button className={round} onClick={() => setMuted(!muted)} aria-label={muted ? "Unmute" : "Mute"}>
            {muted ? <VolumeX /> : <Volume2 />}
          </button>
          <input
            type="range" min="0" max="100" step="0.1" value={progress} onChange={seek} aria-label="Seek"
            className="h-2 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:opacity-0 [&::-webkit-slider-thumb]:appearance-none"
            style={{ background: `linear-gradient(to right, #ec5f93 ${progress}%, white ${progress}%)` }}
          />
        </div>
      </div>

      <audio
        ref={audio} src={track.src} muted={muted} onEnded={() => skip(1)}
        onTimeUpdate={(e) => setProgress((e.target.currentTime / e.target.duration) * 100 || 0)}
      />
    </main>
  );
}
