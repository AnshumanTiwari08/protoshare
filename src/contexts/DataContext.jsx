import { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isDemoMode } from '../lib/supabase';
import {
  demoInstitutions,
  demoGroups,
  demoEquipment,
  demoBorrowingRequests,
  demoPartnerships,
  demoPartnershipApplications,
  demoWorkshops,
  demoReviews,
  demoNotifications,
} from '../data/demoData';

const DataContext = createContext(null);

const STORAGE_KEY = 'protoshare_demo_store_v3';

const initialDemoStore = {
  institutions: demoInstitutions,
  groups: demoGroups,
  equipment: demoEquipment,
  borrowingRequests: demoBorrowingRequests,
  partnerships: demoPartnerships,
  partnershipApplications: demoPartnershipApplications,
  workshops: demoWorkshops,
  reviews: demoReviews,
  notifications: demoNotifications,
  workshopRegistrations: [], // { workshop_id, user_id, user_name, attended }
  messages: [
    {
      id: 'msg-1',
      context_id: 'borrow-1',
      sender_id: 'user-2',
      sender_name: 'Priya Sharma',
      recipient_id: 'user-3',
      content: 'Hi Rahul, I can pick up the 2 Arduino kits tomorrow at 4 PM from Block V.',
      created_at: '2026-11-15T09:30:00Z',
    },
    {
      id: 'msg-2',
      context_id: 'borrow-1',
      sender_id: 'user-3',
      sender_name: 'Rahul Verma',
      recipient_id: 'user-2',
      content: 'Sounds great Priya! Please bring your student ID for the handover checklist.',
      created_at: '2026-11-15T10:15:00Z',
    },
  ],
  reports: [
    {
      id: 'report-1',
      reporter_id: 'user-1',
      reporter_name: 'Arjun Patel',
      target_type: 'equipment',
      target_id: 'equip-7',
      target_name: 'Digital Multimeter (Fluke 101)',
      reason: 'Minor probe wear noted during last check — needs calibration verification.',
      status: 'open',
      created_at: '2026-11-22T14:00:00Z',
    },
  ],
};

