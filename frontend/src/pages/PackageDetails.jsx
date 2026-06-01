import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  BadgeIndianRupee,
  CheckCircle2,
  Clock,
  CreditCard,
  LockKeyhole,
  Mail,
  MessageCircle,
  Users,
  WalletCards,
} from 'lucide-react'
import Field from '../components/Field'
import PageShell from '../components/PageShell'
import { Fact } from '../components/Stats'
import { currency } from '../utils/currency'
import { todayDate, validateBooking } from '../utils/validation'

const razorpayTestKey = 'rzp_test_1234567890abcdef'

function PackageDetails({ bookings, currentUser, packages, onBook }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const selected = packages.find((item) => String(item.id) === id) || packages[0]
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [dateError, setDateError] = useState('')
  const [bookingError, setBookingError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({
    customer: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    date: '',
    eventTime: '',
    guests: '',
    venue: '',
    notes: '',
    notifyEmail: true,
    notifyWhatsApp: true,
    payment: 'Razorpay',
  })

  const isDateBooked = (date) =>
    bookings.some(
      (booking) =>
        String(booking.packageId) === String(selected.id) &&
        booking.date === date &&
        booking.status !== 'Cancelled',
    )

  const changeDate = (date) => {
    setForm({ ...form, date })
    setPaymentOpen(false)
    setDateError(isDateBooked(date) ? 'Not available. This package is already booked for the selected date.' : '')
    setBookingError('')
  }

  const submitBooking = (event) => {
    event.preventDefault()
    setBookingError('')

    if (!currentUser) {
      navigate('/login', { state: { from: location.pathname } })
      return
    }

    const validationError = validateBooking(form)
    if (validationError) {
      setBookingError(validationError)
      return
    }

    if (isDateBooked(form.date)) {
      setDateError('Not available. This package is already booked for the selected date.')
      return
    }
    setPaymentOpen(true)
  }

  const completePayment = async () => {
    setBookingError('')
    setSubmitting(true)

    try {
      await onBook({
        ...form,
        customer: form.customer || currentUser.name,
        email: form.email || currentUser.email,
        phone: form.phone || currentUser.phone,
        userName: currentUser.name,
        userEmail: currentUser.email,
        userPhone: currentUser.phone,
        packageId: selected.id,
        package: selected.title,
        category: selected.category,
        packageDetails: selected,
        amount: selected.price,
        paymentStatus: 'Paid',
        paymentMethod: 'Razorpay Test Mode',
        paymentKey: razorpayTestKey,
        paymentId: `pay_test_${Date.now()}`,
      })
      navigate('/packages')
    } catch (error) {
      setBookingError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageShell kicker={selected.category} title={selected.title} text={selected.description}>
      <div className="details-layout">
        <div>
          <img className="details-image" src={selected.image} alt={selected.title} />
          <div className="detail-facts">
            <Fact icon={BadgeIndianRupee} label="Package price" value={currency.format(selected.price)} />
            <Fact icon={Clock} label="Duration" value={selected.duration} />
            <Fact icon={Users} label="Capacity" value={selected.guests} />
          </div>
          <div className="included-list">
            <h3>Included services</h3>
            {selected.includes.map((item) => (
              <span key={item}>
                <CheckCircle2 size={17} /> {item}
              </span>
            ))}
          </div>
        </div>

        {!currentUser && (
          <div className="booking-form">
            <LockKeyhole size={26} />
            <h2>Login Required</h2>
            <p className="form-note">Please login or register before booking this package.</p>
            <Link className="button button-primary full" to="/login" state={{ from: location.pathname }}>
              Login to Book
            </Link>
          </div>
        )}

        {currentUser && <form className="booking-form" onSubmit={submitBooking}>
        <h2>Booking Form</h2>
          <div className="form-grid">
            <Field label="Full name" value={form.customer} onChange={(customer) => setForm({ ...form, customer })} required />
            <Field label="Phone" value={form.phone} onChange={(phone) => setForm({ ...form, phone })} inputMode="tel" required />
            <Field label="Email" type="email" value={form.email} onChange={(email) => setForm({ ...form, email })} required />
            <Field label="Event date" type="date" value={form.date} onChange={changeDate} min={todayDate()} required />
            <Field label="Event time" type="time" value={form.eventTime} onChange={(eventTime) => setForm({ ...form, eventTime })} required />
            <Field
              label="Guest count"
              type="number"
              value={form.guests}
              onChange={(guests) => setForm({ ...form, guests })}
              min={1}
              required
            />
            <Field label="Venue or city" value={form.venue} onChange={(venue) => setForm({ ...form, venue })} required />
          </div>
          {dateError && <p className="form-alert">{dateError}</p>}
          {bookingError && <p className="form-alert">{bookingError}</p>}
          <label className="field full">
            <span>Notes</span>
            <textarea value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} required />
          </label>
          <div className="checkbox-row">
            <label>
              <input
                checked={form.notifyEmail}
                onChange={(event) => setForm({ ...form, notifyEmail: event.target.checked })}
                type="checkbox"
              />
              <Mail size={16} /> Email updates
            </label>
            <label>
              <input
                checked={form.notifyWhatsApp}
                onChange={(event) => setForm({ ...form, notifyWhatsApp: event.target.checked })}
                type="checkbox"
              />
              <MessageCircle size={16} /> WhatsApp updates
            </label>
          </div>
          <button className="button button-primary full" type="submit">
            <WalletCards size={18} /> Book Now
          </button>
          {paymentOpen && (
            <div className="payment-panel">
              <span className="eyebrow">
                <CreditCard size={16} /> Razorpay Test Mode
              </span>
              <h3>{currency.format(selected.price)}</h3>
              <p>Test API Key: {razorpayTestKey}</p>
              <button className="button button-dark full" type="button" onClick={completePayment} disabled={submitting}>
                {submitting ? 'Saving Booking...' : 'Pay with Razorpay'}
              </button>
            </div>
          )}
        </form>}
      </div>
    </PageShell>
  )
}

export default PackageDetails
