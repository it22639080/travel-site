// ============================================================
// CEYLON TOURS — Review Routes
// backend/routes/review.routes.js
// ============================================================

const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/review.controller');
const { protect } = require('../middleware/auth.middleware');

router.get   ('/:destination', ctrl.getByDestination); // public
router.post  ('/',    protect, ctrl.create);
router.delete('/:id', protect, ctrl.remove);

module.exports = router;