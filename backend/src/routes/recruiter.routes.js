const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getJobs,
  getJobApplicants,
} = require('../controllers/recruiter.controller');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const { ROLES } = require('../config/constants');

router.use(protect);
router.use(authorize(ROLES.RECRUITER));

router.get('/dashboard', getDashboard);
router.get('/jobs', getJobs);
router.get('/jobs/:id/applicants', getJobApplicants);

module.exports = router;
