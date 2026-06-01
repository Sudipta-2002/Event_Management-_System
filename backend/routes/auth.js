import bcrypt from 'bcryptjs'
import express from 'express'
import User from '../models/User.js'
import { protect } from '../middleware/auth.js'
import { createToken, userPayload } from '../utils/tokens.js'
import { cleanString, isValidEmail, isValidPassword, isValidPhone } from '../utils/validation.js'

const router = express.Router()

router.post('/register', async (req, res, next) => {
  try {
    const name = cleanString(req.body.name)
    const email = cleanString(req.body.email).toLowerCase()
    const password = req.body.password
    const phone = cleanString(req.body.phone)

    if (!name || !email || !password || !phone) {
      return res.status(400).json({ message: 'Name, email, phone, and password are required' })
    }

    if (name.length < 2) {
      return res.status(400).json({ message: 'Name must be at least 2 characters' })
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Enter a valid email address' })
    }

    if (!isValidPhone(phone)) {
      return res.status(400).json({ message: 'Enter a valid phone number' })
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }

    const existing = await User.findOne({ email })
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists' })
    }

    const user = await User.create({
      name,
      email,
      phone,
      password: await bcrypt.hash(password, 10),
      role: 'user',
    })

    res.status(201).json(userPayload(user, createToken(user)))
  } catch (error) {
    next(error)
  }
})

router.post('/login', async (req, res, next) => {
  try {
    const email = cleanString(req.body.email).toLowerCase()
    const password = req.body.password

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Enter a valid email address' })
    }

    const user = await User.findOne({ email })

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    res.json(userPayload(user, createToken(user)))
  } catch (error) {
    next(error)
  }
})

router.get('/me', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json(userPayload(user, createToken(user)))
  } catch (error) {
    next(error)
  }
})

export default router
