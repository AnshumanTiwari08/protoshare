import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, ShieldCheck, PlusCircle, Search } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

export default function GroupsPage() {
  const { groups } = useData();
  const { user } = useAuth();
  const [search, setSearch] = useState('');

  const filtered = groups.filter((g) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      g.name.toLowerCase().includes(q) ||
      g.college.toLowerCase().includes(q) ||
      g.domain.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-navy-50/40 pb-16">
      <div className="page-header">
        <div className="container-custom flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="badge bg-cyan-500/20 text-cyan-300 mb-2">Student Communities</span>
            <h1 className="text-3xl sm:text-4xl font-black">Technical Clubs & Student Groups</h1>
            <p className="text-navy-200 text-sm mt-1">
              Connect with robotics, electronics, IoT, and AI clubs sharing hardware and hosting workshops.
            </p>
          </div>
          {user && (
            <Link to="/groups/new" className="btn-cyan shrink-0">
              <PlusCircle className="w-4 h-4" /> Register Club / Group
            </Link>
          )}
        </div>
      </div>

      <div className="container-custom mt-8">
        <div className="card p-4 mb-6 relative max-w-md">
          <Search className="w-4 h-4 text-navy-400 absolute left-7 top-7" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search clubs, colleges, or domains..."
            className="input-field pl-10"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((g) => (
            <Link key={g.id} to={`/groups/${g.id}`} className="card p-6 hover:border-electric-400 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="badge-primary">{g.domain}</span>
                  {g.verified && (
                    <span className="badge-success flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-navy-900">{g.name}</h3>
                <p className="text-xs font-medium text-navy-500 mb-3">{g.college}</p>
                <p className="text-sm text-navy-600 line-clamp-2 mb-4">{g.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {(g.expertise || []).slice(0, 4).map((e) => (
                    <span key={e} className="badge bg-navy-100 text-navy-700">{e}</span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-navy-100 flex items-center justify-between text-xs text-navy-600">
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {g.member_count} members</span>
                <span>{g.equipment_count} kits</span>
                <span>{g.previous_workshops} workshops</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
