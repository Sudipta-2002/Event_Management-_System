import bcrypt from 'bcryptjs'
import Package from '../models/Package.js'
import User from '../models/User.js'
import { seedPackages } from './seedData.js'

export async function seedDatabase() {
  const packageCount = await Package.countDocuments()

  if (packageCount === 0) {
    await Package.insertMany(seedPackages)
    console.log('Starter packages seeded')
  }

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@gmail.com'
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin'
  const existingAdmin = await User.findOne({ email: adminEmail })

  if (!existingAdmin) {
    await User.create({
      name: 'StarVnt Admin',
      email: adminEmail,
      phone: '',
      password: await bcrypt.hash(adminPassword, 10),
      role: 'admin',
    })
    console.log('Default admin user seeded')
  }
}
