import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth, db } from '../services/firebase'
import { useAlbums } from '../contexts/AlbumsContext'
import { useWishlist } from '../contexts/WishlistContext'
import {
  getAlbumById,
  addToMyAlbums,
  removeFromMyAlbums,
  addToWishlist,
  removeFromWishlist
} from '../services/api'
import { Button, Icon, Link, Message } from '@oscarsolerpastor/spinnest-ds'
import { doc, getDoc } from 'firebase/firestore'
import usePageTitle from '../hooks/usePageTitle'

const AlbumDetailsPage = ({ showCollectedBy = true }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [album, setAlbum] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isInMyAlbums, setIsInMyAlbums] = useState(false)
  const [isInWishlist, setIsInWishlist] = useState(false)
  const [wishlistUserNames, setWishlistUserNames] = useState([]) // Estado para los nombres de los usuarios en la wishlist
  const [currentUser] = useAuthState(auth)
  const { addAlbum, removeAlbum } = useAlbums()
  const { wishlist, addToWishlistContext, removeFromWishlistContext } =
    useWishlist()

  usePageTitle(album?.name)

  useEffect(() => {
    const fetchAlbum = async () => {
      try {
        const albumData = await getAlbumById(id)
        if (!albumData) {
          throw new Error('Álbum no encontrado en Firestore')
        }
        setAlbum(albumData)
        setIsInMyAlbums(albumData.userIds?.includes(currentUser?.uid) || false)
        setIsInWishlist(wishlist.some(item => item.albumId === albumData.id))

        // Obtener los nombres de los usuarios que tienen el álbum en su wishlist
        const userNames = await Promise.all(
          wishlist
            .filter(item => item.albumId === albumData.id)
            .map(async item => {
              const userDoc = await getDoc(doc(db, 'users', item.userId))
              return userDoc.exists()
                ? { name: userDoc.data().name, id: item.userId }
                : { name: 'Desconocido', id: null }
            })
        )
        setWishlistUserNames(userNames)
      } catch {
        setError('Error fetching album. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchAlbum()
  }, [id, currentUser, wishlist])

  const handleMyAlbumsClick = async () => {
    if (!currentUser?.uid) return

    if (isInMyAlbums) {
      const confirmDelete = window.confirm(
        '¿Seguro que quieres eliminar este álbum de tu colección?'
      )
      if (!confirmDelete) return

      try {
        await removeFromMyAlbums(currentUser.uid, album.id)
        setIsInMyAlbums(false)
        removeAlbum(album.id)
      } catch (error) {
        console.error('Error eliminando álbum:', error)
      }
    } else {
      try {
        await addToMyAlbums(currentUser.uid, album)
        setIsInMyAlbums(true)
        addAlbum(album)
      } catch (error) {
        console.error('Error añadiendo álbum:', error)
      }
    }
  }

  const handleWishlistClick = async () => {
    if (!currentUser?.uid) return

    if (isInWishlist) {
      try {
        await removeFromWishlist(currentUser.uid, album.id)
        setIsInWishlist(false)
        removeFromWishlistContext(album.id)
      } catch (error) {
        console.error('Error eliminando álbum de la wishlist:', error)
      }
    } else {
      try {
        await addToWishlist(currentUser.uid, album)
        setIsInWishlist(true)
        addToWishlistContext({
          albumId: album.id,
          albumName: album.name,
          albumArtist: album.artist,
          albumYear: album.year,
          albumGenre: album.genre,
          albumLabel: album.label,
          albumImage: album.image,
          addedAt: new Date().toISOString(),
          userId: currentUser.uid // Asegúrate de incluir el userId
        })
      } catch (error) {
        console.error('Error añadiendo álbum a la wishlist:', error)
      }
    }
  }

  const handleBackClick = () => {
    navigate(-1)
  }

  if (loading) return <p>Cargando...</p>
  if (error) return <Message message={error} />
  if (!album) return <p>Álbum no encontrado.</p>

  return (
    <div className="max-w-7xl p-4 mb-5 rounded-lg grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="md:sticky top-4 self-start">
        <img
          src={album.image}
          alt={album.name}
          className="max-w-full h-auto rounded-lg shadow-lg"
        />
      </div>
      <div className="overflow-y-auto">
        <h1 className="my-4 text-3xl font-medium text-light">{album.name}</h1>
        <p className="text-lg text-light">
          {album.artist || 'Artista desconocido'}
        </p>
        <p className="text-lg text-light">{album.year || 'Año desconocido'}</p>
        <p className="text-lg text-light">
          {album.genre || 'Género desconocido'}
        </p>
        <p className="text-lg text-light">
          {album.label || 'Sello desconocido'}
        </p>
        <p className="text-lg text-light">
          {album.country || 'País desconocido'}
        </p>
        <p className="text-lg text-light">
          {album.released || 'Fecha de lanzamiento desconocida'}
        </p>
        <p className="text-lg text-light">{album.notes || 'Sin notas'}</p>
        <p className="text-lg text-light">
          {Array.isArray(album.formats)
            ? album.formats.join(', ')
            : album.formats || 'Formato desconocido'}
        </p>
        <p className="text-lg text-light">
          {album.lowest_price
            ? `$${album.lowest_price}`
            : 'Precio no disponible'}
        </p>
        <p className="text-lg text-light">
          {Array.isArray(album.styles)
            ? album.styles.join(', ')
            : album.styles || 'Estilos no disponibles'}
        </p>
        <p className="text-lg text-light">
          Rating: {album.rating || 'Sin rating'}
        </p>
        <p className="text-lg text-light">
          Rating Count: {album.rating_count || 0}
        </p>
        <p className="text-lg text-light">
          Credits: {album.credits || 'Créditos no disponibles'}
        </p>
        {/* Enlaces externos sin aviso de pestaña nueva: oscarsolerpastor/spinnest-ds#34 */}
        <Link
          href={album.discogs_url}
          target="_blank"
          rel="noopener noreferrer"
          label="Ver en Discogs"
        />
        <ol className="list-decimal list-inside text-lg text-light mt-4">
          {Array.isArray(album.tracklist)
            ? album.tracklist.map((track, index) => (
                <li key={index}>{track}</li>
              ))
            : 'Sin lista de pistas'}
        </ol>
        {album.videos?.length > 0 && (
          <div className="mt-4">
            <h2 className="text-2xl font-medium text-light">Vídeos</h2>
            {album.videos.map((video, index) => (
              <div key={index} className="mt-2">
                <Link
                  href={video.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  label={video.title}
                />
              </div>
            ))}
          </div>
        )}
        {showCollectedBy && (
          <p className="text-lg text-light mt-4">
            Añadido por:{' '}
            {album.userNames
              ? album.userNames.map((name, index) => (
                  <Link
                    key={index}
                    href={`/user/${album.userIds[index]}`}
                    label={name}
                  />
                ))
              : 'N/A'}
          </p>
        )}
        {showCollectedBy && (
          <p className="text-lg text-light">
            En wishlist de:{' '}
            {wishlistUserNames.length > 0
              ? wishlistUserNames.map((user, index) => (
                  <Link
                    key={index}
                    href={`/user/${user.id}`}
                    label={user.name}
                  />
                ))
              : 'N/A'}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button
            variant={isInMyAlbums ? 'secondary' : 'primary'}
            label={isInMyAlbums ? 'Eliminar de mis albums' : 'Añadir a mis albums'}
            onPress={handleMyAlbumsClick}
          />
          {!isInMyAlbums && (
            <Button
              variant="ghost"
              label={isInWishlist ? 'Eliminar de wishlist' : 'Añadir a wishlist'}
              showIcon
              icon={isInWishlist ? <Icon.HeartFilled /> : <Icon.Heart />}
              onPress={handleWishlistClick}
            />
          )}
        </div>
        <div className="mt-6">
          <Button variant="ghost" label="Volver" onPress={handleBackClick} />
        </div>
      </div>
    </div>
  )
}

export default AlbumDetailsPage
