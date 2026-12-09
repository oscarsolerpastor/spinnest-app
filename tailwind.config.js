/**
 * Tailwind es temporal: el objetivo es quitarlo cuando todos los componentes
 * vengan de @oscarsolerpastor/spinnest-ds. Mientras tanto, los valores salen
 * de los tokens del sistema de diseño (variables CSS de styles.css), así que
 * un cambio en Figma llega también a lo que aún se pinta con Tailwind.
 *
 * Solo se mapea lo que tiene un token con el mismo valor. Lo que no lo tiene
 * (rounded-lg, text-xl, red-600/700, font-bold…) se queda con el valor por
 * defecto de Tailwind y se resolverá al sustituir el componente por el del DS.
 *
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    fontFamily: {
      sans: 'var(--font-family)',
      display: 'var(--font-family)',
      body: 'var(--font-family)'
    },
    extend: {
      // Nombres antiguos de la app -> rol del DS con el mismo valor.
      colors: {
        primary: 'var(--color-action-primary)',
        accent: 'var(--color-action-primary-hover)',
        secondary: 'var(--color-success)',
        dark: 'var(--color-background-page)',
        darkaccent: 'var(--color-background-surface)',
        light: 'var(--color-text-primary)',
        lightaccent: 'var(--color-text-primary-hover)',
        neutral: 'var(--color-text-tertiary)',
        neutralaccent: 'var(--color-text-secondary)',
        red: {
          500: 'var(--color-error)'
        }
      },
      spacing: {
        1: 'var(--space-1)',
        2: 'var(--space-2)',
        3: 'var(--space-3)',
        4: 'var(--space-4)',
        5: 'var(--space-5)',
        6: 'var(--space-6)',
        8: 'var(--space-8)',
        10: 'var(--space-10)'
      },
      borderRadius: {
        DEFAULT: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        '2xl': 'var(--radius-card)',
        '4xl': 'var(--radius-xl)',
        full: 'var(--radius-pill)'
      },
      borderWidth: {
        2: 'var(--border-width)'
      },
      ringWidth: {
        2: 'var(--focus-width)'
      },
      fontSize: {
        xs: ['var(--font-size-caption)', 'var(--line-height-xsmall)'],
        sm: ['var(--font-size-small)', 'var(--line-height-small)'],
        base: ['var(--font-size-body)', 'var(--line-height-medium)'],
        lg: ['var(--font-size-large)', 'var(--line-height-large)'],
        // El DS no tiene interlineado de 32px: se mantiene el de Tailwind.
        '2xl': ['var(--font-size-title-2)', '2rem'],
        '3xl': ['var(--font-size-title-1)', 'var(--line-height-xlarge)']
      },
      fontWeight: {
        normal: 'var(--font-weight-regular)',
        medium: 'var(--font-weight-medium)'
      }
    }
  },
  plugins: []
}
