import { Link, useParams } from "react-router-dom"
import { featured, featuredTracks, sessions, tracks, formatTime } from "../catalog"
import TrackList from "../components/TrackList"
import Icon from "../components/Icon"

export function Missing() {
  return <section className="empty"><Icon name="disc" size={35} /><h1>Página no encontrada</h1><Link className="primary" to="/">Volver al inicio</Link></section>
}
export default function Session(props) {
  const { id } = useParams()
  const session = [featured, ...sessions].find(s => s.id === id)
  if (!session) return <Missing />
  const list = id === featured.id ? featuredTracks : tracks.filter(t => t.session === id)
  return <><Link to="/" className="back"><Icon name="back" size={15} />Inicio</Link>
    <section className="session-hero">
      <img src={"./covers/" + id + ".webp"} alt={"Portada de " + session.title} />
      <div><span className="eyebrow">{session.genre}</span><h1>{session.title}<em>.</em></h1><p>{session.description}</p>
        <small>{list.length} pistas · {formatTime(list.reduce((total, t) => total + t.duration, 0))} min</small>
        <button className="primary" onClick={() => props.player.start(list)}><Icon name="play" size={16} />Escuchar sesión</button>
      </div>
    </section>
    <section className="shelf"><div className="section-heading"><h2>Pistas<span>.</span></h2></div><TrackList {...props} items={list} /></section>
  </>
}
