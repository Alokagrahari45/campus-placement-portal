const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  uploadResume,
  getMyApplications,
  getBookmarks,
  addBookmark,
  removeBookmark,
  getInterviews,
  getDashboard,
} = require('../controllers/student.controller');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const upload = require('../middleware/upload');
const { ROLES } = require('../config/constants');

// All student routes require authentication and student role
router.use(protect);
router.use(authorize(ROLES.STUDENT));

router.get('/profile', getProfile);
router.put('/profile', updateProfile);

// Support both /resume and /profile/resume
router.post('/resume', upload.single('resume'), uploadResume);
router.post('/profile/resume', upload.single('resume'), uploadResume);

router.get('/applications', getMyApplications);

// Bookmarks routes
router.get('/bookmarks', getBookmarks);
router.post('/bookmarks/:jobId', addBookmark);
router.delete('/bookmarks/:jobId', removeBookmark);

// Interviews and dashboard
router.get('/interviews', getInterviews);
router.get('/dashboard', getDashboard);

module.exports = router;
