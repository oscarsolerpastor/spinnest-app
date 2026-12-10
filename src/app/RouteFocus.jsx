import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// Tiempo máximo que se espera a que la página nueva pinte su h1 (descarga de
// la página diferida o datos de Firestore). Pasado ese tiempo, el foco va a
// <main> para no dejarlo en el enlace pulsado.
const H1_TIMEOUT_MS = 3000

const focusElement = element => {
  element.setAttribute('tabindex', '-1')
  element.focus()
}

// En una SPA, cambiar de ruta no recarga la página: el foco se queda en el
// enlace pulsado y el lector de pantalla no anuncia nada. Al cambiar de ruta
// se lleva el foco al h1 de la nueva página, así se anuncia dónde estás y el
// teclado sigue desde el principio del contenido.
const RouteFocus = ({ mainRef }) => {
  const { pathname } = useLocation()
  // Ruta en la que ya se ha colocado el foco. Empieza con la de la primera
  // carga, donde el navegador ya pone el foco al principio. Comparar rutas (y
  // no «¿es el primer render?») aguanta que StrictMode repita el efecto.
  const handledPathname = useRef(pathname)

  useEffect(() => {
    if (handledPathname.current === pathname) return
    const main = mainRef.current
    if (!main) return

    // La ruta cuenta como atendida al mover el foco, no antes: si StrictMode
    // limpia el efecto mientras se espera, la segunda pasada vuelve a esperar.
    const focusFor = element => {
      handledPathname.current = pathname
      focusElement(element)
    }

    const h1 = main.querySelector('h1')
    if (h1) {
      focusFor(h1)
      return
    }

    // La página aún carga: se espera a que aparezca su h1.
    const observer = new MutationObserver(() => {
      const newH1 = main.querySelector('h1')
      if (!newH1) return
      cleanup()
      focusFor(newH1)
    })
    const timeout = setTimeout(() => {
      cleanup()
      focusFor(main)
    }, H1_TIMEOUT_MS)
    const cleanup = () => {
      observer.disconnect()
      clearTimeout(timeout)
    }
    observer.observe(main, { childList: true, subtree: true })

    // Si se cambia otra vez de ruta antes, se deja de esperar.
    return cleanup
  }, [pathname, mainRef])

  return null
}

export default RouteFocus
