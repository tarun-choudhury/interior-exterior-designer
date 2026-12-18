import mongoose from 'mongoose'

interface Cached {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

// Keep one connection per server process, dev hot reloads included
const globalForMongoose = globalThis as typeof globalThis & {
  mongoose?: Cached
}
if (!globalForMongoose.mongoose) {
  globalForMongoose.mongoose = { conn: null, promise: null }

  // Log instead of exiting, one failed call shouldn't stop the server
  mongoose.connection.on('connected', () => {
    console.log('MongoDB connected successfully')
  })
  mongoose.connection.on('error', (err) => {
    console.log('MongoDB connection error: ' + err)
  })
}
const cached = globalForMongoose.mongoose

const connect = async () => {
  if (cached.conn) return cached.conn

  if (!cached.promise) {
    if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not set')
    cached.promise = mongoose.connect(process.env.MONGO_URI, {
      bufferCommands: false
    })
  }

  try {
    cached.conn = await cached.promise
  } catch (error: any) {
    // Forget the failed attempt so the next request tries again
    cached.promise = null
    throw error
  }
  return cached.conn
}

export default connect
