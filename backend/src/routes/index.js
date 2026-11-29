const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const studentRoutes = require('./student.routes');
const recruiterRoutes = require('./recruiter.routes');
const jobRoutes = require('./job.routes');
const applicationRoutes = require('./application.routes');
const interviewRoutes = require('./interview.routes');
const notificationRoutes = require('./notification.routes');
const placementRoutes = require('./placement.routes');
const adminRoutes = require('./admin.routes');

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Campus Placement & Internship API is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

router.use('/auth', authRoutes);
router.use('/students', studentRoutes);
router.use('/recruiters', recruiterRoutes);
router.use('/jobs', jobRoutes);
router.use('/applications', applicationRoutes);
router.use('/interviews', interviewRoutes);
router.use('/notifications', notificationRoutes);
router.use('/placement', placementRoutes);
router.use('/admin', adminRoutes);

module.exports = router;
