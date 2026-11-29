module.exports = {
  ROLES: {
    STUDENT: 'student',
    RECRUITER: 'recruiter',
    PLACEMENT_OFFICER: 'placement_officer',
    ADMIN: 'admin',
  },

  JOB_TYPES: {
    INTERNSHIP: 'internship',
    FULL_TIME: 'full_time',
  },

  WORK_MODES: {
    REMOTE: 'remote',
    HYBRID: 'hybrid',
    ON_SITE: 'on_site',
  },

  JOB_STATUSES: {
    DRAFT: 'draft',
    PENDING_APPROVAL: 'pending_approval',
    ACTIVE: 'active',
    CLOSED: 'closed',
    REJECTED: 'rejected',
  },

  APPLICATION_STATUSES: {
    APPLIED: 'applied',
    UNDER_REVIEW: 'under_review',
    SHORTLISTED: 'shortlisted',
    ASSESSMENT_SCHEDULED: 'assessment_scheduled',
    INTERVIEW_SCHEDULED: 'interview_scheduled',
    SELECTED: 'selected',
    REJECTED: 'rejected',
    WITHDRAWN: 'withdrawn',
  },

  INTERVIEW_TYPES: {
    ONLINE: 'online',
    OFFLINE: 'offline',
    TELEPHONIC: 'telephonic',
  },

  INTERVIEW_STATUSES: {
    SCHEDULED: 'scheduled',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
    RESCHEDULED: 'rescheduled',
  },

  DRIVE_STATUSES: {
    UPCOMING: 'upcoming',
    ACTIVE: 'active',
    COMPLETED: 'completed',
  },

  NOTIFICATION_TYPES: {
    APPLICATION_STATUS: 'application_status',
    INTERVIEW_SCHEDULED: 'interview_scheduled',
    JOB_APPROVED: 'job_approved',
    JOB_REJECTED: 'job_rejected',
    NEW_JOB: 'new_job',
    GENERAL: 'general',
  },

  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100,
  },
};
