// Opciones de «Ordenar por» en Explorar y en Tus álbumes, para TextField (variant="select").
// Los `id` son los criterios que entiende el `sort` de cada página.
export const albumSortOptions = [
  { id: 'dateAddedDesc', label: 'Añadidos recientemente' },
  { id: 'dateAddedAsc', label: 'Añadidos hace más tiempo' },
  { id: 'artistAsc', label: 'Artista (de la A a la Z)' },
  { id: 'artistDesc', label: 'Artista (de la Z a la A)' },
  { id: 'albumAsc', label: 'Álbum (de la A a la Z)' },
  { id: 'albumDesc', label: 'Álbum (de la Z a la A)' },
  { id: 'yearDesc', label: 'Año (más nuevos)' },
  { id: 'yearAsc', label: 'Año (más antiguos)' },
  { id: 'genre', label: 'Género' }
]
