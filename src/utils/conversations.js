// Una conversación sin mensajes no tiene nada que leer.
export const isConversationRead = (conversation, userId) =>
  !conversation.lastMessage || Boolean(conversation.readBy?.includes(userId))
