import { createContext, useContext, useEffect, useState } from 'react';

// Demo accounts (no real backend for this project).
const DEMO_USERS = [
  { username: 'rk', password: 'password123', displayName: 'RK' },
  { username: 'demo', password: 'demo123', displayName: 'Demo User' },
];

const STORAGE_KEY = 'react-blog-auth';

const AuthContext = createContext(null);

function loadStoredUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser);

  // Keep the login state in localStorage so it survives page refreshes.
  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage unavailable – state still lives in memory */
    }
  }, [user]);

  // Returns { ok: true } or { ok: false, error: '...' }
  const login = (username, password) => {
    const match = DEMO_USERS.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
    );
    if (!match) {
      return { ok: false, error: 'Invalid username or password.' };
    }
    setUser({
      username: match.username,
      displayName: match.displayName,
      loggedInAt: new Date().toISOString(),
    });
    return { ok: true };
  };

  const logout = () => setUser(null);

  const value = { user, isAuthenticated: Boolean(user), login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside an AuthProvider');
  return context;
}

export { DEMO_USERS };
