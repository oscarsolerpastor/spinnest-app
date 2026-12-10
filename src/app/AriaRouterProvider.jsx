import { RouterProvider } from 'react-aria-components'
import { useHref, useNavigate } from 'react-router-dom'

// Una URL con esquema (https:, mailto:…) o que empieza por // sale de la app.
const isExternal = href => /^([a-z][a-z\d+.-]*:|\/\/)/i.test(href)

// useHref de react-router trata cualquier href como una ruta de la app, así
// que una URL externa acabaría como «/ruta/actual/https:/…». Las externas
// pasan tal cual.
const useRouterHref = href => {
  const routerHref = useHref(href)
  return isExternal(href) ? href : routerHref
}

// Los enlaces de @oscarsolerpastor/spinnest-ds (Link, NavItem, AlbumCard,
// CollectionCard…) son de react-aria y navegan con `href`. Este provider los
// conecta con react-router para que naveguen sin recargar la página.
// Tiene que estar dentro de <BrowserRouter>.
const AriaRouterProvider = ({ children }) => {
  const navigate = useNavigate()

  return (
    <RouterProvider navigate={navigate} useHref={useRouterHref}>
      {children}
    </RouterProvider>
  )
}

export default AriaRouterProvider
