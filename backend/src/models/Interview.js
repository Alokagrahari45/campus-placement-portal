const mongoose = require('mongoose');
const { INTERVIEW_TYPES, INTERVIEW_STATUSES } = require('../config/constants');

const interviewSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
      required: [true, 'Application is required'],
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: [true, 'Job is required'],
    },
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Candidate is required'],
    },
    scheduledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Scheduler is required'],
    },
    date: {
      type: Date,
      required: [true, 'Interview date is required'],
    },
    time: {
      type: String,
      required: [true, 'Interview time is required'],
    },
    type: {
      type: String,
      enum: {
        values: Object.values(INTERVIEW_TYPES),
        message: 'Interview type must be online, offline, or telephonic',
      },
      required: [true, 'Interview type is required'],
    },
    meetingLink: {
      type: String,
      trim: true,
    },
    venue: {
      type: String,
      trim: true,
    },
    round: {
      type: Number,
      min: 1,
      default: 1,
    },
    notes: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: Object.values(INTERVIEW_STATUSES),
        message: 'Invalid interview status',
      },
      default: INTERVIEW_STATUSES.SCHEDULED,
    },
    result: {
      type: String,
      enum: ['pending', 'passed', 'failed'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

interviewSchema.index({ application: 1 });
interviewSchema.index({ candidate: 1 });
interviewSchema.index({ job: 1 });
interviewSchema.index({ scheduledBy: 1 });
interviewSchema.index({ date: 1 });
interviewSchema.index({ status: 1 });

module.exports = mongoose.model('Interview', interviewSchema);
