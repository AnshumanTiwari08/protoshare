import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, ShieldCheck, Search, Globe, Users, Calendar, PlusCircle } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { formatCurrency, getStatusColor } from '../lib/constants';

export default function CampusConnectPage() {
  const { institutions, groups, partnerships, workshops, equipment } = useData();
  const { user } = useAuth();

  const [search, setSearch] = useState('');
  const [selectedCollege, setSelectedCollege] = useState(user?.college || 'all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [crossCampus, setCrossCampus] = useState(true);

  const filteredInstitutions = useMemo(() => {
    return institutions.filter((inst) => {
      if (!crossCampus && selectedCollege !== 'all' && inst.name !== selectedCollege) return false;
      if (typeFilter !== 'all' && inst.type !== typeFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          inst.name.toLowerCase().includes(q) ||
          inst.location.toLowerCase().includes(q) ||
          inst.type.toLowerCase().includes(q) ||
          (inst.pincode && inst.pincode.includes(q))
        );
      }
      return true;
    });
  }, [institutions, search, crossCampus, selectedCollege, typeFilter]);

  const scopedEquipment = equipment.filter(
    (e) => crossCampus || selectedCollege === 'all' || e.institution === selectedCollege
  );
  const scopedGroups = groups.filter(
    (g) => crossCampus || selectedCollege === 'all' || g.college === selectedCollege
  );
  const scopedPartnerships = partnerships.filter(
    (p) => crossCampus || selectedCollege === 'all' || p.institution_name === selectedCollege
  );

  return (
    <div className="min-h-screen bg-navy-50/40 pb-16">
      <div className="page-header">
        <div className="container-custom flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="badge bg-cyan-500/20 text-cyan-300 mb-2">Institutional Network</span>
            <h1 className="text-3xl sm:text-4xl font-black">Campus Connect</h1>
            <p className="text-navy-200 text-sm mt-1 max-w-2xl">
              Discover participating colleges, schools, technical clubs, campus hardware requirements, and workshop partnerships.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/campus/partnerships" className="btn-cyan btn-sm">
              Partnership Program
            </Link>
            <Link to="/campus/partnerships/new" className="btn-primary btn-sm">
              <PlusCircle className="w-4 h-4" /> Request Partnership
            </Link>
          </div>
        </div>
      </div>

      <div className="container-custom mt-8 space-y-8">
        {/* Campus Selector & Cross-Campus Collaboration Toggle */}
        <div className="card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-navy-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search colleges, schools, or cities..."
                className="input-field pl-10"
              />
            </div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="select-field w-full sm:w-44"
            >
              <option value="all">All Types</option>
              <option value="University">Universities (VIT/BITS)</option>
              <option value="Engineering College">NITs / IIITs / IITs</option>
              <option value="School">Local Schools</option>
              <option value="Polytechnic">Polytechnics</option>
            </select>
            <select
              value={selectedCollege}
              onChange={(e) => setSelectedCollege(e.target.value)}
              className="select-field w-full sm:w-64"
            >
              <option value="all">All Participating Campuses</option>
              {institutions.map((inst) => (
                <option key={inst.id} value={inst.name}>{inst.name}</option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-2.5 text-sm font-semibold text-navy-800 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={crossCampus}
              onChange={(e) => setCrossCampus(e.target.checked)}
              className="rounded border-navy-300"
            />
            <Globe className="w-4 h-4 text-electric-600" />
            Cross-Campus Collaboration Enabled
          </label>
        </div>

        {/* Campus Snapshot */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="card p-4">
            <p className="text-xs text-navy-500 font-semibold">Institutions</p>
            <p className="text-2xl font-extrabold text-navy-900 mt-1">{filteredInstitutions.length}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-navy-500 font-semibold">Technical Clubs</p>
            <p className="text-2xl font-extrabold text-navy-900 mt-1">{scopedGroups.length}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-navy-500 font-semibold">Available Equipment</p>
            <p className="text-2xl font-extrabold text-navy-900 mt-1">{scopedEquipment.length}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-navy-500 font-semibold">Partnership Requests</p>
            <p className="text-2xl font-extrabold text-navy-900 mt-1">{scopedPartnerships.length}</p>
          </div>
        </div>

        {/* Participating Institutions */}
        <div>
          <h2 className="text-xl font-extrabold text-navy-900 mb-4">Participating Institutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInstitutions.map((inst) => {
              const instClubs = groups.filter((g) => g.college === inst.name);
              const instWorkshops = workshops.filter((w) => w.institution_name === inst.name);
              return (
                <Link
                  key={inst.id}
                  to={`/campus/institutions/${inst.id}`}
                  className="card p-6 hover:border-electric-400 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="badge-primary">{inst.type}</span>
                      {inst.verified && (
                        <span className="badge-success flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" /> Verified
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-navy-900 mb-1">{inst.name}</h3>
                    <p className="text-xs text-navy-500 flex items-center gap-1 mb-3">
                      <MapPin className="w-3.5 h-3.5" /> {inst.location} {inst.pincode ? `(${inst.pincode})` : ''}
                    </p>
                    <p className="text-sm text-navy-600 line-clamp-2 mb-4">{inst.description}</p>
                  </div>
                  <div className="pt-3 border-t border-navy-100 flex items-center justify-between text-xs text-navy-600">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {instClubs.length} clubs</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {instWorkshops.length} workshops</span>
                    <span className="text-electric-600 font-semibold">View Profile →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Active Partnership Requirements */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-extrabold text-navy-900">Campus Partnership Requirements</h2>
            <Link to="/campus/partnerships" className="text-sm font-semibold text-electric-600 hover:underline">
              View & Apply →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scopedPartnerships.map((p) => (
              <div key={p.id} className="card p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="badge-info capitalize">{p.model.replace('-', ' ')}</span>
                  <span className={`${getStatusColor(p.status)} capitalize`}>{p.status}</span>
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-1">{p.title}</h3>
                <p className="text-xs text-navy-500 mb-3 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" /> {p.institution_name} • Date: {p.preferred_date}
                </p>
                <p className="text-sm text-navy-600 mb-4">
                  Needs <strong>{p.quantity}x {p.required_equipment}</strong> for {p.expected_participants} participants. Budget: {formatCurrency(p.budget)}.
                </p>
                <Link to="/campus/partnerships" className="btn-primary btn-sm">
                  View Details & Apply
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
