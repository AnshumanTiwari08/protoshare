import { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isDemoMode } from '../lib/supabase';
import { demoUsers } from '../data/demoData';

const AuthContext = createContext(null);

const STORAGE_USER_KEY = 'protoshare_demo_user';
const STORAGE_USERS_LIST_KEY = 'protoshare_demo_users_list';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [allUsers, setAllUsers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USERS_LIST_KEY);
      return saved ? JSON.parse(saved) : demoUsers;
    } catch {
      return demoUsers;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isDemoMode) {
      try {
        const savedUser = localStorage.getItem(STORAGE_USER_KEY);
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch {
        // ignore storage errors
      }
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchProfile(session.user.id, session.user.email);
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        fetchProfile(session.user.id, session.user.email);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchProfile(userId, email) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      if (!error && data) {
        setUser(data);
      } else {
        setUser({ id: userId, email, full_name: email.split('@')[0], role: 'student' });
      }
    } finally {
      setLoading(false);
    }
  }

  function persistDemoUsers(updatedList) {
    setAllUsers(updatedList);
    try {
      localStorage.setItem(STORAGE_USERS_LIST_KEY, JSON.stringify(updatedList));
    } catch {
      // ignore
    }
  }

  async function login(email, password, loginType) {
    if (isDemoMode) {
      const found = allUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!found) {
        throw new Error('No account found with this email. Please sign up first or use a demo account.');
      }
      if (found.demo_password && found.demo_password !== password) {
        throw new Error('Incorrect password. Please try again.');
      }
      if (loginType === 'faculty' && found.role !== 'faculty' && found.role !== 'institution') {
        throw new Error('This email is registered as a Student/Club account. Switch login type to Student.');
      }
      if (loginType === 'student' && found.role === 'faculty') {
        throw new Error('This email is registered as College Faculty. Switch login type to College Faculty.');
      }
      setUser(found);
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(found));
      return found;
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data.user;
  }

  function loginAsDemo(userId) {
    const found = allUsers.find((u) => u.id === userId) || demoUsers[0];
    setUser(found);
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(found));
    return found;
  }

  async function register({ full_name, email, password, college, department, year, role, bio, faculty_id }) {
    if (isDemoMode) {
      const exists = allUsers.some((u) => u.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        throw new Error('An account with this email already exists.');
      }
      const newUser = {
        id: `user-${Date.now()}`,
        email,
        demo_password: password, // Only used in local Demo Mode; Supabase Auth handles passwords in production
        full_name,
        college: college || 'Independent',
        department: department || 'General',
        year: year || '1st Year',
        role: role || 'student',
        faculty_id: faculty_id || null,
        bio: bio || '',
        avatar_url: null,
        verified: role === 'student' || role === 'faculty',
        created_at: new Date().toISOString(),
      };
      const updated = [...allUsers, newUser];
      persistDemoUsers(updated);
      setUser(newUser);
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(newUser));
      return newUser;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name, college, department, year_of_study: year, role },
      },
    });
    if (error) throw error;
    if (data.user) {
      await supabase.from('profiles').upsert({
        id: data.user.id,
        email,
        full_name,
        college,
        department,
        year_of_study: year,
        role: role || 'student',
        bio: bio || '',
      });
    }
    return data.user;
  }

  async function logout() {
    if (isDemoMode) {
      setUser(null);
      localStorage.removeItem(STORAGE_USER_KEY);
      return;
    }
    await supabase.auth.signOut();
    setUser(null);
  }

  async function resetPassword(email) {
    if (isDemoMode) {
      return { message: `Password reset instructions simulated for ${email} (Demo Mode).` };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) throw error;
    return { message: 'Password reset email sent. Check your inbox.' };
  }

  async function updateProfile(updates) {
    if (!user) return;
    if (isDemoMode) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(updatedUser));
      persistDemoUsers(allUsers.map((u) => (u.id === user.id ? updatedUser : u)));
      return updatedUser;
    }
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id)
      .select()
      .single();
    if (error) throw error;
    setUser(data);
    return data;
  }

  function verifyUser(userId, verified = true) {
    const updated = allUsers.map((u) => (u.id === userId ? { ...u, verified } : u));
    persistDemoUsers(updated);
    if (user?.id === userId) {
      const updatedCurrent = { ...user, verified };
      setUser(updatedCurrent);
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(updatedCurrent));
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        allUsers,
        loading,
        isDemoMode,
        login,
        loginAsDemo,
        register,
        logout,
        resetPassword,
        updateProfile,
        verifyUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
