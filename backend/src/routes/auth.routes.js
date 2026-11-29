const express = require('express');
const router = express.Router();
const {
  register,
  login,
  logout,
  getMe,
  refresh,
} = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.post('/logout', logout);
router.get('/me', protect, getMe);
router.post('/refresh', refresh);

module.exports = router;
