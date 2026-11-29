import { useState } from 'react';
import { Bell, Check } from 'lucide-react';
import { timeAgo } from '../../utils/helpers';
import useNotifications from '../../hooks/useNotifications';
import clsx from 'clsx';

const NotificationBell = () => {
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications();
  const [open, setOpen] = useState(false);

  const recent = notifications.slice(0, 5);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-danger-600 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 z-20">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900">
                Notifications
                {unreadCount > 0 && (
                  <span className="ml-2 text-xs bg-danger-50 text-danger-600 px-1.5 py-0.5 rounded-full">
                    {unreadCount} new
                  </span>
                )}
              </h3>
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                >
                  <Check className="w-3 h-3" />
                  Mark all read
                </button>
              )}
            </div>

            <div className="max-h-72 overflow-y-auto">
              {recent.length === 0 ? (
                <div className="py-8 text-center text-sm text-gray-400">
                  No notifications
                </div>
              ) : (
                recent.map((n) => (
                  <div
                    key={n._id}
                    onClick={() => markRead(n._id)}
                    className={clsx(
                      'flex items-start gap-3 px-4 py-3 border-b border-gray-50 cursor-pointer hover:bg-gray-50 transition-colors',
                      !n.isRead && 'bg-primary-50/40'
                    )}
                  >
                    {!n.isRead && (
                      <div className="w-2 h-2 mt-1.5 bg-primary-600 rounded-full flex-shrink-0" />
                    )}
                    {n.isRead && <div className="w-2 h-2 mt-1.5 flex-shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 font-medium leading-tight">
                        {n.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{n.message}</p>
                      <p className="text-xs text-gray-400 mt-1">{timeAgo(n.createdAt)}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-gray-100">
              <button
                onClick={() => setOpen(false)}
                className="text-xs text-primary-600 hover:text-primary-700 font-medium"
              >
                View all notifications →
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationBell;
