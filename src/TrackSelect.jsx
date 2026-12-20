import TrackCover from "./TrackCover";
import { tracks } from "./tracks";

export default function TrackSelect({ index, setIndex, onTune }) {
  const count = tracks.length;
  const wrap = (i) => (i + count) % count;
  const current = tracks[index];
  const key = "rounded-sm bg-white/80 px-[0.9cqw] text-[1.6cqw] font-bold text-neutral-900";

  return (
    <>
      <nav className="absolute left-[3.5cqw] top-[20cqw] flex flex-col gap-[1.4cqw] text-[1.3cqw] font-semibold uppercase text-white/50">
        <span>Vehicle</span>
        <span className="w-[10.5cqw] border-r-2 border-white text-[2.1cqw] font-bold text-white">Music</span>
        <span>On demand</span>
      </nav>

      <div className="absolute left-[54.4%] top-[38%] flex -translate-x-1/2 -translate-y-1/2 items-center gap-[3.6cqw]">
        {[-2, -1, 0, 1, 2].map((offset) => {
          const i = wrap(index + offset);
          const active = offset === 0;
          return (
            <button
              key={tracks[i].id}
              onClick={() => setIndex(i)}
              aria-label={tracks[i].name}
              className={`shrink-0 cursor-pointer transition-all duration-300 ${
                active ? "size-[13.7cqw] border-2 border-white p-[0.4cqw]" : "size-[11cqw]"
              } ${Math.abs(offset) === 2 ? "opacity-50" : active ? "" : "opacity-80"}`}
            >
              <TrackCover track={tracks[i]} className="size-full" />
            </button>
          );
        })}
      </div>

      <div className="absolute left-[54.4%] top-[52%] flex w-[50cqw] -translate-x-1/2 flex-col items-center uppercase text-white">
        <div className="flex items-center gap-[1.2cqw]">
          <button className={key} onClick={() => setIndex(wrap(index - 1))}>L1</button>
          <div className="relative h-px w-[6.4cqw] bg-white/50">
            <span
              className="absolute -top-[0.45cqw] size-[1cqw] -translate-x-1/2 bg-white transition-all"
              style={{ left: `${(index / (count - 1)) * 100}%` }}
            />
          </div>
          <button className={key} onClick={() => setIndex(wrap(index + 1))}>R1</button>
        </div>
        <h2 className="mt-[1.8cqw] text-[3.8cqw] font-bold leading-none">{current.name}</h2>
        <p className="mt-[0.8cqw] text-[1.4cqw] font-semibold tracking-wide">{current.artist}</p>
        <p className="mt-[0.4cqw] text-[1.1cqw] text-white/60">Track {index + 1} of {count}</p>
      </div>

      <button
        onClick={onTune}
        className="absolute bottom-[5.2cqw] right-[3.8cqw] flex h-[4.1cqw] w-[18.2cqw] cursor-pointer items-center justify-between bg-white/85 px-[1.4cqw] text-[2cqw] font-bold uppercase text-neutral-900 hover:bg-white rounded-sm"
      >
        Tune in
        <span className="grid size-[2cqw] place-items-center rounded-full bg-neutral-900 text-[1.4cqw] text-white">✕</span>
      </button>
    </>
  );
}
