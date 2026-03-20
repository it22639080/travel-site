// ============================================================
// CEYLON TOURS — Booking Model
// backend/models/Booking.js
// ============================================================

const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  // Who booked
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', required: true,
  },
  // What they booked
  package: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Package', required: true,
  },
  packageSnapshot: {
    // Store package details at booking time (in case package changes later)
    name:  String,
    price: Number,
    days:  Number,
    image: String,
  },

  // Traveller info
  firstName:    { type: String, required: true },
  lastName:     { type: String, required: true },
  email:        { type: String, required: true },
  phone:        { type: String, required: true },
  travellers:   { type: Number, required: true, min: 1, max: 20 },
  specialRequests: { type: String, default: '' },

  // Trip dates
  arrivalDate:   { type: Date, required: true },
  departureDate: { type: Date, required: true },

  // Pricing
  pricePerPerson: { type: Number, required: true },
  totalPrice:     { type: Number, required: true },
  taxAmount:      { type: Number, default: 0 },
  grandTotal:     { type: Number, required: true },

  // Payment
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled', 'refunded'],
    default: 'pending',
  },
  paymentMethod:  { type: String, enum: ['stripe', 'manual', 'cash'], default: 'stripe' },
  stripeSessionId:  { type: String, default: '' },
  stripePaymentId:  { type: String, default: '' },
  paidAt:           { type: Date },

  // Booking reference (human-readable)
  bookingRef: { type: String, unique: true },

  // Confirmation email sent?
  emailSent: { type: Boolean, default: false },

  // Admin notes
  adminNotes: { type: String, default: '' },
}, { timestamps: true });

// ── Auto-generate booking reference before saving ────────────
bookingSchema.pre('save', function (next) {
  if (!this.bookingRef) {
    const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
    this.bookingRef = `CT-${rand}`;
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);