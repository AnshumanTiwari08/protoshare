import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Handshake, PlusCircle, CheckCircle2, XCircle, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { PARTNERSHIP_MODELS, formatCurrency, getStatusColor } from '../lib/constants';
import Modal from '../components/ui/Modal';

export default function PartnershipsPage() {
  const { user } = useAuth();
  const {
    partnerships,
    partnershipApplications,
    groups,
    applyToPartnership,
    reviewPartnershipApplication,
  } = useData();
  const navigate = useNavigate();

  const [applyTarget, setApplyTarget] = useState(null);
  const [groupName, setGroupName] = useState('');
  const [offeredEquipment, setOfferedEquipment] = useState('');
  const [offeredQty, setOfferedQty] = useState(10);
  const [proposal, setProposal] = useState('');
  const [proposedFee, setProposedFee] = useState(2500);

  function openApplyModal(partnership) {
    if (!user) {
      toast.error('Please sign in to apply for a partnership.');
      navigate('/login');
      return;
    }
    const myGroup = groups.find((g) => g.admin_id === user.id);
    setGroupName(myGroup?.name || user.full_name);
    setOfferedEquipment(partnership.required_equipment);
    setOfferedQty(partnership.quantity);
    setProposedFee(Math.round((partnership.budget || 3000) * 0.6));
    setApplyTarget(partnership);
  }

  function handleApplySubmit(e) {
    e.preventDefault();
    const myGroup = groups.find((g) => g.admin_id === user.id);
    applyToPartnership(
      applyTarget.id,
      {
        group_id: myGroup?.id || null,
        group_name: groupName,
        offered_equipment: offeredEquipment,
        offered_quantity: offeredQty,
        workshop_proposal: proposal,
        proposed_fee: proposedFee,
      },
      user
    );
    toast.success('Partnership proposal submitted! The institution will review your terms.');
    setApplyTarget(null);
    setProposal('');
  }

  function handleReview(appId, status) {
    const workshop = reviewPartnershipApplication(appId, status);
    if (status === 'approved') {
      toast.success('Partnership accepted! Workshop has been created and scheduled.');
      if (workshop) navigate(`/workshops/${workshop.id}`);
    } else {
      toast.success('Application declined.');
    }
  }

  return (
    <div className="min-h-screen bg-navy-50/40 pb-16">
      <div className="page-header">
        <div className="container-custom flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="badge bg-cyan-500/20 text-cyan-300 mb-2">Campus Partnership Program</span>
            <h1 className="text-3xl sm:text-4xl font-black">Equipment & Workshop Partnerships</h1>
            <p className="text-navy-200 text-sm mt-1 max-w-2xl">
              Connecting schools and colleges that need hardware with student clubs offering kits and hands-on workshops under mutually agreed terms.
            </p>
          </div>
          <Link to="/campus/partnerships/new" className="btn-cyan shrink-0">
            <PlusCircle className="w-4 h-4" /> Post Partnership Request
          </Link>
        </div>
      </div>

      <div className="container-custom mt-8 space-y-10">
        {/* 4 Partnership Models */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PARTNERSHIP_MODELS.map((m) => (
            <div key={m.id} className="card p-5">
              <div className="flex items-center gap-2 mb-2 text-electric-600 font-bold text-sm">
                <Handshake className="w-4 h-4 shrink-0" /> {m.name}
              </div>
              <p className="text-xs text-navy-600 leading-relaxed">{m.description}</p>
            </div>
          ))}
        </div>

        {/* Partnership Requests List */}
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-navy-900">Active Partnership Requests</h2>
          {partnerships.map((p) => {
            const apps = partnershipApplications.filter((a) => a.partnership_id === p.id);
            const isCreator = user && (p.created_by === user.id || user.role === 'admin' || user.role === 'institution');

            return (
              <div key={p.id} className="card p-6 space-y-5">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="badge-info capitalize">{p.model.replace('-', ' ')}</span>
                      <span className={`${getStatusColor(p.status)} capitalize`}>{p.status}</span>
                      <span className="text-xs text-navy-500">Budget: {formatCurrency(p.budget)}</span>
                    </div>
                    <h3 className="text-xl font-bold text-navy-900">{p.title}</h3>
                    <p className="text-sm font-medium text-navy-700">
                      {p.institution_name} • Topic: {p.topic}
                    </p>
                    <p className="text-sm text-navy-600">
                      Requires <strong>{p.quantity}x {p.required_equipment}</strong> for{' '}
                      <strong>{p.expected_participants}</strong> participants on{' '}
                      <strong>{p.preferred_date}</strong> ({p.duration}) at {p.venue}.
                    </p>
                    {p.model === 'win-refund' && (
                      <div className="text-xs bg-emerald-50 border border-emerald-200 text-emerald-900 p-3 rounded-xl mt-2 font-medium">
                        <strong>Win-to-Refund + 1 Workshop Policy:</strong>{' '}
                        {p.win_refund_policy ||
                          'Full fees are 100% refundable if you win; conduct 1 workshop in school premises. If you lose, standard fees apply as usual.'}
                      </div>
                    )}
                    {p.additional_requirements && (
                      <p className="text-xs text-navy-500 bg-navy-50 p-3 rounded-xl mt-2">
                        Notes: {p.additional_requirements}
                      </p>
                    )}
                  </div>

                  {p.status === 'pending' && (
                    <button
                      onClick={() => openApplyModal(p)}
                      className="btn-primary btn-sm shrink-0"
                    >
                      Apply with Kits & Workshop
                    </button>
                  )}
                </div>

                {/* Applications */}
                <div className="border-t border-navy-100 pt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy-500 mb-3">
                    Proposals & Applications ({apps.length})
                  </h4>
                  {apps.length === 0 ? (
                    <p className="text-xs text-navy-500">No club proposals yet. Technical clubs can apply above.</p>
                  ) : (
                    <div className="space-y-3">
                      {apps.map((app) => (
                        <div
                          key={app.id}
                          className="p-4 rounded-xl bg-navy-50/70 border border-navy-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-navy-900">{app.group_name}</span>
                              <span className={`${getStatusColor(app.status)} capitalize`}>{app.status}</span>
                              <span className="text-xs font-semibold text-electric-600">
                                Agreed Fee: {formatCurrency(app.proposed_fee)}
                              </span>
                            </div>
                            <p className="text-xs text-navy-700">
                              Offering: <strong>{app.offered_quantity}x {app.offered_equipment}</strong>
                            </p>
                            <p className="text-xs text-navy-600">{app.workshop_proposal}</p>
                          </div>

                          {isCreator && app.status === 'pending' && (
                            <div className="flex gap-2 shrink-0">
                              <button
                                onClick={() => handleReview(app.id, 'approved')}
                                className="btn-primary btn-sm"
                              >
                                <CheckCircle2 className="w-4 h-4" /> Accept Terms
                              </button>
                              <button
                                onClick={() => handleReview(app.id, 'rejected')}
                                className="btn-secondary btn-sm text-red-600"
                              >
                                <XCircle className="w-4 h-4" /> Decline
                              </button>
                            </div>
                          )}

                          {app.status === 'approved' && (
                            <Link to="/workshops" className="btn-cyan btn-sm shrink-0">
                              <Calendar className="w-4 h-4" /> Manage Workshop
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Apply Modal */}
      <Modal
        open={Boolean(applyTarget)}
        onClose={() => setApplyTarget(null)}
        title={`Apply to: ${applyTarget?.title || ''}`}
      >
        <form onSubmit={handleApplySubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-navy-700 mb-1">Club / Group / Owner Name *</label>
            <input
              required
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              className="input-field"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-navy-700 mb-1">Offered Equipment *</label>
              <input
                required
                type="text"
                value={offeredEquipment}
                onChange={(e) => setOfferedEquipment(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-700 mb-1">Quantity *</label>
              <input
                required
                type="number"
                min={1}
                value={offeredQty}
                onChange={(e) => setOfferedQty(e.target.value)}
                className="input-field"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy-700 mb-1">
              Proposed Nominal Partnership Fee (₹) *
            </label>
            <input
              required
              type="number"
              min={0}
              value={proposedFee}
              onChange={(e) => setProposedFee(e.target.value)}
              className="input-field"
            />
            <p className="text-[11px] text-navy-500 mt-1">
              Note: Fees are never waived automatically; both parties must mutually agree on the terms.
            </p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy-700 mb-1">Workshop Proposal & Responsibilities *</label>
            <textarea
              required
              rows={3}
              value={proposal}
              onChange={(e) => setProposal(e.target.value)}
              placeholder="Outline curriculum, mentor count, and equipment handover/return plan..."
              className="textarea-field"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setApplyTarget(null)} className="btn-secondary btn-sm">Cancel</button>
            <button type="submit" className="btn-primary btn-sm">Submit Proposal</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
