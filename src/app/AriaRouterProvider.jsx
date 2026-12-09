import { RouterProvider } from 'react-aria-components'
import { useHref, useNavigate } from 'react-router-dom'

// Los enlaces de @oscarsolerpastor/spinnest-ds (Link, NavItem, AlbumCard,
// CollectionCard…) son de react-aria y navegan con `href`. Este provider los
// conecta con react-router para que naveguen sin recargar la página.
// Tiene que estar dentro de <BrowserRouter>.
const AriaRouterProvider = ({ children }) => {
  const navigate = useNavigate()

  return (
    <RouterProvider navigate={navigate} useHref={useHref}>
      {children}
    </RouterProvider>
  )
}

export default AriaRouterProvider
