// ============================================================
// CEYLON TOURS — User Model
// backend/models/User.js
// ============================================================

const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String, required: [true, 'Name is required'],
    trim: true, minlength: 2, maxlength: 60,
  },
  email: {
    type: String, required: [true, 'Email is required'],
    unique: true, lowercase: true, trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
  },
  password: {
    type: String, required: [true, 'Password is required'],
    minlength: [8, 'Password must be at least 8 characters'],
    select: false, // never returned in queries by default
  },
  role: {
    type: String, enum: ['tourist', 'admin'], default: 'tourist',
  },
  country:   { type: String, default: '' },
  phone:     { type: String, default: '' },
  avatar:    { type: String, default: '' },
  savedTrips: [{ type: String }], // array of itinerary IDs
  memberSince: { type: Date, default: Date.now },
  lastLogin:   { type: Date },
  isActive:    { type: Boolean, default: true },
}, { timestamps: true });

// ── Hash password before saving ──────────────────────────────
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// ── Instance method: compare password on login ───────────────
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// ── Remove sensitive fields from JSON output ─────────────────
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.__v;
  return obj;
};

module.exports = mongoose.model('User', userSchema);