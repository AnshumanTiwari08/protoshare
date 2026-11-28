import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, UserCheck, Users, Building2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { DEPARTMENTS, YEARS_OF_STUDY, INSTITUTION_TYPES, FACULTY_DESIGNATIONS } from '../../lib/constants';

export default function RegisterPage() {
  const { register } = useAuth();
  const { createGroup, createInstitution } = useData();
  const navigate = useNavigate();

  const [flow, setFlow] = useState('student'); // 'student' | 'faculty' | 'group_admin' | 'institution'
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
    college: 'VIT Bhopal',
    department: DEPARTMENTS[0],
    year: YEARS_OF_STUDY[0],
    designation: FACULTY_DESIGNATIONS[0],
    faculty_id: '',
    bio: '',
    // Group fields
    group_name: '',
    domain: 'Robotics & Automation',
    expertise: '',
    workshop_topics: '',
    // Institution fields
    institution_type: INSTITUTION_TYPES[0],
    location: '',
    facilities: '',
  });

  function updateField(key, val) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirm_password) {
      toast.error('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const createdUser = await register({
        full_name: form.full_name,
        email: form.email,
        password: form.password,
        college: form.college,
        department: form.department,
        year: flow === 'faculty' ? form.designation : flow === 'institution' ? 'Faculty' : form.year,
        role: flow,
        faculty_id: flow === 'faculty' ? form.faculty_id : null,
        bio: form.bio,
      });

      if (flow === 'group_admin' && form.group_name) {
        createGroup(
          {
            name: form.group_name,
            college: form.college,
            description: form.bio || `${form.group_name} at ${form.college}`,
            domain: form.domain,
            expertise: form.expertise,
            workshop_topics: form.workshop_topics,
            contact_person: form.full_name,
            member_count: 1,
          },
          createdUser
        );
      }

      if (flow === 'institution' && form.college) {
        createInstitution(
          {
            name: form.college,
            type: form.institution_type,
            location: form.location || 'India',
            description: form.bio || `${form.college} (${form.institution_type})`,
            facilities: form.facilities,
            partnership_requirements: 'Open to hardware sharing and student workshops.',
          },
          createdUser
        );
      }

      toast.success('Account created! You are now signed in.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  }

  const flowTabs = [
    { id: 'student', label: 'Student', icon: User },
    { id: 'faculty', label: 'College Faculty', icon: UserCheck },
    { id: 'group_admin', label: 'Club / Group', icon: Users },
    { id: 'institution', label: 'School / College', icon: Building2 },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-navy-50/40 py-12 px-4">
      <div className="max-w-2xl mx-auto card-elevated p-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold text-navy-900">Create ProtoShare Account</h1>
          <p className="text-sm text-navy-600 mt-1">
            Sign up as a Student, College Faculty, Technical Club, or Institution
          </p>
        </div>

        {/* Registration Flow Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-7">
          {flowTabs.map((tab) => {
            const Icon = tab.icon;
            const active = flow === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFlow(tab.id)}
                className={`p-3 rounded-xl border-2 text-center transition-all flex flex-col items-center gap-1.5 ${
                  active
                    ? 'border-electric-500 bg-electric-500/5 text-electric-600'
                    : 'border-navy-100 text-navy-600 hover:border-navy-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-semibold">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-navy-800 mb-1">
                {flow === 'faculty' ? 'Faculty Full Name *' : flow === 'institution' ? 'Representative Name *' : 'Full Name *'}
              </label>
              <input
                type="text"
                required
                value={form.full_name}
                onChange={(e) => updateField('full_name', e.target.value)}
                placeholder={flow === 'faculty' ? 'e.g., Prof. Vikram Nair' : 'e.g., Ananya Rao'}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy-800 mb-1">
                {flow === 'faculty' ? 'Official College Email *' : 'Email *'}
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder={flow === 'faculty' ? 'name@vitbhopal.ac.in' : 'you@college.edu'}
                className="input-field"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-navy-800 mb-1">Password *</label>
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                placeholder="Min 6 characters"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy-800 mb-1">Confirm Password *</label>
              <input
                type="password"
                required
                minLength={6}
                value={form.confirm_password}
                onChange={(e) => updateField('confirm_password', e.target.value)}
                placeholder="Re-enter password"
                className="input-field"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-navy-800 mb-1">
                {flow === 'institution' ? 'Institution Name *' : 'College / University *'}
              </label>
              <input
                type="text"
                required
                value={form.college}
                onChange={(e) => updateField('college', e.target.value)}
                placeholder="e.g., VIT Bhopal, NIT Trichy, BITS Pilani"
                className="input-field"
              />
            </div>
            {flow !== 'institution' && (
              <div>
                <label className="block text-sm font-semibold text-navy-800 mb-1">Department</label>
                <select
                  value={form.department}
                  onChange={(e) => updateField('department', e.target.value)}
                  className="select-field"
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {flow === 'student' || flow === 'group_admin' ? (
            <div>
              <label className="block text-sm font-semibold text-navy-800 mb-1">Year of Study</label>
              <select
                value={form.year}
                onChange={(e) => updateField('year', e.target.value)}
                className="select-field"
              >
                {YEARS_OF_STUDY.filter((y) => y !== 'Faculty').map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          ) : null}

          {flow === 'faculty' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-navy-50 border border-navy-100">
              <div>
                <label className="block text-xs font-semibold text-navy-800 mb-1">Designation *</label>
                <select
                  value={form.designation}
                  onChange={(e) => updateField('designation', e.target.value)}
                  className="select-field text-sm"
                >
                  {FACULTY_DESIGNATIONS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-800 mb-1">Faculty / Employee ID *</label>
                <input
                  type="text"
                  required
                  value={form.faculty_id}
                  onChange={(e) => updateField('faculty_id', e.target.value)}
                  placeholder="e.g., VITB-FAC-1042"
                  className="input-field text-sm"
                />
              </div>
            </div>
          )}

          {flow === 'institution' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-navy-800 mb-1">Institution Type</label>
                <select
                  value={form.institution_type}
                  onChange={(e) => updateField('institution_type', e.target.value)}
                  className="select-field"
                >
                  {INSTITUTION_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-navy-800 mb-1">City / Location *</label>
                <input
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  placeholder="e.g., Bhopal, Madhya Pradesh"
                  className="input-field"
                />
              </div>
            </div>
          )}

          {flow === 'group_admin' && (
            <div className="p-4 rounded-xl bg-navy-50 space-y-3 border border-navy-100">
              <p className="text-xs font-bold uppercase tracking-wider text-electric-600">
                Student Group / Club Details
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={form.group_name}
                  onChange={(e) => updateField('group_name', e.target.value)}
                  placeholder="Club Name (e.g., Robotics Society)"
                  className="input-field"
                />
                <input
                  type="text"
                  value={form.domain}
                  onChange={(e) => updateField('domain', e.target.value)}
                  placeholder="Technical Domain"
                  className="input-field"
                />
              </div>
              <input
                type="text"
                value={form.expertise}
                onChange={(e) => updateField('expertise', e.target.value)}
                placeholder="Expertise (comma-separated: Arduino, ROS, PCB Design)"
                className="input-field"
              />
            </div>
          )}

          {flow === 'institution' && (
            <div>
              <label className="block text-sm font-semibold text-navy-800 mb-1">
                Available Facilities (comma-separated)
              </label>
              <input
                type="text"
                value={form.facilities}
                onChange={(e) => updateField('facilities', e.target.value)}
                placeholder="e.g., Computer Lab, Seminar Hall, Auditorium"
                className="input-field"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-navy-800 mb-1">Short Bio / Description</label>
            <textarea
              rows={2}
              value={form.bio}
              onChange={(e) => updateField('bio', e.target.value)}
              placeholder="Tell the community about your interests or lab..."
              className="textarea-field"
            />
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? 'Creating Account...' : 'Complete Sign Up'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-sm text-navy-600 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-electric-600 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
