import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { INSTITUTION_TYPES, PARTNERSHIP_MODELS } from '../lib/constants';
import DashboardLayout from '../components/layout/DashboardLayout';

export default function CreatePartnershipPage() {
  const { user } = useAuth();
  const { createPartnership } = useData();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    institution_name: user?.college || '',
    institution_type: INSTITUTION_TYPES[0],
    location: '',
    title: '',
    topic: '',
    required_equipment: 'Arduino Uno R3 Starter Kit',
    quantity: 10,
    expected_participants: 40,
    preferred_date: '2026-12-20',
    duration: '1 day',
    budget: 3000,
    venue: '',
    model: 'workshop-exchange',
    additional_requirements: '',
  });

  function handleSubmit(e) {
    e.preventDefault();
    createPartnership(form, user);
    toast.success('Campus Partnership Request published to Campus Connect!');
    navigate('/campus/partnerships');
  }

  return (
    <DashboardLayout
      title="Create Campus Partnership Request"
      subtitle="Publish hardware and workshop requirements for registered technical clubs to apply"
    >
      <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Institution Name *</label>
            <input
              required
              type="text"
              value={form.institution_name}
              onChange={(e) => setForm({ ...form, institution_name: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Institution Type</label>
            <select
              value={form.institution_type}
              onChange={(e) => setForm({ ...form, institution_type: e.target.value })}
              className="select-field"
            >
              {INSTITUTION_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Location *</label>
            <input
              required
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="City, State"
              className="input-field"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Workshop Title *</label>
            <input
              required
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., Hands-On Robotics Bootcamp"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Workshop Topic *</label>
            <input
              required
              type="text"
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
              placeholder="e.g., Arduino & Sensor Integration"
              className="input-field"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Required Equipment *</label>
            <input
              required
              type="text"
              value={form.required_equipment}
              onChange={(e) => setForm({ ...form, required_equipment: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Quantity Required *</label>
            <input
              required
              type="number"
              min={1}
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Expected Participants *</label>
            <input
              required
              type="number"
              min={1}
              value={form.expected_participants}
              onChange={(e) => setForm({ ...form, expected_participants: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Preferred Date *</label>
            <input
              required
              type="date"
              value={form.preferred_date}
              onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Duration *</label>
            <input
              required
              type="text"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              placeholder="e.g., 2 days"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Available Budget (₹)</label>
            <input
              type="number"
              min={0}
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Partnership Model</label>
            <select
              value={form.model}
              onChange={(e) => setForm({ ...form, model: e.target.value })}
              className="select-field"
            >
              {PARTNERSHIP_MODELS.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-navy-800 mb-1">Venue Availability *</label>
          <input
            required
            type="text"
            value={form.venue}
            onChange={(e) => setForm({ ...form, venue: e.target.value })}
            placeholder="e.g., Seminar Hall with Projector & Power Strips"
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-navy-800 mb-1">Additional Requirements</label>
          <textarea
            rows={3}
            value={form.additional_requirements}
            onChange={(e) => setForm({ ...form, additional_requirements: e.target.value })}
            placeholder="Student skill level, refreshments, travel support, or specific learning goals..."
            className="textarea-field"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
          <button type="submit" className="btn-primary">Publish Partnership Request</button>
        </div>
      </form>
    </DashboardLayout>
  );
}
