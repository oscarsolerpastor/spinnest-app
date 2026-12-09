import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
// Después de index.css, para que los estilos del sistema de diseño prevalezcan.
import '@oscarsolerpastor/spinnest-ds/base.css'
import '@oscarsolerpastor/spinnest-ds/styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
