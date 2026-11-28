import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import DashboardLayout from '../components/layout/DashboardLayout';

export default function RegisterGroupPage() {
  const { user } = useAuth();
  const { createGroup } = useData();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    college: user?.college || '',
    description: '',
    domain: 'Robotics & Automation',
    member_count: 15,
    expertise: '',
    equipment_count: 5,
    workshop_topics: '',
    contact_person: user?.full_name || '',
    previous_workshops: 0,
  });

  function handleSubmit(e) {
    e.preventDefault();
    const created = createGroup(form, user);
    toast.success('Student group registered! Pending admin verification badge.');
    navigate(`/groups/${created.id}`);
  }

  return (
    <DashboardLayout
      title="Register Student Group or Technical Club"
      subtitle="List collective hardware, apply for campus partnerships, and organize workshops"
    >
      <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Group / Club Name *</label>
            <input
              required
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Robotics & AI Society"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Associated College *</label>
            <input
              required
              type="text"
              value={form.college}
              onChange={(e) => setForm({ ...form, college: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-navy-800 mb-1">Group Description *</label>
          <textarea
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="textarea-field"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Technical Domain *</label>
            <input
              required
              type="text"
              value={form.domain}
              onChange={(e) => setForm({ ...form, domain: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Number of Members</label>
            <input
              type="number"
              min={1}
              value={form.member_count}
              onChange={(e) => setForm({ ...form, member_count: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Contact Person *</label>
            <input
              required
              type="text"
              value={form.contact_person}
              onChange={(e) => setForm({ ...form, contact_person: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Expertise (comma-separated)</label>
            <input
              type="text"
              value={form.expertise}
              onChange={(e) => setForm({ ...form, expertise: e.target.value })}
              placeholder="Arduino, ROS, PCB Design"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Workshop Topics (comma-separated)</label>
            <input
              type="text"
              value={form.workshop_topics}
              onChange={(e) => setForm({ ...form, workshop_topics: e.target.value })}
              placeholder="Intro to Arduino, Line Follower Bot"
              className="input-field"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
          <button type="submit" className="btn-primary">Register Group</button>
        </div>
      </form>
    </DashboardLayout>
  );
}
