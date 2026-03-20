// ============================================================
// CEYLON TOURS — Auth Controller
// backend/controllers/auth.controller.js
// ============================================================

const jwt       = require('jsonwebtoken');
const crypto    = require('crypto');
const User      = require('../models/User');
const { sendEmail } = require('../config/email');

// ── Helper: sign JWT ─────────────────────────────────────────
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// ── Helper: send token response ──────────────────────────────
const sendTokenResponse = (user, statusCode, res) => {
  const token = signToken(user._id);
  res.status(statusCode).json({
    success: true,
    token,
    user: {
      id:          user._id,
      name:        user.name,
      email:       user.email,
      role:        user.role,
      country:     user.country,
      memberSince: user.memberSince,
    },
  });
};

// ── POST /api/auth/register ───────────────────────────────────
exports.register = async (req, res) => {
  try {
    const { name, email, password, country } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required' });
    }
    if (password.length < 8) {
      return res.status(400).json({ success: false, message: 'Password must be at least 8 characters' });
    }

    // Check if email already exists
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists' });
    }

    // Create user (password is hashed in the model's pre-save hook)
    const user = await User.create({ name, email, password, country: country || '' });

    // Send welcome email (don't fail if email fails)
    try {
      await sendEmail({
        to:      user.email,
        subject: 'Welcome to CeylonTours! 🌴',
        html: `
          <h2>Welcome, ${user.name}!</h2>
          <p>Your CeylonTours account has been created successfully.</p>
          <p>Start planning your perfect Sri Lanka adventure with our AI trip planner.</p>
          <a href="${process.env.CLIENT_URL}/#/planner" style="
            display:inline-block;padding:12px 24px;background:#083D70;
            color:#fff;text-decoration:none;border-radius:8px;margin-top:16px
          ">Plan My Trip</a>
          <p style="color:#64748B;font-size:12px;margin-top:24px">
            CeylonTours · Colombo, Sri Lanka
          </p>
        `,
      });
    } catch (emailErr) {
      console.warn('Welcome email failed (non-critical):', emailErr.message);
    }

    sendTokenResponse(user, 201, res);

  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /api/auth/login ──────────────────────────────────────
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    // Find user — include password (select:false by default)
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    sendTokenResponse(user, 200, res);

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /api/auth/me — get current user ──────────────────────
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PATCH /api/auth/me — update profile ──────────────────────
exports.updateMe = async (req, res) => {
  try {
    const { name, country, phone } = req.body;

    // Don't allow role or password updates via this route
    const updates = {};
    if (name)    updates.name    = name;
    if (country) updates.country = country;
    if (phone)   updates.phone   = phone;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    );

    res.json({ success: true, user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── POST /api/auth/change-password ──────────────────────────
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, message: 'Both passwords are required' });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ success: false, message: 'New password must be at least 8 characters' });
    }

    // Get user with password
    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save();

    sendTokenResponse(user, 200, res);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /api/auth/forgot-password ──────────────────────────
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() });

    // Always respond success (don't reveal if email exists)
    if (!user) {
      return res.json({ success: true, message: 'If that email exists, a reset link has been sent.' });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetLink  = `${process.env.CLIENT_URL}/#/reset-password/${resetToken}`;

    // In production: save hashed token to user and set expiry
    // For now: just send the email
    await sendEmail({
      to:      user.email,
      subject: 'CeylonTours Password Reset',
      html: `
        <h2>Reset Your Password</h2>
        <p>Hi ${user.name},</p>
        <p>Click the button below to reset your password. This link expires in 1 hour.</p>
        <a href="${resetLink}" style="
          display:inline-block;padding:12px 24px;background:#083D70;
          color:#fff;text-decoration:none;border-radius:8px;margin:16px 0
        ">Reset Password</a>
        <p style="color:#64748B;font-size:12px">
          If you didn't request this, ignore this email.
        </p>
      `,
    });

    res.json({ success: true, message: 'If that email exists, a reset link has been sent.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};