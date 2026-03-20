import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
})

// Attach JWT on every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Auto-logout on 401
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authAPI = {
  login:    data => api.post('/auth/login', data),
  register: data => api.post('/auth/register', data),
  getMe:    ()   => api.get('/auth/me'),
}

// ── Destinations ──────────────────────────────────────────────────────────────
export const destinationsAPI = {
  getAll:  params => api.get('/destinations', { params }),
  getById: id     => api.get(`/destinations/${id}`),
}

// ── Packages ──────────────────────────────────────────────────────────────────
export const packagesAPI = {
  getAll:  params => api.get('/packages', { params }),
  getById: id     => api.get(`/packages/${id}`),
}

// ── Bookings ──────────────────────────────────────────────────────────────────
export const bookingsAPI = {
  create:  data => api.post('/bookings', data),
  getMine: ()   => api.get('/bookings/mine'),
  getById: id   => api.get(`/bookings/${id}`),
  cancel:  id   => api.patch(`/bookings/${id}/cancel`),
}

// ── AI Service ────────────────────────────────────────────────────────────────
export const aiAPI = {
  generateItinerary: data => api.post('/ai/itinerary', data),
  chat:              data => api.post('/ai/chat', data),
  recommend:         data => api.post('/ai/recommend', data),
  estimateCost:      data => api.post('/ai/cost', data),
}

export default api
