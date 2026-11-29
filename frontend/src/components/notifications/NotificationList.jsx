import { Check, Bell } from 'lucide-react';
import { timeAgo } from '../../utils/helpers';
import useNotifications from '../../hooks/useNotifications';
import clsx from 'clsx';
import EmptyState from '../common/EmptyState';

const NotificationList = () => {
  const { notifications, markRead, markAllRead, unreadCount } = useNotifications();

  return (
    <div className="card p-0 overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h2 className="section-title">All Notifications</h2>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
          >
            <Check className="w-4 h-4" />
            Mark all as read
          </button>
        )}
      </div>
      {notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications"
          description="You're all caught up! No new notifications."
        />
      ) : (
        <div className="divide-y divide-gray-50">
          {notifications.map((n) => (
            <div
              key={n._id}
              onClick={() => !n.isRead && markRead(n._id)}
              className={clsx(
                'flex items-start gap-4 px-6 py-4 cursor-pointer hover:bg-gray-50 transition-colors',
                !n.isRead && 'bg-primary-50/30'
              )}
            >
              <div
                className={clsx(
                  'w-2 h-2 mt-2 rounded-full flex-shrink-0',
                  !n.isRead ? 'bg-primary-600' : 'bg-transparent'
                )}
              />
              <div className="flex-1">
                <p className={clsx('text-sm', !n.isRead ? 'font-semibold text-gray-900' : 'font-medium text-gray-700')}>
                  {n.title}
                </p>
                <p className="text-sm text-gray-500 mt-0.5">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1">{timeAgo(n.createdAt)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationList;
