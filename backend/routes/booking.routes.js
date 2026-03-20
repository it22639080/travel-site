// ============================================================
// CEYLON TOURS — Booking Routes
// backend/routes/booking.routes.js
// ============================================================

const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/booking.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

// User routes (must be logged in)
router.post  ('/',           protect,             ctrl.createBooking);
router.get   ('/mine',       protect,             ctrl.getMyBookings);
router.get   ('/:id',        protect,             ctrl.getBooking);
router.delete('/:id/cancel', protect,             ctrl.cancelBooking);

// Admin routes
router.get   ('/',           protect, adminOnly,  ctrl.getAllBookings);
router.patch ('/:id/status', protect, adminOnly,  ctrl.updateStatus);

module.exports = router;