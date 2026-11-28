import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { getStatusColor } from '../lib/constants';

export default function WorkshopsPage() {
  const { workshops } = useData();

  return (
    <div className="min-h-screen bg-navy-50/40 pb-16">
      <div className="page-header">
        <div className="container-custom flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="badge bg-cyan-500/20 text-cyan-300 mb-2">Workshop Management</span>
            <h1 className="text-3xl sm:text-4xl font-black">Technical Workshops</h1>
            <p className="text-navy-200 text-sm mt-1">
              Hands-on hardware workshops organized through Campus Partnerships across colleges and schools.
            </p>
          </div>
          <Link to="/campus/partnerships" className="btn-cyan btn-sm shrink-0">
            Create via Partnership
          </Link>
        </div>
      </div>

      <div className="container-custom mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {workshops.map((w) => (
            <Link key={w.id} to={`/workshops/${w.id}`} className="card p-6 hover:border-electric-400">
              <div className="flex items-center justify-between mb-3">
                <span className={`${getStatusColor(w.status)} capitalize`}>{w.status}</span>
                <span className="text-xs font-semibold text-navy-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {w.duration}
                </span>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-1">{w.title}</h3>
              <p className="text-sm font-medium text-electric-600 mb-3">
                Organized by {w.group_name} • Hosted at {w.institution_name}
              </p>
              <div className="space-y-1.5 text-xs text-navy-600 mb-4">
                <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {w.date}</p>
                <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {w.venue}</p>
                <p className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" /> {w.participants_registered || 0}/{w.max_participants} registered
                </p>
              </div>
              <span className="text-xs font-semibold text-electric-600">Manage / Register →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
