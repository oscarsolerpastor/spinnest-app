import { useState, useEffect } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../services/firebase'
import { useNavigate } from 'react-router-dom'
import { Button, Link, Message, TextField } from '@oscarsolerpastor/spinnest-ds'
import { useAuthState } from 'react-firebase-hooks/auth'
import usePageTitle from '../hooks/usePageTitle'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [user] = useAuthState(auth)

  usePageTitle('Iniciar sesión')

  useEffect(() => {
    if (user) {
      navigate('/')
    }
  }, [user, navigate])

  const handleLogin = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await signInWithEmailAndPassword(auth, email, password)
      alert('User logged in successfully')
      navigate('/')
    } catch {
      setError(
        'Error logging in user. Please check your credentials and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto my-10 p-4">
      <h1 className="text-3xl font-medium mb-4">Bienvenido a Spinnest</h1>
      <p className="mb-4">
        Organiza y comparte tu colección de discos con tus amigos
      </p>
      <form onSubmit={handleLogin} className="space-y-4">
        <h2 className="text-2xl font-medium mb-2">Inicio de sesión</h2>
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
          autoComplete="current-password"
          isRequired
        />
        {error && <Message message={error} />}
        {/* Sin ancho completo hasta decidirlo: oscarsolerpastor/spinnest-ds#29 */}
        <div className="mt-2">
          <Button
            type="submit"
            label={loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
            isDisabled={loading}
          />
        </div>
        <p className="mt-4 block text-center">
          ¿No tienes cuenta?{' '}
          <Link href="/register" label="Regístrate aquí" />
        </p>
      </form>
    </div>
  )
}

export default LoginPage
