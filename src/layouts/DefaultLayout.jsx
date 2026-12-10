import { useRef } from 'react'
import Header from '../components/Commons/Header'
import RouteFocus from '../app/RouteFocus'
import { Footer } from '@oscarsolerpastor/spinnest-ds'

const DefaultLayout = ({ children }) => {
  const mainRef = useRef(null)

  return (
    <div className="flex flex-col min-h-screen">
      <RouteFocus mainRef={mainRef} />
      <Header />
      <main ref={mainRef} className="flex-grow bg-dark p-6 text-light">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default DefaultLayout
