const RecruiterProfile = require('../models/RecruiterProfile');
const Job = require('../models/Job');
const Application = require('../models/Application');
const StudentProfile = require('../models/StudentProfile');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const paginate = require('../utils/paginate');

// @desc    Get recruiter dashboard stats
// @route   GET /api/recruiters/dashboard
// @access  Private (recruiter)
const getDashboard = async (req, res) => {
  const recruiterJobs = await Job.find({ postedBy: req.user._id }).select('_id');
  const jobIds = recruiterJobs.map((j) => j._id);

  const [totalJobs, totalApplicants, shortlisted, selected] = await Promise.all([
    Job.countDocuments({ postedBy: req.user._id }),
    Application.countDocuments({ job: { $in: jobIds } }),
    Application.countDocuments({ job: { $in: jobIds }, status: 'shortlisted' }),
    Application.countDocuments({ job: { $in: jobIds }, status: 'selected' }),
  ]);

  const recentApplications = await Application.find({ job: { $in: jobIds } })
    .populate('student', 'name email')
    .populate('job', 'title')
    .sort({ appliedAt: -1 })
    .limit(5);

  return sendSuccess(
    res,
    {
      data: {
        stats: { totalJobs, totalApplicants, shortlisted, selected },
        recentApplications,
      },
    },
    'Dashboard data retrieved'
  );
};

// @desc    Get recruiter's own jobs
// @route   GET /api/recruiters/jobs
// @access  Private (recruiter)
const getJobs = async (req, res) => {
  const filter = { postedBy: req.user._id };
  if (req.query.status) filter.status = req.query.status;

  const totalDocs = await Job.countDocuments(filter);
  const { skip, limit, paginationMeta } = paginate(req.query, totalDocs);

  const jobs = await Job.find(filter)
    .populate('company', 'name logoUrl')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  return sendPaginated(res, jobs, paginationMeta, 'Jobs retrieved');
};

// @desc    Get applicants for a specific job posted by recruiter
// @route   GET /api/recruiters/jobs/:id/applicants
// @access  Private (recruiter)
const getJobApplicants = async (req, res) => {
  const job = await Job.findOne({ _id: req.params.id, postedBy: req.user._id });
  if (!job) {
    return sendError(res, 'Job not found or access denied.', 404);
  }

  const filter = { job: req.params.id };
  if (req.query.status) filter.status = req.query.status;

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

module.exports = { getDashboard, getJobs, getJobApplicants };
