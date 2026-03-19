import axios from 'axios'

// When running the dev server, the Vite proxy will route `/api/*` requests to the Django backend.
// In production, set VITE_API_BASE_URL to the full backend API URL (e.g. https://mydomain.com/api).
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`
  } else {
    delete api.defaults.headers.common.Authorization
  }
}

// Ensure every request sends the latest token stored in localStorage.
api.interceptors.request.use((config) => {
  try {
    const stored = localStorage.getItem('slot-booking-auth')
    const token = stored ? JSON.parse(stored).token : null
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  } catch {
    // Ignore parsing errors
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear local auth and redirect to login on expiration/invalid token.
      localStorage.removeItem('slot-booking-auth')
      setAuthToken(null)
      window.location.href = '/login'
    }

    return Promise.reject(error)
  },
)

export async function register({ name, email, password }) {
  return api.post('/register/', { name, email, password })
}

export async function login({ email, password }) {
  return api.post('/login/', { email, password })
}

export async function guestLogin() {
  return api.post('/guest-login/')
}

export async function fetchSlots({ date, page } = {}) {
  const params = {}
  if (date) params.date = date
  if (page) params.page = page
  return api.get('/slots/', { params })
}

export async function createSlot({ date, time }) {
  return api.post('/slots/', { date, time })
}

export async function deleteSlot(slotId) {
  return api.delete(`/slots/${slotId}/`)
}

export async function bookSlot(slotId) {
  return api.post('/book-slot/', { slot_id: slotId })
}

export async function fetchMyBookings() {
  return api.get('/my-bookings/')
}

export default api
