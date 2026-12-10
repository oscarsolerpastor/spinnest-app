import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '../services/firebase'
import { useNavigate } from 'react-router-dom'
import { Button } from '@oscarsolerpastor/spinnest-ds'
import CollectionsList from '../components/Collections/CollectionsList'
import { useCollections } from '../contexts/CollectionsContext'
import usePageTitle from '../hooks/usePageTitle'

const UserCollectionsPage = () => {
  const [user] = useAuthState(auth)
  const { collections } = useCollections()
  const navigate = useNavigate()

  const userCollections = collections.filter(
    collection => collection.userId === user?.uid
  )

  usePageTitle('Tus colecciones')

  return (
    <div>
      <h1 className="text-2xl font-medium mb-4">Tus colecciones</h1>
      <div className="mt-2">
        <Button
          label="Añadir colección"
          onPress={() => navigate('/add-collection')}
        />
      </div>
      {userCollections.length > 0 ? (
        <CollectionsList collections={userCollections} headingLevel={2} />
      ) : (
        <p className="mt-4">No has añadido ninguna colección todavía.</p>
      )}
    </div>
  )
}

export default UserCollectionsPage
