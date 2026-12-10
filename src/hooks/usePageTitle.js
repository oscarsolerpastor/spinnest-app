import { useEffect } from 'react'

const APP_NAME = 'Spinnest App'

// Título de la pestaña de cada página: «Explorar · Spinnest App». Es lo primero
// que anuncia un lector de pantalla y lo que se ve en el historial y las
// pestañas (WCAG 2.4.2). Sin nombre (página cargando), solo el de la app.
const usePageTitle = name => {
  useEffect(() => {
    document.title = name ? `${name} · ${APP_NAME}` : APP_NAME
  }, [name])
}

export default usePageTitle
