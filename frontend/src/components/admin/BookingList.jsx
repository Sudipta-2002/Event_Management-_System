import { useState } from 'react'
import { Eye, X } from 'lucide-react'
import { api } from '../../utils/api'
import { currency } from '../../utils/currency'

function BookingList({ bookings, setBookings, compact = false }) {
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [error, setError] = useState('')

  const updateStatus = async (id, status) => {
    setError('')

    try {
      const updated = await api.updateBookingStatus(id, status)
      setBookings((items) => items.map((item) => (item.id === id ? updated : item)))
      setSelectedBooking((current) => (current?.id === id ? updated : current))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <>
      <div className="admin-table">
        {error && <p className="form-alert">{error}</p>}
        {bookings.map((item) => (
          <div className={compact ? 'table-row booking-row compact' : 'table-row booking-row'} key={item.id}>
            <div>
              <strong>{item.customer}</strong>
              <span>{item.id} | {item.package}</span>
            </div>
            {!compact && (
              <>
                <span>{item.date}</span>
                <span>{currency.format(item.amount)}</span>
                <span>{item.paymentStatus || 'Pending'}</span>
              </>
            )}
            <select value={item.status} onChange={(event) => updateStatus(item.id, event.target.value)}>
              <option>Pending</option>
              <option>In Review</option>
              <option>Confirmed</option>
              <option>Cancelled</option>
            </select>
            <button className="icon-button" type="button" onClick={() => setSelectedBooking(item)} aria-label="View booking">
              <Eye size={18} />
            </button>
          </div>
        ))}
      </div>

      {selectedBooking && <BookingDetails booking={selectedBooking} onClose={() => setSelectedBooking(null)} />}
    </>
  )
}

function BookingDetails({ booking, onClose }) {
  const packageDetails = booking.packageDetails

  return (
    <div className="modal-backdrop">
      <div className="modal booking-detail-modal">
        <div className="panel-head">
          <div>
            <span className="eyebrow">Booking Details</span>
            <h2>{booking.id}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close">
            <X size={19} />
          </button>
        </div>

        <div className="booking-detail-grid">
          <Detail label="Customer" value={booking.customer} />
          <Detail label="Email" value={booking.email || booking.userEmail} />
          <Detail label="Phone" value={booking.phone || booking.userPhone} />
          <Detail label="Event Date" value={booking.date} />
          <Detail label="Guest Count" value={booking.guests} />
          <Detail label="Venue / City" value={booking.venue} />
          <Detail label="Package" value={booking.package} />
          <Detail label="Category" value={booking.category} />
          <Detail label="Amount" value={currency.format(booking.amount)} />
          <Detail label="Booking Status" value={booking.status} />
          <Detail label="Payment Status" value={booking.paymentStatus || 'Pending'} />
          <Detail label="Payment Method" value={booking.paymentMethod || 'Razorpay Test Mode'} />
          <Detail label="Payment ID" value={booking.paymentId || 'Not paid yet'} />
          <Detail label="Razorpay Key" value={booking.paymentKey || 'rzp_test_1234567890abcdef'} />
          <Detail label="Email Notification" value={booking.notifyEmail ? 'Enabled' : 'Disabled'} />
          <Detail label="WhatsApp Notification" value={booking.notifyWhatsApp ? 'Enabled' : 'Disabled'} />
        </div>

        <div className="booking-detail-note">
          <strong>Customer Notes</strong>
          <p>{booking.notes || 'No notes added.'}</p>
        </div>

        {packageDetails && (
          <div className="booking-detail-note">
            <strong>Package Details</strong>
            <p>{packageDetails.description}</p>
            <div className="included-list">
              {packageDetails.includes.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div className="detail-cell">
      <span>{label}</span>
      <strong>{value || 'Not provided'}</strong>
    </div>
  )
}

export default BookingList
