// ============================================================
// CEYLON TOURS — Package Model
// backend/models/Package.js
// ============================================================

const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  slug:     { type: String, required: true, unique: true, lowercase: true },
  tier:     { type: String, enum: ['budget', 'standard', 'luxury'], required: true },
  days:     { type: Number, required: true, min: 1 },
  price:    { type: Number, required: true, min: 0 },
  originalPrice: { type: Number },
  tagline:  { type: String, required: true },
  image:    { type: String, required: true },
  badge:    { type: String, default: '' },
  highlight: { type: String, default: '' }, // emoji
  destinations: [{ type: String }],        // destination slugs
  features: [{ type: String }],            // what's included
  rating:      { type: Number, default: 4.8, min: 1, max: 5 },
  reviewCount: { type: Number, default: 0 },
  isActive:    { type: Boolean, default: true },
  isFeatured:  { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Package', packageSchema);