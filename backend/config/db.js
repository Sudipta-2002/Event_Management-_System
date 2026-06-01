import mongoose from 'mongoose'

export async function connectDB() {
  const mongoUri = process.env.MONGO_URI

  if (!mongoUri) {
    throw new Error('MONGO_URI is missing in .env')
  }

  await mongoose.connect(mongoUri, {
    dbName: 'starvnt',
  })

  console.log('MongoDB connected')
}
