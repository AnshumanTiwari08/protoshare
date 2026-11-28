import { ShieldCheck, CheckCircle2, AlertTriangle, Users, Building2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import { getStatusColor } from '../lib/constants';

export default function AdminPage() {
  const { allUsers, verifyUser } = useAuth();
  const {
    institutions,
    groups,
    reports,
    borrowingRequests,
    partnerships,
    verifyInstitution,
    verifyGroup,
    resolveReport,
  } = useData();

  return (
    <DashboardLayout
      title="Platform Admin Console"
      subtitle="Verify users, clubs, and institutions, monitor exchanges, and resolve reports"
    >
      <div className="space-y-8">
        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card p-4">
            <p className="text-xs text-navy-500 font-semibold">Total Users</p>
            <p className="text-2xl font-extrabold text-navy-900 mt-1">{allUsers.length}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-navy-500 font-semibold">Institutions & Clubs</p>
            <p className="text-2xl font-extrabold text-navy-900 mt-1">{institutions.length + groups.length}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-navy-500 font-semibold">Tracked Exchanges</p>
            <p className="text-2xl font-extrabold text-navy-900 mt-1">{borrowingRequests.length}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-navy-500 font-semibold">Open Reports</p>
            <p className="text-2xl font-extrabold text-red-600 mt-1">
              {reports.filter((r) => r.status === 'open').length}
            </p>
          </div>
        </div>

        {/* Reports */}
        <div className="card p-6">
          <h2 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" /> Reported Listings & Disputes
          </h2>
          <div className="space-y-3">
            {reports.map((rep) => (
              <div key={rep.id} className="p-4 rounded-xl bg-navy-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="badge-warning capitalize">{rep.target_type}</span>
                    <span className={rep.status === 'resolved' ? 'badge-success' : 'badge-danger'}>
                      {rep.status}
                    </span>
                  </div>
                  <p className="font-bold text-sm text-navy-900 mt-1">{rep.target_name}</p>
                  <p className="text-xs text-navy-600">{rep.reason} — Reported by {rep.reporter_name}</p>
                </div>
                {rep.status === 'open' && (
                  <button
                    onClick={() => {
                      resolveReport(rep.id, 'resolved');
                      toast.success('Report marked resolved');
                    }}
                    className="btn-primary btn-sm shrink-0"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Mark Resolved
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Verify Groups & Institutions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <h2 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-electric-600" /> Technical Clubs Verification
            </h2>
            <div className="space-y-3">
              {groups.map((g) => (
                <div key={g.id} className="flex items-center justify-between p-3 rounded-xl bg-navy-50">
                  <div>
                    <p className="font-bold text-sm text-navy-900">{g.name}</p>
                    <p className="text-xs text-navy-500">{g.college}</p>
                  </div>
                  <button
                    onClick={() => {
                      verifyGroup(g.id, !g.verified);
                      toast.success(`${g.name} verification updated`);
                    }}
                    className={`btn-sm rounded-lg text-xs font-semibold ${
                      g.verified ? 'bg-emerald-100 text-emerald-700' : 'btn-primary'
                    }`}
                  >
                    {g.verified ? 'Verified ✓' : 'Verify Club'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h2 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-electric-600" /> Institutions Verification
            </h2>
            <div className="space-y-3">
              {institutions.map((i) => (
                <div key={i.id} className="flex items-center justify-between p-3 rounded-xl bg-navy-50">
                  <div>
                    <p className="font-bold text-sm text-navy-900">{i.name}</p>
                    <p className="text-xs text-navy-500">{i.location}</p>
                  </div>
                  <button
                    onClick={() => {
                      verifyInstitution(i.id, !i.verified);
                      toast.success(`${i.name} verification updated`);
                    }}
                    className={`btn-sm rounded-lg text-xs font-semibold ${
                      i.verified ? 'bg-emerald-100 text-emerald-700' : 'btn-primary'
                    }`}
                  >
                    {i.verified ? 'Verified ✓' : 'Verify Institution'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* User Verification & Partnerships Monitor */}
        <div className="card p-6">
          <h2 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-electric-600" /> Users & Partnership Monitor
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allUsers.map((u) => (
              <div key={u.id} className="flex items-center justify-between p-3 rounded-xl border border-navy-100">
                <div>
                  <p className="font-semibold text-sm text-navy-900">{u.full_name}</p>
                  <p className="text-xs text-navy-500">{u.college} • {u.role}</p>
                </div>
                <button
                  onClick={() => {
                    verifyUser(u.id, !u.verified);
                    toast.success(`Updated ${u.full_name}`);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    u.verified ? 'bg-emerald-100 text-emerald-700' : 'bg-electric-500 text-white'
                  }`}
                >
                  {u.verified ? 'Verified' : 'Verify'}
                </button>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-navy-100">
            <p className="text-xs font-bold uppercase text-navy-500 mb-2">Active Partnerships ({partnerships.length})</p>
            <div className="flex flex-wrap gap-2">
              {partnerships.map((p) => (
                <span key={p.id} className={`${getStatusColor(p.status)}`}>
                  {p.institution_name}: {p.status}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
