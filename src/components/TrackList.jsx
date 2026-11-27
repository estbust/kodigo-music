import Icon from "./Icon"
import { formatTime } from "../catalog"

export function FavoriteButton({ track, favorites, toggleFavorite }) {
  const saved = favorites.includes(track.id)
  return <button type="button" className={"icon-button fav " + (saved ? "saved" : "")} aria-label={(saved ? "Quitar de favoritos: " : "Guardar en favoritos: ") + track.title} aria-pressed={saved} onClick={() => toggleFavorite(track.id)}><Icon name="heart" size={19} solid={saved} /></button>
}
export default function TrackList({ items, player, favorites, toggleFavorite }) {
  return <ol className="track-list">
    {items.map((track, index) => {
      const selected = player.track.id === track.id
      const playing = selected && player.playing
      return <li key={track.id} className={selected ? "selected-track" : ""}>
        <button type="button" className="track-name" onClick={() => player.select(track, items)} aria-label={(playing ? "Pausar " : "Reproducir ") + track.title}>
          <span className="track-index">{playing ? <Icon name="wave" size={15} /> : String(index+1).padStart(2, "0")}</span>
          <img src={track.cover} alt="" width="46" height="46" /><span className="track-text"><strong>{track.title}</strong><small>{track.artist}</small></span>
        </button>
        <span className="list-duration">{formatTime(track.duration)}</span>
        <FavoriteButton track={track} favorites={favorites} toggleFavorite={toggleFavorite} />
      </li>
    })}
  </ol>
}
