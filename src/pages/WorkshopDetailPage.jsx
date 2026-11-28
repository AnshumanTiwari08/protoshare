import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  CheckSquare,
  Square,
  CheckCircle2,
  Star,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { WORKSHOP_STATUSES, getStatusColor } from '../lib/constants';

export default function WorkshopDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    workshops,
    workshopRegistrations,
    updateWorkshop,
    registerForWorkshop,
    toggleAttendance,
    addReview,
  } = useData();

  const workshop = workshops.find((w) => w.id === id);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');

  if (!workshop) {
    return (
      <div className="container-custom py-20 text-center">
        <h2 className="text-2xl font-bold text-navy-900">Workshop Not Found</h2>
        <Link to="/workshops" className="btn-primary btn-sm mt-4">Back to Workshops</Link>
      </div>
    );
  }

  const isManager =
    user && (user.role === 'group_admin' || user.role === 'institution' || user.role === 'faculty' || user.role === 'admin');
  const isRegistered = user && workshopRegistrations.some(
    (r) => r.workshop_id === workshop.id && r.user_id === user.id
  );
  const attendees = workshopRegistrations.filter((r) => r.workshop_id === workshop.id);

  function toggleChecklist(idx) {
    const updated = (workshop.equipment_checklist || []).map((item, i) =>
      i === idx ? { ...item, ready: !item.ready } : item
    );
    updateWorkshop(workshop.id, { equipment_checklist: updated });
  }

  function handleRegister() {
    if (!user) {
      toast.error('Sign in to register for this workshop.');
      navigate('/login');
      return;
    }
    registerForWorkshop(workshop.id, user);
    toast.success('Registered for workshop!');
  }

  function handleStatusChange(nextStatus) {
    updateWorkshop(workshop.id, { status: nextStatus });
    toast.success(`Workshop status updated to ${nextStatus}`);
  }

  function handleFeedback(e) {
    e.preventDefault();
    if (!user) return toast.error('Sign in to submit feedback.');
    addReview({
      reviewer: user,
      reviewee_id: workshop.group_id || workshop.id,
      reviewee_name: workshop.group_name,
      type: 'workshop',
      rating,
      comment: feedback,
    });
    toast.success('Workshop feedback submitted!');
    setFeedback('');
  }

  return (
    <div className="min-h-screen bg-navy-50/40 py-10">
      <div className="container-custom space-y-8">
        <Link to="/workshops" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-600 hover:text-navy-900">
          <ArrowLeft className="w-4 h-4" /> Back to Workshops
        </Link>

        {/* Header Card */}
        <div className="card p-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
            <div>
              <span className={`${getStatusColor(workshop.status)} capitalize mb-2`}>
                {workshop.status}
              </span>
              <h1 className="text-3xl font-black text-navy-900">{workshop.title}</h1>
              <p className="text-sm font-semibold text-electric-600 mt-1">
                {workshop.group_name} × {workshop.institution_name}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {!isRegistered && workshop.status !== 'completed' && workshop.status !== 'cancelled' && (
                <button onClick={handleRegister} className="btn-primary btn-sm">
                  Register as Participant
                </button>
              )}
              {isRegistered && (
                <span className="badge-success px-4 py-2 text-sm">Registered ✓</span>
              )}
              {isManager && workshop.status !== 'completed' && (
                <button
                  onClick={() => handleStatusChange('completed')}
                  className="btn-cyan btn-sm"
                >
                  <CheckCircle2 className="w-4 h-4" /> Confirm Completion
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-navy-50 text-sm">
            <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-electric-600" /> {workshop.date} ({workshop.duration})</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-electric-600" /> {workshop.venue}</div>
            <div className="flex items-center gap-2"><Users className="w-4 h-4 text-electric-600" /> {workshop.participants_registered || 0}/{workshop.max_participants} Participants</div>
          </div>

          {isManager && (
            <div className="mt-5 pt-4 border-t border-navy-100 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-navy-500 mr-2">Update Status:</span>
              {WORKSHOP_STATUSES.map((st) => (
                <button
                  key={st}
                  onClick={() => handleStatusChange(st)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-colors ${
                    workshop.status === st
                      ? 'bg-navy-900 text-white'
                      : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Checklist & Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <h2 className="font-bold text-navy-900 mb-4">Equipment Checklist</h2>
            <div className="space-y-2.5">
              {(workshop.equipment_checklist || []).map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => isManager && toggleChecklist(idx)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-navy-50/70 hover:bg-navy-100/70 text-left"
                >
                  <span className="flex items-center gap-2.5 text-sm font-medium text-navy-900">
                    {c.ready ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Square className="w-4 h-4 text-navy-400" />
                    )}
                    {c.item}
                  </span>
                  <span className="text-xs font-semibold text-navy-600">Qty: {c.quantity}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h2 className="font-bold text-navy-900 mb-4">Workshop Schedule</h2>
            <div className="space-y-3">
              {(workshop.schedule || []).map((s, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-navy-100 flex items-center gap-4">
                  <span className="text-xs font-bold text-electric-600 shrink-0 w-28">{s.time}</span>
                  <span className="text-sm text-navy-800 font-medium">{s.activity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attendance & Feedback */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <h2 className="font-bold text-navy-900 mb-4">Attendance Tracking ({attendees.length} Online Registrations)</h2>
            {attendees.length === 0 ? (
              <p className="text-sm text-navy-500">Participants who register online will appear here for attendance check-in.</p>
            ) : (
              <div className="space-y-2">
                {attendees.map((a) => (
                  <div key={a.user_id} className="flex items-center justify-between p-3 rounded-xl bg-navy-50">
                    <span className="text-sm font-medium text-navy-900">{a.user_name}</span>
                    {isManager ? (
                      <button
                        onClick={() => toggleAttendance(workshop.id, a.user_id)}
                        className={`badge cursor-pointer ${a.attended ? 'badge-success' : 'badge-warning'}`}
                      >
                        {a.attended ? 'Present' : 'Mark Present'}
                      </button>
                    ) : (
                      <span className={a.attended ? 'badge-success' : 'badge-info'}>
                        {a.attended ? 'Attended' : 'Registered'}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card p-6">
            <h2 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500" /> Workshop Feedback & Ratings
            </h2>
            <form onSubmit={handleFeedback} className="space-y-3">
              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="select-field text-sm py-2"
              >
                <option value={5}>5 Stars — Outstanding</option>
                <option value={4}>4 Stars — Very Good</option>
                <option value={3}>3 Stars — Good</option>
                <option value={2}>2 Stars — Needs Improvement</option>
              </select>
              <textarea
                required
                rows={3}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share your feedback on the hands-on session and equipment quality..."
                className="textarea-field text-sm"
              />
              <button type="submit" className="btn-primary btn-sm">Submit Feedback</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
