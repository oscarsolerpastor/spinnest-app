import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button, Link, Message } from '@oscarsolerpastor/spinnest-ds'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '../services/firebase'
import AlbumsList from '../components/Albums/AlbumsList'
import { useCollections } from '../contexts/CollectionsContext'
import { getUserById } from '../services/api'
import usePageTitle from '../hooks/usePageTitle'

const CollectionDetailsPage = () => {
  const { id } = useParams()
  const [collection, setCollection] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [currentUser] = useAuthState(auth)
  const [userName, setUserName] = useState('Desconocido')
  const [userId, setUserId] = useState(null)
  const navigate = useNavigate()
  const { collections, collectionsLoaded } = useCollections()

  usePageTitle(collection?.name)

  useEffect(() => {
    // Hasta que lleguen las colecciones no se puede saber si existe.
    if (!collectionsLoaded) return

    const fetchCollection = async () => {
      try {
        const data = collections.find(collection => collection.id === id)
        if (!data) {
          throw new Error('Colección no encontrada')
        }
        setCollection(data)
        setError('')

        // Obtener el nombre del usuario creador de la colección
        const user = await getUserById(data.userId)
        setUserName(user.name)
        setUserId(user.id)
      } catch {
        setError(
          'Hubo un error al cargar la colección. Por favor, inténtalo de nuevo.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchCollection()
  }, [id, collections, collectionsLoaded])

  const handleBackClick = () => {
    navigate(-1)
  }

  if (loading) {
    return <p>Cargando...</p>
  }

  if (error) {
    return <Message message={error} />
  }

  if (!collection) {
    return <p>No se encontró la colección.</p>
  }

  const isOwner = currentUser && currentUser.uid === collection.userId

  return (
    <div className="p-4">
      <div className="mx-auto py-4">
        <h1 className="text-2xl font-bold mb-4">{collection.name}</h1>
        <p>
          <strong>Creada por:</strong>{' '}
          <Link href={`/user/${userId}`} label={userName} />
        </p>
        <p>
          <strong>Descripción:</strong> {collection.description}
        </p>
        <p>
          <strong>Privacidad:</strong>{' '}
          {collection.privacy === 'public' ? 'Pública' : 'Privada'}
        </p>
        <h2 className="text-xl font-semibold mt-4 mb-2">Álbumes</h2>
        <AlbumsList
          albums={collection.albums}
          showCollectedBy={false}
          showDetailsLink={true}
          showWishlistButton={false}
          showMyAlbumsButton={false}
        />
        {isOwner && (
          <div className="mt-2">
            <Button
              label="Editar Colección"
              onPress={() => navigate(`/edit-collection/${id}`)}
            />
          </div>
        )}
      </div>
      <div className="mt-6">
        <Button variant="ghost" label="Volver" onPress={handleBackClick} />
      </div>
    </div>
  )
}

export default CollectionDetailsPage
