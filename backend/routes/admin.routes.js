// ============================================================
// CEYLON TOURS — Admin Routes
// backend/routes/admin.routes.js
// ============================================================

const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/admin.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

// All admin routes require login + admin role
router.use(protect, adminOnly);

router.get  ('/stats',              ctrl.getStats);
router.get  ('/users',              ctrl.getUsers);
router.patch('/users/:id/deactivate', ctrl.deactivateUser);

module.exports = router;