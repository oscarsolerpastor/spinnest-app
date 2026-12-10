import { useState, useEffect } from 'react'
import { doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore'
import {
  updateEmail,
  updatePassword,
  deleteUser,
  sendEmailVerification
} from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import { Button, Message, TextField } from '@oscarsolerpastor/spinnest-ds'
import { auth, db } from '../../services/firebase'
import { useAuthState } from 'react-firebase-hooks/auth'

const EditUser = () => {
  const [user] = useAuthState(auth)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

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

  const handleSaveChanges = async e => {
    e.preventDefault()
    setError('')
    try {
      if (user) {
        // Update Firestore
        await updateDoc(doc(db, 'users', user.uid), {
          name,
          email
        })

        // Update Auth
        if (email !== user.email) {
          await updateEmail(user, email)
          await sendEmailVerification(user)
          alert(
            'Verification email sent. Please verify your new email before logging in again.'
          )
        }
        if (password) {
          await updatePassword(user, password)
        }

        alert('Changes saved successfully')
      }
    } catch {
      setError('Error updating user. Please try again.')
    }
  }

  const handleDeleteAccount = async () => {
    setError('')
    try {
      if (user) {
        // Delete user from Firestore
        await deleteDoc(doc(db, 'users', user.uid))

        // Delete user from Auth
        await deleteUser(user)

        alert('User account deleted successfully')
        navigate('/login') // Redirigir a la página de inicio de sesión
      }
    } catch {
      setError('Error deleting user. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSaveChanges} className="space-y-4 max-w-3xl mx-0">
      <h2 className="text-2xl font-medium mb-4">Perfil de usuario</h2>
      <TextField
        label="Nombre"
        value={name}
        onChange={setName}
        placeholder="Escribe tu nombre"
        autoComplete="name"
      />
      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={setEmail}
        placeholder="Escribe tu email"
        autoComplete="email"
      />
      <TextField
        label="Contraseña"
        type="password"
        value={password}
        onChange={setPassword}
        placeholder="Escribe aquí tu contraseña"
        autoComplete="new-password"
      />
      {error && <Message message={error} />}
      <div className="mt-2 flex flex-wrap gap-2">
        <Button type="submit" label="Guardar cambios" />
        <Button
          variant="danger"
          label="Borrar cuenta"
          onPress={handleDeleteAccount}
        />
      </div>
    </form>
  )
}

export default EditUser
