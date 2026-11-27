import { useState } from "react"
import { Link } from "react-router-dom"
import TrackList from "../components/TrackList"
import Icon from "../components/Icon"
import { tracks } from "../catalog"

export default function Library({ custom, loading, ...props }) {
  const [filter, setFilter] = useState("all")
  const saved = [...tracks, ...custom].filter(t => props.favorites.includes(t.id))
  const collection = [...custom, ...saved.filter(t => !t.userAdded)]
  const items = filter === "fav" ? saved : filter === "own" ? custom : collection
  const filters = [["all", "Todas", collection.length], ["fav", "Favoritas", saved.length], ["own", "Agregadas", custom.length]]
  return <section className="subpage">
    <span className="eyebrow"><Icon name="library" size={16} />TU COLECCIÓN</span>
    <h1>Biblioteca<em>.</em></h1><p className="intro">Tus favoritas y las canciones que agregaste en este navegador.</p>
    <div className="filters" aria-label="Filtrar biblioteca">{filters.map(([id, label, count]) => <button key={id} onClick={() => setFilter(id)} aria-pressed={filter === id}>{label} <small>{count}</small></button>)}</div>
    {loading ? <p role="status">Cargando biblioteca…</p> : items.length ? <TrackList {...props} items={items} /> :
      <div className="empty"><Icon name={filter === "own" ? "music" : "heart"} size={32} />
        <h2>{filter === "own" ? "Agrega tu primera canción" : filter === "fav" ? "Guarda tu primera favorita" : "Tu biblioteca empieza aquí"}</h2>
        <p>{filter === "own" ? "Elige un archivo de audio de tu dispositivo." : "Toca el corazón junto a una pista para guardarla aquí."}</p>
        <Link className="primary" to={filter === "own" ? "/agregar" : "/"}>{filter === "own" ? "Agregar canción" : "Explorar sesiones"}</Link>
      </div>}
  </section>
}
