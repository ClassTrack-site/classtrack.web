import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
});

// Interceptor para inyectar cabecera de tenant si aplica (autenticación vía cookies HttpOnly M1)
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const overrideSchoolSlug = localStorage.getItem('classtrack_override_slug');
    if (overrideSchoolSlug && config.headers) {
      config.headers['x-school-slug'] = overrideSchoolSlug;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

function clearClientAuthStorage() {
  localStorage.removeItem('classtrack_token');
  localStorage.removeItem('classtrack_demo_mode');
  localStorage.removeItem('classtrack_user');
  localStorage.removeItem('classtrack_profile');
  localStorage.removeItem('classtrack_profiles');
  localStorage.removeItem('classtrack_override_slug');
}

// Interceptor de respuesta para rotación silenciosa con cookie refresh_token y redirección limpia en 401
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;
    const isDemoMode = localStorage.getItem('classtrack_demo_mode') === '1';
    const requestUrl = originalRequest?.url || '';
    const isAuthEndpoint =
      requestUrl.includes('/auth/login') ||
      requestUrl.includes('/auth/refresh') ||
      requestUrl.includes('/auth/logout');

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthEndpoint &&
      !isDemoMode
    ) {
      originalRequest._retry = true;
      try {
        await apiClient.post('/auth/refresh');
        return apiClient(originalRequest);
      } catch {
        // Refresh fallido: continuar al flujo de limpieza y redirección
      }
    }

    if (error.response?.status === 401 && !requestUrl.includes('/auth/login')) {
      const isAuthRoute =
        window.location.pathname.startsWith('/login') ||
        window.location.pathname.startsWith('/activate') ||
        window.location.pathname.startsWith('/forgot-password');
      clearClientAuthStorage();
      if (!isAuthRoute) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);
