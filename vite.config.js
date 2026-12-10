import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          // Dependencias que cambian poco, en chunks propios: cuando cambia el
          // código de la app (o llega una versión del sistema de diseño), el
          // navegador sigue usando estos desde la caché.
          // - Firebase sin Realtime Database ni Analytics, que se cargan
          //   aparte y más tarde (src/services/typing.js y firebase.js).
          // - react-aria no se agrupa: así sus partes van con la página que
          //   las usa (TextField solo se descarga con los formularios).
          groups: [
            {
              name: 'firebase',
              test: /node_modules[\\/](@firebase[\\/](?!database|analytics|installations)|firebase[\\/](?!database|analytics))/
            },
            {
              name: 'react',
              test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/
            }
          ]
        }
      }
    }
  }
})
