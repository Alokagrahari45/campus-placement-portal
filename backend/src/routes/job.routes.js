const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  approveJob,
  rejectJob,
  bookmarkJob,
  removeBookmark,
} = require('../controllers/job.controller');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const { ROLES } = require('../config/constants');

router.use(protect);

router.get('/', getJobs);
router.get('/:id', getJob);
router.post('/', authorize(ROLES.RECRUITER), createJob);
router.put('/:id', authorize(ROLES.RECRUITER, ROLES.ADMIN, ROLES.PLACEMENT_OFFICER), updateJob);
router.delete('/:id', authorize(ROLES.RECRUITER, ROLES.ADMIN), deleteJob);

router.patch('/:id/approve', authorize(ROLES.PLACEMENT_OFFICER, ROLES.ADMIN), approveJob);
router.patch('/:id/reject', authorize(ROLES.PLACEMENT_OFFICER, ROLES.ADMIN), rejectJob);

router.post('/:id/bookmark', authorize(ROLES.STUDENT), bookmarkJob);
router.delete('/:id/bookmark', authorize(ROLES.STUDENT), removeBookmark);

module.exports = router;
