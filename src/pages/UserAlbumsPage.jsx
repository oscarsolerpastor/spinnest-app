import { useEffect, useState } from 'react'
import { useAlbums } from '../contexts/AlbumsContext'
import { removeFromMyAlbums } from '../services/api'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '../services/firebase'
import { useNavigate } from 'react-router-dom'
import AlbumsList from '../components/Albums/AlbumsList'
import { Button, TextField } from '@oscarsolerpastor/spinnest-ds'
import { albumSortOptions } from '../constants/albumSortOptions'
import usePageTitle from '../hooks/usePageTitle'

const UserAlbumsPage = () => {
  const { userAlbums, fetchUserAlbums, removeAlbum } = useAlbums()
  const [user] = useAuthState(auth)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortCriteria, setSortCriteria] = useState('dateAddedDesc')
  const navigate = useNavigate()
  const [setError] = useState('')

  usePageTitle('Tus álbumes')

  useEffect(() => {
    if (user) {
      fetchUserAlbums()
    }
  }, [user, fetchUserAlbums])

  const handleRemoveFromMyAlbums = async albumId => {
    try {
      await removeFromMyAlbums(user.uid, albumId)
      removeAlbum(albumId)
    } catch {
      setError(
        'Error eliminando álbum de mis albums. Por favor, inténtalo de nuevo.'
      )
    }
  }

  const filteredAlbums = userAlbums
    .filter(
      album =>
        album.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        album.artist.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortCriteria) {
        case 'dateAddedDesc':
          return new Date(b.dateAdded) - new Date(a.dateAdded)
        case 'dateAddedAsc':
          return new Date(a.dateAdded) - new Date(b.dateAdded)
        case 'yearDesc':
          return b.year - a.year
        case 'yearAsc':
          return a.year - b.year
        case 'genre':
          return a.genre.localeCompare(b.genre)
        case 'artistAsc':
          return a.artist.localeCompare(b.artist)
        case 'artistDesc':
          return b.artist.localeCompare(a.artist)
        case 'albumAsc':
          return a.name.localeCompare(b.name)
        case 'albumDesc':
          return b.name.localeCompare(a.name)
        default:
          return 0
      }
    })

  return (
    <div>
      <h1 className="text-2xl font-medium mb-4">Tus álbumes</h1>
      <div className="my-2">
        {/* Botón que navega hasta que haya un Link con aspecto de botón: oscarsolerpastor/spinnest-ds#24 */}
        <Button
          label="Añadir nuevo álbum"
          onPress={() => navigate('/add-album')}
        />
      </div>
      <div className="flex flex-col md:flex-row items-center gap-5 my-4 w-full">
        <div className="w-full md:w-80">
          <TextField
            label="Buscar"
            type="search"
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Buscar por artista o álbum"
          />
        </div>
        <div className="w-full md:w-80">
          <TextField
            label="Ordenar por"
            variant="select"
            items={albumSortOptions}
            value={sortCriteria}
            onChange={setSortCriteria}
          />
        </div>
      </div>
      {userAlbums.length > 0 ? (
        <AlbumsList
          albums={filteredAlbums}
          handleRemoveFromMyAlbums={handleRemoveFromMyAlbums}
        />
      ) : (
        <p className="mt-4">No has añadido ningún álbum todavía.</p>
      )}
    </div>
  )
}

export default UserAlbumsPage
