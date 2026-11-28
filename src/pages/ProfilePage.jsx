import { useState } from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import EquipmentCard from '../components/marketplace/EquipmentCard';
import { DEPARTMENTS, YEARS_OF_STUDY } from '../lib/constants';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { equipment, borrowingRequests, reviews } = useData();

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    full_name: user.full_name || '',
    college: user.college || '',
    department: user.department || DEPARTMENTS[0],
    year: user.year || YEARS_OF_STUDY[0],
    bio: user.bio || '',
  });

  const myEquipment = equipment.filter((e) => e.owner_id === user.id);
  const myBorrowing = borrowingRequests.filter((r) => r.borrower_id === user.id);
  const myLending = borrowingRequests.filter((r) => r.owner_id === user.id);
  const myReviews = reviews.filter((r) => r.reviewee_id === user.id);

  async function handleSave(e) {
    e.preventDefault();
    await updateProfile(form);
    toast.success('Profile updated!');
    setEditing(false);
  }

  return (
    <DashboardLayout
      title="My Profile & Reputation"
      subtitle="Manage your academic profile, hardware listings, and exchange history"
      actions={
        <button onClick={() => setEditing(!editing)} className="btn-secondary btn-sm">
          {editing ? 'Cancel' : 'Edit Profile'}
        </button>
      }
    >
      <div className="space-y-8">
        {/* Profile Card */}
        <div className="card p-6 sm:p-8">
          {editing ? (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-700 mb-1">Full Name</label>
                  <input
                    required
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-700 mb-1">College / Institution</label>
                  <input
                    required
                    value={form.college}
                    onChange={(e) => setForm({ ...form, college: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-700 mb-1">Department</label>
                  <select
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="select-field"
                  >
                    {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-700 mb-1">Year</label>
                  <select
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    className="select-field"
                  >
                    {YEARS_OF_STUDY.map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-700 mb-1">Bio</label>
                <textarea
                  rows={3}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="textarea-field"
                />
              </div>
              <button type="submit" className="btn-primary btn-sm">Save Profile</button>
            </form>
          ) : (
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-navy-900 to-electric-600 text-white text-3xl font-black flex items-center justify-center shrink-0">
                {user.full_name?.charAt(0)}
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-extrabold text-navy-900">{user.full_name}</h2>
                  <span className="badge-primary capitalize">{user.role.replace('_', ' ')}</span>
                  {user.verified && (
                    <span className="badge-success flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-navy-600">
                  {user.college} • {user.department} • {user.year}
                </p>
                <p className="text-sm text-navy-700">{user.bio || 'No bio added yet.'}</p>
                <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-navy-600">
                  <span>{myEquipment.length} Equipment Listed</span>
                  <span>{myBorrowing.length} Borrowed</span>
                  <span>{myLending.length} Lent</span>
                  <span>{myReviews.length} Reviews</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* My Listings */}
        <div>
          <h3 className="text-lg font-bold text-navy-900 mb-4">My Equipment Listings ({myEquipment.length})</h3>
          {myEquipment.length === 0 ? (
            <div className="card p-6 text-sm text-navy-500">You have not listed any hardware yet.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myEquipment.map((item) => <EquipmentCard key={item.id} item={item} />)}
            </div>
          )}
        </div>

        {/* Reviews */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-navy-900 mb-4">Reviews & Ratings ({myReviews.length})</h3>
          {myReviews.length === 0 ? (
            <p className="text-sm text-navy-500">No reviews received yet.</p>
          ) : (
            <div className="space-y-3">
              {myReviews.map((r) => (
                <div key={r.id} className="p-4 rounded-xl bg-navy-50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-navy-900">{r.reviewer_name}</span>
                    <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {r.rating}/5
                    </span>
                  </div>
                  <p className="text-xs text-navy-600">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
