import dotenv from 'dotenv'

// Load the server-local environment file regardless of the directory used to
// start Node. Do not log the parsed values: this file contains secrets.
dotenv.config({ path: new URL('./.env', import.meta.url) })
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { connectDatabase } from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import tripRoutes from './routes/tripRoutes.js'
import expenseRoutes from './routes/expenseRoutes.js'
import itineraryRoutes from './routes/itineraryRoutes.js'
import checklistRoutes from './routes/checklistRoutes.js'
import { requireAuth, requireCsrf } from './middleware/authMiddleware.js'
import { errorHandler, notFound } from './middleware/errorMiddleware.js'

export const app = express()
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }))
app.use(express.json())
app.use(cookieParser())
app.get('/api/health', (_req, res) => res.json({ success: true, message: 'TripSync API is running', databaseConfigured: Boolean(process.env.MONGO_URI) }))
app.use('/api/auth', authRoutes)
app.use('/api/trips', requireAuth, requireCsrf, tripRoutes)
app.use('/api/expenses', requireAuth, requireCsrf, expenseRoutes)
app.use('/api/itinerary', requireAuth, requireCsrf, itineraryRoutes)
app.use('/api/checklist', requireAuth, requireCsrf, checklistRoutes)
app.use(notFound)
app.use(errorHandler)

if (process.env.NODE_ENV !== 'test') {
  const port = process.env.PORT || 5000
  if (process.env.MONGO_URI) connectDatabase().catch((error) => console.error('MongoDB connection failed:', error.message))
  app.listen(port, () => console.log(`TripSync API listening on http://localhost:${port}`))
}
