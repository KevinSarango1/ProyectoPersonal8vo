import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Crear instancia de axios
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,  // Timeout de 5 segundos
});

// Interceptor para agregar token en cada petición
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar errores de autenticación
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.status, error.response?.data || error.message);
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Servicios de Autenticación
export const authService = {
  register: (userData) => api.post('/users/', userData),
  login: (username, password) => {
    console.log('Enviando login request a:', `${API_BASE_URL}/users/login/`);
    return api.post('/users/login/', { username, password });
  },
  refreshToken: (refresh_token) => api.post('/users/token/refresh/', { refresh: refresh_token }),
  getProfile: () => api.get('/users/me/'),
  changePassword: (oldPassword, newPassword, newPasswordConfirm) =>
    api.post('/users/change_password/', {
      old_password: oldPassword,
      new_password: newPassword,
      new_password_confirm: newPasswordConfirm,
    }),
};

// Servicios de Tareas
export const taskService = {
  getAllTasks: (filters = {}) => api.get('/tasks/', { params: filters }),
  getTaskById: (id) => api.get(`/tasks/${id}/`),
  createTask: (taskData) => api.post('/tasks/', taskData),
  updateTask: (id, taskData) => api.put(`/tasks/${id}/`, taskData),
  deleteTask: (id) => api.delete(`/tasks/${id}/`),
  toggleComplete: (id) => api.post(`/tasks/${id}/toggle_complete/`),
  getStatistics: () => api.get('/tasks/statistics/'),
};

export default api;
