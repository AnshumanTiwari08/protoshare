export const CATEGORIES = [
  { id: 'arduino', name: 'Arduino & Microcontrollers', icon: 'Cpu' },
  { id: 'raspberry-pi', name: 'Raspberry Pi & Dev Boards', icon: 'CircuitBoard' },
  { id: 'sensors', name: 'Sensors', icon: 'Gauge' },
  { id: 'robotics', name: 'Robotics Kits', icon: 'Bot' },
  { id: 'motors', name: 'Motors & Motor Drivers', icon: 'Cog' },
  { id: 'communication', name: 'Communication Modules', icon: 'Radio' },
  { id: 'electronics', name: 'Electronics Components', icon: 'Zap' },
  { id: 'iot', name: 'IoT Equipment', icon: 'Wifi' },
  { id: 'testing', name: 'Testing Instruments', icon: 'Activity' },
  { id: 'other', name: 'Other Technical Equipment', icon: 'Package' },
];

export const CONDITIONS = ['New', 'Like New', 'Good', 'Fair', 'Used'];

export const BORROWING_STATUSES = [
  'pending', 'approved', 'rejected', 'active', 'returned', 'cancelled',
];

export const PARTNERSHIP_MODELS = [
  { id: 'normal', name: 'Normal Rental', description: 'Institution pays the normal equipment rental amount. No workshop obligation.' },
  { id: 'workshop-exchange', name: 'Workshop Exchange', description: 'Equipment at discounted price. Student group conducts an agreed educational workshop.' },
  { id: 'community', name: 'Community Learning Partnership', description: 'Free or low-cost educational session. Institution provides venue and coordinates participation.' },
  { id: 'win-refund', name: 'Win-to-Refund Challenge + Workshop', description: 'Conduct 1 workshop in school premises. Full fees are 100% refundable if you win; if you lose, pay the standard amount as usual.' },
];

export const WORKSHOP_STATUSES = [
  'proposed', 'approved', 'scheduled', 'ongoing', 'completed', 'cancelled',
];

export const USER_ROLES = [
  { id: 'student', name: 'Student' },
  { id: 'faculty', name: 'College Faculty' },
  { id: 'group_admin', name: 'Student Group / Club Admin' },
  { id: 'institution', name: 'College / School Representative' },
  { id: 'admin', name: 'Platform Administrator' },
];

export const FACULTY_DESIGNATIONS = [
  'Assistant Professor',
  'Associate Professor',
  'Professor',
  'Head of Department (HOD)',
  'Lab Coordinator / Instructor',
  'Dean / Principal',
];

export const INSTITUTION_TYPES = [
  'Engineering College',
  'University',
  'Polytechnic',
  'School',
  'Community Center',
  'Maker Space',
  'Research Lab',
];

export const DEPARTMENTS = [
  'Computer Science',
  'Electronics & Communication',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Information Technology',
  'Robotics',
  'Artificial Intelligence',
  'Biotechnology',
  'Civil Engineering',
  'Other',
];

export const YEARS_OF_STUDY = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Graduate', 'Faculty'];

export function getStatusColor(status) {
  const colors = {
    pending: 'badge-warning',
    approved: 'badge-success',
    rejected: 'badge-danger',
    active: 'badge-primary',
    returned: 'badge-info',
    cancelled: 'badge-danger',
    proposed: 'badge-warning',
    scheduled: 'badge-primary',
    ongoing: 'badge-info',
    completed: 'badge-success',
    available: 'badge-success',
    unavailable: 'badge-danger',
    reserved: 'badge-warning',
  };
  return colors[status] || 'badge-primary';
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

export function formatCurrency(amount) {
  if (!amount || amount === 0) return 'Free';
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function timeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return formatDate(date);
}
