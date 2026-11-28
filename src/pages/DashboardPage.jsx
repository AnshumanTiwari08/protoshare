import { Link } from 'react-router-dom';
import {
  Cpu,
  PlusCircle,
  ArrowLeftRight,
  Building2,
  Calendar,
  Bell,
  Clock,
  CheckCircle2,
  Sparkles,
  Users,
  Shield,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import EquipmentCard from '../components/marketplace/EquipmentCard';
import { formatDate, getStatusColor, timeAgo } from '../lib/constants';

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    equipment,
    borrowingRequests,
    partnerships,
    workshops,
    notifications,
    groups,
    resetDemoData,
  } = useData();

  const myListings = equipment.filter((e) => e.owner_id === user.id);
  const myRequests = borrowingRequests.filter((r) => r.borrower_id === user.id);
  const incomingRequests = borrowingRequests.filter((r) => r.owner_id === user.id);
  const pendingApprovals = incomingRequests.filter((r) => r.status === 'pending');
  const activeExchanges = borrowingRequests.filter(
    (r) => (r.borrower_id === user.id || r.owner_id === user.id) && r.status === 'active'
  );
  const myNotifications = notifications.filter((n) => n.user_id === user.id).slice(0, 4);
  const recommended = equipment.filter((e) => e.owner_id !== user.id && e.status === 'available').slice(0, 3);
  const openPartnerships = partnerships.filter((p) => p.status === 'pending').slice(0, 3);
  const upcomingWorkshops = workshops.filter((w) => w.status !== 'cancelled').slice(0, 3);
  const myGroups = groups.filter((g) => g.admin_id === user.id);

  const stats = [
    { label: 'Available Hardware', value: equipment.filter((e) => e.status === 'available').length, icon: Cpu, color: 'text-electric-600 bg-electric-500/10' },
    { label: 'My Listings', value: myListings.length, icon: PlusCircle, color: 'text-cyan-600 bg-cyan-500/10' },
    { label: 'Pending Approvals', value: pendingApprovals.length, icon: Clock, color: 'text-amber-600 bg-amber-500/10' },
    { label: 'Active Exchanges', value: activeExchanges.length, icon: ArrowLeftRight, color: 'text-emerald-600 bg-emerald-500/10' },
  ];

  return (
    <DashboardLayout
      title={`Welcome back, ${user.full_name.split(' ')[0]}!`}
      subtitle={`${user.college} • ${user.role.replace('_', ' ').toUpperCase()}`}
      actions={
        <>
          <Link to="/equipment/new" className="btn-primary btn-sm">
            <PlusCircle className="w-4 h-4" /> List Equipment
          </Link>
          <button
            onClick={resetDemoData}
            className="btn-secondary btn-sm"
            title="Restore initial sample data"
          >
            Reset Demo Data
          </button>
        </>
      }
    >
      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        {[
          { to: '/marketplace', label: 'Browse Hardware', icon: Cpu },
          { to: '/equipment/new', label: 'List Equipment', icon: PlusCircle },
          { to: '/borrowing', label: 'Track Requests', icon: ArrowLeftRight },
          { to: '/campus', label: 'Campus Connect', icon: Building2 },
          { to: '/workshops', label: 'Find Workshops', icon: Calendar },
        ].map((q) => {
          const Icon = q.icon;
          return (
            <Link
              key={q.to}
              to={q.to}
              className="card p-3.5 flex flex-col items-center text-center gap-2 hover:border-electric-400 transition-colors"
            >
              <Icon className="w-5 h-5 text-electric-600" />
              <span className="text-xs font-semibold text-navy-900">{q.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Role-specific Banner */}
      {(user.role === 'institution' || user.role === 'faculty') && (
        <div className="card p-5 mb-6 bg-gradient-to-r from-navy-900 to-navy-800 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-cyan-300 font-semibold uppercase">
              {user.role === 'faculty' ? 'College Faculty Portal' : 'Institution Portal'}
            </p>
            <h3 className="text-lg font-bold">Need hardware kits or a student-led workshop?</h3>
            <p className="text-xs text-navy-200">
              {user.role === 'faculty'
                ? 'List department lab equipment for students or coordinate campus workshops & partnerships.'
                : 'Publish a Campus Partnership Request for verified technical clubs to apply.'}
            </p>
          </div>
          <Link to="/campus/partnerships/new" className="btn-cyan btn-sm shrink-0">
            Create Partnership Request
          </Link>
        </div>
      )}

      {user.role === 'group_admin' && (
        <div className="card p-5 mb-6 bg-gradient-to-r from-navy-900 to-navy-800 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-cyan-300 font-semibold uppercase">Club Admin Portal</p>
            <h3 className="text-lg font-bold">
              Managing {myGroups.length > 0 ? myGroups.map((g) => g.name).join(', ') : 'Your Technical Club'}
            </h3>
            <p className="text-xs text-navy-200">Browse school/college partnership requests and offer your kits + workshops.</p>
          </div>
          <Link to="/campus/partnerships" className="btn-cyan btn-sm shrink-0">
            Browse Partnerships
          </Link>
        </div>
      )}

      {user.role === 'admin' && (
        <div className="card p-5 mb-6 bg-amber-50 border-amber-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-amber-600" />
            <div>
              <h3 className="font-bold text-navy-900 text-sm">Platform Administrator Mode</h3>
              <p className="text-xs text-navy-600">Verify users, clubs, institutions, and resolve reported listings.</p>
            </div>
          </div>
          <Link to="/admin" className="btn-primary btn-sm">Open Admin Console</Link>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card p-5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-extrabold text-navy-900">{s.value}</p>
              <p className="text-xs text-navy-500 font-medium mt-0.5">{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Main 2-column Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Borrowing Requests & Upcoming Returns */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-navy-900">Borrowing & Upcoming Returns</h2>
            <Link to="/borrowing" className="text-xs font-semibold text-electric-600 hover:underline">
              Manage all →
            </Link>
          </div>
          {myRequests.length === 0 && incomingRequests.length === 0 ? (
            <p className="text-sm text-navy-500 py-4">No borrowing activity yet.</p>
          ) : (
            <div className="space-y-3">
              {[...myRequests, ...incomingRequests].slice(0, 4).map((req) => {
                const eq = equipment.find((e) => e.id === req.equipment_id);
                const isOwner = req.owner_id === user.id;
                return (
                  <div key={req.id} className="p-3.5 rounded-xl bg-navy-50/70 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-navy-900 truncate">
                        {eq?.name || 'Equipment'} ({req.quantity}x)
                      </p>
                      <p className="text-xs text-navy-500">
                        {isOwner ? 'Incoming request' : 'Your request'} • {req.borrowing_period}
                        {req.end_date ? ` • Due ${formatDate(req.end_date)}` : ''}
                      </p>
                    </div>
                    <span className={`${getStatusColor(req.status)} capitalize shrink-0`}>
                      {req.status}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Notifications */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-navy-900 flex items-center gap-2">
              <Bell className="w-4 h-4 text-electric-500" /> Recent Notifications
            </h2>
            <Link to="/notifications" className="text-xs font-semibold text-electric-600 hover:underline">
              View all →
            </Link>
          </div>
          {myNotifications.length === 0 ? (
            <p className="text-sm text-navy-500 py-4">You are all caught up!</p>
          ) : (
            <div className="space-y-3">
              {myNotifications.map((n) => (
                <Link
                  key={n.id}
                  to={n.link || '/notifications'}
                  className={`block p-3.5 rounded-xl border transition-colors ${
                    n.read ? 'bg-white border-navy-100' : 'bg-electric-500/5 border-electric-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-navy-900">{n.title}</p>
                    <span className="text-[11px] text-navy-400">{timeAgo(n.created_at)}</span>
                  </div>
                  <p className="text-xs text-navy-600 mt-1">{n.message}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Campus Partnership Opportunities & Upcoming Workshops */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-navy-900">Campus Partnership Opportunities</h2>
            <Link to="/campus/partnerships" className="text-xs font-semibold text-electric-600 hover:underline">
              Explore →
            </Link>
          </div>
          <div className="space-y-3">
            {openPartnerships.map((p) => (
              <div key={p.id} className="p-3.5 rounded-xl border border-navy-100">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-sm text-navy-900">{p.title}</p>
                  <span className="badge-info capitalize">{p.model.replace('-', ' ')}</span>
                </div>
                <p className="text-xs text-navy-500 mt-1">
                  {p.institution_name} • Needs {p.quantity}x {p.required_equipment}
                </p>
              </div>
            ))}
            {openPartnerships.length === 0 && (
              <p className="text-sm text-navy-500">No open partnership requests right now.</p>
            )}
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-navy-900">Upcoming Workshops</h2>
            <Link to="/workshops" className="text-xs font-semibold text-electric-600 hover:underline">
              All workshops →
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingWorkshops.map((w) => (
              <Link
                key={w.id}
                to={`/workshops/${w.id}`}
                className="block p-3.5 rounded-xl border border-navy-100 hover:border-electric-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-sm text-navy-900">{w.title}</p>
                  <span className={`${getStatusColor(w.status)} capitalize`}>{w.status}</span>
                </div>
                <p className="text-xs text-navy-500 mt-1">
                  {w.institution_name} • By {w.group_name} • {w.date}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Equipment */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-electric-500" /> Recommended Equipment
          </h2>
          <Link to="/marketplace" className="text-xs font-semibold text-electric-600 hover:underline">
            Browse marketplace →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommended.map((item) => (
            <EquipmentCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
