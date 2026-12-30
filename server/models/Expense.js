import mongoose from 'mongoose'

const participantSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sharePaise: { type: Number, required: true, min: 0 },
}, { _id: false })

const expenseSchema = new mongoose.Schema({
  tripId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  amountPaise: { type: Number, required: true, min: 1 },
  category: { type: String, enum: ['Food', 'Accommodation', 'Transportation', 'Shopping', 'Entertainment', 'Activities', 'Other'], required: true },
  paidBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  participants: { type: [participantSchema], required: true, validate: (value) => value.length > 0 },
  expenseDate: { type: Date, required: true },
  notes: { type: String, trim: true, maxlength: 500, default: '' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true })

export default mongoose.model('Expense', expenseSchema)
