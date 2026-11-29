const Job = require('../models/Job');
const Application = require('../models/Application');
const PlacementDrive = require('../models/PlacementDrive');
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const { log } = require('../services/audit.service');
const { createNotification } = require('../services/notification.service');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const { exportToCSV } = require('../utils/csvExport');
const paginate = require('../utils/paginate');
const { JOB_STATUSES, NOTIFICATION_TYPES, APPLICATION_STATUSES } = require('../config/constants');
const path = require('path');
const { z } = require('zod');

const createDriveSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  startDate: z.string().refine((v) => !isNaN(Date.parse(v)), { message: 'Invalid start date' }),
  endDate: z.string().refine((v) => !isNaN(Date.parse(v)), { message: 'Invalid end date' }),
  companies: z.array(z.string()).optional(),
  jobs: z.array(z.string()).optional(),
});

// @desc    Placement officer dashboard stats
// @route   GET /api/placement/dashboard
// @access  Private (placement_officer, admin)
const getDashboard = async (req, res) => {
  const [
    totalJobs,
    activeJobs,
    pendingApproval,
    totalApplications,
    selectedStudents,
    totalDrives,
  ] = await Promise.all([
    Job.countDocuments(),
    Job.countDocuments({ status: JOB_STATUSES.ACTIVE }),
    Job.countDocuments({ status: JOB_STATUSES.PENDING_APPROVAL }),
    Application.countDocuments(),
    Application.countDocuments({ status: APPLICATION_STATUSES.SELECTED }),
    PlacementDrive.countDocuments(),
  ]);

  const recentPending = await Job.find({ status: JOB_STATUSES.PENDING_APPROVAL })
    .populate('company', 'name')
    .populate('postedBy', 'name email')
    .sort({ createdAt: -1 })
    .limit(5);

  return sendSuccess(
    res,
    {
      data: {
        stats: { totalJobs, activeJobs, pendingApproval, totalApplications, selectedStudents, totalDrives },
        recentPendingJobs: recentPending,
      },
    },
    'Dashboard data retrieved'
  );
};

// @desc    Create a placement drive
// @route   POST /api/placement/drives
// @access  Private (placement_officer, admin)
const createDrive = async (req, res) => {
  const parsed = createDriveSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  const drive = await PlacementDrive.create({
    ...parsed.data,
    managedBy: req.user._id,
    startDate: new Date(parsed.data.startDate),
    endDate: new Date(parsed.data.endDate),
  });

  return sendSuccess(res, { data: drive }, 'Placement drive created', 201);
};

// @desc    Get pending approval jobs
// @route   GET /api/placement/approvals
// @access  Private (placement_officer, admin)
const getApprovals = async (req, res) => {
  const totalDocs = await Job.countDocuments({ status: JOB_STATUSES.PENDING_APPROVAL });
  const { skip, limit, paginationMeta } = paginate(req.query, totalDocs);

  const jobs = await Job.find({ status: JOB_STATUSES.PENDING_APPROVAL })
    .populate('company', 'name logoUrl industry')
    .populate('postedBy', 'name email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  return sendPaginated(res, jobs, paginationMeta, 'Pending approvals retrieved');
};

// @desc    Approve a job (placement officer route)
// @route   PATCH /api/placement/jobs/:id/approve
// @access  Private (placement_officer, admin)
const approveJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    return sendError(res, 'Job not found.', 404);
  }

  if (job.status !== JOB_STATUSES.PENDING_APPROVAL) {
    return sendError(res, `Cannot approve a job with status: ${job.status}.`, 400);
  }

  job.status = JOB_STATUSES.ACTIVE;
  job.approvedBy = req.user._id;
  await job.save();

  await log(req.user._id, 'JOB_APPROVE', 'Job', job._id, { title: job.title }, req);

  await createNotification(
    job.postedBy,
    NOTIFICATION_TYPES.JOB_APPROVED,
    'Job Approved',
    `Your job "${job.title}" has been approved.`,
    { jobId: job._id }
  );

  return sendSuccess(res, { data: job }, 'Job approved');
};

