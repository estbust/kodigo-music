import Icon from "./Icon"
import { formatTime } from "../catalog"

export default function Player({ player }) {
  const { track, playing, position, volume } = player
  const percent = Math.min(100, position / track.duration * 100) + "%"
  return <section className="player" aria-label="Reproductor de música">
    {player.error && <p role="alert" className="player-error">{player.error}</p>}
    <div className="player-inner">
      <div className="now"><img src={track.cover} alt="" /><span><strong>{track.title}</strong><small>{track.artist}</small></span></div>
      <div className="transport">
        <button className="icon-button" aria-label="Pista anterior" onClick={() => player.skip(-1)}><Icon name="prev" size={16} /></button>
        <button className="play-toggle" aria-label={playing ? "Pausar" : "Reproducir"} onClick={player.toggle}><Icon name={playing ? "pause" : "play"} size={18} /></button>
        <button className="icon-button" aria-label="Pista siguiente" onClick={() => player.skip(1)}><Icon name="next" size={16} /></button>
      </div>
      <div className="progress"><span>{formatTime(position)}</span><input type="range" aria-label="Posición de reproducción" min="0" max={track.duration} step="0.1" value={Math.min(position, track.duration)} style={{"--fill": percent}} onChange={e => player.seek(Number(e.target.value))} /><span>{formatTime(track.duration)}</span></div>
      <div className="volume"><button className="icon-button" aria-label={volume ? "Silenciar" : "Activar sonido"} onClick={player.mute}><Icon name={volume ? "volume" : "mute"} size={18} /></button><input type="range" aria-label="Volumen" min="0" max="1" step="0.01" value={volume} style={{"--fill": volume*100 + "%"}} onChange={e => player.setVolume(Number(e.target.value))} /></div>
    </div>
  </section>
}
