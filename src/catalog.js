import tracks from "./tracks.json"

export { tracks }
export const sessions = [
  { id: "pulso", title: "Pulso nocturno", genre: "Electrónica", description: "Bajos insistentes y sintetizadores para después de medianoche." },
  { id: "costa", title: "Costa solar", genre: "Downtempo", description: "Dos instrumentales cálidos para acompañar la caída del sol." },
  { id: "orbita", title: "Órbita azul", genre: "Ambient", description: "Armonías lentas y ecos que se disuelven en el espacio." },
  { id: "cinta", title: "Cinta abierta", genre: "Lo-fi", description: "Teclas suaves y ritmos de cinta para bajar el volumen del día." },
]
export const featured = {
  id: "frecuencia", title: "Frecuencia alterna", genre: "Selección editorial",
  description: "Un recorrido entre sintetizadores nocturnos, ritmos cálidos y paisajes lo-fi.",
}
export const featuredTracks = ["neon", "sal", "paralaje", "lado-b"].map(id => tracks.find(t => t.id === id))
export function formatTime(seconds) {
  const whole = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0")
}

