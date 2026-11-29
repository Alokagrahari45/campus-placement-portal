const StudentProfile = require('../models/StudentProfile');
const Application = require('../models/Application');
const Bookmark = require('../models/Bookmark');
const Interview = require('../models/Interview');
const Job = require('../models/Job');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const { updateStudentProfileSchema } = require('../validators/user.validator');
const paginate = require('../utils/paginate');
const path = require('path');

// @desc    Get student profile
// @route   GET /api/students/profile
// @access  Private (student)
const getProfile = async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id })
    .populate('user', 'name email role')
    .populate('department');

  if (!profile) {
    return sendError(res, 'Student profile not found.', 404);
  }

  return sendSuccess(res, { data: profile }, 'Profile retrieved');
};

// @desc    Update student profile
// @route   PUT /api/students/profile
// @access  Private (student)
const updateProfile = async (req, res) => {
  const parsed = updateStudentProfileSchema.safeParse(req.body);
  if (!parsed.success) {
    const errors = parsed.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation failed', 400, errors);
  }

  const profile = await StudentProfile.findOneAndUpdate(
    { user: req.user._id },
    { $set: parsed.data },
    { new: true, runValidators: true }
  ).populate('department');

  if (!profile) {
    return sendError(res, 'Student profile not found.', 404);
  }

  return sendSuccess(res, { data: profile }, 'Profile updated successfully');
};

// @desc    Upload resume
// @route   POST /api/students/resume, POST /api/students/profile/resume
// @access  Private (student)
const uploadResume = async (req, res) => {
  if (!req.file) {
    return sendError(res, 'Please upload a PDF file.', 400);
  }

  const resumeUrl = `/uploads/resumes/${req.file.filename}`;
  const resumeOriginalName = req.file.originalname;

  const profile = await StudentProfile.findOneAndUpdate(
    { user: req.user._id },
    { $set: { resumeUrl, resumeOriginalName } },
    { new: true }
  );

  if (!profile) {
    return sendError(res, 'Student profile not found.', 404);
  }

  return sendSuccess(res, { data: { resumeUrl, resumeOriginalName } }, 'Resume uploaded successfully');
};

// @desc    Get student's own applications
// @route   GET /api/students/applications
// @access  Private (student)
const getMyApplications = async (req, res) => {
  const totalDocs = await Application.countDocuments({ student: req.user._id });
  const { skip, limit, paginationMeta } = paginate(req.query, totalDocs);

  const applications = await Application.find({ student: req.user._id })
    .populate({
      path: 'job',
      select: 'title jobType workMode location deadline status salary stipend',
      populate: { path: 'company', select: 'name logoUrl location' },
    })
    .sort({ appliedAt: -1 })
    .skip(skip)
    .limit(limit);

  return sendPaginated(res, applications, paginationMeta, 'Applications retrieved');
};

// @desc    Get saved/bookmarked jobs
// @route   GET /api/students/bookmarks
// @access  Private (student)
const getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ student: req.user._id })
      .populate({
        path: 'job',
        populate: { path: 'company', select: 'name logoUrl location website' },
      })
      .sort({ createdAt: -1 });

    return sendSuccess(res, { data: bookmarks }, 'Bookmarks retrieved');
  } catch (err) {
    return sendError(res, err.message, 500);
  }
};

// @desc    Add a job to bookmarks
// @route   POST /api/students/bookmarks/:jobId
// @access  Private (student)
const addBookmark = async (req, res) => {
  const jobId = req.params.jobId || req.params.id;
  try {
    const existing = await Bookmark.findOne({ student: req.user._id, job: jobId });
    if (existing) {
      return sendSuccess(res, { data: existing }, 'Job already bookmarked');
    }

    const bookmark = await Bookmark.create({ student: req.user._id, job: jobId });
    return sendSuccess(res, { data: bookmark }, 'Job bookmarked successfully', 201);
  } catch (err) {
    if (err.code === 11000) {
      return sendError(res, 'Job already bookmarked.', 409);
    }
    return sendError(res, err.message, 400);
  }
};

// @desc    Remove a job from bookmarks
// @route   DELETE /api/students/bookmarks/:jobId
// @access  Private (student)
const removeBookmark = async (req, res) => {
  const jobId = req.params.jobId || req.params.id;
  try {
    await Bookmark.findOneAndDelete({ student: req.user._id, job: jobId });
    return sendSuccess(res, {}, 'Bookmark removed successfully');
  } catch (err) {
    return sendError(res, err.message, 400);
  }
};

// @desc    Get student interview schedules
// @route   GET /api/students/interviews
// @access  Private (student)
const getInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({ candidate: req.user._id })
      .populate({
        path: 'job',
        select: 'title company location',
        populate: { path: 'company', select: 'name logoUrl' },
      })
      .populate('scheduledBy', 'name email')
      .sort({ date: 1 });

    return sendSuccess(res, { data: interviews }, 'Interviews retrieved');
  } catch (err) {
    return sendError(res, err.message, 500);
  }
};

// @desc    Get student dashboard summary
// @route   GET /api/students/dashboard
// @access  Private (student)
const getDashboard = async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id }).populate('department');
    const applications = await Application.find({ student: req.user._id })
      .populate({
        path: 'job',
        select: 'title jobType location salary stipend status deadline',
        populate: { path: 'company', select: 'name logoUrl' },
      })
      .sort({ appliedAt: -1 });

    const interviews = await Interview.find({ candidate: req.user._id })
      .populate({
        path: 'job',
        select: 'title company',
        populate: { path: 'company', select: 'name' },
      })
      .sort({ date: 1 });

    const bookmarksCount = await Bookmark.countDocuments({ student: req.user._id });

    return sendSuccess(
      res,
      {
        data: {
          profile,
          applications,
          interviews,
          bookmarksCount,
        },
      },
      'Dashboard data retrieved'
    );
  } catch (err) {
    return sendError(res, err.message, 500);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadResume,
  getMyApplications,
  getBookmarks,
  addBookmark,
  removeBookmark,
  getInterviews,
  getDashboard,
};
