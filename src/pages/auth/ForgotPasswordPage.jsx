import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await resetPassword(email);
      toast.success(res.message);
      setSent(true);
    } catch (err) {
      toast.error(err.message || 'Could not send reset email');
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-navy-50/40 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full card-elevated p-8">
        <h1 className="text-2xl font-extrabold text-navy-900 mb-2">Reset your password</h1>
        <p className="text-sm text-navy-600 mb-6">
          Enter your registered email address and we will send password reset instructions.
        </p>

        {sent ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm mb-6">
            Check <strong>{email}</strong> for reset instructions.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Mail className="w-4 h-4 text-navy-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className="input-field pl-10"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Send Reset Link
            </button>
          </form>
        )}

        <Link to="/login" className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 mt-6 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Sign In
        </Link>
      </div>
    </div>
  );
}
