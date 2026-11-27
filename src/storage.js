const DB_NAME = "kodigo-music"
const STORE = "songs"

async function withSongs(mode, action) {
  const db = await new Promise((resolve, reject) => {
    const open = indexedDB.open(DB_NAME, 1)
    open.onupgradeneeded = () => open.result.createObjectStore(STORE, { keyPath: "id" })
    open.onsuccess = () => resolve(open.result)
    open.onerror = () => reject(open.error)
  })
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE, mode)
      const request = action(transaction.objectStore(STORE))
      transaction.oncomplete = () => resolve(request.result)
      transaction.onabort = () => reject(transaction.error)
      transaction.onerror = () => reject(transaction.error)
    })
  } finally { db.close() }
}
export const loadSongs = () => withSongs("readonly", store => store.getAll())
export const storeSong = song => withSongs("readwrite", store => store.add(song))
export function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem("kodigo-favorites") || "[]")
    return Array.isArray(saved) ? saved.filter(id => typeof id === "string") : []
  } catch { return [] }
}
export function audioDuration(file) {
  return new Promise((resolve, reject) => {
    const audio = new Audio()
    const url = URL.createObjectURL(file)
    const finish = () => {
      const seconds = audio.duration
      clearTimeout(timer)
      audio.onloadedmetadata = null
      audio.onerror = null
      audio.removeAttribute("src")
      audio.load()
      URL.revokeObjectURL(url)
      if (Number.isFinite(seconds) && seconds > 0) resolve(seconds)
      else reject(new Error("Tu navegador no puede leer este audio. Prueba con un MP3 o WAV."))
    }
    const timer = setTimeout(finish, 12000)
    audio.onloadedmetadata = finish
    audio.onerror = finish
    audio.preload = "metadata"
    audio.src = url
  })
}

