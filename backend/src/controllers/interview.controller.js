const Interview = require('../models/Interview');
const Application = require('../models/Application');
const Job = require('../models/Job');
const { createNotification } = require('../services/notification.service');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const paginate = require('../utils/paginate');
const { ROLES, INTERVIEW_STATUSES, NOTIFICATION_TYPES, APPLICATION_STATUSES } = require('../config/constants');
const { z } = require('zod');

const scheduleSchema = z.object({
  application: z.string().min(1, 'Application ID is required'),
  date: z.string().refine((v) => !isNaN(Date.parse(v)), { message: 'Invalid date' }),
  time: z.string().min(1, 'Time is required'),
  type: z.enum(['online', 'offline', 'telephonic']),
  meetingLink: z.string().optional(),
  venue: z.string().optional(),
  round: z.number().int().min(1).optional(),
  notes: z.string().optional(),
});

const updateInterviewSchema = z.object({
  date: z.string().optional(),
  time: z.string().optional(),
  type: z.enum(['online', 'offline', 'telephonic']).optional(),
  meetingLink: z.string().optional(),
  venue: z.string().optional(),
  round: z.number().int().min(1).optional(),
  notes: z.string().optional(),
  status: z.enum(['scheduled', 'completed', 'cancelled', 'rescheduled']).optional(),
  result: z.enum(['pending', 'passed', 'failed']).optional(),
});

// @desc    Schedule an interview
// @route   POST /api/interviews
// @access  Private (recruiter)
const scheduleInterview = async (req, res) => {
  const parsed = scheduleSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  const { application: applicationId, date, time, type, meetingLink, venue, round, notes } = parsed.data;

  const application = await Application.findById(applicationId).populate('job', 'title postedBy');
  if (!application) {
    return sendError(res, 'Application not found.', 404);
  }

  // Recruiter must own the job
  if (
    req.user.role === ROLES.RECRUITER &&
    application.job.postedBy.toString() !== req.user._id.toString()
  ) {
    return sendError(res, 'Access denied.', 403);
  }

  const interview = await Interview.create({
    application: applicationId,
    job: application.job._id,
    candidate: application.student,
    scheduledBy: req.user._id,
    date: new Date(date),
    time,
    type,
    meetingLink,
    venue,
    round: round || 1,
    notes,
  });

  // Update application status to interview_scheduled
  application.status = APPLICATION_STATUSES.INTERVIEW_SCHEDULED;
  application.statusHistory.push({
    status: APPLICATION_STATUSES.INTERVIEW_SCHEDULED,
    changedBy: req.user._id,
    changedAt: new Date(),
    note: `Interview scheduled for round ${round || 1}`,
  });
  await application.save();

  // Notify candidate
  await createNotification(
    application.student,
    NOTIFICATION_TYPES.INTERVIEW_SCHEDULED,
    'Interview Scheduled',
    `Your interview for "${application.job.title}" has been scheduled for ${date} at ${time}.`,
    { interviewId: interview._id, applicationId }
  );

  return sendSuccess(res, { data: interview }, 'Interview scheduled successfully', 201);
};

// @desc    Get interviews (role-based)
// @route   GET /api/interviews
// @access  Private
const getInterviews = async (req, res) => {
  let filter = {};

  if (req.user.role === ROLES.STUDENT) {
    filter.candidate = req.user._id;
  } else if (req.user.role === ROLES.RECRUITER) {
    filter.scheduledBy = req.user._id;
  }
  // officer and admin see all

  if (req.query.status) filter.status = req.query.status;
  if (req.query.jobId) filter.job = req.query.jobId;

  const totalDocs = await Interview.countDocuments(filter);
  const { skip, limit, paginationMeta } = paginate(req.query, totalDocs);

  const interviews = await Interview.find(filter)
    .populate('candidate', 'name email')
    .populate('job', 'title')
    .populate('scheduledBy', 'name email')
    .populate({
      path: 'application',
      select: 'status',
    })
    .sort({ date: 1 })
    .skip(skip)
    .limit(limit);

  return sendPaginated(res, interviews, paginationMeta, 'Interviews retrieved');
};

// @desc    Update interview (reschedule/cancel)
// @route   PUT /api/interviews/:id
// @access  Private (recruiter)
const updateInterview = async (req, res) => {
  const parsed = updateInterviewSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  const interview = await Interview.findById(req.params.id);
  if (!interview) {
    return sendError(res, 'Interview not found.', 404);
  }

  if (
    req.user.role === ROLES.RECRUITER &&
    interview.scheduledBy.toString() !== req.user._id.toString()
  ) {
    return sendError(res, 'Access denied.', 403);
  }

  const updated = await Interview.findByIdAndUpdate(
    req.params.id,
    { $set: parsed.data },
    { new: true, runValidators: true }
  ).populate('candidate', 'name email').populate('job', 'title');

  // If rescheduled, notify candidate
  if (parsed.data.status === INTERVIEW_STATUSES.RESCHEDULED || parsed.data.date) {
    await createNotification(
      interview.candidate,
      NOTIFICATION_TYPES.INTERVIEW_SCHEDULED,
      'Interview Updated',
      `Your interview details have been updated.`,
      { interviewId: interview._id }
    );
  }

  return sendSuccess(res, { data: updated }, 'Interview updated successfully');
};

module.exports = { scheduleInterview, getInterviews, updateInterview };
