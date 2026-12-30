import mongoose from 'mongoose'

const tripSchema = new mongoose.Schema({
  tripName: { type: String, required: true, trim: true, maxlength: 100 },
  destination: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, trim: true, maxlength: 1000, default: '' },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  budgetPaise: { type: Number, required: true, min: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true })

export default mongoose.model('Trip', tripSchema)
