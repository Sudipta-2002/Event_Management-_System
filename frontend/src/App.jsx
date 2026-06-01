import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import AdminPanel from './pages/AdminPanel'
import AuthPage from './pages/AuthPage'
import Categories from './pages/Categories'
import Home from './pages/Home'
import PackageDetails from './pages/PackageDetails'
import Packages from './pages/Packages'
import { starterBookings, starterPackages } from './data/eventData'
import { api, clearUserAuth, loadAdminAuth, loadUserAuth, saveUserAuth } from './utils/api'
import './App.css'

function App() {
  const [packages, setPackages] = useState(starterPackages)
  const [bookings, setBookings] = useState(starterBookings)
  const [currentUser, setCurrentUser] = useState(() => loadUserAuth()?.user || null)

  useEffect(() => {
    let active = true

    const loadData = async () => {
      try {
        const isAdminPage = window.location.pathname.startsWith('/admin')
        const hasAdminSession = loadAdminAuth()?.user?.role === 'admin'
        const bookingRequest = isAdminPage && hasAdminSession ? api.adminBookings() : api.availability()
        const [packageData, bookingData] = await Promise.all([api.packages(), bookingRequest])

        if (!active) {
          return
        }

        setPackages(packageData)
        setBookings(bookingData)
      } catch (error) {
        console.error(error)
      }
    }

    loadData()

    return () => {
      active = false
    }
  }, [])

  const handleAuth = (auth) => {
    saveUserAuth(auth)
    setCurrentUser(auth.user)
  }

  const handleLogout = () => {
    clearUserAuth()
    setCurrentUser(null)
  }

  const addBooking = async (booking) => {
    const created = await api.createBooking(booking)
    setBookings((current) => [created, ...current])
    return created
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLayout currentUser={currentUser} onLogout={handleLogout} />}>
          <Route index element={<Home packages={packages} />} />
          <Route path="categories" element={<Categories />} />
          <Route path="packages" element={<Packages packages={packages} />} />
          <Route
            path="packages/:id"
            element={
              <PackageDetails
                bookings={bookings}
                currentUser={currentUser}
                packages={packages}
                onBook={addBooking}
              />
            }
          />
          <Route path="login" element={<AuthPage currentUser={currentUser} mode="login" onAuth={handleAuth} />} />
          <Route path="register" element={<AuthPage currentUser={currentUser} mode="register" onAuth={handleAuth} />} />
        </Route>
        <Route
          path="/admin/*"
          element={
            <AdminPanel
              packages={packages}
              setPackages={setPackages}
              bookings={bookings}
              setBookings={setBookings}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
