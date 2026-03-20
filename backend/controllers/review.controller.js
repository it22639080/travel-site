// ============================================================
// CEYLON TOURS — Review Controller
// backend/controllers/review.controller.js
// ============================================================

const Review = require('../models/Review');

// ── GET /api/reviews/:destination ────────────────────────────
exports.getByDestination = async (req, res) => {
  try {
    const reviews = await Review.find({
      destination: req.params.destination,
      isApproved:  true,
    })
      .populate('user', 'name country')
      .sort('-createdAt');

    // Calculate average rating
    const avg = reviews.length
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

    res.json({ success: true, count: reviews.length, avgRating: avg, data: reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /api/reviews ─────────────────────────────────────────
exports.create = async (req, res) => {
  try {
    const { destination, rating, text, trip } = req.body;

    if (!destination || !rating || !text) {
      return res.status(400).json({ success: false, message: 'Destination, rating and text are required' });
    }

    // Check duplicate (one review per user per destination)
    const existing = await Review.findOne({ user: req.user._id, destination });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this destination' });
    }

    const review = await Review.create({
      user: req.user._id,
      destination, rating: Number(rating), text, trip: trip || '',
    });

    await review.populate('user', 'name country');
    res.status(201).json({ success: true, data: review });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── DELETE /api/reviews/:id ───────────────────────────────────
exports.remove = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });

    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorised to delete this review' });
    }

    await Review.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};