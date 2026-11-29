const Application = require('../models/Application');
const Job = require('../models/Job');
const StudentProfile = require('../models/StudentProfile');
const { checkEligibility } = require('../services/eligibility.service');
const { createNotification } = require('../services/notification.service');
const { log } = require('../services/audit.service');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const { applyJobSchema, updateStatusSchema } = require('../validators/application.validator');
const paginate = require('../utils/paginate');
const { ROLES, APPLICATION_STATUSES, NOTIFICATION_TYPES } = require('../config/constants');

// @desc    Apply for a job
// @route   POST /api/applications, POST /api/applications/jobs/:jobId/apply
// @access  Private (student)
const applyJob = async (req, res) => {
  const jobId = req.params.jobId || req.body.job;
  const coverLetter = req.body.coverLetter || '';

  if (!jobId) {
    return sendError(res, 'Job identifier is required.', 400);
  }

  const [job, studentProfile] = await Promise.all([
    Job.findById(jobId),
    StudentProfile.findOne({ user: req.user._id }),
  ]);

  if (!job) {
    return sendError(res, 'Job not found.', 404);
  }

  if (!studentProfile) {
    return sendError(res, 'Student profile not found. Please complete your profile.', 404);
  }

  // Check eligibility
  const { eligible, reasons } = checkEligibility(studentProfile, job);
  if (!eligible) {
    return sendError(res, 'You are not eligible to apply for this job.', 400, reasons.map((r) => ({ message: r })));
  }

  // Check for duplicate application
  const existing = await Application.findOne({ job: jobId, student: req.user._id });
  if (existing) {
    return sendError(res, 'You have already applied for this job.', 409);
  }

  const application = await Application.create({
    job: jobId,
    student: req.user._id,
    studentProfile: studentProfile._id,
    coverLetter,
    resumeUrl: studentProfile.resumeUrl,
    statusHistory: [
      {
        status: APPLICATION_STATUSES.APPLIED,
        changedBy: req.user._id,
        changedAt: new Date(),
        note: 'Application submitted',
      },
    ],
  });

  // Notify the recruiter
  await createNotification(
    job.postedBy,
    NOTIFICATION_TYPES.APPLICATION_STATUS,
    'New Application Received',
    `A student has applied for "${job.title}".`,
    { applicationId: application._id, jobId }
  );

  await log(req.user._id, 'APPLICATION_CREATE', 'Application', application._id, { jobId }, req);

  const populated = await Application.findById(application._id)
    .populate('job', 'title company')
    .populate('student', 'name email');

  return sendSuccess(res, { data: populated }, 'Application submitted successfully', 201);
};

// @desc    Get single application
// @route   GET /api/applications/:id
// @access  Private
const getApplication = async (req, res) => {
  const application = await Application.findById(req.params.id)
    .populate('job', 'title description jobType company location deadline')
    .populate('student', 'name email')
    .populate('studentProfile', 'cgpa branch skills resumeUrl');

  if (!application) {
    return sendError(res, 'Application not found.', 404);
  }

  // Access control: student can only see own, recruiter sees job's applicants
  if (
    req.user.role === ROLES.STUDENT &&
    application.student._id.toString() !== req.user._id.toString()
  ) {
    return sendError(res, 'Access denied.', 403);
  }

  return sendSuccess(res, { data: application }, 'Application retrieved');
};

// @desc    Get current student's applications
// @route   GET /api/applications/my
// @access  Private (student)
const getMyApplications = async (req, res) => {
  const filter = { student: req.user._id };
  if (req.query.status) filter.status = req.query.status;

  const totalDocs = await Application.countDocuments(filter);
  const { skip, limit, paginationMeta } = paginate(req.query, totalDocs);

  const applications = await Application.find(filter)
    .populate({
      path: 'job',
      select: 'title jobType workMode location deadline salaryMin salaryMax stipend',
      populate: { path: 'company', select: 'name logoUrl' },
    })
    .sort({ appliedAt: -1 })
    .skip(skip)
    .limit(limit);

  return sendPaginated(res, applications, paginationMeta, 'Applications retrieved');
};

