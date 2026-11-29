const { z } = require('zod');

const updateStudentProfileSchema = z.object({
  branch: z.string().optional(),
  currentSemester: z.number().int().min(1).max(10).optional(),
  cgpa: z.number().min(0).max(10).optional(),
  graduationYear: z.number().int().min(2000).max(2100).optional(),
  backlogs: z.number().int().min(0).optional(),
  skills: z.array(z.string()).optional(),
  linkedinUrl: z.string().url('Invalid LinkedIn URL').optional().or(z.literal('')),
  githubUrl: z.string().url('Invalid GitHub URL').optional().or(z.literal('')),
  education: z
    .array(
      z.object({
        institution: z.string().min(1),
        degree: z.string().min(1),
        year: z.number().int(),
        percentage: z.number().min(0).max(100).optional(),
      })
    )
    .optional(),
  projects: z
    .array(
      z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        tech: z.array(z.string()).optional(),
        link: z.string().optional(),
      })
    )
    .optional(),
  certifications: z
    .array(
      z.object({
        name: z.string().min(1),
        issuer: z.string().min(1),
        year: z.number().int().optional(),
        link: z.string().optional(),
      })
    )
    .optional(),
});

const updateUserRoleSchema = z.object({
  role: z.enum(['student', 'recruiter', 'placement_officer', 'admin']),
});

module.exports = { updateStudentProfileSchema, updateUserRoleSchema };
