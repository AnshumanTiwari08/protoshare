import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Cpu,
  ArrowLeftRight,
  Building2,
  Users,
  Calendar,
  Bell,
  MessageSquare,
  User,
  Shield,
  PlusCircle,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function DashboardLayout({ children, title, subtitle, actions }) {
  const { user } = useAuth();
  const location = useLocation();

  const sidebarItems = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/marketplace', label: 'Marketplace', icon: Cpu },
    { to: '/equipment/new', label: 'List Hardware', icon: PlusCircle },
    { to: '/borrowing', label: 'Borrowing & Exchanges', icon: ArrowLeftRight },
    { to: '/campus', label: 'Campus Connect', icon: Building2 },
    { to: '/campus/partnerships', label: 'Partnerships', icon: Building2 },
    { to: '/groups', label: 'Clubs & Groups', icon: Users },
    { to: '/workshops', label: 'Workshops', icon: Calendar },
    { to: '/messages', label: 'Messages', icon: MessageSquare },
    { to: '/notifications', label: 'Notifications', icon: Bell },
    { to: '/profile', label: 'My Profile', icon: User },
  ];

  if (user?.role === 'admin') {
    sidebarItems.push({ to: '/admin', label: 'Admin Console', icon: Shield });
  }

  return (
    <div className="min-h-screen bg-navy-50/40">
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="card p-4 sticky top-24">
              <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-navy-900 text-white">
                <div className="w-10 h-10 rounded-xl bg-electric-500 flex items-center justify-center font-bold text-lg">
                  {user?.full_name?.charAt(0) || 'U'}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">{user?.full_name}</p>
                  <p className="text-xs text-cyan-400 capitalize">{user?.role?.replace('_', ' ')}</p>
                </div>
              </div>
              <nav className="space-y-1">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? 'bg-electric-500 text-white shadow-sm'
                          : 'text-navy-700 hover:bg-navy-50 hover:text-navy-900'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-9">
            {(title || actions) && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  {title && <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">{title}</h1>}
                  {subtitle && <p className="text-navy-600 text-sm mt-1">{subtitle}</p>}
                </div>
                {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
              </div>
            )}
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
