import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Users, Cpu, Calendar } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import EquipmentCard from '../components/marketplace/EquipmentCard';

export default function GroupDetailPage() {
  const { id } = useParams();
  const { groups, equipment, workshops } = useData();
  const group = groups.find((g) => g.id === id);

  if (!group) {
    return (
      <div className="container-custom py-20 text-center">
        <h2 className="text-2xl font-bold text-navy-900">Club Not Found</h2>
        <Link to="/groups" className="btn-primary btn-sm mt-4">Back to Clubs</Link>
      </div>
    );
  }

  const groupEquipment = equipment.filter((e) => e.group_id === group.id || e.owner_name === group.name);
  const groupWorkshops = workshops.filter((w) => w.group_id === group.id || w.group_name === group.name);

  return (
    <div className="min-h-screen bg-navy-50/40 py-10">
      <div className="container-custom space-y-8">
        <Link to="/groups" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-600 hover:text-navy-900">
          <ArrowLeft className="w-4 h-4" /> Back to Clubs
        </Link>

        <div className="card p-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="badge-primary">{group.domain}</span>
            {group.verified && (
              <span className="badge-success flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified Technical Club
              </span>
            )}
          </div>
          <h1 className="text-3xl font-black text-navy-900 mb-1">{group.name}</h1>
          <p className="text-sm font-medium text-navy-500 mb-4">
            {group.college} • Contact Lead: {group.contact_person}
          </p>
          <p className="text-navy-700 leading-relaxed mb-6">{group.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-navy-50">
              <p className="text-xs text-navy-500">Members</p>
              <p className="text-xl font-bold text-navy-900 flex items-center gap-1.5 mt-1">
                <Users className="w-4 h-4 text-electric-600" /> {group.member_count}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-navy-50">
              <p className="text-xs text-navy-500">Equipment Kits</p>
              <p className="text-xl font-bold text-navy-900 flex items-center gap-1.5 mt-1">
                <Cpu className="w-4 h-4 text-electric-600" /> {group.equipment_count}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-navy-50">
              <p className="text-xs text-navy-500">Workshops Conducted</p>
              <p className="text-xl font-bold text-navy-900 flex items-center gap-1.5 mt-1">
                <Calendar className="w-4 h-4 text-electric-600" /> {group.previous_workshops}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-navy-900 text-sm mb-2">Technical Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {(group.expertise || []).map((e) => (
                  <span key={e} className="badge bg-navy-100 text-navy-700">{e}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-bold text-navy-900 text-sm mb-2">Workshop Topics Offered</h3>
              <div className="flex flex-wrap gap-2">
                {(group.workshop_topics || []).map((t) => (
                  <span key={t} className="badge-info">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-navy-900 mb-4">Club Equipment ({groupEquipment.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {groupEquipment.map((item) => (
              <EquipmentCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-navy-900 mb-4">Workshops ({groupWorkshops.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {groupWorkshops.map((w) => (
              <Link key={w.id} to={`/workshops/${w.id}`} className="card p-5 hover:border-electric-400">
                <h3 className="font-bold text-navy-900">{w.title}</h3>
                <p className="text-xs text-navy-500 mt-1">{w.institution_name} • {w.date}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
