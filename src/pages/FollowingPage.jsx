import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '../services/firebase'
import UsersList from '../components/Users/UsersList'
import usePageTitle from '../hooks/usePageTitle'

const FollowingPage = () => {
  const [user] = useAuthState(auth)

  usePageTitle('Siguiendo')

  if (!user) {
    return <div>Cargando...</div>
  }

  return (
    <div>
      <h1 className="text-2xl font-medium mb-4">Siguiendo</h1>
      <UsersList userId={user.uid} filterType="following" headingLevel={2} />
    </div>
  )
}

export default FollowingPage
