import express from 'express'
import { adminOnly, protect } from '../middleware/auth.js'
import Booking from '../models/Booking.js'
import Package from '../models/Package.js'
import { formatBooking } from '../utils/formatters.js'
import {
  cleanString,
  isPositiveNumber,
  isValidDate,
  isValidEmail,
  isValidPhone,
  isValidTime,
} from '../utils/validation.js'

const router = express.Router()

async function nextBookingCode() {
  const count = await Booking.countDocuments()
  return `SV-${1051 + count}`
}

router.get('/availability', async (req, res, next) => {
  try {
    const bookings = await Booking.find({ status: { $ne: 'Cancelled' } }).select('bookingCode packageId date status')
    res.json(bookings.map(formatBooking))
  } catch (error) {
    next(error)
  }
})

router.get('/', protect, async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { user: req.user.id }
    const bookings = await Booking.find(filter).sort({ createdAt: -1 })
    res.json(bookings.map(formatBooking))
  } catch (error) {
    next(error)
  }
})

router.post('/', protect, async (req, res, next) => {
  try {
    const customer = cleanString(req.body.customer || req.user.name)
    const email = cleanString(req.body.email || req.user.email).toLowerCase()
    const phone = cleanString(req.body.phone || req.user.phone)
    const date = cleanString(req.body.date)
    const eventTime = cleanString(req.body.eventTime)
    const guests = cleanString(req.body.guests)
    const venue = cleanString(req.body.venue)
    const notes = cleanString(req.body.notes)

    if (!customer || !email || !phone || !date || !eventTime || !guests || !venue || !notes) {
      return res.status(400).json({ message: 'All booking fields are required' })
    }

    if (customer.length < 2) {
      return res.status(400).json({ message: 'Full name must be at least 2 characters' })
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Enter a valid email address' })
    }

    if (!isValidPhone(phone)) {
      return res.status(400).json({ message: 'Enter a valid phone number' })
    }

    if (!isValidDate(date)) {
      return res.status(400).json({ message: 'Select today or a future event date' })
    }

    if (!isValidTime(eventTime)) {
      return res.status(400).json({ message: 'Select a valid event time' })
    }

    if (!isPositiveNumber(guests)) {
      return res.status(400).json({ message: 'Guest count must be greater than 0' })
    }

    if (venue.length < 2) {
      return res.status(400).json({ message: 'Venue or city must be at least 2 characters' })
    }

    if (notes.length < 5) {
      return res.status(400).json({ message: 'Notes must be at least 5 characters' })
    }

    const packageItem = await Package.findById(req.body.packageId)

    if (!packageItem) {
      return res.status(404).json({ message: 'Package not found' })
    }

    const conflict = await Booking.findOne({
      packageId: packageItem._id,
      date: req.body.date,
      status: { $ne: 'Cancelled' },
    })

    if (conflict) {
      return res.status(409).json({ message: 'This package is already booked for the selected date' })
    }

    const booking = await Booking.create({
      bookingCode: await nextBookingCode(),
      user: req.user.id,
      packageId: packageItem._id,
      package: packageItem.title,
      packageDetails: packageItem.toObject(),
      category: packageItem.category,
      customer: req.body.customer || req.user.name,
      email: req.body.email || req.user.email,
      phone: req.body.phone || req.user.phone,
      date,
      eventTime,
      guests,
      venue,
      notes,
      notifyEmail: req.body.notifyEmail ?? true,
      notifyWhatsApp: req.body.notifyWhatsApp ?? true,
      amount: packageItem.price,
      status: 'Pending',
      paymentStatus: req.body.paymentStatus || 'Pending',
      paymentMethod: req.body.paymentMethod || 'Razorpay Test Mode',
      paymentKey: req.body.paymentKey || '',
      paymentId: req.body.paymentId || '',
      razorpayOrderId: req.body.razorpayOrderId || '',
    })

    await Package.findByIdAndUpdate(packageItem._id, { $inc: { bookings: 1 } })

    res.status(201).json(formatBooking(booking))
  } catch (error) {
    next(error)
  }
})

router.patch('/:id/status', protect, adminOnly, async (req, res, next) => {
  try {
    const booking = await Booking.findOneAndUpdate(
      { bookingCode: req.params.id },
      { status: req.body.status },
      { new: true, runValidators: true },
    )

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' })
    }

    res.json(formatBooking(booking))
  } catch (error) {
    next(error)
  }
})

export default router
