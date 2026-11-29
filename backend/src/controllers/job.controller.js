const Job = require('../models/Job');
const Bookmark = require('../models/Bookmark');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const { createJobSchema, updateJobSchema, rejectJobSchema } = require('../validators/job.validator');
const { log } = require('../services/audit.service');
const { createNotification } = require('../services/notification.service');
const paginate = require('../utils/paginate');
const { ROLES, JOB_STATUSES, NOTIFICATION_TYPES } = require('../config/constants');

// @desc    Get all jobs (with filtering, search, sort, pagination)
// @route   GET /api/jobs
// @access  Private (all roles)
const getJobs = async (req, res) => {
  const { title, company, jobType, workMode, location, minSalary, skills, status, search, sortBy } = req.query;
  const filter = {};
  const Company = require('../models/Company');
  const mongoose = require('mongoose');

  // Role-based visibility
  if (req.user.role === ROLES.STUDENT) {
    filter.status = JOB_STATUSES.ACTIVE;
  } else if (req.user.role === ROLES.RECRUITER) {
    filter.postedBy = req.user._id;
  }
  // admin and placement_officer see all

  // Override if status is explicitly requested (non-student only)
  if (status && req.user.role !== ROLES.STUDENT) {
    filter.status = status;
  }

  if (jobType) filter.jobType = jobType;
  if (workMode) filter.workMode = workMode;
  if (location) filter.location = { $regex: location, $options: 'i' };
  if (minSalary) filter.salaryMin = { $gte: parseFloat(minSalary) };

  if (company) {
    if (mongoose.Types.ObjectId.isValid(company)) {
      filter.company = company;
    } else {
      const compDocs = await Company.find({ name: { $regex: company, $options: 'i' } }).select('_id');
      if (compDocs.length > 0) {
        filter.company = { $in: compDocs.map((c) => c._id) };
      }
    }
  }

  if (title || search) {
    const q = (title || search).trim();
    const matchedCompanies = await Company.find({ name: { $regex: q, $options: 'i' } }).select('_id');
    const compIds = matchedCompanies.map((c) => c._id);

    filter.$or = [
      { title: { $regex: q, $options: 'i' } },
      { description: { $regex: q, $options: 'i' } },
      { requiredSkills: { $regex: q, $options: 'i' } },
      ...(compIds.length ? [{ company: { $in: compIds } }] : []),
    ];
  }

  if (skills) {
    const skillList = skills.split(',').map((s) => s.trim());
    filter.requiredSkills = { $in: skillList };
  }

  let sort = { createdAt: -1 };
  if (sortBy === 'salary') {
    sort = { salaryMax: req.query.order === 'asc' ? 1 : -1 };
  } else if (sortBy === 'deadline') {
    sort = { deadline: req.query.order === 'desc' ? -1 : 1 };
  } else if (sortBy === 'latest' || sortBy === 'createdAt') {
    sort = { createdAt: -1 };
  } else if (sortBy) {
    const sortOrder = req.query.order === 'asc' ? 1 : -1;
    sort = { [sortBy]: sortOrder };
  }

  const totalDocs = await Job.countDocuments(filter);
  const { skip, limit, paginationMeta } = paginate(req.query, totalDocs);

  const jobs = await Job.find(filter)
    .populate('company', 'name logoUrl industry location website')
    .populate('postedBy', 'name email')
    .sort(sort)
    .skip(skip)
    .limit(limit);

  return sendPaginated(res, jobs, paginationMeta, 'Jobs retrieved');
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Private (all roles)
const getJob = async (req, res) => {
  const job = await Job.findById(req.params.id)
    .populate('company', 'name logoUrl industry location website description')
    .populate('postedBy', 'name email')
    .populate('approvedBy', 'name email')
    .populate('placementDrive', 'title');

  if (!job) {
    return sendError(res, 'Job not found.', 404);
  }

  // Students can only see active jobs
  if (req.user.role === ROLES.STUDENT && job.status !== JOB_STATUSES.ACTIVE) {
    return sendError(res, 'Job not found.', 404);
  }

  return sendSuccess(res, { data: job }, 'Job retrieved');
};

// @desc    Create a job
// @route   POST /api/jobs
// @access  Private (recruiter)
const createJob = async (req, res) => {
  const parsed = createJobSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  const jobData = {
    ...parsed.data,
    postedBy: req.user._id,
    status: JOB_STATUSES.PENDING_APPROVAL,
  };

  const job = await Job.create(jobData);
  await job.populate('company', 'name');

  await log(req.user._id, 'JOB_CREATE', 'Job', job._id, { title: job.title }, req);

  return sendSuccess(res, { data: job }, 'Job created and pending approval', 201);
};

// @desc    Update a job
// @route   PUT /api/jobs/:id
// @access  Private (recruiter own, admin, placement_officer)
const updateJob = async (req, res) => {
  const parsed = updateJobSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  let job = await Job.findById(req.params.id);
  if (!job) {
    return sendError(res, 'Job not found.', 404);
  }

  // Recruiters can only edit their own jobs
  if (
    req.user.role === ROLES.RECRUITER &&
    job.postedBy.toString() !== req.user._id.toString()
  ) {
    return sendError(res, 'Access denied. You can only update your own jobs.', 403);
  }

  job = await Job.findByIdAndUpdate(
    req.params.id,
    { $set: parsed.data },
    { new: true, runValidators: true }
  ).populate('company', 'name');

  return sendSuccess(res, { data: job }, 'Job updated successfully');
};

// @desc    Delete (close) a job
// @route   DELETE /api/jobs/:id
// @access  Private (recruiter own, admin)
const deleteJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    return sendError(res, 'Job not found.', 404);
  }

  if (
    req.user.role === ROLES.RECRUITER &&
    job.postedBy.toString() !== req.user._id.toString()
  ) {
    return sendError(res, 'Access denied. You can only delete your own jobs.', 403);
  }

  job.status = JOB_STATUSES.CLOSED;
  await job.save();

  return sendSuccess(res, {}, 'Job closed successfully');
};

