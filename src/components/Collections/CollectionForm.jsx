import { useState } from 'react'
import {
  AlbumSelector,
  Button,
  Message,
  TextField
} from '@oscarsolerpastor/spinnest-ds'


const privacyOptions = [
  { id: 'public', label: 'Pública' },
  { id: 'private', label: 'Privada' }
]
const CollectionForm = ({
  initialName = '',
  initialDescription = '',
  initialPrivacy = 'public',
  initialAlbums = [],
  userAlbums = [],
  onSubmit,
  onDelete,
  onCancel,
  submitButtonText = 'Crear Colección'
}) => {
  const [name, setName] = useState(initialName)
  const [description, setDescription] = useState(initialDescription)
  const [privacy, setPrivacy] = useState(initialPrivacy)
  const [selectedAlbums, setSelectedAlbums] = useState(initialAlbums)
  const [error, setError] = useState('')

  const handleAlbumChange = album => {
    setSelectedAlbums(prev => {
      if (prev.some(a => a.id === album.id)) {
        return prev.filter(a => a.id !== album.id)
      } else {
        return [...prev, album]
      }
    })
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!name || selectedAlbums.length === 0) {
      setError('La colección debe tener al menos un nombre y un álbum.')
      return
    }
    onSubmit({ name, description, privacy, albums: selectedAlbums })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl mx-0">
      <TextField
        label="Nombre"
        value={name}
        onChange={setName}
        placeholder="Nombre de la colección"
        isRequired
      />
      <TextField
        label="Descripción"
        variant="multiline"
        value={description}
        onChange={setDescription}
        placeholder="Descripción de la colección"
      />
      <TextField
        label="Privacidad"
        variant="select"
        items={privacyOptions}
        value={privacy}
        onChange={setPrivacy}
      />
      {/* Grupo temporal hasta que el sistema de diseño tenga uno: oscarsolerpastor/spinnest-ds#32 */}
      <div role="group" aria-labelledby="collection-albums-label">
        <p
          id="collection-albums-label"
          className="text-sm font-medium text-light mb-2"
        >
          Álbumes
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {userAlbums.map(album => (
            <AlbumSelector
              key={album.id}
              name={album.name}
              artist={album.artist}
              coverSrc={album.image}
              value={album.id}
              isSelected={selectedAlbums.some(a => a.id === album.id)}
              onChange={() => handleAlbumChange(album)}
            />
          ))}
        </div>
      </div>
      {error && <Message message={error} />}
      <div className="mt-2 flex flex-wrap gap-2">
        <Button type="submit" label={submitButtonText} />
        {onDelete && (
          <Button variant="danger" label="Eliminar Colección" onPress={onDelete} />
        )}
        {onCancel && (
          <Button
            variant="ghost"
            label="Volver a Colecciones"
            onPress={onCancel}
          />
        )}
      </div>
    </form>
  )
}

export default CollectionForm
