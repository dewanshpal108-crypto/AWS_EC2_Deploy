// 1. Put your songs in public/audio as song1.mp3 ... song11.mp3
// 2. Replace each title and artist below. "cover" is optional, e.g. "/images/cover1.jpg"
const colors = ["#d9c7a3", "#e8d9a8", "#efd2ac", "#dea6cf", "#4a463c"];

const songs = [
  { name: "Last Night", artist: "Artist name", cover: "/images/cover1.jpg" },
  { name: "Around The World", artist: "Autxmn_Love_", cover: "/images/cover2.jpg" },
  { name: "Song 3", artist: "Artist name", cover: "/images/cover3.jpg" },
  { name: "Song 4", artist: "Artist name", cover: "/images/cover4.jpg" },
  { name: "Song 5", artist: "Artist name", cover: "/images/cover5.jpg" },
  { name: "Song 6", artist: "Artist name", cover: "/images/cover6.jpg" },
  { name: "Song 7", artist: "Artist name", cover: "/images/cover7.jpg" },
  { name: "Song 8", artist: "Artist name", cover: "/images/cover8.jpg" },
  { name: "Song 9", artist: "Artist name", cover: "/images/cover9.jpg" },
  { name: "Song 10", artist: "Artist name", cover: "/images/cover10.jpg" },
  { name: "Golden Brown", artist: "Artist name", cover: "/images/cover11.jpg" },
];

export const tracks = songs.map((song, i) => ({
  ...song,
  id: i + 1,
  src: `/audio/song${i + 1}.mp3`,
  color: colors[i % colors.length],
}));

export const backgrounds = {
  player: "/images/player.jpg", // first screen
  tunedIn: "/images/tunein.jpg", // after clicking "Tune in"
};
