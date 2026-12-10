import { useState, useEffect } from 'react'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth, db } from '../services/firebase'
import { doc, setDoc } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'
import { Button, Link, Message, TextField } from '@oscarsolerpastor/spinnest-ds'
import { useAuthState } from 'react-firebase-hooks/auth'
import usePageTitle from '../hooks/usePageTitle'

const RegisterPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [user] = useAuthState(auth)

  usePageTitle('Registro')

  useEffect(() => {
    if (user) {
      navigate('/')
    }
  }, [user, navigate])

  const handleRegister = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      )
      const user = userCredential.user

      await updateProfile(user, { displayName: name })
      await user.reload()
      const updatedUser = auth.currentUser

      await setDoc(doc(db, 'users', updatedUser.uid), {
        name: updatedUser.displayName || 'Usuario desconocido',
        email
      })

      alert('User registered successfully')
      navigate('/')
    } catch {
      setError('Error registering user. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto my-10 p-4">
      <h1 className="text-3xl font-medium mb-4">Bienvenido a Spinnest</h1>
      <p className="mb-4">Comparte tu colección de discos con tus amigos</p>
      <form onSubmit={handleRegister} className="space-y-4">
        <h2 className="text-2xl font-medium mb-2">Registro</h2>
        <TextField
          label="Nombre"
          value={name}
          onChange={setName}
          placeholder="Escribe tu nombre"
          autoComplete="name"
          isRequired
        />
        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="Escribe tu email"
          autoComplete="email"
          isRequired
        />
        <TextField
          label="Contraseña"
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="Escribe tu contraseña"
          autoComplete="new-password"
          isRequired
        />
        {error && <Message message={error} />}
        {/* Sin ancho completo hasta decidirlo: oscarsolerpastor/spinnest-ds#29 */}
        <div className="mt-2">
          <Button
            type="submit"
            label={loading ? 'Registrando usuario...' : 'Regístrate'}
            isDisabled={loading}
          />
        </div>
        <p className="mt-4 block text-center">
          ¿Tienes cuenta?{' '}
          <Link href="/login" label="Inicia sesión" />
        </p>
      </form>
    </div>
  )
}

export default RegisterPage
