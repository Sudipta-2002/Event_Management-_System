import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BadgeIndianRupee,
  BarChart3,
  CalendarDays,
  Clock,
  Edit3,
  LayoutDashboard,
  PackagePlus,
  Plus,
  Trash2,
} from 'lucide-react'
import { AdminStat } from '../components/Stats'
import AdminLogin from '../components/admin/AdminLogin'
import BookingList from '../components/admin/BookingList'
import PackageEditor from '../components/admin/PackageEditor'
import { categories } from '../data/eventData'
import { api, clearAdminAuth, loadAdminAuth } from '../utils/api'
import { currency } from '../utils/currency'

function AdminPanel({ packages, setPackages, bookings, setBookings }) {
  const [active, setActive] = useState('Dashboard')
  const [editing, setEditing] = useState(null)
  const [adminLoggedIn, setAdminLoggedIn] = useState(() => loadAdminAuth()?.user?.role === 'admin')
  const [error, setError] = useState('')
  const pendingBookings = useMemo(
    () => bookings.filter((item) => item.status === 'Pending' || item.status === 'In Review'),
    [bookings],
  )

  const metrics = useMemo(
    () => ({
      revenue: bookings.reduce((total, item) => total + item.amount, 0),
      pending: pendingBookings.length,
      activePackages: packages.filter((item) => item.status === 'Active').length,
    }),
    [bookings, packages, pendingBookings],
  )

  const loadAdminData = useCallback(async () => {
    const [packageData, bookingData] = await Promise.all([api.packages(), api.adminBookings()])
    setPackages(packageData)
    setBookings(bookingData)
  }, [setBookings, setPackages])

  useEffect(() => {
    if (!adminLoggedIn) {
      return
    }

    const restoreAdminSession = async () => {
      setError('')

      try {
        await loadAdminData()
      } catch (requestError) {
        clearAdminAuth()
        setAdminLoggedIn(false)
        setError(requestError.message)
      }
    }

    restoreAdminSession()
  }, [adminLoggedIn, loadAdminData])

  const handleAdminLogin = async () => {
    setAdminLoggedIn(true)
    setError('')
  }

  const handleAdminLogout = () => {
    clearAdminAuth()
    setAdminLoggedIn(false)
  }

  const savePackage = async (payload) => {
    try {
      const saved = payload.id ? await api.updatePackage(payload.id, payload) : await api.createPackage(payload)
      if (payload.id) {
        setPackages((items) => items.map((item) => (item.id === payload.id ? saved : item)))
      } else {
        setPackages((items) => [saved, ...items])
      }
      setEditing(null)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const deletePackage = async (id) => {
    try {
      await api.deletePackage(id)
      setPackages((items) => items.filter((packageItem) => packageItem.id !== id))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  if (!adminLoggedIn) {
    return <AdminLogin onLogin={handleAdminLogin} />
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/" className="brand admin-brand">
          <span className="brand-mark">S</span>
          <span>
            StarVnt
            <small>Admin</small>
          </span>
        </Link>
        {['Dashboard', 'Packages', 'Bookings'].map((item) => (
          <button className={active === item ? 'active' : ''} key={item} type="button" onClick={() => setActive(item)}>
            {item === 'Dashboard' && <LayoutDashboard size={18} />}
            {item === 'Packages' && <PackagePlus size={18} />}
            {item === 'Bookings' && <CalendarDays size={18} />}
            {item}
          </button>
        ))}
      </aside>

      <section className="admin-main">
        <div className="admin-topbar">
          <div>
            <span className="eyebrow">Admin Panel</span>
            <h1>{active}</h1>
          </div>
          <Link className="button button-light" to="/">
            View Website
          </Link>
          <button className="button button-dark" type="button" onClick={handleAdminLogout}>
            Logout
          </button>
        </div>
        {error && <p className="form-alert">{error}</p>}

        {active === 'Dashboard' && (
          <>
            <div className="admin-stats">
              <AdminStat icon={BadgeIndianRupee} label="Revenue Pipeline" value={currency.format(metrics.revenue)} />
              <AdminStat icon={PackagePlus} label="Active Packages" value={metrics.activePackages} />
              <AdminStat icon={Clock} label="Pending Bookings" value={metrics.pending} />
              <AdminStat icon={BarChart3} label="Conversion" value="38%" />
            </div>
            <div className="dashboard-grid">
              <div className="panel">
                <h2>Category Demand</h2>
                {categories.map((category) => {
                  const count = bookings.filter((item) => item.category === category.name).length + 2
                  return (
                    <div className="bar-row" key={category.name}>
                      <span>{category.name}</span>
                      <div>
                        <i style={{ width: `${count * 18}%` }} />
                      </div>
                      <strong>{count}</strong>
                    </div>
                  )
                })}
              </div>
              <div className="panel">
                <h2>Pending Bookings</h2>
                {pendingBookings.length > 0 ? (
                  <BookingList bookings={pendingBookings.slice(0, 4)} setBookings={setBookings} compact />
                ) : (
                  <p className="empty-state">No pending bookings right now.</p>
                )}
              </div>
            </div>
          </>
        )}

        {active === 'Packages' && (
          <div className="panel">
            <div className="panel-head">
              <h2>Manage Packages</h2>
              <button className="button button-primary" type="button" onClick={() => setEditing({})}>
                <Plus size={18} /> Add Package
              </button>
            </div>
            <div className="admin-table">
              {packages.map((item) => (
                <div className="table-row package-row" key={item.id}>
                  <img src={item.image} alt="" />
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.category} | {currency.format(item.price)}</span>
                  </div>
                  <span className="status">{item.status}</span>
                  <button className="icon-button" type="button" onClick={() => setEditing(item)} aria-label="Edit package">
                    <Edit3 size={18} />
                  </button>
                  <button
                    className="icon-button danger"
                    type="button"
                    onClick={() => deletePackage(item.id)}
                    aria-label="Delete package"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {active === 'Bookings' && (
          <div className="panel">
            <div className="panel-head">
              <h2>View and Manage Bookings</h2>
              <span className="status">{bookings.length} total</span>
            </div>
            <BookingList bookings={bookings} setBookings={setBookings} />
          </div>
        )}
      </section>

      {editing && <PackageEditor initial={editing} onCancel={() => setEditing(null)} onSave={savePackage} />}
    </div>
  )
}

export default AdminPanel
