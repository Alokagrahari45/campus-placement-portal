const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const RecruiterProfile = require('../models/RecruiterProfile');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Department = require('../models/Department');
const AuditLog = require('../models/AuditLog');
const { log } = require('../services/audit.service');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const { updateUserRoleSchema } = require('../validators/user.validator');
const paginate = require('../utils/paginate');
const { z } = require('zod');

const createDepartmentSchema = z.object({
  name: z.string().min(2, 'Department name must be at least 2 characters'),
  code: z.string().optional(),
  head: z.string().optional(),
});

// @desc    Admin dashboard overview
// @route   GET /api/admin/dashboard
// @access  Private (admin)
const getDashboard = async (req, res) => {
  const [
    totalUsers,
    totalStudents,
    totalRecruiters,
    totalJobs,
    totalApplications,
    selectedCount,
    totalDepartments,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ role: 'recruiter' }),
    Job.countDocuments(),
    Application.countDocuments(),
    Application.countDocuments({ status: 'selected' }),
    Department.countDocuments(),
  ]);

  const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5).select('name email role createdAt');
  const recentJobs = await Job.find().sort({ createdAt: -1 }).limit(5).populate('company', 'name').select('title status createdAt');

  return sendSuccess(res, {
    data: {
      stats: { totalUsers, totalStudents, totalRecruiters, totalJobs, totalApplications, selectedCount, totalDepartments },
      recentUsers,
      recentJobs,
    },
  }, 'Admin dashboard data retrieved');
};

// @desc    Get all users with pagination and role filter
// @route   GET /api/admin/users
// @access  Private (admin)
const getUsers = async (req, res) => {
  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  if (req.query.isActive !== undefined) filter.isActive = req.query.isActive === 'true';
  if (req.query.search) {
    filter.$or = [
      { name: { $regex: req.query.search, $options: 'i' } },
      { email: { $regex: req.query.search, $options: 'i' } },
    ];
  }

  const totalDocs = await User.countDocuments(filter);
  const { skip, limit, paginationMeta } = paginate(req.query, totalDocs);

  const users = await User.find(filter)
    .select('-password')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  return sendPaginated(res, users, paginationMeta, 'Users retrieved');
};

// @desc    Update user role
// @route   PATCH /api/admin/users/:id/role
// @access  Private (admin)
const updateUserRole = async (req, res) => {
  const parsed = updateUserRoleSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  const user = await User.findById(req.params.id);
  if (!user) {
    return sendError(res, 'User not found.', 404);
  }

  const prevRole = user.role;
  user.role = parsed.data.role;
  await user.save({ validateBeforeSave: false });

  await log(req.user._id, 'USER_ROLE_CHANGE', 'User', user._id, { from: prevRole, to: parsed.data.role }, req);

  return sendSuccess(res, { data: { id: user._id, name: user.name, role: user.role } }, 'User role updated');
};

// @desc    Toggle user active status
// @route   PATCH /api/admin/users/:id/toggle
// @access  Private (admin)
const toggleUserActive = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return sendError(res, 'User not found.', 404);
  }

  user.isActive = !user.isActive;
  await user.save({ validateBeforeSave: false });

  return sendSuccess(
    res,
    { data: { id: user._id, isActive: user.isActive } },
    `User ${user.isActive ? 'activated' : 'deactivated'} successfully`
  );
};

// @desc    Get departments
// @route   GET /api/admin/departments
// @access  Private (admin)
const getDepartments = async (req, res) => {
  const totalDocs = await Department.countDocuments();
  const { skip, limit, paginationMeta } = paginate(req.query, totalDocs);

  const departments = await Department.find()
    .sort({ name: 1 })
    .skip(skip)
    .limit(limit);

  return sendPaginated(res, departments, paginationMeta, 'Departments retrieved');
};

// @desc    Create department
// @route   POST /api/admin/departments
// @access  Private (admin)
const createDepartment = async (req, res) => {
  const parsed = createDepartmentSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  const department = await Department.create(parsed.data);

  return sendSuccess(res, { data: department }, 'Department created', 201);
};

// @desc    Get audit logs
// @route   GET /api/admin/audit-logs
// @access  Private (admin)
const getAuditLogs = async (req, res) => {
  const filter = {};
  if (req.query.action) filter.action = req.query.action;
  if (req.query.resource) filter.resource = req.query.resource;
  if (req.query.userId) filter.performedBy = req.query.userId;

  const totalDocs = await AuditLog.countDocuments(filter);
  const { skip, limit, paginationMeta } = paginate(req.query, totalDocs);

  const logs = await AuditLog.find(filter)
    .populate('performedBy', 'name email role')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  return sendPaginated(res, logs, paginationMeta, 'Audit logs retrieved');
};

// @desc    Get comprehensive analytics
// @route   GET /api/admin/analytics
// @access  Private (admin)
const getAnalytics = async (req, res) => {
  const [
    usersByRole,
    jobsByStatus,
    applicationsByStatus,
    topCompanies,
    monthlyRegistrations,
    cgpaDistribution,
  ] = await Promise.all([
    // Users by role
    User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),

    // Jobs by status
    Job.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),

    // Applications by status
    Application.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),

    // Top hiring companies
    Application.aggregate([
      { $match: { status: 'selected' } },
      {
        $lookup: {
          from: 'jobs',
          localField: 'job',
          foreignField: '_id',
          as: 'jobDoc',
        },
      },
      { $unwind: '$jobDoc' },
      {
        $lookup: {
          from: 'companies',
          localField: 'jobDoc.company',
          foreignField: '_id',
          as: 'company',
        },
      },
      { $unwind: '$company' },
      { $group: { _id: '$company.name', hires: { $sum: 1 } } },
      { $sort: { hires: -1 } },
      { $limit: 10 },
    ]),

    // Monthly user registrations (last 12 months)
    User.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 },
    ]),

    // CGPA distribution of placed students
    Application.aggregate([
      { $match: { status: 'selected' } },
      {
        $lookup: {
          from: 'studentprofiles',
          localField: 'studentProfile',
          foreignField: '_id',
          as: 'profile',
        },
      },
      { $unwind: '$profile' },
      {
        $bucket: {
          groupBy: '$profile.cgpa',
          boundaries: [0, 5, 6, 7, 8, 9, 10],
          default: 'Unknown',
          output: { count: { $sum: 1 } },
        },
      },
    ]),
  ]);

  return sendSuccess(res, {
    data: {
      usersByRole,
      jobsByStatus,
      applicationsByStatus,
      topCompanies,
      monthlyRegistrations,
      cgpaDistribution,
    },
  }, 'Analytics data retrieved');
};

module.exports = {
  getDashboard,
  getUsers,
  updateUserRole,
  toggleUserActive,
  getDepartments,
  createDepartment,
  getAuditLogs,
  getAnalytics,
};
