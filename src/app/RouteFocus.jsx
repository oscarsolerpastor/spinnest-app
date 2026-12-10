import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// En una SPA, cambiar de ruta no recarga la página: el foco se queda en el
// enlace pulsado y el lector de pantalla no anuncia nada. Al cambiar de ruta
// se lleva el foco al h1 de la nueva página (o a <main> si aún carga), así se
// anuncia dónde estás y el teclado sigue desde el principio del contenido.
const RouteFocus = ({ mainRef }) => {
  const { pathname } = useLocation()
  // Ruta en la que ya se ha colocado el foco. Empieza con la de la primera
  // carga, donde el navegador ya pone el foco al principio. Comparar rutas (y
  // no «¿es el primer render?») aguanta que StrictMode repita el efecto.
  const handledPathname = useRef(pathname)

  useEffect(() => {
    if (handledPathname.current === pathname) return
    handledPathname.current = pathname
    const main = mainRef.current
    if (!main) return
    const target = main.querySelector('h1') || main
    target.setAttribute('tabindex', '-1')
    target.focus()
  }, [pathname, mainRef])

  return null
}

export default RouteFocus
