import { initializeApp } from 'firebase/app'
import {
  getFirestore,
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  setDoc,
  query,
  updateDoc,
  deleteDoc,
  where,
  onSnapshot,
  documentId,
  orderBy,
  serverTimestamp
} from 'firebase/firestore'
import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  onAuthStateChanged,
  signOut
} from 'firebase/auth'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY || '',
  authDomain: import.meta.env.VITE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_APP_ID || '',
  databaseURL: import.meta.env.VITE_DATABASE_URL || ''
}

export const firebaseApp = initializeApp(firebaseConfig)
export const db = getFirestore(firebaseApp)
export const auth = getAuth(firebaseApp)

// Analytics no hace falta para pintar la app: se descarga después.
import('firebase/analytics').then(({ getAnalytics }) =>
  getAnalytics(firebaseApp)
)

setPersistence(auth, browserLocalPersistence).catch(error => {
  console.error('Error configurando la persistencia de autenticación:', error)
})

onAuthStateChanged(auth, user => {
  if (!user) {
    console.warn('No hay usuario autenticado.')
  }
})

export {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  setDoc,
  query,
  updateDoc,
  deleteDoc,
  where,
  onSnapshot,
  documentId,
  orderBy,
  signOut,
  serverTimestamp
}
