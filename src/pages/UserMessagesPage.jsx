import { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { Button } from '@oscarsolerpastor/spinnest-ds'
import { doc, getDoc } from 'firebase/firestore'
import { db, auth } from '../services/firebase'
import { useMessages } from '../contexts/MessagesContext'
import { useConversations } from '../contexts/ConversationsContext'
import { useAuthState } from 'react-firebase-hooks/auth'
import usePageTitle from '../hooks/usePageTitle'

const UserMessagesPage = () => {
  const { conversationId } = useParams()
  const [userName, setUserName] = useState('')
  const [user] = useAuthState(auth)
  const [message, setMessage] = useState('')
  const messagesEndRef = useRef(null)
  const {
    messages,
    isTyping,
    typingUserName,
    userNames,
    fetchMessages,
    subscribeToMessages,
    subscribeToTyping,
    unsubscribeFromTyping,
    handleSendMessage,
    handleTyping,
    handleBlur
  } = useMessages()
  const { markAsRead } = useConversations()

  usePageTitle(userName && `Mensajes con ${userName}`)

  useEffect(() => {
    const fetchUserName = async () => {
      const conversationDoc = await getDoc(
        doc(db, 'conversations', conversationId)
      )
      if (conversationDoc.exists()) {
        const conversationData = conversationDoc.data()
        const otherUserId = conversationData.participants.find(
          uid => uid !== auth.currentUser.uid
        )
        const userDoc = await getDoc(doc(db, 'users', otherUserId))
        if (userDoc.exists()) {
          setUserName(userDoc.data().name)
        }
      }
    }

    fetchUserName()
  }, [conversationId])

  useEffect(() => {
    if (!user) {
      console.error('No hay usuario autenticado.')
      return
    }

    if (user && conversationId) {
      fetchMessages(conversationId)
      const unsubscribeMessages = subscribeToMessages(conversationId)
      subscribeToTyping(conversationId)

      return () => {
        unsubscribeMessages()
        unsubscribeFromTyping(conversationId)
      }
    }
  }, [user, conversationId])

  // Se marca aquí y no al pulsar en la lista, para que también cuente al
  // entrar por la URL o al abrir la conversación en otra pestaña. Se vuelve a
  // marcar cuando llega un mensaje con la conversación abierta.
  useEffect(() => {
    if (!user || !conversationId) return
    markAsRead(conversationId).catch(error =>
      console.error('No se pudo marcar la conversación como leída:', error)
    )
  }, [user, conversationId, messages.length, markAsRead])

  const handleSend = async () => {
    await handleSendMessage(conversationId, message)
    setMessage('')
    scrollToBottom()
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-medium mb-4">Mensajes con {userName}</h1>
      <div className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto p-4">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`mb-2 px-6 py-4 rounded-xl text-lg grow ${
                msg.senderId === user.uid
                  ? 'bg-primary text-black justify-self-end block max-w-lg'
                  : 'bg-darkaccent text-light justify-self-start block max-w-lg'
              }`}
            >
              <p>
                <strong>
                  {msg.senderId === user.uid
                    ? 'Yo'
                    : userNames[msg.senderId] || 'Desconocido'}
                  :
                </strong>{' '}
                {msg.text}
              </p>
              <p
                className={`text-sm ${
                  msg.senderId === user.uid ? 'text-dark' : 'text-light'
                }`}
              >
                {new Date(msg.timestamp.toDate()).toLocaleString()}
              </p>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        {isTyping && (
          <p className="text-sm text-light p-2">
            {typingUserName} está escribiendo...
          </p>
        )}
        <div className="flex items-center gap-2 p-4 border-t border-darkaccent">
          {/* Campo propio hasta que el sistema de diseño tenga uno para el chat: oscarsolerpastor/spinnest-ds#31 */}
          {/* eslint-disable-next-line no-restricted-syntax -- oscarsolerpastor/spinnest-ds#31 */}
          <input
            type="text"
            aria-label="Mensaje"
            value={message}
            onChange={e => setMessage(e.target.value)}
            onInput={() => handleTyping(conversationId)}
            onFocus={() => handleTyping(conversationId)}
            onBlur={() => handleBlur(conversationId)}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleSend()
              }
            }}
            className="flex-1 p-4 text-lg border-none rounded-full bg-darkaccent focus:outline-none focus:ring-2 focus:ring-primary active:outline-none active:ring-2 active:ring-primary"
          />
          <Button label="Enviar" onPress={handleSend} />
        </div>
      </div>
    </div>
  )
}

export default UserMessagesPage
