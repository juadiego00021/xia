import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '/api',
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401 && typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        document.cookie = 'auth_token=; path=/; max-age=0';
        window.location.href = '/login';
      }

      const serverMessage = error.response.data?.message;
      if (serverMessage) {
        error.message = serverMessage;
      }
    } else if (error.request) {
      error.message = 'No se pudo conectar con el servidor. Verifica tu conexión.';
    } else {
      error.message = 'Error inesperado. Intenta de nuevo.';
    }

    return Promise.reject(error);
  }
);

export default apiClient;
