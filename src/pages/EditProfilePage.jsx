import { useNavigate } from 'react-router-dom'
import { Button } from '@oscarsolerpastor/spinnest-ds'
import EditUser from '../components/Users/EditUser'

const EditProfilePage = () => {
  const navigate = useNavigate()

  const handleCancel = () => {
    navigate('/profile') // Navega a la página de perfil de usuario
  }

  return (
    <div>
      <h2 className="text-2xl font-medium mb-4">Editar Perfil</h2>
      <EditUser />
      <div className="mt-4">
        <Button variant="ghost" label="Cancelar" onPress={handleCancel} />
      </div>
    </div>
  )
}

export default EditProfilePage
