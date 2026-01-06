import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Token is set in auth store
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Clear auth state
      localStorage.removeItem('studygigs-auth');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

// API endpoints
export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),
  register: (data: any) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  forgotPassword: (email: string) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token: string, password: string) =>
    api.post('/auth/reset-password', { token, password }),
};

export const gigsAPI = {
  getAll: (params?: any) => api.get('/gigs', { params }),
  getById: (id: string) => api.get(`/gigs/${id}`),
  create: (data: any) => api.post('/gigs', data),
  update: (id: string, data: any) => api.put(`/gigs/${id}`, data),
  delete: (id: string) => api.delete(`/gigs/${id}`),
  getByTutor: (tutorId: string) => api.get(`/gigs/tutor/${tutorId}`),
  getFeatured: () => api.get('/gigs/featured'),
  search: (query: string, params?: any) =>
    api.get('/gigs/search', { params: { q: query, ...params } }),
};

export const tasksAPI = {
  getAll: (params?: any) => api.get('/tasks', { params }),
  getById: (id: string) => api.get(`/tasks/${id}`),
  create: (data: any) => api.post('/tasks', data),
  update: (id: string, data: any) => api.put(`/tasks/${id}`, data),
  delete: (id: string) => api.delete(`/tasks/${id}`),
  getByStudent: (studentId: string) => api.get(`/tasks/student/${studentId}`),
  submitProposal: (taskId: string, data: any) =>
    api.post(`/tasks/${taskId}/proposals`, data),
  getProposals: (taskId: string) => api.get(`/tasks/${taskId}/proposals`),
};

export const ordersAPI = {
  getAll: (params?: any) => api.get('/orders', { params }),
  getById: (id: string) => api.get(`/orders/${id}`),
  create: (data: any) => api.post('/orders', data),
  updateStatus: (id: string, status: string) =>
    api.patch(`/orders/${id}/status`, { status }),
  deliver: (id: string, data: any) => api.post(`/orders/${id}/deliver`, data),
  requestRevision: (id: string, message: string) =>
    api.post(`/orders/${id}/revision`, { message }),
  complete: (id: string) => api.post(`/orders/${id}/complete`),
  cancel: (id: string, reason: string) =>
    api.post(`/orders/${id}/cancel`, { reason }),
};

export const messagesAPI = {
  getConversations: () => api.get('/messages/conversations'),
  getMessages: (conversationId: string, params?: any) =>
    api.get(`/messages/conversations/${conversationId}`, { params }),
  sendMessage: (conversationId: string, data: any) =>
    api.post(`/messages/conversations/${conversationId}`, data),
  markAsRead: (conversationId: string) =>
    api.patch(`/messages/conversations/${conversationId}/read`),
  startConversation: (userId: string) =>
    api.post('/messages/conversations', { userId }),
};

export const reviewsAPI = {
  create: (orderId: string, data: any) =>
    api.post(`/orders/${orderId}/reviews`, data),
  getByUser: (userId: string) => api.get(`/users/${userId}/reviews`),
  getByGig: (gigId: string) => api.get(`/gigs/${gigId}/reviews`),
};

export const usersAPI = {
  getProfile: (id: string) => api.get(`/users/${id}`),
  updateProfile: (data: any) => api.put('/users/profile', data),
  uploadAvatar: (file: File) => {
    const formData = new FormData();
    formData.append('avatar', file);
    return api.post('/users/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getWallet: () => api.get('/users/wallet'),
  requestPayout: (amount: number) => api.post('/users/payout', { amount }),
};

export const categoriesAPI = {
  getAll: () => api.get('/categories'),
  getById: (id: string) => api.get(`/categories/${id}`),
};

export const notificationsAPI = {
  getAll: (params?: any) => api.get('/notifications', { params }),
  markAsRead: (id: string) => api.patch(`/notifications/${id}/read`),
  markAllAsRead: () => api.patch('/notifications/read-all'),
};

export const currencyAPI = {
  getRates: () => api.get('/currency/rates'),
  convert: (amount: number, from: string, to: string) =>
    api.get('/currency/convert', { params: { amount, from, to } }),
};

export default api;
