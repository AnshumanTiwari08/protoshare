import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { CATEGORIES, CONDITIONS } from '../lib/constants';
import DashboardLayout from '../components/layout/DashboardLayout';

export default function EquipmentFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { equipment, createEquipment, updateEquipment } = useData();

  const existing = isEdit ? equipment.find((e) => e.id === id) : null;

  const [form, setForm] = useState({
    name: '',
    description: '',
    category: CATEGORIES[0].id,
    condition: 'Like New',
    owner_name: user?.full_name || '',
    institution: user?.college || '',
    quantity: 1,
    borrowing_duration: '14 days',
    rental_amount: 200,
    deposit: 1000,
    pickup_location: '',
    pincode: '466114',
    weight_kg: 1.0,
    pan_india_delivery: true,
    instructions: '',
    image_url: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=600',
  });

  useEffect(() => {
    if (existing) {
      setForm({
        name: existing.name,
        description: existing.description,
        category: existing.category,
        condition: existing.condition,
        owner_name: existing.owner_name,
        institution: existing.institution,
        quantity: existing.quantity,
        borrowing_duration: existing.borrowing_duration,
        rental_amount: existing.rental_amount,
        deposit: existing.deposit,
        pickup_location: existing.pickup_location,
        pincode: existing.pincode || '466114',
        weight_kg: existing.weight_kg || 1.0,
        pan_india_delivery: existing.pan_india_delivery ?? true,
        instructions: existing.instructions || '',
        image_url: existing.image_url || '',
      });
    }
  }, [existing]);

  function handleSubmit(e) {
    e.preventDefault();
    if (isEdit && existing) {
      updateEquipment(existing.id, {
        ...form,
        quantity: Number(form.quantity),
        rental_amount: Number(form.rental_amount),
        deposit: Number(form.deposit),
      });
      toast.success('Equipment updated!');
      navigate(`/marketplace/${existing.id}`);
    } else {
      const created = createEquipment(form, user);
      toast.success('Equipment listed on the marketplace!');
      navigate(`/marketplace/${created.id}`);
    }
  }

  return (
    <DashboardLayout
      title={isEdit ? 'Edit Equipment Listing' : 'List Hardware Equipment'}
      subtitle="Share unused electronics, dev boards, or lab gear with students and campuses"
    >
      <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Equipment Name *</label>
            <input
              required
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Arduino Uno R3 Kit"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Category *</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="select-field"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-navy-800 mb-1">Description *</label>
          <textarea
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Include specifications, included cables/sensors, and compatibility..."
            className="textarea-field"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Condition</label>
            <select
              value={form.condition}
              onChange={(e) => setForm({ ...form, condition: e.target.value })}
              className="select-field"
            >
              {CONDITIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Available Quantity *</label>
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
            <label className="block text-sm font-semibold text-navy-800 mb-1">Max Borrowing Duration</label>
            <input
              type="text"
              value={form.borrowing_duration}
              onChange={(e) => setForm({ ...form, borrowing_duration: e.target.value })}
              placeholder="e.g., 14 days"
              className="input-field"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Rental Amount (₹, 0 = Free)</label>
            <input
              type="number"
              min={0}
              value={form.rental_amount}
              onChange={(e) => setForm({ ...form, rental_amount: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Refundable Deposit (₹)</label>
            <input
              type="number"
              min={0}
              value={form.deposit}
              onChange={(e) => setForm({ ...form, deposit: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Institution *</label>
            <input
              required
              type="text"
              value={form.institution}
              onChange={(e) => setForm({ ...form, institution: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Pickup Location *</label>
            <input
              required
              type="text"
              value={form.pickup_location}
              onChange={(e) => setForm({ ...form, pickup_location: e.target.value })}
              placeholder="e.g., Robotics Lab, Block B"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Image URL</label>
            <input
              type="url"
              value={form.image_url}
              onChange={(e) => setForm({ ...form, image_url: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Campus Pincode *</label>
            <input
              required
              type="text"
              maxLength={6}
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, '') })}
              placeholder="e.g., 466114"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Approx. Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              min="0.1"
              value={form.weight_kg}
              onChange={(e) => setForm({ ...form, weight_kg: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-navy-800 cursor-pointer">
              <input
                type="checkbox"
                checked={form.pan_india_delivery}
                onChange={(e) => setForm({ ...form, pan_india_delivery: e.target.checked })}
                className="rounded border-navy-300"
              />
              Enable Pan-India India Post Delivery
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-navy-800 mb-1">Borrowing Instructions</label>
          <textarea
            rows={2}
            value={form.instructions}
            onChange={(e) => setForm({ ...form, instructions: e.target.value })}
            placeholder="Handover timings, ID requirements, care guidelines..."
            className="textarea-field"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            {isEdit ? 'Save Changes' : 'Publish Listing'}
          </button>
        </div>
      </form>
    </DashboardLayout>
  );
}
