const API_URL = import.meta.env.VITE_API_URL || '/api'
const USER_AUTH_KEY = 'starvnt_user_auth'
const ADMIN_AUTH_KEY = 'starvnt_admin_auth'
const LEGACY_AUTH_KEY = 'starvnt_auth'

function getStoredAuth(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null')
  } catch {
    return null
  }
}

function authForSession(session) {
  if (session === 'admin') {
    return getStoredAuth(ADMIN_AUTH_KEY)
  }

  if (session === 'none') {
    return null
  }

  return getStoredAuth(USER_AUTH_KEY)
}

async function request(path, options = {}, session = 'user') {
  const stored = authForSession(session)
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }

  if (stored?.token) {
    headers.Authorization = `Bearer ${stored.token}`
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || 'Request failed')
  }

  return data
}

export function saveUserAuth(auth) {
  localStorage.setItem(USER_AUTH_KEY, JSON.stringify(auth))
  localStorage.removeItem(LEGACY_AUTH_KEY)
}

export function loadUserAuth() {
  return getStoredAuth(USER_AUTH_KEY)
}

export function clearUserAuth() {
  localStorage.removeItem(USER_AUTH_KEY)
  localStorage.removeItem(LEGACY_AUTH_KEY)
}

export function saveAdminAuth(auth) {
  localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(auth))
  localStorage.removeItem(LEGACY_AUTH_KEY)
}

export function loadAdminAuth() {
  return getStoredAuth(ADMIN_AUTH_KEY)
}

export function clearAdminAuth() {
  localStorage.removeItem(ADMIN_AUTH_KEY)
  localStorage.removeItem(LEGACY_AUTH_KEY)
}

export const api = {
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  packages: () => request('/packages', {}, 'none'),
  createPackage: (payload) => request('/packages', { method: 'POST', body: JSON.stringify(payload) }, 'admin'),
  updatePackage: (id, payload) => request(`/packages/${id}`, { method: 'PUT', body: JSON.stringify(payload) }, 'admin'),
  deletePackage: (id) => request(`/packages/${id}`, { method: 'DELETE' }, 'admin'),
  bookings: () => request('/bookings'),
  adminBookings: () => request('/bookings', {}, 'admin'),
  availability: () => request('/bookings/availability', {}, 'none'),
  createBooking: (payload) => request('/bookings', { method: 'POST', body: JSON.stringify(payload) }),
  updateBookingStatus: (id, status) =>
    request(`/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }, 'admin'),
}
