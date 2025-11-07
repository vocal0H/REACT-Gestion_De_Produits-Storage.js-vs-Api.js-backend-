import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
});

// 🔐 Ajoute le token avant chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 🚨 Si le token est expiré → auto déconnexion
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Token expiré ou non valide — déconnexion...');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // rafraîchir la page ou rediriger
      window.location.href = '/signin';
    }
    return Promise.reject(error);
  }
);

export default api;
