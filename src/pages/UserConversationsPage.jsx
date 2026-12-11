import { Link } from '@oscarsolerpastor/spinnest-ds'
import { useConversations } from '../contexts/ConversationsContext'
import { auth } from '../services/firebase'
import usePageTitle from '../hooks/usePageTitle'

const UserConversationsPage = () => {
  const { conversations } = useConversations()

  usePageTitle('Mensajes')

  return (
    <div>
      <h1 className="text-2xl font-medium mb-4">Mensajes</h1>
      <div className="py-4">
        {conversations.length > 0 ? (
          <ul className="space-y-2">
            {conversations.map(convo => {
              // El estado de leído no funciona todavía: ver #23.
              const isRead = convo.readBy?.includes(auth.currentUser.uid)
              const summaryId = `conversation-${convo.id}-summary`

              return (
                <li
                  key={convo.id}
                  className={`p-4 rounded-md bg-darkaccent ${
                    isRead ? 'font-normal' : 'font-medium'
                  }`}
                >
                  <Link
                    href={`/messages/${convo.id}`}
                    label={convo.userName}
                    aria-describedby={summaryId}
                  />
                  <p id={summaryId}>
                    {convo.lastMessage && `${convo.lastMessage} · `}
                    {isRead ? 'Leído' : 'No leído'}
                  </p>
                </li>
              )
            })}
          </ul>
        ) : (
          <p>Aún no has recibido ningún mensaje.</p>
        )}
      </div>
    </div>
  )
}

export default UserConversationsPage
