import { useState, useEffect } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../services/firebase'
import { useAuthState } from 'react-firebase-hooks/auth'
import { useNavigate } from 'react-router-dom'
import { Button, Link } from '@oscarsolerpastor/spinnest-ds'
import { signOut } from 'firebase/auth'
import usePageTitle from '../hooks/usePageTitle'

const UserDetailsPage = () => {
  const [user] = useAuthState(auth)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  usePageTitle('Tu perfil')

  useEffect(() => {
    if (user) {
      const fetchUserData = async () => {
        const userDoc = await getDoc(doc(db, 'users', user.uid))
        if (userDoc.exists()) {
          const userData = userDoc.data()
          setName(userData.name)
          setEmail(userData.email)
        }
      }
      fetchUserData()
    }
  }, [user])

  const handleEditProfile = () => {
    navigate('/edit-profile')
  }

  const handleSignOut = async () => {
    try {
      await signOut(auth)
      navigate('/login')
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-medium mb-4">Tu perfil</h1>
      <p className="mb-2">
        <strong>Nombre:</strong> {name}
      </p>
      <p className="mb-4">
        <strong>Email:</strong> {email}
      </p>
      <div className="mt-2 flex flex-wrap gap-4">
        <Button label="Editar Perfil" onPress={handleEditProfile} />
        <Button
          variant="secondary"
          label="Cerrar sesión"
          onPress={handleSignOut}
        />
      </div>
      <p className="mt-4">
        <Link href={`/user/${user?.uid}`} label="Ver mi perfil" />
      </p>
    </div>
  )
}

export default UserDetailsPage
