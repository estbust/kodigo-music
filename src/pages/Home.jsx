import { Link } from "react-router-dom"
import Icon from "../components/Icon"
import SessionCard from "../components/SessionCard"
import TrackList from "../components/TrackList"
import { featured, featuredTracks, sessions, tracks } from "../catalog"

export default function Home({ player, favorites, toggleFavorite }) {
  return <>
    <section className="hero" aria-labelledby="featured-title">
      <div className="hero-art" aria-hidden="true"><img src="./covers/hero.webp" alt="" /></div>
      <div className="hero-info">
        <span className="eyebrow"><Icon name="wave" size={16} />SESIÓN DESTACADA</span>
        <h1 id="featured-title">Frecuencia<br /><em>alterna.</em></h1>
        <p>{featured.description}</p>
        <div className="hero-actions"><button className="primary" onClick={() => player.start(featuredTracks)}><Icon name="play" size={16} />Escuchar sesión</button><Link to="/sesion/frecuencia">Ver pistas</Link></div>
      </div>
    </section>
    <section className="shelf" aria-labelledby="sessions-title">
      <div className="section-heading"><h2 id="sessions-title">Explora las sesiones<span>.</span></h2><span className="section-count">4 sesiones</span></div>
      <div className="card-grid">{sessions.map(s => <SessionCard key={s.id} session={s} count={tracks.filter(t => t.session === s.id).length} />)}</div>
    </section>
    <section className="shelf"><div className="section-heading"><h2>En rotación<span>.</span></h2><span className="section-count">8 pistas</span></div><TrackList items={tracks} player={player} favorites={favorites} toggleFavorite={toggleFavorite} /></section>
  </>
}
