import { Link } from 'react-router-dom';
import { Bell, CheckCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import { timeAgo } from '../lib/constants';

export default function NotificationsPage() {
  const { user } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useData();

  const mine = notifications.filter((n) => n.user_id === user.id);

  return (
    <DashboardLayout
      title="Notifications"
      subtitle="Stay updated on borrowing requests, approvals, partnerships, and workshops"
      actions={
        mine.some((n) => !n.read) && (
          <button
            onClick={() => markAllNotificationsRead(user.id)}
            className="btn-secondary btn-sm"
          >
            <CheckCheck className="w-4 h-4" /> Mark All Read
          </button>
        )
      }
    >
      <div className="card divide-y divide-navy-100">
        {mine.length === 0 ? (
          <div className="p-10 text-center text-navy-500">
            <Bell className="w-8 h-8 mx-auto mb-2 text-navy-300" />
            <p className="font-semibold">No notifications yet</p>
          </div>
        ) : (
          mine.map((n) => (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`p-5 flex items-start justify-between gap-4 cursor-pointer transition-colors ${
                n.read ? 'bg-white' : 'bg-electric-500/5'
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  {!n.read && <span className="w-2 h-2 rounded-full bg-electric-500" />}
                  <h3 className="font-bold text-sm text-navy-900">{n.title}</h3>
                </div>
                <p className="text-sm text-navy-600 mt-1">{n.message}</p>
                {n.link && (
                  <Link to={n.link} className="text-xs font-semibold text-electric-600 hover:underline mt-2 inline-block">
                    View details →
                  </Link>
                )}
              </div>
              <span className="text-xs text-navy-400 shrink-0">{timeAgo(n.created_at)}</span>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
