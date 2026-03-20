// ============================================================
// CEYLON TOURS — Booking Controller
// backend/controllers/booking.controller.js
// ============================================================

const Booking = require('../models/Booking');
const Package = require('../models/Package');
const { sendEmail } = require('../config/email');

// ── POST /api/bookings — create booking ──────────────────────
exports.createBooking = async (req, res) => {
  try {
    const {
      packageId, firstName, lastName, email, phone,
      arrivalDate, departureDate, travellers, specialRequests,
    } = req.body;

    // Validate required fields
    if (!packageId || !firstName || !lastName || !email || !phone || !arrivalDate || !departureDate || !travellers) {
      return res.status(400).json({ success: false, message: 'All booking fields are required' });
    }

    // Get the package to calculate price
    const pkg = await Package.findById(packageId);
    if (!pkg) return res.status(404).json({ success: false, message: 'Package not found' });

    // Calculate pricing
    const pricePerPerson = pkg.price;
    const totalPrice     = pricePerPerson * travellers;
    const taxAmount      = Math.round(totalPrice * 0.1); // 10% tax
    const grandTotal     = totalPrice + taxAmount;

    // Create booking
    const booking = await Booking.create({
      user:          req.user._id,
      package:       packageId,
      packageSnapshot: {
        name:  pkg.name,
        price: pkg.price,
        days:  pkg.days,
        image: pkg.image,
      },
      firstName, lastName, email, phone,
      travellers:      Number(travellers),
      arrivalDate:     new Date(arrivalDate),
      departureDate:   new Date(departureDate),
      specialRequests: specialRequests || '',
      pricePerPerson,
      totalPrice,
      taxAmount,
      grandTotal,
      status: 'pending',
    });

    // Send confirmation email
    try {
      await sendEmail({
        to:      email,
        subject: `Booking Confirmed — ${booking.bookingRef} 🌴`,
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto">
            <h2 style="color:#083D70">Booking Received!</h2>
            <p>Hi ${firstName},</p>
            <p>We've received your booking request for <strong>${pkg.name}</strong>.
            Our team will confirm within 24 hours.</p>

            <div style="background:#F8FAFC;border-radius:12px;padding:20px;margin:20px 0">
              <p style="margin:0 0 8px"><strong>Booking Reference:</strong> ${booking.bookingRef}</p>
              <p style="margin:0 0 8px"><strong>Package:</strong> ${pkg.name}</p>
              <p style="margin:0 0 8px"><strong>Arrival:</strong> ${new Date(arrivalDate).toDateString()}</p>
              <p style="margin:0 0 8px"><strong>Departure:</strong> ${new Date(departureDate).toDateString()}</p>
              <p style="margin:0 0 8px"><strong>Travellers:</strong> ${travellers}</p>
              <p style="margin:0"><strong>Total:</strong> $${grandTotal.toLocaleString()}</p>
            </div>

            <a href="${process.env.CLIENT_URL}/#/dashboard"
              style="display:inline-block;padding:12px 24px;background:#083D70;
              color:#fff;text-decoration:none;border-radius:8px">
              View My Bookings
            </a>

            <p style="color:#94A3B8;font-size:12px;margin-top:24px">
              CeylonTours · Colombo, Sri Lanka · hello@ceylontours.lk
            </p>
          </div>
        `,
      });
      booking.emailSent = true;
      await booking.save();
    } catch (emailErr) {
      console.warn('Booking confirmation email failed:', emailErr.message);
    }

    // Populate package info before returning
    await booking.populate('package', 'name days image');

    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── GET /api/bookings/mine — current user's bookings ─────────
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('package', 'name days image tier')
      .sort('-createdAt');
    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /api/bookings/:id ─────────────────────────────────────
exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('package', 'name days image tier price')
      .populate('user', 'name email');

    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    // Only the owner or admin can view
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorised to view this booking' });
    }

    res.json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /api/bookings — all bookings (admin only) ─────────────
exports.getAllBookings = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;

    const bookings = await Booking.find(filter)
      .populate('user', 'name email country')
      .populate('package', 'name tier')
      .sort('-createdAt');

    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PATCH /api/bookings/:id/status (admin) ───────────────────
exports.updateStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    const allowed = ['pending', 'confirmed', 'completed', 'cancelled', 'refunded'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: `Status must be one of: ${allowed.join(', ')}` });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status, adminNotes: adminNotes || '', ...(status === 'confirmed' ? { paidAt: new Date() } : {}) },
      { new: true }
    ).populate('user', 'name email').populate('package', 'name');

    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    // Notify user if confirmed
    if (status === 'confirmed') {
      try {
        await sendEmail({
          to:      booking.user.email,
          subject: `Your trip is confirmed! ${booking.bookingRef} ✅`,
          html: `
            <h2 style="color:#15803D">Your Trip is Confirmed! 🎉</h2>
            <p>Hi ${booking.user.name},</p>
            <p>Great news — your booking for <strong>${booking.package.name}</strong> has been confirmed!</p>
            <p><strong>Booking Ref:</strong> ${booking.bookingRef}</p>
            <p>Our team will be in touch with your detailed itinerary and travel documents.</p>
          `,
        });
      } catch (_) {}
    }

    res.json({ success: true, data: booking });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── DELETE /api/bookings/:id (cancel by user) ─────────────────
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorised' });
    }

    if (['completed', 'cancelled'].includes(booking.status)) {
      return res.status(400).json({ success: false, message: `Cannot cancel a ${booking.status} booking` });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ success: true, message: 'Booking cancelled successfully', data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};