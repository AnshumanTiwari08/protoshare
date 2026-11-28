import { useParams, Link } from 'react-router-dom';
import { MapPin, ShieldCheck, ArrowLeft, Users, Calendar, Cpu } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import EquipmentCard from '../components/marketplace/EquipmentCard';

export default function InstitutionDetailPage() {
  const { id } = useParams();
  const { institutions, groups, equipment, partnerships, workshops } = useData();

  const inst = institutions.find((i) => i.id === id);
  if (!inst) {
    return (
      <div className="container-custom py-20 text-center">
        <h2 className="text-2xl font-bold text-navy-900">Institution Not Found</h2>
        <Link to="/campus" className="btn-primary btn-sm mt-4">Back to Campus Connect</Link>
      </div>
    );
  }

  const instClubs = groups.filter((g) => g.college === inst.name);
  const instEquipment = equipment.filter((e) => e.institution === inst.name);
  const instPartnerships = partnerships.filter((p) => p.institution_name === inst.name);
  const instWorkshops = workshops.filter((w) => w.institution_name === inst.name);

  return (
    <div className="min-h-screen bg-navy-50/40 py-10">
      <div className="container-custom space-y-8">
        <Link to="/campus" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-600 hover:text-navy-900">
          <ArrowLeft className="w-4 h-4" /> Back to Campus Connect
        </Link>

        <div className="card p-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="badge-primary">{inst.type}</span>
            {inst.verified && (
              <span className="badge-success flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified Institution
              </span>
            )}
          </div>
          <h1 className="text-3xl font-black text-navy-900 mb-2">{inst.name}</h1>
          <p className="text-sm text-navy-500 flex items-center gap-1.5 mb-4">
            <MapPin className="w-4 h-4" /> {inst.location}
          </p>
          <p className="text-navy-700 leading-relaxed mb-6">{inst.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-navy-900 text-sm mb-2">Available Facilities</h3>
              <div className="flex flex-wrap gap-2">
                {(inst.facilities || []).map((f) => (
                  <span key={f} className="badge bg-navy-100 text-navy-700">{f}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-bold text-navy-900 text-sm mb-2">Partnership Requirements</h3>
              <p className="text-sm text-navy-600">{inst.partnership_requirements}</p>
            </div>
          </div>
        </div>

        {/* Associated Clubs */}
        <div>
          <h2 className="text-xl font-bold text-navy-900 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-electric-600" /> Associated Technical Clubs ({instClubs.length})
          </h2>
          {instClubs.length === 0 ? (
            <div className="card p-6 text-sm text-navy-500">No registered clubs yet for this institution.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {instClubs.map((c) => (
                <Link key={c.id} to={`/groups/${c.id}`} className="card p-5 hover:border-electric-400">
                  <h3 className="font-bold text-navy-900">{c.name}</h3>
                  <p className="text-xs text-electric-600 font-semibold mt-0.5">{c.domain}</p>
                  <p className="text-xs text-navy-600 mt-2 line-clamp-2">{c.description}</p>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Equipment */}
        <div>
          <h2 className="text-xl font-bold text-navy-900 mb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-electric-600" /> Campus Hardware ({instEquipment.length})
          </h2>
          {instEquipment.length === 0 ? (
            <div className="card p-6 text-sm text-navy-500">No hardware listed from this campus yet.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {instEquipment.map((item) => (
                <EquipmentCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Partnerships & Workshops */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-6">
            <h3 className="font-bold text-navy-900 mb-3">Partnership Requests ({instPartnerships.length})</h3>
            {instPartnerships.map((p) => (
              <div key={p.id} className="p-3 rounded-xl bg-navy-50 mb-2">
                <p className="font-semibold text-sm text-navy-900">{p.title}</p>
                <p className="text-xs text-navy-600">{p.quantity}x {p.required_equipment} • {p.preferred_date}</p>
              </div>
            ))}
            {instPartnerships.length === 0 && <p className="text-sm text-navy-500">None posted yet.</p>}
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-navy-900 mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-electric-600" /> Upcoming Workshops ({instWorkshops.length})
            </h3>
            {instWorkshops.map((w) => (
              <Link key={w.id} to={`/workshops/${w.id}`} className="block p-3 rounded-xl bg-navy-50 mb-2 hover:bg-navy-100">
                <p className="font-semibold text-sm text-navy-900">{w.title}</p>
                <p className="text-xs text-navy-600">By {w.group_name} • {w.date}</p>
              </Link>
            ))}
            {instWorkshops.length === 0 && <p className="text-sm text-navy-500">No workshops scheduled yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
