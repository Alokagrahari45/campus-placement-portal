import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/auth.service';
import { getRoleDashboard } from '../utils/helpers';

const AuthContext = createContext(null);

// ─── helpers ────────────────────────────────────────────────────────────────
const DEMO_USERS = [
  {
    id: 'user_student_1',
    _id: 'user_student_1',
    name: 'Rahul Sharma',
    email: 'student@test.com',
    role: 'student',
    registrationNumber: 'CSE2021001',
    branch: 'Computer Science',
    cgpa: 8.75,
    graduationYear: 2025,
  },
  {
    id: 'user_recruiter_1',
    _id: 'user_recruiter_1',
    name: 'Priya Recruiter',
    email: 'recruiter@test.com',
    role: 'recruiter',
  },
  {
    id: 'user_admin_1',
    _id: 'user_admin_1',
    name: 'Campus Administrator',
    email: 'admin@test.com',
    role: 'admin',
  },
];

/** Read the saved user from localStorage (never throws) */
const getLocalUser = () => {
  try {
    const raw = localStorage.getItem('portal_current_user');
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
};

// ─── provider ───────────────────────────────────────────────────────────────
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(true);

  /**
   * On mount (or token change): try to fetch the current user from the API.
   * If the API fails for ANY reason (network offline, timeout, 401, etc.)
   * fall back to the value saved in localStorage so the session is preserved.
   */
  const fetchMe = useCallback(async () => {
    try {
      const res = await authService.me();
      const payload = res.data?.data || res.data;
      const fetchedUser = payload?.user || payload;
      if (fetchedUser && fetchedUser.email) {
        setUser(fetchedUser);
        localStorage.setItem('portal_current_user', JSON.stringify(fetchedUser));
        return;
      }
    } catch {
      // Network error or backend offline — do NOT log user out
    }

    // Fallback: use whatever we have in localStorage
    const saved = getLocalUser();
    if (saved) {
      setUser(saved);
    } else {
      // No saved user even though a token exists → token is stale, clean up
      localStorage.removeItem('token');
      setToken(null);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (token) {
      fetchMe().finally(() => setIsLoading(false));
    } else {
      // No token → check if a user was left in storage (e.g. demo quick-login)
      const saved = getLocalUser();
      if (saved) {
        const demoToken = 'demo-jwt-token-persisted';
        localStorage.setItem('token', demoToken);
        setToken(demoToken);
        setUser(saved);
      }
      setIsLoading(false);
    }
  }, [token, fetchMe]);

  const login = async (email, password) => {
    const res = await authService.login({ email, password });
    const payload = res.data?.data || res.data;
    const newToken = payload.accessToken || payload.token;
    const newUser = payload.user || payload;

    if (newToken) {
      localStorage.setItem('token', newToken);
      setToken(newToken);
    }
    if (newUser) {
      localStorage.setItem('portal_current_user', JSON.stringify(newUser));
      setUser(newUser);
    }
    return newUser;
  };

  const register = async (data) => {
    const res = await authService.register(data);
    return res.data?.data || res.data;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch {
      // silent fail
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('portal_current_user');
      setToken(null);
      setUser(null);
    }
  };

  const updateUser = (data) => {
    setUser((prev) => {
      const updated = { ...prev, ...data };
      localStorage.setItem('portal_current_user', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        register,
        logout,
        updateUser,
        isAuthenticated: !!user,
        role: user?.role,
        dashboardPath: user ? getRoleDashboard(user.role) : '/',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
};

export default AuthContext;
