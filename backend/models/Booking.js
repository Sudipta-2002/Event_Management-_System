import mongoose from 'mongoose'

const packageSnapshotSchema = new mongoose.Schema(
  {
    title: String,
    category: String,
    price: Number,
    duration: String,
    guests: String,
    image: String,
    status: String,
    rating: Number,
    bookings: Number,
    description: String,
    includes: [String],
  },
  { _id: false },
)

const bookingSchema = new mongoose.Schema(
  {
    bookingCode: {
      type: String,
      unique: true,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    packageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Package',
      required: true,
    },
    package: {
      type: String,
      required: true,
    },
    packageDetails: packageSnapshotSchema,
    category: {
      type: String,
      required: true,
    },
    customer: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    eventTime: {
      type: String,
      required: true,
    },
    guests: {
      type: String,
      required: true,
    },
    venue: {
      type: String,
      required: true,
    },
    notes: {
      type: String,
      required: true,
    },
    notifyEmail: {
      type: Boolean,
      default: true,
    },
    notifyWhatsApp: {
      type: Boolean,
      default: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'In Review', 'Confirmed', 'Cancelled'],
      default: 'Pending',
    },
    paymentStatus: {
      type: String,
      enum: ['Pending', 'Paid', 'Failed'],
      default: 'Pending',
    },
    paymentMethod: {
      type: String,
      default: 'Razorpay Test Mode',
    },
    paymentKey: {
      type: String,
      default: '',
    },
    paymentId: {
      type: String,
      default: '',
    },
    razorpayOrderId: {
      type: String,
      default: '',
    },
  },
  { timestamps: true },
)

export default mongoose.model('Booking', bookingSchema)
