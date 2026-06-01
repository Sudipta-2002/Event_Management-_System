import express from 'express'
import { adminOnly, protect } from '../middleware/auth.js'
import Package from '../models/Package.js'
import { formatPackage } from '../utils/formatters.js'

const router = express.Router()

function packagePayload(body) {
  return {
    title: body.title,
    category: body.category,
    price: Number(body.price),
    duration: body.duration || '',
    guests: body.guests || '',
    image: body.image || '',
    status: body.status || 'Active',
    rating: body.rating ?? 4.6,
    bookings: body.bookings ?? 0,
    description: body.description || '',
    includes: Array.isArray(body.includes) ? body.includes : [],
  }
}

router.get('/', async (req, res, next) => {
  try {
    const packages = await Package.find().sort({ createdAt: -1 })
    res.json(packages.map(formatPackage))
  } catch (error) {
    next(error)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const packageItem = await Package.findById(req.params.id)

    if (!packageItem) {
      return res.status(404).json({ message: 'Package not found' })
    }

    res.json(formatPackage(packageItem))
  } catch (error) {
    next(error)
  }
})

router.post('/', protect, adminOnly, async (req, res, next) => {
  try {
    const packageItem = await Package.create(packagePayload(req.body))
    res.status(201).json(formatPackage(packageItem))
  } catch (error) {
    next(error)
  }
})

router.put('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const packageItem = await Package.findByIdAndUpdate(req.params.id, packagePayload(req.body), {
      new: true,
      runValidators: true,
    })

    if (!packageItem) {
      return res.status(404).json({ message: 'Package not found' })
    }

    res.json(formatPackage(packageItem))
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const packageItem = await Package.findByIdAndDelete(req.params.id)

    if (!packageItem) {
      return res.status(404).json({ message: 'Package not found' })
    }

    res.json({ message: 'Package deleted' })
  } catch (error) {
    next(error)
  }
})

export default router
