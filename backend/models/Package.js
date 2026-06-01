import mongoose from 'mongoose'

const packageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['Wedding', 'Corporate', 'Birthday', 'Concert'],
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    duration: {
      type: String,
      default: '',
    },
    guests: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
    },
    rating: {
      type: Number,
      default: 4.6,
    },
    bookings: {
      type: Number,
      default: 0,
    },
    description: {
      type: String,
      default: '',
    },
    includes: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true },
)

export default mongoose.model('Package', packageSchema)
