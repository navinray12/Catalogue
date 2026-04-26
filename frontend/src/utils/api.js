import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
  timeout: 10000,
});

// Attach JWT token to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('shagun_admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally → clear token and redirect to admin login
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('shagun_admin_token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

// ── Item APIs ─────────────────────────────────────────────
export const itemsApi = {
  getAll: (params) => api.get('/items', { params }),
  getFeatured: () => api.get('/items/featured'),
  getTrending: () => api.get('/items/trending'),
  getNewArrivals: () => api.get('/items/new-arrivals'),
  getOne: (id) => api.get(`/items/${id}`),
  getSimilar: (id) => api.get(`/items/${id}/similar`),
  trackView: (id) => api.patch(`/items/${id}/view`),
  trackWhatsappClick: (id) => api.patch(`/items/${id}/whatsapp-click`),

  // Admin
  adminGetAll: (params) => api.get('/items/admin/all', { params }),
  getAnalytics: () => api.get('/items/admin/analytics'),
  create: (formData) => api.post('/items/admin/create', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id, formData) => api.put(`/items/admin/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id) => api.delete(`/items/admin/${id}`),
};

// ── Auth APIs ─────────────────────────────────────────────
export const authApi = {
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
  changePassword: (data) => api.patch('/auth/change-password', data),
};

export default api;
