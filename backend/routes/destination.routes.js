// ============================================================
// CEYLON TOURS — Destination Routes
// backend/routes/destination.routes.js
// ============================================================

const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/destination.controller');

// Public routes — no auth needed
router.get('/',          ctrl.getAll);
router.get('/featured',  ctrl.getFeatured);
router.get('/:slug',     ctrl.getOne);

module.exports = router;