// @desc    Reject a job (placement officer route)
// @route   PATCH /api/placement/jobs/:id/reject
// @access  Private (placement_officer, admin)
const rejectJob = async (req, res) => {
  const { reason } = req.body;
  if (!reason || reason.trim().length < 5) {
    return sendError(res, 'Rejection reason must be at least 5 characters.', 400);
  }

  const job = await Job.findById(req.params.id);
  if (!job) {
    return sendError(res, 'Job not found.', 404);
  }

  if (job.status !== JOB_STATUSES.PENDING_APPROVAL) {
    return sendError(res, `Cannot reject a job with status: ${job.status}.`, 400);
  }

  job.status = JOB_STATUSES.REJECTED;
  job.rejectedReason = reason;
  await job.save();

  await log(req.user._id, 'JOB_REJECT', 'Job', job._id, { title: job.title, reason }, req);

  await createNotification(
    job.postedBy,
    NOTIFICATION_TYPES.JOB_REJECTED,
    'Job Rejected',
    `Your job "${job.title}" was rejected. Reason: ${reason}`,
    { jobId: job._id }
  );

  return sendSuccess(res, { data: job }, 'Job rejected');
};

// @desc    Get placement stats (department-wise, company-wise)
// @route   GET /api/placement/stats
// @access  Private (placement_officer, admin)
const getPlacementStats = async (req, res) => {
  const [departmentWise, companyWise, monthlyApplications] = await Promise.all([
    // Department-wise selected students
    Application.aggregate([
      { $match: { status: APPLICATION_STATUSES.SELECTED } },
      {
        $lookup: {
          from: 'studentprofiles',
          localField: 'studentProfile',
          foreignField: '_id',
          as: 'profile',
        },
      },
      { $unwind: { path: '$profile', preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: 'departments',
          localField: 'profile.department',
          foreignField: '_id',
          as: 'dept',
        },
      },
      { $unwind: { path: '$dept', preserveNullAndEmptyArrays: true } },
      {
        $group: {
          _id: '$dept.name',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]),

    // Company-wise placements
    Application.aggregate([
      { $match: { status: APPLICATION_STATUSES.SELECTED } },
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
      {
        $group: {
          _id: '$company.name',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]),

    // Monthly application trends
    Application.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$appliedAt' },
            month: { $month: '$appliedAt' },
          },
          total: { $sum: 1 },
          selected: {
            $sum: { $cond: [{ $eq: ['$status', APPLICATION_STATUSES.SELECTED] }, 1, 0] },
          },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 },
    ]),
  ]);

  return sendSuccess(
    res,
    { data: { departmentWise, companyWise, monthlyApplications } },
    'Placement stats retrieved'
  );
};

// @desc    Export placement report as CSV
// @route   GET /api/placement/export
// @access  Private (placement_officer, admin)
const exportReport = async (req, res) => {
  const applications = await Application.find({ status: APPLICATION_STATUSES.SELECTED })
    .populate('student', 'name email')
    .populate({
      path: 'studentProfile',
      select: 'registrationNumber branch cgpa graduationYear',
      populate: { path: 'department', select: 'name' },
    })
    .populate({
      path: 'job',
      select: 'title jobType salaryMin salaryMax',
      populate: { path: 'company', select: 'name' },
    })
    .lean();

  const records = applications.map((app) => ({
    studentName: app.student?.name || '',
    email: app.student?.email || '',
    registrationNumber: app.studentProfile?.registrationNumber || '',
    branch: app.studentProfile?.branch || '',
    department: app.studentProfile?.department?.name || '',
    cgpa: app.studentProfile?.cgpa || '',
    graduationYear: app.studentProfile?.graduationYear || '',
    company: app.job?.company?.name || '',
    jobTitle: app.job?.title || '',
    jobType: app.job?.jobType || '',
    salary: app.job?.salaryMin
      ? `${app.job.salaryMin} - ${app.job.salaryMax}`
      : '',
    placedAt: app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : '',
  }));

  const headers = [
    { id: 'studentName', title: 'Student Name' },
    { id: 'email', title: 'Email' },
    { id: 'registrationNumber', title: 'Reg No' },
    { id: 'branch', title: 'Branch' },
    { id: 'department', title: 'Department' },
    { id: 'cgpa', title: 'CGPA' },
    { id: 'graduationYear', title: 'Graduation Year' },
    { id: 'company', title: 'Company' },
    { id: 'jobTitle', title: 'Job Title' },
    { id: 'jobType', title: 'Job Type' },
    { id: 'salary', title: 'Salary / Stipend' },
    { id: 'placedAt', title: 'Placed At' },
  ];

  const filePath = await exportToCSV('placement-report', headers, records);

  return res.download(filePath, path.basename(filePath), (err) => {
    if (err) {
      return sendError(res, 'Error generating report.', 500);
    }
  });
};

module.exports = { getDashboard, createDrive, getApprovals, approveJob, rejectJob, getPlacementStats, exportReport };
