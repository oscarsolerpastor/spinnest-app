import EditCollection from '../components/Collections/EditCollection'
import usePageTitle from '../hooks/usePageTitle'

const EditCollectionPage = () => {
  usePageTitle('Editar colección')

  return (
    <div>
      <h1 className="text-2xl font-medium mb-4">Editar colección</h1>
      <EditCollection />
    </div>
  )
}

export default EditCollectionPage
