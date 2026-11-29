const express = require('express');
const router = express.Router();
const {
  getDashboard,
  createDrive,
  getApprovals,
  approveJob,
  rejectJob,
  getPlacementStats,
  exportReport,
} = require('../controllers/placement.controller');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const { ROLES } = require('../config/constants');

router.use(protect);
router.use(authorize(ROLES.PLACEMENT_OFFICER, ROLES.ADMIN));

router.get('/dashboard', getDashboard);
router.post('/drives', createDrive);
router.get('/approvals', getApprovals);
router.patch('/jobs/:id/approve', approveJob);
router.patch('/jobs/:id/reject', rejectJob);
router.get('/stats', getPlacementStats);
router.get('/export', exportReport);

module.exports = router;
