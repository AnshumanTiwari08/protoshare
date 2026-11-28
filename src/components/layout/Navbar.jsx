import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Cpu,
  Menu,
  X,
  Bell,
  User,
  LogOut,
  LayoutDashboard,
  Shield,
  MessageSquare,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';

export default function Navbar() {
  const { user, logout, isDemoMode } = useAuth();
  const { notifications } = useData();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const unreadCount = user
    ? notifications.filter((n) => n.user_id === user.id && !n.read).length
    : 0;

  const navLinks = [
    { to: '/marketplace', label: 'Hardware' },
    { to: '/campus', label: 'Campus Connect' },
    { to: '/groups', label: 'Clubs' },
    { to: '/workshops', label: 'Workshops' },
  ];

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-navy-100">
      {isDemoMode && (
        <div className="bg-navy-900 text-cyan-400 text-xs py-1.5 px-4 text-center font-medium">
          Demo Mode Active — Interactive prototype with clearly labeled sample data.{' '}
          <Link to="/login" className="underline text-white hover:text-cyan-300 ml-1">
            Switch Demo Role
          </Link>
        </div>
      )}
      <div className="container-custom flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric-500 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-electric-500/20">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-navy-900">
              Proto<span className="text-electric-500">Share</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = location.pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-electric-500/10 text-electric-600'
                    : 'text-navy-700 hover:bg-navy-50 hover:text-navy-900'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-navy-700 hover:bg-navy-50"
              >
                <LayoutDashboard className="w-4 h-4 text-electric-500" />
                Dashboard
              </Link>
              <Link
                to="/messages"
                className="p-2 rounded-lg text-navy-600 hover:bg-navy-50"
                title="Messages"
              >
                <MessageSquare className="w-5 h-5" />
              </Link>
              <Link
                to="/notifications"
                className="relative p-2 rounded-lg text-navy-600 hover:bg-navy-50"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Link>
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  className="p-2 rounded-lg text-amber-600 hover:bg-amber-50"
                  title="Admin Panel"
                >
                  <Shield className="w-5 h-5" />
                </Link>
              )}
              <Link
                to="/profile"
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-navy-200 hover:border-electric-400 transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-navy-900 text-white text-xs font-bold flex items-center justify-center">
                  {user.full_name?.charAt(0) || 'U'}
                </div>
                <span className="text-sm font-semibold text-navy-900 max-w-[110px] truncate">
                  {user.full_name}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 rounded-lg text-navy-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-sm font-semibold text-navy-700 hover:text-navy-900">
                Sign In
              </Link>
              <Link to="/register" className="btn-primary btn-sm">
                Join ProtoShare
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-navy-700 hover:bg-navy-50"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-navy-100 bg-white px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-navy-800 hover:bg-navy-50"
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-electric-600 bg-electric-500/10"
              >
                Dashboard
              </Link>
              <Link
                to="/borrowing"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-navy-800 hover:bg-navy-50"
              >
                Borrowing & Exchanges
              </Link>
              <Link
                to="/notifications"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-navy-800 hover:bg-navy-50"
              >
                Notifications {unreadCount > 0 ? `(${unreadCount})` : ''}
              </Link>
              <Link
                to="/profile"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-navy-800 hover:bg-navy-50"
              >
                Profile ({user.full_name})
              </Link>
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-amber-600 hover:bg-amber-50"
                >
                  Admin Panel
                </Link>
              )}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  handleLogout();
                }}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="pt-2 flex flex-col gap-2">
              <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-secondary btn-sm w-full">
                Sign In
              </Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary btn-sm w-full">
                Join ProtoShare
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
