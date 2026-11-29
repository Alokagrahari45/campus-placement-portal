const Notification = require('../models/Notification');

/**
 * Create a notification for a user
 * @param {string} recipientId - User ObjectId
 * @param {string} type - notification type constant
 * @param {string} title
 * @param {string} message
 * @param {Object} data - optional extra data
 * @returns {Promise<Notification>}
 */
const createNotification = async (recipientId, type, title, message, data = null) => {
  const notification = await Notification.create({
    recipient: recipientId,
    type,
    title,
    message,
    data,
  });
  return notification;
};

/**
 * Get count of unread notifications for a user
 * @param {string} userId
 * @returns {Promise<number>}
 */
const getUnreadCount = async (userId) => {
  return Notification.countDocuments({ recipient: userId, isRead: false });
};

module.exports = { createNotification, getUnreadCount };