// @desc    Update application status (recruiter/officer/admin)
// @route   PATCH /api/applications/:id/status
// @access  Private (recruiter, placement_officer, admin)
const updateStatus = async (req, res) => {
  const parsed = updateStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  const { status, note } = parsed.data;

  const application = await Application.findById(req.params.id).populate('job', 'title postedBy');
  if (!application) {
    return sendError(res, 'Application not found.', 404);
  }

  // Recruiters can only update applications to their own jobs
  if (
    req.user.role === ROLES.RECRUITER &&
    application.job.postedBy.toString() !== req.user._id.toString()
  ) {
    return sendError(res, 'Access denied.', 403);
  }

  const prevStatus = application.status;
  application.status = status;
  application.statusHistory.push({
    status,
    changedBy: req.user._id,
    changedAt: new Date(),
    note: note || null,
  });

  await application.save();

  await log(
    req.user._id,
    'APPLICATION_STATUS_CHANGE',
    'Application',
    application._id,
    { from: prevStatus, to: status, note },
    req
  );

  // Notify the student
  await createNotification(
    application.student,
    NOTIFICATION_TYPES.APPLICATION_STATUS,
    'Application Status Updated',
    `Your application for "${application.job.title}" has been updated to: ${status}.`,
    { applicationId: application._id, jobId: application.job._id, status }
  );

  return sendSuccess(res, { data: application }, 'Application status updated');
};

// @desc    Withdraw application
// @route   PATCH /api/applications/:id/withdraw
// @access  Private (student)
const withdrawApplication = async (req, res) => {
  const application = await Application.findOne({
    _id: req.params.id,
    student: req.user._id,
  }).populate('job', 'title');

  if (!application) {
    return sendError(res, 'Application not found.', 404);
  }

  const nonWithdrawable = [
    APPLICATION_STATUSES.SHORTLISTED,
    APPLICATION_STATUSES.SELECTED,
    APPLICATION_STATUSES.REJECTED,
    APPLICATION_STATUSES.WITHDRAWN,
  ];

  if (nonWithdrawable.includes(application.status)) {
    return sendError(
      res,
      `Cannot withdraw an application with status: ${application.status}.`,
      400
    );
  }

  application.status = APPLICATION_STATUSES.WITHDRAWN;
  application.statusHistory.push({
    status: APPLICATION_STATUSES.WITHDRAWN,
    changedBy: req.user._id,
    changedAt: new Date(),
    note: 'Withdrawn by student',
  });

  await application.save();

  return sendSuccess(res, { data: application }, 'Application withdrawn successfully');
};

// @desc    Get all applicants for a job (recruiter's job)
// @route   GET /api/applications (with jobId query)
// @access  Private (recruiter, placement_officer, admin)
const getJobApplicants = async (req, res) => {
  const { jobId, status } = req.query;

  if (!jobId) {
    return sendError(res, 'jobId query parameter is required.', 400);
  }

  const job = await Job.findById(jobId);
  if (!job) {
    return sendError(res, 'Job not found.', 404);
  }

  // Recruiters can only view their own jobs
  if (
    req.user.role === ROLES.RECRUITER &&
    job.postedBy.toString() !== req.user._id.toString()
  ) {
    return sendError(res, 'Access denied.', 403);
  }

  const filter = { job: jobId };
  if (status) filter.status = status;

  const totalDocs = await Application.countDocuments(filter);
  const { skip, limit, paginationMeta } = paginate(req.query, totalDocs);

  const applicants = await Application.find(filter)
    .populate('student', 'name email')
    .populate({
      path: 'studentProfile',
      select: 'cgpa branch graduationYear backlogs skills resumeUrl registrationNumber',
      populate: { path: 'department', select: 'name' },
    })
    .sort({ appliedAt: -1 })
    .skip(skip)
    .limit(limit);

  return sendPaginated(res, applicants, paginationMeta, 'Applicants retrieved');
};

module.exports = {
  applyJob,
  getApplication,
  getMyApplications,
  updateStatus,
  withdrawApplication,
  getJobApplicants,
};
