import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../api/client';

const AuthContext = createContext(null);

const TOKEN_STORAGE_KEY = 'bandarusilks_token';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [username, setUsername] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Whenever we have a token (e.g. on page load), confirm it's still valid
  // by hitting the protected endpoint, and extract the username from the reply.
  useEffect(() => {
    if (!token) {
      setUsername(null);
      return;
    }
    authApi
      .me(token)
      .then((greeting) => {
        const match = /^Hello, (.+)!$/.exec(greeting ?? '');
        setUsername(match ? match[1] : null);
      })
      .catch(() => {
        // Token expired/invalid — clear it so the UI falls back to logged-out state.
        setToken(null);
        setUsername(null);
        localStorage.removeItem(TOKEN_STORAGE_KEY);
      });
  }, [token]);

  async function login(uname, password) {
    setLoading(true);
    setError(null);
    try {
      const data = await authApi.login(uname, password);
      setToken(data.token);
      setUsername(data.username);
      localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function register(uname, password) {
    setLoading(true);
    setError(null);
    try {
      await authApi.register(uname, password);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    setToken(null);
    setUsername(null);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }

  const value = { token, username, loading, error, login, register, logout, isAuthenticated: !!token && !!username };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
