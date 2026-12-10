import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

const DS_MESSAGE =
  'Usa el componente del sistema de diseño (@oscarsolerpastor/spinnest-ds). Si no existe, se diseña primero en Figma: abre una issue en oscarsolerpastor/spinnest-ds.'

// Elementos HTML que el sistema de diseño ya cubre.
const dsRestrictedElements = [
  ['button', 'Button'],
  ['a', 'Link'],
  ['input', 'TextField o AlbumSelector'],
  ['textarea', 'TextField (variant="multiline")'],
  ['select', 'TextField (variant="select")'],
].map(([element, component]) => ({
  selector: `JSXOpeningElement[name.name='${element}']`,
  message: `No uses <${element}>: usa ${component}. ${DS_MESSAGE}`,
}))

const dsRestrictedImports = {
  paths: [
    {
      name: 'react-router-dom',
      importNames: ['Link', 'NavLink'],
      message: `Usa Link del sistema de diseño con href: AriaRouterProvider lo conecta con react-router. ${DS_MESSAGE}`,
    },
    {
      name: 'react-aria-components',
      message: `Usa los componentes del sistema de diseño, no react-aria directamente. ${DS_MESSAGE}`,
    },
  ],
  patterns: [
    {
      group: ['react-icons', 'react-icons/*'],
      message: `Usa Icon del sistema de diseño. ${DS_MESSAGE}`,
    },
  ],
}

export default [
  { ignores: ['dist'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    settings: { react: { version: 'detect' } },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      "react/prop-types": "off",
      'react/jsx-no-target-blank': 'off',
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      // La UI sale del sistema de diseño (CLAUDE.md): nada de controles propios.
      'no-restricted-syntax': ['error', ...dsRestrictedElements],
      'no-restricted-imports': ['error', dsRestrictedImports],
    },
  },
  {
    // Único punto de contacto con react-aria hasta que el sistema de diseño
    // reexporte RouterProvider: oscarsolerpastor/spinnest-ds#28.
    files: ['src/app/AriaRouterProvider.jsx'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          ...dsRestrictedImports,
          paths: dsRestrictedImports.paths.filter(
            p => p.name !== 'react-aria-components'
          ),
        },
      ],
    },
  },
  {
    // Pendientes de componente en el sistema de diseño. Quita cada fichero de
    // la lista cuando se resuelva su issue.
    // - Header y Navigation: oscarsolerpastor/spinnest-ds#26
    // - AlbumItem: oscarsolerpastor/spinnest-ds#25
    files: [
      'src/components/Commons/Header.jsx',
      'src/components/Commons/Navigation.jsx',
      'src/components/Albums/AlbumItem.jsx',
    ],
    rules: {
      'no-restricted-syntax': 'off',
      'no-restricted-imports': 'off',
    },
  },
]
