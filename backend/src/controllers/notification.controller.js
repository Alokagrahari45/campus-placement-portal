const Notification = require('../models/Notification');
const { getUnreadCount } = require('../services/notification.service');
const { sendSuccess, sendError, sendPaginated } = require('../utils/response');
const paginate = require('../utils/paginate');

// @desc    Get user's notifications
// @route   GET /api/notifications
// @access  Private
const getNotifications = async (req, res) => {
  const filter = { recipient: req.user._id };
  if (req.query.isRead !== undefined) {
    filter.isRead = req.query.isRead === 'true';
  }

  const totalDocs = await Notification.countDocuments(filter);
  const { skip, limit, paginationMeta } = paginate(req.query, totalDocs);

  const notifications = await Notification.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  return sendPaginated(res, notifications, paginationMeta, 'Notifications retrieved');
};

// @desc    Mark a notification as read
// @route   PATCH /api/notifications/:id/read
// @access  Private
const markRead = async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, recipient: req.user._id },
    { $set: { isRead: true } },
    { new: true }
  );

  if (!notification) {
    return sendError(res, 'Notification not found.', 404);
  }

  return sendSuccess(res, { data: notification }, 'Notification marked as read');
};

// @desc    Mark all notifications as read
// @route   PATCH /api/notifications/read-all
// @access  Private
const markAllRead = async (req, res) => {
  await Notification.updateMany(
    { recipient: req.user._id, isRead: false },
    { $set: { isRead: true } }
  );

  return sendSuccess(res, {}, 'All notifications marked as read');
};

// @desc    Get unread notification count
// @route   GET /api/notifications/unread-count
// @access  Private
const getUnreadCountController = async (req, res) => {
  const count = await getUnreadCount(req.user._id);
  return sendSuccess(res, { data: { count } }, 'Unread count retrieved');
};

module.exports = { getNotifications, markRead, markAllRead, getUnreadCount: getUnreadCountController };
