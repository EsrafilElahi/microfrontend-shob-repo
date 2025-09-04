// src/services/api.js
import axios from 'axios';

// ایجاد instance پایه Axios
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'https://api.example.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// افزودن interceptor برای درخواست‌ها
api.interceptors.request.use(
  (config) => {
    // افزودن توکن احراز هویت به درخواست‌ها
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// افزودن interceptor برای پاسخ‌ها
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // مدیریت خطاهای سرور
    if (error.response?.status === 401) {
      // اگر توکن منقضی شده یا نامعتبر است
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;