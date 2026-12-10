import { firebaseApp } from './firebase'

// Realtime Database solo se usa para el aviso de «está escribiendo» del chat.
// Pesa ~120 kB, así que se descarga la primera vez que hace falta y no en la
// carga inicial de la app.
let databasePromise

const loadDatabase = () => {
  databasePromise ??= import('firebase/database').then(database => ({
    ...database,
    rtdb: database.getDatabase(firebaseApp)
  }))
  return databasePromise
}

const typingPath = (conversationId, uid) =>
  uid ? `typing/${conversationId}/${uid}` : `typing/${conversationId}`

export const setTyping = async (conversationId, uid) => {
  const { ref, set, rtdb } = await loadDatabase()
  return set(ref(rtdb, typingPath(conversationId, uid)), true)
}

export const clearTyping = async (conversationId, uid) => {
  const { ref, remove, rtdb } = await loadDatabase()
  return remove(ref(rtdb, typingPath(conversationId, uid)))
}

// Llama a `callback` con los uid que están escribiendo en la conversación.
export const onTypingChange = async (conversationId, callback) => {
  const { ref, onValue, rtdb } = await loadDatabase()
  return onValue(ref(rtdb, typingPath(conversationId)), snapshot => {
    callback(Object.keys(snapshot.val() || {}))
  })
}
