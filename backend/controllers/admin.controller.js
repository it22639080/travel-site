// ============================================================
// CEYLON TOURS — Admin Controller
// backend/controllers/admin.controller.js
// ============================================================

const Booking = require('../models/Booking');
const User    = require('../models/User');
const Review  = require('../models/Review');

// ── GET /api/admin/stats ──────────────────────────────────────
exports.getStats = async (req, res) => {
  try {
    const now       = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [
      totalBookings,
      monthBookings,
      confirmedBookings,
      totalUsers,
      monthUsers,
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ createdAt: { $gte: thisMonth } }),
      Booking.countDocuments({ status: 'confirmed' }),
      User.countDocuments({ role: 'tourist' }),
      User.countDocuments({ role: 'tourist', memberSince: { $gte: thisMonth } }),
    ]);

    // Total revenue
    const revenueResult = await Booking.aggregate([
      { $match: { status: { $in: ['confirmed', 'completed'] } } },
      { $group: { _id: null, total: { $sum: '$grandTotal' } } },
    ]);
    const totalRevenue = revenueResult[0]?.total || 0;

    // This month's revenue
    const monthRevenueResult = await Booking.aggregate([
      { $match: { status: { $in: ['confirmed', 'completed'] }, createdAt: { $gte: thisMonth } } },
      { $group: { _id: null, total: { $sum: '$grandTotal' } } },
    ]);
    const monthRevenue = monthRevenueResult[0]?.total || 0;

    // Bookings by status
    const statusBreakdown = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Recent 5 bookings
    const recentBookings = await Booking.find()
      .populate('user', 'name email country')
      .populate('package', 'name tier')
      .sort('-createdAt')
      .limit(5);

    res.json({
      success: true,
      data: {
        bookings: { total: totalBookings, thisMonth: monthBookings, confirmed: confirmedBookings },
        users:    { total: totalUsers,    thisMonth: monthUsers },
        revenue:  { total: totalRevenue,  thisMonth: monthRevenue },
        statusBreakdown,
        recentBookings,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /api/admin/users ──────────────────────────────────────
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'tourist' }).sort('-createdAt');
    res.json({ success: true, count: users.length, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PATCH /api/admin/users/:id/deactivate ────────────────────
exports.deactivateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, message: 'User deactivated', data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};