export function DataProvider({ children }) {
  const [store, setStore] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialDemoStore;
    } catch {
      return initialDemoStore;
    }
  });

  useEffect(() => {
    if (isDemoMode) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      } catch {
        // ignore storage quota errors
      }
    }
  }, [store]);

  // Hydrate from Supabase when VITE_DEMO_MODE=false
  useEffect(() => {
    if (isDemoMode || !supabase) return;
    let cancelled = false;
    async function loadFromSupabase() {
      try {
        const [inst, grp, eq, br, part, apps, ws, rev, notif, rep] = await Promise.all([
          supabase.from('institutions').select('*'),
          supabase.from('student_groups').select('*'),
          supabase.from('equipment').select('*').order('created_at', { ascending: false }),
          supabase.from('borrowing_requests').select('*').order('created_at', { ascending: false }),
          supabase.from('campus_partnerships').select('*').order('created_at', { ascending: false }),
          supabase.from('partnership_applications').select('*').order('created_at', { ascending: false }),
          supabase.from('workshops').select('*').order('created_at', { ascending: false }),
          supabase.from('reviews').select('*').order('created_at', { ascending: false }),
          supabase.from('notifications').select('*').order('created_at', { ascending: false }),
          supabase.from('reports').select('*').order('created_at', { ascending: false }),
        ]);
        if (cancelled) return;
        setStore((prev) => ({
          ...prev,
          institutions: inst.data?.length ? inst.data : prev.institutions,
          groups: grp.data?.length ? grp.data : prev.groups,
          equipment: eq.data?.length ? eq.data : prev.equipment,
          borrowingRequests: br.data || prev.borrowingRequests,
          partnerships: part.data?.length ? part.data : prev.partnerships,
          partnershipApplications: apps.data || prev.partnershipApplications,
          workshops: ws.data?.length ? ws.data : prev.workshops,
          reviews: rev.data || prev.reviews,
          notifications: notif.data || prev.notifications,
          reports: rep.data || prev.reports,
        }));
      } catch {
        // Fallback to initial store if Supabase tables aren't seeded yet
      }
    }
    loadFromSupabase();
    return () => {
      cancelled = true;
    };
  }, []);

  function resetDemoData() {
    setStore(initialDemoStore);
    localStorage.removeItem(STORAGE_KEY);
  }

  function addNotification({ user_id, title, message, type = 'info', link = '/dashboard' }) {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      user_id,
      title,
      message,
      type,
      read: false,
      link,
      created_at: new Date().toISOString(),
    };
    setStore((prev) => ({
      ...prev,
      notifications: [newNotif, ...prev.notifications],
    }));
  }

  function markNotificationRead(id) {
    setStore((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }

  function markAllNotificationsRead(userId) {
    setStore((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.user_id === userId ? { ...n, read: true } : n)),
    }));
  }

  // ───── EQUIPMENT CRUD ─────
  function createEquipment(data, user) {
    const item = {
      ...data,
      id: `equip-${Date.now()}`,
      owner_id: user.id,
      owner_name: data.owner_name || user.full_name,
      institution: data.institution || user.college,
      available_quantity: Number(data.quantity) || 1,
      quantity: Number(data.quantity) || 1,
      rental_amount: Number(data.rental_amount) || 0,
      deposit: Number(data.deposit) || 0,
      status: 'available',
      created_at: new Date().toISOString(),
    };
    setStore((prev) => ({ ...prev, equipment: [item, ...prev.equipment] }));
    return item;
  }

  function updateEquipment(id, updates) {
    setStore((prev) => ({
      ...prev,
      equipment: prev.equipment.map((e) => (e.id === id ? { ...e, ...updates } : e)),
    }));
  }

  function deleteEquipment(id) {
    setStore((prev) => ({
      ...prev,
      equipment: prev.equipment.filter((e) => e.id !== id),
    }));
  }

  // ───── BORROWING WORKFLOW ─────
  function createBorrowRequest({
    equipment_id,
    borrower,
    borrowing_period,
    reason,
    quantity = 1,
    delivery_method = 'pickup',
    delivery_pincode = '',
    delivery_address = '',
    delivery_fee = 0,
    estimated_delivery_days = null,
  }) {
    const eq = store.equipment.find((e) => e.id === equipment_id);
    if (!eq) throw new Error('Equipment not found');
    const qty = Number(quantity) || 1;
    if (qty > eq.available_quantity) {
      throw new Error(`Only ${eq.available_quantity} unit(s) available right now.`);
    }

    const req = {
      id: `borrow-${Date.now()}`,
      equipment_id,
      borrower_id: borrower.id,
      borrower_name: borrower.full_name,
      owner_id: eq.owner_id,
      status: 'pending',
      borrowing_period,
      reason,
      quantity: qty,
      delivery_method,
      delivery_pincode,
      delivery_address,
      delivery_fee: Number(delivery_fee) || 0,
      estimated_delivery_days,
      start_date: null,
      end_date: null,
      created_at: new Date().toISOString(),
    };

    setStore((prev) => ({
      ...prev,
      borrowingRequests: [req, ...prev.borrowingRequests],
    }));

    addNotification({
      user_id: eq.owner_id,
      title: 'New Borrowing Request',
      message: `${borrower.full_name} requested ${qty}x ${eq.name} (${delivery_method === 'india_post' ? `India Post to ${delivery_pincode}` : 'Campus Pickup'}).`,
      type: 'borrow_request',
      link: '/borrowing',
    });

    return req;
  }

  function updateBorrowStatus(requestId, newStatus, extra = {}) {
    const req = store.borrowingRequests.find((r) => r.id === requestId);
    if (!req) return;
    const eq = store.equipment.find((e) => e.id === req.equipment_id);

    setStore((prev) => {
      const updatedRequests = prev.borrowingRequests.map((r) => {
        if (r.id !== requestId) return r;
        const now = new Date();
        const end = new Date(now);
        end.setDate(end.getDate() + 14);
        return {
          ...r,
          status: newStatus,
          ...extra,
          start_date: newStatus === 'active' ? now.toISOString() : r.start_date,
          end_date: newStatus === 'active' ? end.toISOString() : r.end_date,
        };
      });

      let updatedEquipment = prev.equipment;
      if (eq) {
        if (newStatus === 'approved' && req.status === 'pending') {
          updatedEquipment = prev.equipment.map((e) => {
            if (e.id !== eq.id) return e;
            const avail = Math.max(0, e.available_quantity - req.quantity);
            return { ...e, available_quantity: avail, status: avail === 0 ? 'reserved' : 'available' };
          });
        } else if ((newStatus === 'returned' || newStatus === 'cancelled' || newStatus === 'rejected') && (req.status === 'approved' || req.status === 'active')) {
          updatedEquipment = prev.equipment.map((e) => {
            if (e.id !== eq.id) return e;
            const avail = Math.min(e.quantity, e.available_quantity + req.quantity);
            return { ...e, available_quantity: avail, status: avail > 0 ? 'available' : 'unavailable' };
          });
        }
      }

      return { ...prev, borrowingRequests: updatedRequests, equipment: updatedEquipment };
    });

    if (eq) {
      addNotification({
        user_id: req.borrower_id,
        title: `Request ${newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}`,
        message: `Your borrowing request for ${eq.name} is now ${newStatus}.`,
        type: 'borrow_status',
        link: '/borrowing',
      });
    }
  }

  // ───── INSTITUTIONS & GROUPS ─────
  function createInstitution(data, user) {
    const inst = {
      ...data,
      id: `inst-${Date.now()}`,
      facilities: typeof data.facilities === 'string'
        ? data.facilities.split(',').map((s) => s.trim()).filter(Boolean)
        : (data.facilities || []),
      created_by: user.id,
      verified: false,
    };
    setStore((prev) => ({ ...prev, institutions: [inst, ...prev.institutions] }));
    return inst;
  }

  function verifyInstitution(id, verified = true) {
    setStore((prev) => ({
      ...prev,
      institutions: prev.institutions.map((i) => (i.id === id ? { ...i, verified } : i)),
    }));
  }

  function createGroup(data, user) {
    const group = {
      ...data,
      id: `group-${Date.now()}`,
      expertise: typeof data.expertise === 'string'
        ? data.expertise.split(',').map((s) => s.trim()).filter(Boolean)
        : (data.expertise || []),
      workshop_topics: typeof data.workshop_topics === 'string'
        ? data.workshop_topics.split(',').map((s) => s.trim()).filter(Boolean)
        : (data.workshop_topics || []),
      member_count: Number(data.member_count) || 1,
      equipment_count: Number(data.equipment_count) || 0,
      previous_workshops: Number(data.previous_workshops) || 0,
      verified: false,
      admin_id: user.id,
      created_at: new Date().toISOString(),
    };
    setStore((prev) => ({ ...prev, groups: [group, ...prev.groups] }));
    return group;
  }

  function verifyGroup(id, verified = true) {
    setStore((prev) => ({
      ...prev,
      groups: prev.groups.map((g) => (g.id === id ? { ...g, verified } : g)),
    }));
  }

  // ───── CAMPUS PARTNERSHIPS & APPLICATIONS ─────
  function createPartnership(data, user) {
    const partnership = {
      ...data,
      id: `partner-${Date.now()}`,
      quantity: Number(data.quantity) || 1,
      expected_participants: Number(data.expected_participants) || 20,
      budget: Number(data.budget) || 0,
      status: 'pending',
      created_by: user.id,
      created_at: new Date().toISOString(),
    };
    setStore((prev) => ({ ...prev, partnerships: [partnership, ...prev.partnerships] }));
    return partnership;
  }

  function applyToPartnership(partnershipId, data, user) {
    const partnership = store.partnerships.find((p) => p.id === partnershipId);
    const app = {
      id: `app-${Date.now()}`,
      partnership_id: partnershipId,
      group_id: data.group_id || null,
      group_name: data.group_name,
      applicant_id: user.id,
      status: 'pending',
      offered_equipment: data.offered_equipment,
      offered_quantity: Number(data.offered_quantity) || 1,
      workshop_proposal: data.workshop_proposal,
      proposed_fee: Number(data.proposed_fee) || 0,
      created_at: new Date().toISOString(),
    };
    setStore((prev) => ({
      ...prev,
      partnershipApplications: [app, ...prev.partnershipApplications],
    }));

    if (partnership?.created_by) {
      addNotification({
        user_id: partnership.created_by,
        title: 'New Partnership Application',
        message: `${data.group_name} applied to "${partnership.title}" offering ${data.offered_quantity}x ${data.offered_equipment}.`,
        type: 'partnership',
        link: '/campus/partnerships',
      });
    }
    return app;
  }

  function reviewPartnershipApplication(applicationId, status) {
    const app = store.partnershipApplications.find((a) => a.id === applicationId);
    if (!app) return;
    const partnership = store.partnerships.find((p) => p.id === app.partnership_id);

    let createdWorkshop = null;
    setStore((prev) => {
      const updatedApps = prev.partnershipApplications.map((a) => {
        if (a.id === applicationId) return { ...a, status };
        if (status === 'approved' && a.partnership_id === app.partnership_id && a.id !== applicationId) {
          return { ...a, status: 'rejected' };
        }
        return a;
      });

      const updatedPartnerships = prev.partnerships.map((p) =>
        p.id === app.partnership_id && status === 'approved' ? { ...p, status: 'approved' } : p
      );

      let updatedWorkshops = prev.workshops;
      if (status === 'approved' && partnership) {
        createdWorkshop = {
          id: `workshop-${Date.now()}`,
          title: partnership.title,
          institution_id: partnership.institution_id,
          institution_name: partnership.institution_name,
          group_id: app.group_id,
          group_name: app.group_name,
          partnership_id: partnership.id,
          date: partnership.preferred_date || '2026-12-20',
          venue: partnership.venue || `${partnership.institution_name} Main Hall`,
          duration: partnership.duration || '1 day',
          status: 'scheduled',
          agreed_fee: app.proposed_fee,
          equipment_checklist: [
            { item: app.offered_equipment, quantity: app.offered_quantity, ready: true },
            { item: 'Projector & Audio Setup', quantity: 1, ready: false },
          ],
          schedule: [
            { time: '10:00 AM', activity: `Opening & ${partnership.topic} Overview` },
            { time: '11:30 AM', activity: 'Hands-on Hardware Session' },
            { time: '02:00 PM', activity: 'Mini-Project Build & Demo' },
          ],
          participants_registered: 0,
          max_participants: partnership.expected_participants || 40,
          created_at: new Date().toISOString(),
        };
        updatedWorkshops = [createdWorkshop, ...prev.workshops];
      }

      return {
        ...prev,
        partnershipApplications: updatedApps,
        partnerships: updatedPartnerships,
        workshops: updatedWorkshops,
      };
    });

    if (app.applicant_id) {
      addNotification({
        user_id: app.applicant_id,
        title: `Partnership ${status === 'approved' ? 'Approved!' : 'Updated'}`,
        message:
          status === 'approved'
            ? `Your proposal for "${partnership?.title}" was accepted! A workshop has been scheduled.`
            : `Your proposal for "${partnership?.title}" was ${status}.`,
        type: 'partnership_approved',
        link: createdWorkshop ? `/workshops/${createdWorkshop.id}` : '/campus/partnerships',
      });
    }
    return createdWorkshop;
  }

  // ───── WORKSHOPS ─────
  function updateWorkshop(id, updates) {
    setStore((prev) => ({
      ...prev,
      workshops: prev.workshops.map((w) => (w.id === id ? { ...w, ...updates } : w)),
    }));
  }

  function registerForWorkshop(workshopId, user) {
    const already = store.workshopRegistrations.some(
      (r) => r.workshop_id === workshopId && r.user_id === user.id
    );
    if (already) return;
    setStore((prev) => ({
      ...prev,
      workshopRegistrations: [
        ...prev.workshopRegistrations,
        { workshop_id: workshopId, user_id: user.id, user_name: user.full_name, attended: false },
      ],
      workshops: prev.workshops.map((w) =>
        w.id === workshopId ? { ...w, participants_registered: (w.participants_registered || 0) + 1 } : w
      ),
    }));
  }

  function toggleAttendance(workshopId, userId) {
    setStore((prev) => ({
      ...prev,
      workshopRegistrations: prev.workshopRegistrations.map((r) =>
        r.workshop_id === workshopId && r.user_id === userId ? { ...r, attended: !r.attended } : r
      ),
    }));
  }

  // ───── REVIEWS, MESSAGES, REPORTS ─────
  function addReview({ reviewer, reviewee_id, reviewee_name, type, rating, comment }) {
    const rev = {
      id: `review-${Date.now()}`,
      reviewer_id: reviewer.id,
      reviewer_name: reviewer.full_name,
      reviewee_id,
      reviewee_name,
      type,
      rating: Number(rating),
      comment,
      created_at: new Date().toISOString(),
    };
    setStore((prev) => ({ ...prev, reviews: [rev, ...prev.reviews] }));
    return rev;
  }

  function sendMessage({ sender, recipient_id, context_id, content }) {
    const msg = {
      id: `msg-${Date.now()}`,
      context_id: context_id || 'general',
      sender_id: sender.id,
      sender_name: sender.full_name,
      recipient_id,
      content,
      created_at: new Date().toISOString(),
    };
    setStore((prev) => ({ ...prev, messages: [...prev.messages, msg] }));
    return msg;
  }

  function createReport({ reporter, target_type, target_id, target_name, reason }) {
    const rep = {
      id: `report-${Date.now()}`,
      reporter_id: reporter.id,
      reporter_name: reporter.full_name,
      target_type,
      target_id,
      target_name,
      reason,
      status: 'open',
      created_at: new Date().toISOString(),
    };
    setStore((prev) => ({ ...prev, reports: [rep, ...prev.reports] }));
    return rep;
  }

  function resolveReport(reportId, status) {
    setStore((prev) => ({
      ...prev,
      reports: prev.reports.map((r) => (r.id === reportId ? { ...r, status } : r)),
    }));
  }

  return (
    <DataContext.Provider
      value={{
        ...store,
        resetDemoData,
        addNotification,
        markNotificationRead,
        markAllNotificationsRead,
        createEquipment,
        updateEquipment,
        deleteEquipment,
        createBorrowRequest,
        updateBorrowStatus,
        createInstitution,
        verifyInstitution,
        createGroup,
        verifyGroup,
        createPartnership,
        applyToPartnership,
        reviewPartnershipApplication,
        updateWorkshop,
        registerForWorkshop,
        toggleAttendance,
        addReview,
        sendMessage,
        createReport,
        resolveReport,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}
