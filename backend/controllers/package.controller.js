// ============================================================
// CEYLON TOURS — Package Controller
// backend/controllers/package.controller.js
// ============================================================

const Package = require('../models/Package');

// ── GET /api/packages ─────────────────────────────────────────
exports.getAll = async (req, res) => {
  try {
    const filter = { isActive: true };
    if (req.query.tier) filter.tier = req.query.tier;

    let query = Package.find(filter);

    if (req.query.maxDays) query = query.where('days').lte(Number(req.query.maxDays));
    if (req.query.sort === 'price_asc')  query = query.sort('price');
    if (req.query.sort === 'price_desc') query = query.sort('-price');
    if (req.query.sort === 'rating')     query = query.sort('-rating');

    const packages = await query;
    res.json({ success: true, count: packages.length, data: packages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /api/packages/featured ───────────────────────────────
exports.getFeatured = async (req, res) => {
  try {
    const packages = await Package.find({ isActive: true, isFeatured: true });
    res.json({ success: true, data: packages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /api/packages/:id ─────────────────────────────────────
exports.getOne = async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) return res.status(404).json({ success: false, message: 'Package not found' });
    res.json({ success: true, data: pkg });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /api/packages (admin) ────────────────────────────────
exports.create = async (req, res) => {
  try {
    const pkg = await Package.create(req.body);
    res.status(201).json({ success: true, data: pkg });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── PUT /api/packages/:id (admin) ─────────────────────────────
exports.update = async (req, res) => {
  try {
    const pkg = await Package.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!pkg) return res.status(404).json({ success: false, message: 'Package not found' });
    res.json({ success: true, data: pkg });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── DELETE /api/packages/:id (admin) — soft delete ───────────
exports.remove = async (req, res) => {
  try {
    await Package.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Package deactivated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};