// ============================================================
// CEYLON TOURS — Auth Service
// src/services/authService.js
//
// Centralised auth helpers.
// Import these functions anywhere in the app — never call
// fetch('/api/auth/...') directly from components.
// ============================================================

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// ── Token helpers ─────────────────────────────────────────────
export const getToken  = ()        => localStorage.getItem('ct_token');
export const getUser   = ()        => {
  try { return JSON.parse(localStorage.getItem('ct_user')); }
  catch { return null; }
};
export const isLoggedIn = ()       => !!getToken();
export const isAdmin    = ()       => getUser()?.role === 'admin';

export const logout = () => {
  localStorage.removeItem('ct_token');
  localStorage.removeItem('ct_user');
  window.location.hash = '#/';
};

// ── Authorised fetch helper ───────────────────────────────────
// Automatically adds Authorization header and parses JSON.
export const authFetch = async (endpoint, options = {}) => {
  const token = getToken();
  const res   = await fetch(`${API}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type':  'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

// ── Auth API calls ────────────────────────────────────────────

/**
 * Register a new user.
 * @returns {{ token, user }}
 */
export const register = async ({ name, email, password, country = '' }) => {
  const data = await authFetch('/api/auth/register', {
    method: 'POST',
    body:   JSON.stringify({ name, email, password, country }),
  });
  localStorage.setItem('ct_token', data.token);
  localStorage.setItem('ct_user',  JSON.stringify(data.user));
  return data;
};

/**
 * Log in an existing user.
 * @returns {{ token, user }}
 */
export const login = async ({ email, password }) => {
  const data = await authFetch('/api/auth/login', {
    method: 'POST',
    body:   JSON.stringify({ email, password }),
  });
  localStorage.setItem('ct_token', data.token);
  localStorage.setItem('ct_user',  JSON.stringify(data.user));
  return data;
};

/**
 * Get the currently logged-in user from the server.
 * Refreshes the user stored in localStorage.
 */
export const fetchMe = async () => {
  const data = await authFetch('/api/auth/me');
  localStorage.setItem('ct_user', JSON.stringify(data.user));
  return data.user;
};

/**
 * Update profile (name, country, phone).
 */
export const updateProfile = async (updates) => {
  const data = await authFetch('/api/auth/me', {
    method: 'PATCH',
    body:   JSON.stringify(updates),
  });
  localStorage.setItem('ct_user', JSON.stringify(data.user));
  return data.user;
};

/**
 * Change password.
 */
export const changePassword = async ({ currentPassword, newPassword }) => {
  return authFetch('/api/auth/change-password', {
    method: 'POST',
    body:   JSON.stringify({ currentPassword, newPassword }),
  });
};

/**
 * Send forgot-password email.
 */
export const forgotPassword = async (email) => {
  return authFetch('/api/auth/forgot-password', {
    method: 'POST',
    body:   JSON.stringify({ email }),
  });
};