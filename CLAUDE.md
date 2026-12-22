# Spinnest App

App para que coleccionistas organicen sus discos de vinilo y los compartan con otros usuarios. React 19 + Vite 8, JavaScript (la migración a TypeScript está prevista), Firebase (Auth y Firestore) y react-router 7. Se despliega en Vercel.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en <http://localhost:5173>. |
| `npm run build` | Build de producción en `dist/`. |
| `npm run lint` | ESLint. Tiene que acabar con 0 errores. |

Las claves de Firebase van en `.env.local` (`VITE_API_KEY`, `VITE_PROJECT_ID`…). Nunca se suben al repo. [`.env.example`](.env.example) lista las variables sin valores. Las previews de Vercel usan un proyecto de Firebase de pruebas y no el de producción: ver [`docs/firebase-entornos.md`](docs/firebase-entornos.md).

Todo lo que empieza por `VITE_` acaba en el JavaScript que se descarga el navegador. Ahí no puede ir ningún secreto.

### Instalar dependencias

`@oscarsolerpastor/spinnest-ds` sale de GitHub Packages y pide un token con `read:packages`. `.npmrc` lo lee de la variable de entorno:

```bash
GITHUB_PACKAGES_TOKEN=$(gh auth token) npm install
```

## Sistema de diseño

La UI sale de [`@oscarsolerpastor/spinnest-ds`](https://github.com/oscarsolerpastor/spinnest-ds), y Figma es la fuente de la verdad.

- **No se crean componentes de UI en la app.** Si falta un componente, una variante o un token, se diseña primero en Figma, luego se añade al sistema de diseño y después se usa aquí. No se parchea en la app.
- **Solo tokens.** Nada de `#hex`, `rgb()` ni medidas a mano. Para estilos propios se usan las variables del sistema de diseño (`var(--color-text-primary)`, `var(--space-4)`…).
- **Tailwind es temporal.** Su tema apunta a los tokens (`tailwind.config.js`), y el objetivo es quitarlo. No añadas colores ni valores nuevos al tema. Para código nuevo, mejor componentes del sistema de diseño y CSS con tokens que clases de Tailwind.
- Los componentes son de react-aria: los botones usan `onPress` (no `onClick`) y los enlaces usan `href`. `src/app/AriaRouterProvider.jsx` hace que esos enlaces naveguen con react-router sin recargar la página.
- `npm run lint` lo vigila: da error si se usan `<button>`, `<a>`, `<input>`, `<textarea>` o `<select>`, el `Link` de react-router, `react-aria-components` o `react-icons`. Las excepciones temporales (en `eslint.config.js` o con `eslint-disable-next-line`) siempre apuntan a la issue de `spinnest-ds` que las resolverá.
- Los estilos del sistema de diseño (`base.css` y `styles.css`) se importan en `src/main.jsx`, después de `index.css`.
- Las versiones nuevas del sistema de diseño llegan solas. Dependabot abre una PR cada día si hay versión nueva, y el workflow `CI` la fusiona si pasa el lint y el build y no es *major*. Las *major* se revisan a mano, leyendo antes las Releases del sistema de diseño.

## Flujo de trabajo

- Nunca se trabaja en `main`. Todo entra por PR desde una rama `<tipo>/<descripcion-en-kebab-case>` (`feat/`, `fix/`, `chore/`, `refactor/`, `docs/`).
- Cada PR pasa el workflow `CI` (lint y build).
- Los textos de la interfaz están en español.

@AGENTS.md
