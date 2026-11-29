const { z } = require('zod');

const applyJobSchema = z.object({
  job: z.string().min(1, 'Job ID is required'),
  coverLetter: z.string().max(2000).optional(),
});

const updateStatusSchema = z.object({
  status: z.enum(
    [
      'applied',
      'under_review',
      'shortlisted',
      'assessment_scheduled',
      'interview_scheduled',
      'selected',
      'rejected',
      'withdrawn',
    ],
    { errorMap: () => ({ message: 'Invalid application status' }) }
  ),
  note: z.string().max(500).optional(),
});

module.exports = { applyJobSchema, updateStatusSchema };
