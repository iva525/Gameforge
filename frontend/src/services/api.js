import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Добавляем токен к каждому запросу
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (email, password, username) => apiClient.post('/auth/register', { email, password, username }),
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  logout: () => localStorage.removeItem('token')
};

export const gameService = {
  getGames: () => apiClient.get('/games'),
  getGame: (id) => apiClient.get(`/games/${id}`),
  createGame: (gameData) => apiClient.post('/games', gameData),
  updateGame: (id, gameData) => apiClient.put(`/games/${id}`, gameData),
  deleteGame: (id) => apiClient.delete(`/games/${id}`)
};

export const adminService = {
  getPendingGames: () => apiClient.get('/admin/games/pending'),
  approveGame: (id, comment) => apiClient.post(`/admin/games/${id}/approve`, { comment }),
  rejectGame: (id, reason) => apiClient.post(`/admin/games/${id}/reject`, { reason }),
  getStats: () => apiClient.get('/admin/stats')
};

export default apiClient;