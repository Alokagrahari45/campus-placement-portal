const express = require('express');
const router = express.Router();
const {
  applyJob,
  getApplication,
  getMyApplications,
  updateStatus,
  withdrawApplication,
  getJobApplicants,
} = require('../controllers/application.controller');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const { ROLES } = require('../config/constants');

router.use(protect);

// Apply routes
router.post('/', authorize(ROLES.STUDENT), applyJob);
router.post('/jobs/:jobId/apply', authorize(ROLES.STUDENT), applyJob);
router.post('/:jobId/apply', authorize(ROLES.STUDENT), applyJob);

router.get('/my', authorize(ROLES.STUDENT), getMyApplications);
router.get('/', authorize(ROLES.RECRUITER, ROLES.PLACEMENT_OFFICER, ROLES.ADMIN), getJobApplicants);
router.get('/:id', getApplication);
router.patch('/:id/status', authorize(ROLES.RECRUITER, ROLES.PLACEMENT_OFFICER, ROLES.ADMIN), updateStatus);
router.patch('/:id/withdraw', authorize(ROLES.STUDENT), withdrawApplication);

module.exports = router;
