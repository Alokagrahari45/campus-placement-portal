/**
 * eligibility.service.js
 * Check if a student is eligible to apply for a job
 */

/**
 * @param {Object} studentProfile - Mongoose StudentProfile document (lean or populated)
 * @param {Object} job - Mongoose Job document (lean or populated)
 * @returns {{ eligible: boolean, reasons: string[] }}
 */
const checkEligibility = (studentProfile, job) => {
  const reasons = [];

  // 1. Check deadline — job must still be open
  if (job.deadline && new Date() > new Date(job.deadline)) {
    reasons.push('Application deadline has passed.');
  }

  // 2. Check minimum CGPA
  if (job.minCgpa && job.minCgpa > 0) {
    if (!studentProfile.cgpa || studentProfile.cgpa < job.minCgpa) {
      reasons.push(
        `Minimum CGPA required: ${job.minCgpa}. Your CGPA: ${studentProfile.cgpa || 0}.`
      );
    }
  }

  // 3. Check eligible branches
  if (job.eligibleBranches && job.eligibleBranches.length > 0) {
    const studentBranch = (studentProfile.branch || '').trim().toLowerCase();
    const eligible = job.eligibleBranches.some(
      (b) => b.trim().toLowerCase() === studentBranch
    );
    if (!eligible) {
      reasons.push(
        `Your branch "${studentProfile.branch}" is not eligible. Eligible branches: ${job.eligibleBranches.join(', ')}.`
      );
    }
  }

  // 4. Check graduation year
  if (job.graduationYear) {
    if (!studentProfile.graduationYear || studentProfile.graduationYear !== job.graduationYear) {
      reasons.push(
        `Required graduation year: ${job.graduationYear}. Your graduation year: ${studentProfile.graduationYear || 'not set'}.`
      );
    }
  }

  // 5. Check backlogs — student backlogs must not exceed job's allowed backlogs
  if (job.backlogs !== undefined && job.backlogs !== null) {
    const studentBacklogs = studentProfile.backlogs || 0;
    if (studentBacklogs > job.backlogs) {
      reasons.push(
        `Maximum backlogs allowed: ${job.backlogs}. Your backlogs: ${studentBacklogs}.`
      );
    }
  }

  // 6. Check job status — must be active
  if (job.status !== 'active') {
    reasons.push(`This job is not currently active (status: ${job.status}).`);
  }

  return {
    eligible: reasons.length === 0,
    reasons,
  };
};

module.exports = { checkEligibility };
