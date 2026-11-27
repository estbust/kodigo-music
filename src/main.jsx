import { createRoot } from "react-dom/client"
import { useEffect, useRef, useState } from "react"
import { HashRouter, Routes, Route, useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Player from "./components/Player"
import Home from "./pages/Home"
import Library from "./pages/Library"
import AddSong from "./pages/AddSong"
import Session, { Missing } from "./pages/Session"
import usePlayer from "./usePlayer"
import { loadSongs, loadFavorites, storeSong } from "./storage"
import "./styles.css"

function App() {
  const player = usePlayer()
  const [favorites, setFavorites] = useState(loadFavorites)
  const [custom, setCustom] = useState([])
  const [loading, setLoading] = useState(true)
  const [warning, setWarning] = useState("")
  const urls = useRef(new Set())
  const location = useLocation()

  function playable(record) {
    const { blob, ...song } = record
    const src = URL.createObjectURL(blob)
    urls.current.add(src)
    return { ...song, src }
  }
  useEffect(() => {
    let live = true
    loadSongs().then(records => {
      if (live) setCustom(current => {
        const ids = new Set(current.map(t => t.id))
        return [...current, ...records.filter(t => !ids.has(t.id)).sort((a,b) => b.created - a.created).map(playable)]
      })
    }).catch(() => { if (live) setWarning("Tu navegador no pudo abrir el almacenamiento de canciones.") })
      .finally(() => { if (live) setLoading(false) })
    return () => { live = false; urls.current.forEach(url => URL.revokeObjectURL(url)); urls.current.clear() }
  }, [])
  useEffect(() => {
    try { localStorage.setItem("kodigo-favorites", JSON.stringify(favorites)) }
    catch { setWarning("Tus favoritos solo estarán disponibles durante esta sesión.") }
  }, [favorites])
  useEffect(() => {
    window.scrollTo(0, 0)
    const heading = document.querySelector("main h1")
    if (heading) document.title = heading.textContent.replace(/\.$/, "") + " | Kodigo Music"
  }, [location.pathname])

  function toggleFavorite(id) {
    setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  }
  async function addSong(song) {
    await storeSong(song)
    const item = playable(song)
    setCustom(current => [item, ...current.filter(t => t.id !== item.id)])
  }
  const shared = { player, favorites, toggleFavorite }
  return <><a className="skip" href="#main-content" onClick={e => {e.preventDefault(); document.getElementById("main-content").focus()}}>Saltar al contenido</a><Navbar />
    <main id="main-content" tabIndex="-1">
      {warning && <p className="notice" role="alert">{warning}</p>}
      {location.state?.message && <p className="notice" role="status">{location.state.message}</p>}
      <Routes><Route index element={<Home {...shared} />} /><Route path="/biblioteca" element={<Library {...shared} custom={custom} loading={loading} />} />
        <Route path="/agregar" element={<AddSong addSong={addSong} />} /><Route path="/sesion/:id" element={<Session {...shared} />} /><Route path="*" element={<Missing />} /></Routes>
    </main><Player player={player} /></>
}
createRoot(document.getElementById("root")).render(<HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App /></HashRouter>)

