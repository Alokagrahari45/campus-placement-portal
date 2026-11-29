const mongoose = require('mongoose');
const { JOB_TYPES, WORK_MODES, JOB_STATUSES } = require('../config/constants');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: [true, 'Company is required'],
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
    },
    jobType: {
      type: String,
      enum: {
        values: Object.values(JOB_TYPES),
        message: 'Job type must be internship or full_time',
      },
      required: [true, 'Job type is required'],
    },
    workMode: {
      type: String,
      enum: {
        values: Object.values(WORK_MODES),
        message: 'Work mode must be remote, hybrid, or on_site',
      },
      required: [true, 'Work mode is required'],
    },
    location: {
      type: String,
      trim: true,
    },
    salaryMin: {
      type: Number,
      min: 0,
    },
    salaryMax: {
      type: Number,
      min: 0,
    },
    stipend: {
      type: Number,
      min: 0,
    },
    requiredSkills: [{ type: String, trim: true }],
    minCgpa: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },
    eligibleBranches: [{ type: String, trim: true }],
    graduationYear: {
      type: Number,
    },
    backlogs: {
      type: Number,
      default: 0,
      min: 0,
    },
    deadline: {
      type: Date,
      required: [true, 'Application deadline is required'],
    },
    openings: {
      type: Number,
      min: 1,
      default: 1,
    },
    selectionProcess: [{ type: String, trim: true }],
    applyUrl: {
      type: String,
      trim: true,
      default: '',
    },
    responsibilities: [{ type: String, trim: true }],
    qualifications: [{ type: String, trim: true }],
    status: {
      type: String,
      enum: {
        values: Object.values(JOB_STATUSES),
        message: 'Invalid job status',
      },
      default: JOB_STATUSES.PENDING_APPROVAL,
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    rejectedReason: {
      type: String,
      trim: true,
    },
    placementDrive: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PlacementDrive',
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
jobSchema.index({ status: 1 });
jobSchema.index({ company: 1 });
jobSchema.index({ deadline: 1 });
jobSchema.index({ jobType: 1 });
jobSchema.index({ postedBy: 1 });
jobSchema.index({ minCgpa: 1 });
jobSchema.index({ graduationYear: 1 });

module.exports = mongoose.model('Job', jobSchema);
