import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Cpu, Mail, Lock, Sparkles, ArrowRight, GraduationCap, UserCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';

export default function LoginPage() {
  const { login, loginAsDemo, isDemoMode, allUsers } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [loginType, setLoginType] = useState('student'); // 'student' | 'faculty'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password, loginType);
      toast.success('Welcome back to ProtoShare!');
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message || 'Failed to sign in');
    } finally {
      setSubmitting(false);
    }
  }

  function handleDemoLogin(userId) {
    const loggedIn = loginAsDemo(userId);
    toast.success(`Signed in as ${loggedIn.full_name} (${loggedIn.role.replace('_', ' ')})`);
    navigate(from, { replace: true });
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-navy-50/40 flex items-center justify-center py-12 px-4">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Login Form */}
        <div className="lg:col-span-6 card-elevated p-8">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-electric-500 flex items-center justify-center text-white">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-navy-900">Sign in to ProtoShare</h1>
              <p className="text-xs text-navy-500">Choose Student or College Faculty login</p>
            </div>
          </div>

          {/* Login Type Toggle: Student vs College Faculty */}
          <div className="grid grid-cols-2 gap-2.5 mb-5">
            <button
              type="button"
              onClick={() => setLoginType('student')}
              className={`p-3 rounded-xl border-2 flex items-center justify-center gap-2 text-sm font-semibold transition-all ${
                loginType === 'student'
                  ? 'border-electric-500 bg-electric-500/5 text-electric-600'
                  : 'border-navy-100 text-navy-600 hover:border-navy-200'
              }`}
            >
              <GraduationCap className="w-4 h-4" /> Student
            </button>
            <button
              type="button"
              onClick={() => setLoginType('faculty')}
              className={`p-3 rounded-xl border-2 flex items-center justify-center gap-2 text-sm font-semibold transition-all ${
                loginType === 'faculty'
                  ? 'border-electric-500 bg-electric-500/5 text-electric-600'
                  : 'border-navy-100 text-navy-600 hover:border-navy-200'
              }`}
            >
              <UserCheck className="w-4 h-4" /> College Faculty
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-navy-800 mb-1.5">
                {loginType === 'faculty' ? 'Faculty Email Address' : 'Student Email Address'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-navy-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={loginType === 'faculty' ? 'faculty@vitbhopal.ac.in' : 'you@college.edu'}
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-semibold text-navy-800">Password</label>
                <Link to="/forgot-password" className="text-xs font-semibold text-electric-600 hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-navy-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required={!isDemoMode}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full"
            >
              {submitting ? 'Signing in...' : `Sign In as ${loginType === 'faculty' ? 'College Faculty' : 'Student'}`}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-sm text-navy-600 mt-6">
            New to ProtoShare?{' '}
            <Link to="/register" className="font-semibold text-electric-600 hover:underline">
              Create Student or Faculty Account
            </Link>
          </p>
        </div>

        {/* 1-Click Demo Accounts */}
        <div className="lg:col-span-6 card p-7 bg-gradient-to-br from-navy-900 to-navy-800 text-white">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Instant Prototype Demo
          </div>
          <h2 className="text-xl font-bold mb-2">1-Click Demo Personas</h2>
          <p className="text-xs text-navy-200 mb-5 leading-relaxed">
            Test Student, College Faculty, Robotics Club, School Representative, or Admin dashboards instantly.
          </p>

          <div className="space-y-2.5">
            {allUsers.slice(0, 6).map((u) => (
              <button
                key={u.id}
                onClick={() => handleDemoLogin(u.id)}
                className="w-full text-left p-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all flex items-center justify-between group"
              >
                <div>
                  <p className="font-semibold text-sm text-white">{u.full_name}</p>
                  <p className="text-xs text-navy-200">
                    {u.college} • <span className="text-cyan-300 capitalize">{u.role.replace('_', ' ')}</span>
                  </p>
                </div>
                <span className="text-xs font-semibold text-cyan-300 group-hover:translate-x-0.5 transition-transform">
                  Login →
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
