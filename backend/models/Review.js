// ============================================================
// CEYLON TOURS — Review Model
// backend/models/Review.js
// ============================================================

const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', required: true,
  },
  destination: { type: String, required: true }, // destination slug
  rating:      { type: Number, required: true, min: 1, max: 5 },
  text:        { type: String, required: true, minlength: 20, maxlength: 1000 },
  trip:        { type: String, default: '' }, // e.g. "Beach & Culture · 10 days"
  isApproved:  { type: Boolean, default: true },
  isVerified:  { type: Boolean, default: false }, // verified purchase
}, { timestamps: true });

// One review per user per destination
reviewSchema.index({ user: 1, destination: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);