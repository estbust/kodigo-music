import { useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import Icon from "../components/Icon"
import { audioDuration } from "../storage"

export default function AddSong({ addSong }) {
  const [title, setTitle] = useState("")
  const [artist, setArtist] = useState("")
  const [file, setFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const form = useRef(null)
  const navigate = useNavigate()

  async function submit(event) {
    event.preventDefault()
    if (saving) return
    const invalid = {}
    if (!title.trim()) invalid.title = "Escribe el título de la canción."
    if (!artist.trim()) invalid.artist = "Escribe el nombre del artista."
    if (!file) invalid.file = "Selecciona un archivo de audio."
    else if (file.size === 0 || file.size > 20 * 1024 * 1024) invalid.file = "Elige un archivo con audio de hasta 20 MB."
    setErrors(invalid)
    if (Object.keys(invalid).length) { form.current.elements[Object.keys(invalid)[0]].focus(); return }
    setSaving(true)
    try {
      let duration
      try { duration = await audioDuration(file) }
      catch (error) { setErrors({ file: error.message }); return }
      await addSong({ id: crypto.randomUUID(), title: title.trim(), artist: artist.trim(), blob: file, duration, userAdded: true, cover: "./covers/frecuencia.webp", created: Date.now() })
      navigate("/biblioteca", { state: { message: "Canción agregada a tu biblioteca." } })
    } catch { setErrors({ submit: "No se pudo guardar la canción. Comprueba el espacio disponible o prueba con un archivo más pequeño." }) }
    finally { setSaving(false) }
  }

  return <section className="subpage form-page"><span className="eyebrow"><Icon name="music" size={16} />TU BIBLIOTECA</span>
    <h1>Agregar canción<em>.</em></h1><p className="intro">Guarda un archivo de audio en la biblioteca de este navegador.</p>
    <form ref={form} onSubmit={submit} noValidate>
      <div className="fields">{[["title", "Título", title, setTitle, "Nombre de la canción"], ["artist", "Artista", artist, setArtist, "Nombre del artista"]].map(([id, label, value, change, placeholder]) =>
        <div className="field" key={id}><label htmlFor={id}>{label}</label>
          <input id={id} name={id} value={value} maxLength={100} placeholder={placeholder} onChange={e => change(e.target.value)} required aria-invalid={!!errors[id]} aria-describedby={errors[id] ? id+"-error" : undefined} />
          {errors[id] && <small className="err" id={id+"-error"}>{errors[id]}</small>}
        </div>)}</div>
      <div className="field"><label htmlFor="file">Archivo de audio</label>
        <label className="upload" htmlFor="file"><Icon name={file ? "check" : "addfile"} size={32} /><strong>{file ? file.name : "Elegir archivo"}</strong><span>MP3, WAV u OGG · Hasta 20 MB</span>
          <input type="file" id="file" name="file" accept="audio/*,.mp3,.wav,.ogg" onChange={e => setFile(e.target.files[0] || null)} required aria-invalid={!!errors.file} aria-describedby={errors.file ? "file-error" : undefined} /></label>
        {errors.file && <small className="err" id="file-error">{errors.file}</small>}</div>
      {errors.submit && <p role="alert" className="err">{errors.submit}</p>}
      <button type="submit" className="primary" disabled={saving}><Icon name="plus" size={17} />{saving ? "Guardando…" : "Guardar canción"}</button>
    </form>
  </section>
}
