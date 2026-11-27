import { useEffect, useRef, useState } from "react"
import { tracks } from "./catalog"

export default function usePlayer() {
  const [audio] = useState(() => new Audio())
  const [track, setTrack] = useState(tracks[0])
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [error, setError] = useState("")
  const queue = useRef(tracks)
  const active = useRef(tracks[0])
  const lastVolume = useRef(0.7)

  function play(item) {
    setError("")
    if (active.current.id !== item.id || !audio.getAttribute("src")) {
      active.current = item
      audio.src = item.src
      setTrack(item)
      setPosition(0)
    }
    audio.play().catch(reason => {
      if (reason.name !== "AbortError" && active.current.id === item.id)
        setError("No se pudo reproducir «" + item.title + "». Inténtalo de nuevo.")
    })
  }

  useEffect(() => {
    audio.preload = "metadata"
    audio.src = active.current.src
    const time = () => setPosition(audio.currentTime)
    const started = () => setPlaying(true)
    const paused = () => setPlaying(false)
    const failed = () => { setPlaying(false); setError("No se pudo cargar la pista. Vuelve a intentar la reproducción.") }
    const ended = () => {
      const list = queue.current
      const next = list.findIndex(t => t.id === active.current.id) + 1
      if (next < list.length) play(list[next])
      else setPlaying(false)
    }
    const events = { timeupdate: time, playing: started, pause: paused, ended, error: failed }
    Object.entries(events).forEach(([type, fn]) => audio.addEventListener(type, fn))
    return () => {
      Object.entries(events).forEach(([type, fn]) => audio.removeEventListener(type, fn))
      audio.pause()
      audio.removeAttribute("src")
      audio.load()
    }
  }, [audio])

  useEffect(() => { audio.volume = volume }, [volume])

  function toggle() {
    if (!audio.paused && !audio.ended) audio.pause()
    else play(active.current)
  }
  function select(item, list) {
    queue.current = list
    if (active.current.id === item.id) toggle()
    else play(item)
  }
  function start(list) {
    if (!list.length) return
    queue.current = list
    if (active.current.id === list[0].id) audio.currentTime = 0
    play(list[0])
  }
  function skip(direction) {
    if (direction < 0 && audio.currentTime > 3) { audio.currentTime = 0; return }
    const list = queue.current
    const index = list.findIndex(t => t.id === active.current.id)
    const next = list[(index + direction + list.length) % list.length]
    if (next.id === active.current.id) audio.currentTime = 0
    play(next)
  }
  function seek(time) {
    if (!Number.isFinite(audio.duration)) return
    audio.currentTime = Math.min(time, audio.duration)
    setPosition(audio.currentTime)
  }
  function mute() {
    if (volume > 0) { lastVolume.current = volume; setVolume(0) }
    else setVolume(lastVolume.current || 0.7)
  }
  return { track, playing, position, volume, error, toggle, select, start, skip, seek, setVolume, mute }
}
