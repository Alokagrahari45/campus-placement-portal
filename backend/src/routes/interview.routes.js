const express = require('express');
const router = express.Router();
const {
  scheduleInterview,
  getInterviews,
  updateInterview,
} = require('../controllers/interview.controller');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const { ROLES } = require('../config/constants');

router.use(protect);

router.post('/', authorize(ROLES.RECRUITER), scheduleInterview);
router.get('/', getInterviews);
router.get('/student', authorize(ROLES.STUDENT), getInterviews);
router.get('/recruiter', authorize(ROLES.RECRUITER), getInterviews);
router.put('/:id', authorize(ROLES.RECRUITER, ROLES.ADMIN), updateInterview);

module.exports = router;
