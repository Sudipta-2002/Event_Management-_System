import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { connectDB } from './config/db.js'
import authRoutes from './routes/auth.js'
import bookingRoutes from './routes/bookings.js'
import packageRoutes from './routes/packages.js'
import { seedDatabase } from './utils/seed.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

dotenv.config({ path: join(__dirname, '.env') })

const app = express()
const port = process.env.PORT || 5000

app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'https://event-management-system-mu-sand.vercel.app',
    ],
    credentials: true,
  })
)
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'starvnt-api' })
})

app.use('/api/auth', authRoutes)
app.use('/api/packages', packageRoutes)
app.use('/api/bookings', bookingRoutes)

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

app.use((error, req, res, _next) => {
  console.error(error)
  res.status(error.status || 500).json({ message: error.message || 'Server error' })
})

connectDB()
  .then(seedDatabase)
  .then(() => {
    app.listen(port, () => {
      console.log(`API running on http://localhost:${port}`)
    })
  })
  .catch((error) => {
    console.error('Failed to start API', error)
    process.exit(1)
  })
