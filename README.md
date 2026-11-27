# Kodigo Music

Aplicación de música desarrollada con React, Vite y React Router DOM. Incluye ocho instrumentales originales, cuatro sesiones temáticas y una selección editorial. El catálogo, los audios, las portadas y las dependencias de producción se sirven desde el mismo sitio.

## Sitio web

[Abrir Kodigo Music en Vercel](https://kodigo-music-six-weld.vercel.app/)

## Cómo funciona

| Requisito | Implementación |
| --- | --- |
| React y componentes reutilizables | `SessionCard` presenta cada sesión. `TrackList` muestra pistas en Inicio, Biblioteca y el detalle de cada sesión. `FavoriteButton` alterna los favoritos de cada pista. |
| Rutas de una SPA | `HashRouter`, `Routes`, `Route`, `Link` y `NavLink` gestionan las rutas. Las direcciones con `#` funcionan incluso al recargar páginas internas en un hosting estático. |
| Estado | `useState` maneja la pista seleccionada, la reproducción, el volumen, los filtros y el formulario. `useEffect` conecta los eventos de audio y recupera los datos del navegador. |
| Persistencia | Los favoritos se guardan en `localStorage`. Los archivos de audio y sus datos se guardan en IndexedDB del dispositivo. |
| Formulario validado | Título, artista y archivo son obligatorios. Los textos se validan después de quitar espacios. El formulario comprueba el tamaño y espera a que el navegador pueda leer la duración del audio. |
| Diseño responsive | La cuadrícula de portadas pasa de cuatro a dos columnas en móvil. La navegación y el reproductor se reorganizan para pantallas estrechas. |
| Despliegue | Vite genera `dist/`. Netlify puede publicar esa carpeta directamente o ejecutar `npm run build` con la configuración de `netlify.toml`. |

## Recorrido de prueba

1. En **Inicio**, pulsa **Escuchar sesión**. Usa pausa, siguiente y la barra de progreso. Abre **Ver pistas** para consultar las cuatro canciones de la selección editorial.
2. Pulsa el corazón junto a una canción. Abre **Biblioteca** y recarga para comprobar que la favorita sigue allí. Vuelve a pulsar el corazón para quitarla.
3. En **Agregar canción**, pulsa **Guardar canción** con los campos vacíos. Cada campo muestra un mensaje de validación.
4. Escribe un título y un artista. Selecciona un MP3, WAV u OGG compatible de hasta 20 MB. Para una prueba rápida puedes usar cualquier WAV incluido en `public/audio/`.
5. Guarda, recarga la biblioteca, selecciona **Agregadas** y reproduce la canción. Cada visitante tiene su propia biblioteca en el navegador que utiliza.

## Dónde editar

| Archivo o carpeta | Contenido |
| --- | --- |
| `src/main.jsx` | Rutas, estado de la biblioteca y estructura compartida. |
| `src/components/` | Barra de navegación, tarjetas de sesión, lista de pistas y reproductor. |
| `src/pages/` | Inicio, Biblioteca, Agregar canción y detalle de sesión. |
| `src/usePlayer.js` | Control del audio, avance automático, volumen y búsqueda dentro de una pista. |
| `src/storage.js` | Persistencia y lectura de la duración de archivos seleccionados. |
| `src/catalog.js` y `src/tracks.json` | Sesiones, artistas ficticios y metadatos del catálogo. |
| `src/styles.css` | Diseño de escritorio y móvil. |
| `public/` | Audios, portadas y avisos de licencia de las dependencias. |
| `dist/` | Versión compilada para servir o publicar. |

# kodigo-music
