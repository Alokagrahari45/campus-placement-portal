const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getUsers,
  updateUserRole,
  toggleUserActive,
  getDepartments,
  createDepartment,
  getAuditLogs,
  getAnalytics,
} = require('../controllers/admin.controller');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');
const { ROLES } = require('../config/constants');

router.use(protect);
router.use(authorize(ROLES.ADMIN));

router.get('/dashboard', getDashboard);
router.get('/users', getUsers);
router.patch('/users/:id/role', updateUserRole);
router.patch('/users/:id/toggle', toggleUserActive);
router.get('/departments', getDepartments);
router.post('/departments', createDepartment);
router.get('/audit-logs', getAuditLogs);
router.get('/analytics', getAnalytics);

module.exports = router;
