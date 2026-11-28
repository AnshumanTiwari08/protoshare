import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, PackageCheck, RotateCcw, AlertTriangle, MessageSquare, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import Modal from '../components/ui/Modal';
import { formatDate, getStatusColor } from '../lib/constants';

export default function BorrowingPage() {
  const { user } = useAuth();
  const {
    borrowingRequests,
    equipment,
    updateBorrowStatus,
    createReport,
    addReview,
  } = useData();

  const [tab, setTab] = useState('outgoing'); // 'outgoing' | 'incoming'
  const [disputeReq, setDisputeReq] = useState(null);
  const [disputeNotes, setDisputeNotes] = useState('');
  const [reviewReq, setReviewReq] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const outgoing = borrowingRequests.filter((r) => r.borrower_id === user.id);
  const incoming = borrowingRequests.filter((r) => r.owner_id === user.id);
  const list = tab === 'outgoing' ? outgoing : incoming;

  function handleAction(id, status, msg) {
    updateBorrowStatus(id, status);
    toast.success(msg);
  }

  function submitDispute(e) {
    e.preventDefault();
    createReport({
      reporter: user,
      target_type: 'exchange',
      target_id: disputeReq.id,
      target_name: `Exchange #${disputeReq.id.slice(-4)}`,
      reason: disputeNotes,
    });
    toast.success('Damage / dispute report submitted to administrators.');
    setDisputeReq(null);
    setDisputeNotes('');
  }

  function submitReview(e) {
    e.preventDefault();
    const eq = equipment.find((x) => x.id === reviewReq.equipment_id);
    addReview({
      reviewer: user,
      reviewee_id: reviewReq.owner_id,
      reviewee_name: eq?.owner_name || 'Equipment Owner',
      type: 'equipment',
      rating,
      comment,
    });
    toast.success('Review submitted! Thank you for building campus trust.');
    setReviewReq(null);
    setComment('');
  }

  return (
    <DashboardLayout
      title="Borrowing & Exchanges"
      subtitle="Track outgoing requests, approve incoming requests, and confirm handovers & returns"
      actions={
        <Link to="/marketplace" className="btn-primary btn-sm">
          Browse Hardware
        </Link>
      }
    >
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTab('outgoing')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
            tab === 'outgoing' ? 'bg-navy-900 text-white' : 'bg-white text-navy-700 border border-navy-200'
          }`}
        >
          My Borrowing Requests ({outgoing.length})
        </button>
        <button
          onClick={() => setTab('incoming')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
            tab === 'incoming' ? 'bg-navy-900 text-white' : 'bg-white text-navy-700 border border-navy-200'
          }`}
        >
          Incoming Owner Requests ({incoming.length})
        </button>
      </div>

      {list.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="font-bold text-navy-900 mb-1">No {tab} requests yet</p>
          <p className="text-sm text-navy-500">
            {tab === 'outgoing'
              ? 'Explore the hardware marketplace to borrow equipment for your next project.'
              : 'When students request your listed equipment, they will appear here.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((req) => {
            const eq = equipment.find((e) => e.id === req.equipment_id);
            return (
              <div key={req.id} className="card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`${getStatusColor(req.status)} capitalize`}>{req.status}</span>
                    <span className="text-xs text-navy-500">
                      Requested {formatDate(req.created_at)} • {req.quantity} unit(s) • {req.borrowing_period}
                    </span>
                  </div>
                  <Link
                    to={`/marketplace/${req.equipment_id}`}
                    className="text-lg font-bold text-navy-900 hover:text-electric-600 block"
                  >
                    {eq?.name || 'Hardware Item'}
                  </Link>
                  <p className="text-sm text-navy-600">{req.reason}</p>
                  {req.delivery_method === 'india_post' ? (
                    <p className="text-xs font-semibold text-cyan-700">
                      India Post Pan-India Delivery → Pincode {req.delivery_pincode} • Fee: ₹{req.delivery_fee} • Est. {req.estimated_delivery_days}
                    </p>
                  ) : (
                    <p className="text-xs text-navy-500">Handover: Campus Pickup (Free)</p>
                  )}
                  {req.end_date && (
                    <p className="text-xs font-semibold text-electric-600">
                      Active Period: {formatDate(req.start_date)} → Due {formatDate(req.end_date)}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  {tab === 'incoming' && req.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleAction(req.id, 'approved', 'Request approved & inventory reserved!')}
                        className="btn-primary btn-sm"
                      >
                        <Check className="w-4 h-4" /> Approve
                      </button>
                      <button
                        onClick={() => handleAction(req.id, 'rejected', 'Request rejected.')}
                        className="btn-danger btn-sm"
                      >
                        <X className="w-4 h-4" /> Reject
                      </button>
                    </>
                  )}

                  {tab === 'incoming' && req.status === 'approved' && (
                    <button
                      onClick={() => handleAction(req.id, 'active', 'Pickup confirmed! Exchange is now active.')}
                      className="btn-cyan btn-sm"
                    >
                      <PackageCheck className="w-4 h-4" /> Confirm Pickup
                    </button>
                  )}

                  {tab === 'incoming' && req.status === 'active' && (
                    <>
                      <button
                        onClick={() => handleAction(req.id, 'returned', 'Return confirmed! Inventory restored.')}
                        className="btn-primary btn-sm"
                      >
                        <RotateCcw className="w-4 h-4" /> Confirm Return
                      </button>
                      <button
                        onClick={() => setDisputeReq(req)}
                        className="btn-secondary btn-sm text-red-600 border-red-200"
                      >
                        <AlertTriangle className="w-4 h-4" /> Report Damage
                      </button>
                    </>
                  )}

                  {tab === 'outgoing' && (req.status === 'pending' || req.status === 'approved') && (
                    <button
                      onClick={() => handleAction(req.id, 'cancelled', 'Request cancelled.')}
                      className="btn-secondary btn-sm text-red-600"
                    >
                      Cancel
                    </button>
                  )}

                  {tab === 'outgoing' && req.status === 'returned' && (
                    <button onClick={() => setReviewReq(req)} className="btn-secondary btn-sm">
                      <Star className="w-4 h-4 text-amber-500" /> Leave Review
                    </button>
                  )}

                  <Link to="/messages" className="btn-secondary btn-sm">
                    <MessageSquare className="w-4 h-4" /> Message
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={Boolean(disputeReq)} onClose={() => setDisputeReq(null)} title="Report Equipment Damage or Dispute">
        <form onSubmit={submitDispute} className="space-y-4">
          <p className="text-sm text-navy-600">Describe any missing parts, physical damage, or overdue dispute for admin review.</p>
          <textarea
            required
            rows={3}
            value={disputeNotes}
            onChange={(e) => setDisputeNotes(e.target.value)}
            placeholder="Provide details..."
            className="textarea-field"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setDisputeReq(null)} className="btn-secondary btn-sm">Cancel</button>
            <button type="submit" className="btn-danger btn-sm">Submit Dispute</button>
          </div>
        </form>
      </Modal>

      <Modal open={Boolean(reviewReq)} onClose={() => setReviewReq(null)} title="Rate Your Experience">
        <form onSubmit={submitReview} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Rating (1–5)</label>
            <select value={rating} onChange={(e) => setRating(e.target.value)} className="select-field">
              <option value={5}>5 — Excellent</option>
              <option value={4}>4 — Good</option>
              <option value={3}>3 — Average</option>
              <option value={2}>2 — Poor</option>
              <option value={1}>1 — Very Poor</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Comment</label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share feedback on hardware condition and handover..."
              className="textarea-field"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setReviewReq(null)} className="btn-secondary btn-sm">Cancel</button>
            <button type="submit" className="btn-primary btn-sm">Submit Review</button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
