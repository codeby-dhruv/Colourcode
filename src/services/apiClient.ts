import axios from 'axios';
import { config } from '@/constants/config';
import { storage } from '@/utils/storage';

export const apiClient = axios.create({
  baseURL: config.apiBaseUrl,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((req) => {
  const auth = storage.get<{ token: string }>(storage.keys.auth);
  if (auth?.token) {
    req.headers.Authorization = `Bearer ${auth.token}`;
  }
  return req;
});

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      storage.remove(storage.keys.auth);
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);
