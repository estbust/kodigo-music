const paths = {
  wave: "M2 10v4 M7 6v12 M12 2v20 M17 7v10 M22 10v4",
  home: "m3 10 9-7 9 7v10H15v-7H9v7H3z",
  library: "M3 4v16 M8 4v16 M13 4v16 M17 5l4 14",
  plus: "M12 5v14 M5 12h14",
  heart: "M20.5 4.8a5.2 5.2 0 0 0-7.3 0L12 6l-1.2-1.2a5.2 5.2 0 1 0-7.3 7.4L12 21l8.5-8.8a5.2 5.2 0 0 0 0-7.4Z",
  play: "M7 3.7 21 12 7 20.3Z",
  pause: "M6 4h4v16H6z M14 4h4v16h-4z",
  next: "m4 4 12 8-12 8z M18 4h2v16h-2z",
  prev: "m20 4-12 8 12 8z M4 4h2v16H4z",
  volume: "M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8 M19 5a10 10 0 0 1 0 14",
  mute: "M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6",
  disc: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z M6 11a6 6 0 0 1 5-5",
  addfile: "M7 17H6a4 4 0 0 1-1-8 7 7 0 0 1 13-2 5 5 0 0 1 0 10h-1 M12 20V10m-4 4 4-4 4 4",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M12 6v6l4 2",
  music: "M9 18V6l11-3v12 M9 18a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0 M20 15a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0",
  back: "m15 5-7 7 7 7",
  check: "m4 12 5 5L20 6",
}
export default function Icon({ name, size = 20, solid = false }) {
  const fill = solid || ["play", "pause", "next", "prev"].includes(name)
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth={fill ? 0.8 : name === "wave" ? 3.4 : 1.7} strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
