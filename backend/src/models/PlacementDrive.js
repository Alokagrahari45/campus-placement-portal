const mongoose = require('mongoose');
const { DRIVE_STATUSES } = require('../config/constants');

const placementDriveSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Drive title is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    managedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Manager is required'],
    },
    companies: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
      },
    ],
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    status: {
      type: String,
      enum: {
        values: Object.values(DRIVE_STATUSES),
        message: 'Invalid drive status',
      },
      default: DRIVE_STATUSES.UPCOMING,
    },
    jobs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
      },
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

placementDriveSchema.index({ status: 1 });
placementDriveSchema.index({ managedBy: 1 });

module.exports = mongoose.model('PlacementDrive', placementDriveSchema);
