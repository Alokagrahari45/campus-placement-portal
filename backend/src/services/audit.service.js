const AuditLog = require('../models/AuditLog');

/**
 * Log an audit event
 * @param {string|null} performedBy - User ObjectId or null for anonymous
 * @param {string} action - e.g., 'USER_REGISTER', 'JOB_APPROVE'
 * @param {string} resource - e.g., 'User', 'Job'
 * @param {string|null} resourceId - ObjectId of the affected resource
 * @param {Object|null} details - additional context
 * @param {Object|null} req - Express request object (for IP, userAgent)
 */
const log = async (performedBy, action, resource, resourceId = null, details = null, req = null) => {
  try {
    const ipAddress = req
      ? req.ip || (req.connection && req.connection.remoteAddress) || null
      : null;
    const userAgent = req ? req.get('user-agent') || null : null;

    await AuditLog.create({
      performedBy: performedBy || undefined,
      action,
      resource,
      resourceId,
      details,
      ipAddress,
      userAgent,
    });
  } catch (err) {
    // Audit logging failure should never crash the application
    console.error('Audit log error:', err.message);
  }
};

module.exports = { log };
