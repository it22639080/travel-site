// ============================================================
// CEYLON TOURS — Package Routes
// backend/routes/package.routes.js
// ============================================================

const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/package.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.get ('/',           ctrl.getAll);
router.get ('/featured',   ctrl.getFeatured);
router.get ('/:id',        ctrl.getOne);
router.post('/',    protect, adminOnly, ctrl.create);
router.put ('/:id', protect, adminOnly, ctrl.update);
router.delete('/:id',protect, adminOnly, ctrl.remove);

module.exports = router;