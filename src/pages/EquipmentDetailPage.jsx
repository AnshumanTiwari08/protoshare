import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  MapPin,
  Building2,
  Clock,
  ShieldCheck,
  ArrowLeft,
  AlertTriangle,
  Edit,
  Trash2,
  Star,
  Flag,
  Truck,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { CATEGORIES, formatCurrency, getStatusColor } from '../lib/constants';
import { calculateIndiaPostDelivery } from '../lib/delivery';
import Modal from '../components/ui/Modal';

export default function EquipmentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    equipment,
    reviews,
    createBorrowRequest,
    updateEquipment,
    deleteEquipment,
    createReport,
  } = useData();

  const item = equipment.find((e) => e.id === id);
  const [period, setPeriod] = useState(item?.borrowing_duration || '14 days');
  const [quantity, setQuantity] = useState(1);
  const [reason, setReason] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('pickup'); // 'pickup' | 'india_post'
  const [pincode, setPincode] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');

  const deliveryEstimate = useMemo(() => {
    if (deliveryMethod !== 'india_post' || !pincode.trim()) return null;
    return calculateIndiaPostDelivery(item?.pincode || '466114', pincode, (item?.weight_kg || 1) * Number(quantity || 1));
  }, [deliveryMethod, pincode, item?.pincode, item?.weight_kg, quantity]);

  if (!item) {
    return (
      <div className="container-custom py-20 text-center">
        <h2 className="text-2xl font-bold text-navy-900 mb-2">Equipment Not Found</h2>
        <Link to="/marketplace" className="btn-primary btn-sm mt-4">Back to Marketplace</Link>
      </div>
    );
  }

  const isOwner = user?.id === item.owner_id;
  const cat = CATEGORIES.find((c) => c.id === item.category);
  const itemReviews = reviews.filter((r) => r.reviewee_id === item.owner_id);

  const rentalTotal = Number(item.rental_amount || 0) * Number(quantity || 1);
  const depositTotal = Number(item.deposit || 0) * Number(quantity || 1);
  const deliveryFee = deliveryMethod === 'india_post' && deliveryEstimate?.valid ? deliveryEstimate.fee : 0;

  function handleBorrow(e) {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in to submit a borrowing request.');
      navigate('/login');
      return;
    }
    if (deliveryMethod === 'india_post') {
      if (!deliveryEstimate?.valid) {
        toast.error('Please enter a valid 6-digit Indian pincode for India Post delivery.');
        return;
      }
      if (!deliveryAddress.trim()) {
        toast.error('Please enter your delivery address.');
        return;
      }
    }
    if (!agreed) {
      toast.error('Please accept the borrowing & deposit agreement.');
      return;
    }
    try {
      createBorrowRequest({
        equipment_id: item.id,
        borrower: user,
        borrowing_period: period,
        reason,
        quantity,
        delivery_method: deliveryMethod,
        delivery_pincode: deliveryMethod === 'india_post' ? pincode.trim() : '',
        delivery_address: deliveryMethod === 'india_post' ? deliveryAddress.trim() : '',
        delivery_fee: deliveryFee,
        estimated_delivery_days: deliveryMethod === 'india_post' ? deliveryEstimate.estimatedDays : null,
      });
      toast.success('Borrowing request submitted! Track it in Borrowing & Exchanges.');
      navigate('/borrowing');
    } catch (err) {
      toast.error(err.message);
    }
  }

  function handleToggleActive() {
    const nextStatus = item.status === 'unavailable' ? 'available' : 'unavailable';
    updateEquipment(item.id, { status: nextStatus });
    toast.success(`Listing marked as ${nextStatus}`);
  }

  function handleDelete() {
    deleteEquipment(item.id);
    toast.success('Listing deleted');
    navigate('/marketplace');
  }

  function handleReport(e) {
    e.preventDefault();
    if (!user) return toast.error('Sign in to report a listing');
    createReport({
      reporter: user,
      target_type: 'equipment',
      target_id: item.id,
      target_name: item.name,
      reason: reportReason,
    });
    toast.success('Report submitted to administrators.');
    setReportOpen(false);
    setReportReason('');
  }

  return (
    <div className="min-h-screen bg-navy-50/40 py-10">
      <div className="container-custom">
        <Link to="/marketplace" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-600 hover:text-navy-900 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Marketplace
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Image & Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="card overflow-hidden">
              <img
                src={item.image_url || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800'}
                alt={item.name}
                className="w-full h-80 object-cover"
              />
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="badge-primary">{cat?.name || item.category}</span>
                  <span className={`${getStatusColor(item.status)} capitalize`}>{item.status}</span>
                  <span className="badge bg-navy-100 text-navy-700">Condition: {item.condition}</span>
                  {item.pan_india_delivery && (
                    <span className="badge-info flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5" /> Pan-India Delivery
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl font-black text-navy-900 mb-3">{item.name}</h1>
                <p className="text-navy-700 leading-relaxed mb-6">{item.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-navy-50 text-sm">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-electric-600" />
                    <div>
                      <p className="text-xs text-navy-500">Owner / Group</p>
                      <p className="font-semibold text-navy-900">{item.owner_name} ({item.institution})</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-electric-600" />
                    <div>
                      <p className="text-xs text-navy-500">Pickup Location & Campus Pincode</p>
                      <p className="font-semibold text-navy-900">{item.pickup_location} ({item.pincode || '466114'})</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-electric-600" />
                    <div>
                      <p className="text-xs text-navy-500">Standard Duration</p>
                      <p className="font-semibold text-navy-900">{item.borrowing_duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-electric-600" />
                    <div>
                      <p className="text-xs text-navy-500">Availability</p>
                      <p className="font-semibold text-navy-900">{item.available_quantity} of {item.quantity} available</p>
                    </div>
                  </div>
                </div>

                {item.instructions && (
                  <div className="mt-6">
                    <h3 className="font-bold text-navy-900 mb-1.5 text-sm">Borrowing & Shipping Instructions</h3>
                    <p className="text-sm text-navy-600 bg-amber-50/70 border border-amber-200/70 rounded-xl p-4">
                      {item.instructions}
                    </p>
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-navy-100 flex items-center justify-between">
                  <button
                    onClick={() => setReportOpen(true)}
                    className="text-xs text-navy-500 hover:text-red-600 flex items-center gap-1"
                  >
                    <Flag className="w-3.5 h-3.5" /> Report this listing
                  </button>
                </div>
              </div>
            </div>

            {/* Owner Reviews */}
            <div className="card p-6">
              <h3 className="font-bold text-navy-900 mb-4">Owner Reputation & Reviews</h3>
              {itemReviews.length === 0 ? (
                <p className="text-sm text-navy-500">No reviews yet for this owner.</p>
              ) : (
                <div className="space-y-3">
                  {itemReviews.map((r) => (
                    <div key={r.id} className="p-4 rounded-xl bg-navy-50/60">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm text-navy-900">{r.reviewer_name}</span>
                        <span className="flex items-center gap-1 text-amber-500 text-xs font-bold">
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

          {/* Right: Borrowing Form / Owner Controls */}
          <div className="lg:col-span-5">
            <div className="card-elevated p-6 sticky top-24">
              <div className="flex items-baseline justify-between pb-4 border-b border-navy-100 mb-5">
                <div>
                  <p className="text-xs text-navy-500 font-semibold uppercase">Rental Fee</p>
                  <p className="text-3xl font-black text-navy-900">{formatCurrency(item.rental_amount)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-navy-500 font-semibold uppercase">Refundable Deposit</p>
                  <p className="text-xl font-bold text-electric-600">{formatCurrency(item.deposit)}</p>
                </div>
              </div>

              {isOwner ? (
                <div className="space-y-3">
                  <p className="text-sm text-navy-600 mb-2">You own this listing. Manage availability or update details:</p>
                  <Link to={`/equipment/${item.id}/edit`} className="btn-primary w-full">
                    <Edit className="w-4 h-4" /> Edit Listing
                  </Link>
                  <button onClick={handleToggleActive} className="btn-secondary w-full">
                    {item.status === 'unavailable' ? 'Mark Available' : 'Deactivate Listing'}
                  </button>
                  <button onClick={handleDelete} className="btn-danger w-full">
                    <Trash2 className="w-4 h-4" /> Delete Listing
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBorrow} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-navy-700 mb-1">Borrowing Period</label>
                      <select
                        value={period}
                        onChange={(e) => setPeriod(e.target.value)}
                        className="select-field text-sm py-2.5"
                      >
                        <option value="7 days">7 days</option>
                        <option value="14 days">14 days</option>
                        <option value="21 days">21 days</option>
                        <option value="30 days">30 days</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy-700 mb-1">Quantity</label>
                      <input
                        type="number"
                        min={1}
                        max={Math.max(1, item.available_quantity)}
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="input-field text-sm py-2.5"
                      />
                    </div>
                  </div>

                  {/* Delivery Option: Campus Pickup vs Pan-India India Post */}
                  <div>
                    <label className="block text-xs font-semibold text-navy-700 mb-1.5">Handover / Delivery Option</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('pickup')}
                        className={`p-2.5 rounded-xl border-2 text-left transition-all ${
                          deliveryMethod === 'pickup'
                            ? 'border-electric-500 bg-electric-500/5'
                            : 'border-navy-100 hover:border-navy-200'
                        }`}
                      >
                        <p className="text-xs font-bold text-navy-900">Campus Pickup</p>
                        <p className="text-[11px] text-emerald-600 font-semibold">Free • Same/Next Day</p>
                      </button>

                      <button
                        type="button"
                        disabled={!item.pan_india_delivery}
                        onClick={() => setDeliveryMethod('india_post')}
                        className={`p-2.5 rounded-xl border-2 text-left transition-all disabled:opacity-40 ${
                          deliveryMethod === 'india_post'
                            ? 'border-electric-500 bg-electric-500/5'
                            : 'border-navy-100 hover:border-navy-200'
                        }`}
                      >
                        <p className="text-xs font-bold text-navy-900 flex items-center gap-1">
                          <Truck className="w-3.5 h-3.5 text-cyan-600" /> Pan-India Post
                        </p>
                        <p className="text-[11px] text-navy-500">Minimal India Post fee</p>
                      </button>
                    </div>
                  </div>

                  {deliveryMethod === 'india_post' && (
                    <div className="p-3.5 rounded-xl bg-cyan-50/70 border border-cyan-200 space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-navy-800 mb-1">
                          Your Delivery Pincode * (Origin: {item.institution} — {item.pincode || '466114'})
                        </label>
                        <input
                          type="text"
                          maxLength={6}
                          value={pincode}
                          onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                          placeholder="Enter 6-digit pincode (e.g., 462001, 600001)"
                          className="input-field text-sm py-2 bg-white"
                        />
                      </div>

                      {deliveryEstimate && (
                        deliveryEstimate.valid ? (
                          <div className="text-xs bg-white rounded-lg p-3 border border-cyan-100 space-y-1">
                            <div className="flex justify-between font-bold text-navy-900">
                              <span>{deliveryEstimate.tier}</span>
                              <span className="text-electric-600">₹{deliveryEstimate.fee}</span>
                            </div>
                            <p className="text-navy-600">
                              Estimated Delivery: <strong>{deliveryEstimate.estimatedDays}</strong>
                            </p>
                            <p className="text-[11px] text-navy-500">
                              Destination: {deliveryEstimate.destZone}
                            </p>
                          </div>
                        ) : (
                          <p className="text-xs text-red-600 font-medium">{deliveryEstimate.error}</p>
                        )
                      )}

                      <div>
                        <label className="block text-xs font-semibold text-navy-800 mb-1">Full Delivery Address *</label>
                        <input
                          type="text"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="Hostel / Dept / House No, Street, City"
                          className="input-field text-sm py-2 bg-white"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-navy-700 mb-1">
                      Reason / Project Description *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Describe what you are building and how you will care for this hardware..."
                      className="textarea-field text-sm"
                    />
                  </div>

                  {/* Cost Breakdown */}
                  <div className="p-3.5 rounded-xl bg-navy-900 text-white text-xs space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-navy-200">Rental ({quantity}x)</span>
                      <span>{formatCurrency(rentalTotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-navy-200">Refundable Deposit</span>
                      <span>{formatCurrency(depositTotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-navy-200">India Post Delivery</span>
                      <span>{deliveryMethod === 'india_post' ? (deliveryFee ? `₹${deliveryFee}` : 'Enter pincode') : '₹0 (Pickup)'}</span>
                    </div>
                    <div className="border-t border-white/15 pt-1.5 flex justify-between font-bold text-sm text-cyan-300">
                      <span>Total Payable</span>
                      <span>₹{(rentalTotal + depositTotal + deliveryFee).toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Transparent Borrowing Agreement */}
                  <div className="p-3.5 rounded-xl bg-navy-50 border border-navy-100 text-xs text-navy-700 space-y-2">
                    <p className="font-bold text-navy-900 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                      Borrowing & Deposit Policy
                    </p>
                    <p>
                      • Refundable deposit of <strong>{formatCurrency(depositTotal)}</strong> is returned in full upon safe return.
                    </p>
                    <label className="flex items-start gap-2 pt-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 rounded border-navy-300"
                      />
                      <span className="font-medium text-navy-900">
                        I agree to the borrowing terms, return timeline, and India Post shipping/damage policy.
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={item.available_quantity <= 0 || item.status === 'unavailable'}
                    className="btn-primary w-full disabled:opacity-50"
                  >
                    {item.available_quantity <= 0 ? 'Currently Unavailable' : 'Submit Borrowing Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Modal open={reportOpen} onClose={() => setReportOpen(false)} title="Report Listing">
        <form onSubmit={handleReport} className="space-y-4">
          <p className="text-sm text-navy-600">
            Let platform administrators know if this listing is inaccurate, unsafe, or inappropriate.
          </p>
          <textarea
            required
            rows={3}
            value={reportReason}
            onChange={(e) => setReportReason(e.target.value)}
            placeholder="Describe the issue..."
            className="textarea-field"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setReportOpen(false)} className="btn-secondary btn-sm">Cancel</button>
            <button type="submit" className="btn-danger btn-sm">Submit Report</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
