import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { UserProvider } from '../contexts/UserContext'
import { AlbumsProvider } from '../contexts/AlbumsContext'
import { WishlistProvider } from '../contexts/WishlistContext'
import { ConversationsProvider } from '../contexts/ConversationsContext'
import { MessagesProvider } from '../contexts/MessagesContext'
import { CollectionsProvider } from '../contexts/CollectionsContext'
import PrivateRoute from '../components/Commons/PrivateRoute'
import DefaultLayout from '../layouts/DefaultLayout'
import AriaRouterProvider from './AriaRouterProvider'

// Cada página se descarga al visitarla por primera vez, no en la carga inicial.
const HomePage = lazy(() => import('../pages/HomePage'))
const AddAlbumPage = lazy(() => import('../pages/AddAlbumPage'))
const AlbumDetailsPage = lazy(() => import('../pages/AlbumDetailsPage'))
const UserAlbumsPage = lazy(() => import('../pages/UserAlbumsPage'))
const AddCollectionPage = lazy(() => import('../pages/AddCollectionPage'))
const EditCollectionPage = lazy(() => import('../pages/EditCollectionPage'))
const CollectionDetailsPage = lazy(
  () => import('../pages/CollectionDetailsPage')
)
const UserCollectionsPage = lazy(() => import('../pages/UserCollectionsPage'))
const LoginPage = lazy(() => import('../pages/LoginPage'))
const RegisterPage = lazy(() => import('../pages/RegisterPage'))
const UserDetailsPage = lazy(() => import('../pages/UserDetailsPage'))
const EditProfilePage = lazy(() => import('../pages/EditProfilePage'))
const UserConversationsPage = lazy(
  () => import('../pages/UserConversationsPage')
)
const UserMessagesPage = lazy(() => import('../pages/UserMessagesPage'))
const FollowersPage = lazy(() => import('../pages/FollowersPage'))
const FollowingPage = lazy(() => import('../pages/FollowingPage'))
const UserProfilePage = lazy(() => import('../pages/UserProfilePage'))
const FeedPage = lazy(() => import('../pages/FeedPage'))
const WishlistPage = lazy(() => import('../pages/WishlistPage'))

const RouterApp = () => {
  return (
    <UserProvider>
      <AlbumsProvider>
        <CollectionsProvider>
          <WishlistProvider>
            <ConversationsProvider>
              <MessagesProvider>
                <Router>
                  <AriaRouterProvider>
                    <DefaultLayout>
                      <Suspense fallback={<p>Cargando...</p>}>
                        <Routes>
                          <Route path="/" element={<HomePage />} />
                          <Route
                            path="/followers"
                            element={
                              <PrivateRoute>
                                <FollowersPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/following"
                            element={
                              <PrivateRoute>
                                <FollowingPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/user/:userId"
                            element={
                              <PrivateRoute>
                                <UserProfilePage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/feed"
                            element={
                              <PrivateRoute>
                                <FeedPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/add-album"
                            element={
                              <PrivateRoute>
                                <AddAlbumPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/albums"
                            element={
                              <PrivateRoute>
                                <UserAlbumsPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/album/:id"
                            element={
                              <PrivateRoute>
                                <AlbumDetailsPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/add-collection"
                            element={
                              <PrivateRoute>
                                <AddCollectionPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/edit-collection/:id"
                            element={
                              <PrivateRoute>
                                <EditCollectionPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/collection/:id"
                            element={
                              <PrivateRoute>
                                <CollectionDetailsPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/collections"
                            element={
                              <PrivateRoute>
                                <UserCollectionsPage />
                              </PrivateRoute>
                            }
                          />
                          <Route path="/login" element={<LoginPage />} />
                          <Route path="/register" element={<RegisterPage />} />
                          <Route
                            path="/profile"
                            element={
                              <PrivateRoute>
                                <UserDetailsPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/edit-profile"
                            element={
                              <PrivateRoute>
                                <EditProfilePage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/messages"
                            element={
                              <PrivateRoute>
                                <UserConversationsPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/messages/:conversationId"
                            element={
                              <PrivateRoute>
                                <UserMessagesPage />
                              </PrivateRoute>
                            }
                          />
                          <Route
                            path="/wishlist"
                            element={
                              <PrivateRoute>
                                <WishlistPage />
                              </PrivateRoute>
                            }
                          />
                        </Routes>
                      </Suspense>
                    </DefaultLayout>
                  </AriaRouterProvider>
                </Router>
              </MessagesProvider>
            </ConversationsProvider>
          </WishlistProvider>
        </CollectionsProvider>
      </AlbumsProvider>
    </UserProvider>
  )
}

export default RouterApp
