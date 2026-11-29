const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema(
  {
    institution: { type: String, required: true, trim: true },
    degree: { type: String, required: true, trim: true },
    year: { type: Number, required: true },
    percentage: { type: Number, min: 0, max: 100 },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    tech: [{ type: String, trim: true }],
    link: { type: String, trim: true },
  },
  { _id: false }
);

const certificationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    year: { type: Number },
    link: { type: String, trim: true },
  },
  { _id: false }
);

const studentProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    registrationNumber: {
      type: String,
      required: [true, 'Registration number is required'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department',
    },
    branch: {
      type: String,
      trim: true,
    },
    currentSemester: {
      type: Number,
      min: 1,
      max: 10,
    },
    cgpa: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },
    graduationYear: {
      type: Number,
    },
    backlogs: {
      type: Number,
      default: 0,
      min: 0,
    },
    skills: [{ type: String, trim: true }],
    education: [educationSchema],
    projects: [projectSchema],
    certifications: [certificationSchema],
    resumeUrl: {
      type: String,
      trim: true,
    },
    resumeOriginalName: {
      type: String,
      trim: true,
    },
    linkedinUrl: {
      type: String,
      trim: true,
    },
    githubUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
studentProfileSchema.index({ user: 1 }, { unique: true });
studentProfileSchema.index({ cgpa: -1 });
studentProfileSchema.index({ graduationYear: 1 });
studentProfileSchema.index({ registrationNumber: 1 }, { unique: true });

// Virtual: profileCompletion
studentProfileSchema.virtual('profileCompletion').get(function () {
  let score = 0;
  const fields = [
    this.registrationNumber,
    this.department,
    this.branch,
    this.currentSemester,
    this.cgpa,
    this.graduationYear,
    this.resumeUrl,
    this.linkedinUrl,
    this.githubUrl,
  ];
  fields.forEach((f) => {
    if (f !== undefined && f !== null && f !== '') score += 1;
  });
  if (this.skills && this.skills.length > 0) score += 1;
  if (this.education && this.education.length > 0) score += 1;

  const total = fields.length + 2;
  return Math.round((score / total) * 100);
});

module.exports = mongoose.model('StudentProfile', studentProfileSchema);
