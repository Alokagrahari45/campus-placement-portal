const { z } = require('zod');

const createJobSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(200),
  company: z.string().min(1, 'Company ID is required'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  jobType: z.enum(['internship', 'full_time'], { errorMap: () => ({ message: 'Invalid job type' }) }),
  workMode: z.enum(['remote', 'hybrid', 'on_site'], {
    errorMap: () => ({ message: 'Invalid work mode' }),
  }),
  location: z.string().optional(),
  salaryMin: z.number().min(0).optional(),
  salaryMax: z.number().min(0).optional(),
  stipend: z.number().min(0).optional(),
  requiredSkills: z.array(z.string()).optional(),
  minCgpa: z.number().min(0).max(10).optional(),
  eligibleBranches: z.array(z.string()).optional(),
  graduationYear: z.number().int().min(2000).max(2100).optional(),
  backlogs: z.number().int().min(0).optional(),
  deadline: z.string().refine((v) => !isNaN(Date.parse(v)), { message: 'Invalid deadline date' }),
  openings: z.number().int().min(1).optional(),
  selectionProcess: z.array(z.string()).optional(),
  placementDrive: z.string().optional(),
});

const updateJobSchema = createJobSchema.partial();

const rejectJobSchema = z.object({
  reason: z.string().min(5, 'Rejection reason must be at least 5 characters'),
});

module.exports = { createJobSchema, updateJobSchema, rejectJobSchema };
