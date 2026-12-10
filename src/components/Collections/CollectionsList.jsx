import { useEffect, useState } from 'react'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '../../services/firebase'
import { useCollections } from '../../contexts/CollectionsContext'
import { CollectionCard, Message } from '@oscarsolerpastor/spinnest-ds'

// headingLevel: nivel del nombre de cada colección, uno por debajo del título de la sección.
const CollectionsList = ({
  userId,
  collections,
  allUsers,
  headingLevel = 3
}) => {
  const [currentUser] = useAuthState(auth)
  const [collectionsState, setCollectionsState] = useState(collections || [])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { collections: contextCollections } = useCollections()

  useEffect(() => {
    if (collections) {
      setCollectionsState(collections)
      setLoading(false)
    }
  }, [collections])

  useEffect(() => {
    if (!collections) {
      if (!userId && !allUsers) return
      const fetchCollections = async () => {
        setLoading(true)
        try {
          let data = []
          if (allUsers) {
            data = contextCollections
          } else if (userId) {
            data = contextCollections.filter(
              collection => collection.userId === userId
            )
          }
          setCollectionsState(data)
        } catch (error) {
          console.error(error)
          setError(
            'Hubo un error al cargar las colecciones. Por favor, inténtalo de nuevo.'
          )
        } finally {
          setLoading(false)
        }
      }
      fetchCollections()
    }
  }, [userId, allUsers, collections, contextCollections])

  if (loading) {
    return <p>Cargando...</p>
  }

  if (error) {
    return (
      <div className="mt-4">
        <Message message={error} />
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 py-4">
      {collectionsState.map(collection => (
        <CollectionCard
          key={collection.id}
          name={collection.name}
          description={collection.description || undefined}
          covers={(collection.albums || []).map(album => ({
            src: album.image,
            alt: album.name
          }))}
          href={`/collection/${collection.id}`}
          showEdit={currentUser?.uid === collection.userId}
          editHref={`/edit-collection/${collection.id}`}
          headingLevel={headingLevel}
        />
      ))}
    </div>
  )
}

export default CollectionsList