// @desc    Approve a job
// @route   PATCH /api/jobs/:id/approve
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
  job.rejectedReason = undefined;
  await job.save();

  await log(req.user._id, 'JOB_APPROVE', 'Job', job._id, { title: job.title }, req);

  // Notify the recruiter
  await createNotification(
    job.postedBy,
    NOTIFICATION_TYPES.JOB_APPROVED,
    'Job Approved',
    `Your job "${job.title}" has been approved and is now live.`,
    { jobId: job._id }
  );

  return sendSuccess(res, { data: job }, 'Job approved successfully');
};

// @desc    Reject a job
// @route   PATCH /api/jobs/:id/reject
// @access  Private (placement_officer, admin)
const rejectJob = async (req, res) => {
  const parsed = rejectJobSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  const job = await Job.findById(req.params.id);
  if (!job) {
    return sendError(res, 'Job not found.', 404);
  }

  if (job.status !== JOB_STATUSES.PENDING_APPROVAL) {
    return sendError(res, `Cannot reject a job with status: ${job.status}.`, 400);
  }

  job.status = JOB_STATUSES.REJECTED;
  job.rejectedReason = parsed.data.reason;
  await job.save();

  await log(req.user._id, 'JOB_REJECT', 'Job', job._id, { title: job.title, reason: parsed.data.reason }, req);

  // Notify the recruiter
  await createNotification(
    job.postedBy,
    NOTIFICATION_TYPES.JOB_REJECTED,
    'Job Rejected',
    `Your job "${job.title}" was rejected. Reason: ${parsed.data.reason}`,
    { jobId: job._id }
  );

  return sendSuccess(res, { data: job }, 'Job rejected');
};

// @desc    Bookmark a job
// @route   POST /api/jobs/:id/bookmark
// @access  Private (student)
const bookmarkJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    return sendError(res, 'Job not found.', 404);
  }

  try {
    await Bookmark.create({ student: req.user._id, job: req.params.id });
  } catch (err) {
    if (err.code === 11000) {
      return sendError(res, 'Job already bookmarked.', 409);
    }
    throw err;
  }

  return sendSuccess(res, {}, 'Job bookmarked', 201);
};

// @desc    Remove bookmark
// @route   DELETE /api/jobs/:id/bookmark
// @access  Private (student)
const removeBookmark = async (req, res) => {
  const result = await Bookmark.findOneAndDelete({
    student: req.user._id,
    job: req.params.id,
  });

  if (!result) {
    return sendError(res, 'Bookmark not found.', 404);
  }

  return sendSuccess(res, {}, 'Bookmark removed');
};

module.exports = { getJobs, getJob, createJob, updateJob, deleteJob, approveJob, rejectJob, bookmarkJob, removeBookmark };
