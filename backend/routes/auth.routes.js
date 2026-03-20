// ============================================================
// CEYLON TOURS — Auth Routes
// backend/routes/auth.routes.js
// ============================================================

const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/register',         ctrl.register);
router.post('/login',            ctrl.login);
router.get ('/me',      protect, ctrl.getMe);
router.patch('/me',     protect, ctrl.updateMe);
router.post('/change-password', protect, ctrl.changePassword);
router.post('/forgot-password', ctrl.forgotPassword);

module.exports = router;