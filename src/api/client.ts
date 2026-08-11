import axios from 'axios';

// ---------------------------------------------------------------------------
// Axios instance — titik pusat semua HTTP request
// ---------------------------------------------------------------------------

const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ---------------------------------------------------------------------------
// Request interceptor — otomatis menyisipkan token dari auth store
// ---------------------------------------------------------------------------

apiClient.interceptors.request.use(
  (config) => {
    // Dynamic import untuk menghindari circular dependency
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { useAuthStore } = require('@/stores/useAuthStore');
    const token = useAuthStore.getState().token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// ---------------------------------------------------------------------------
// Response interceptor — normalisasi error untuk konsistensi
// ---------------------------------------------------------------------------

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server mengembalikan response dengan status error
      const message = error.response.data?.message ?? 'Terjadi kesalahan pada server';
      return Promise.reject(new Error(message));
    }

    if (error.request) {
      // Request dikirim tapi tidak ada response (network error)
      return Promise.reject(new Error('Gagal terhubung ke server. Periksa koneksi internet Anda.'));
    }

    return Promise.reject(error);
  },
);

export default apiClient;
