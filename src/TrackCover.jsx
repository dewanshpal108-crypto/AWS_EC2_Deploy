export default function TrackCover({ track, className = "" }) {
  return (
    <div className={`grid place-items-center overflow-hidden ${className}`} style={{ background: track.color }}>
      {track.cover ? (
        <img src={track.cover} alt={track.name} className="h-full w-full object-cover" />
      ) : (
        <span className="px-1 text-center text-[2cqw] font-extrabold italic uppercase leading-none text-white [text-shadow:0_2px_0_#222]">
          {track.name}
        </span>
      )}
    </div>
  );
}
