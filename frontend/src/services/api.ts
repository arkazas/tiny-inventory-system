import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

let pendingCount = 0;
const listeners = new Set<(loading: boolean) => void>();

function notifyLoading() {
  const loading = pendingCount > 0;
  listeners.forEach((fn) => fn(loading));
}

export function addApiLoadingListener(fn: (loading: boolean) => void) {
  listeners.add(fn);
}

export function removeApiLoadingListener(fn: (loading: boolean) => void) {
  listeners.delete(fn);
}

api.interceptors.request.use(
  (config) => {
    pendingCount += 1;
    notifyLoading();
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    pendingCount -= 1;
    notifyLoading();
    return response;
  },
  (error) => {
    pendingCount -= 1;
    notifyLoading();
    return Promise.reject(error);
  }
);

// Store API
export const storeApi = {
  getAll: () => api.get('/stores'),
  getById: (id: string) => api.get(`/stores/${id}`),
  create: (data: any) => api.post('/stores', data),
  update: (id: string, data: any) => api.put(`/stores/${id}`, data),
  delete: (id: string) => api.delete(`/stores/${id}`),
  getAnalytics: (id: string, lowStockThreshold?: number) => {
    const params = lowStockThreshold ? { lowStockThreshold } : {};
    return api.get(`/stores/${id}/analytics`, { params });
  },
};

// Product API
export const productApi = {
  getByStore: (storeId: string, params?: any) =>
    api.get(`/stores/${storeId}/products`, { params }),
  getCategories: (storeId: string) =>
    api.get<string[]>(`/stores/${storeId}/products/categories`),
  getById: (storeId: string, id: string) =>
    api.get(`/stores/${storeId}/products/${id}`),
  create: (storeId: string, data: any) =>
    api.post(`/stores/${storeId}/products`, data),
  update: (storeId: string, id: string, data: any) =>
    api.put(`/stores/${storeId}/products/${id}`, data),
  delete: (storeId: string, id: string) =>
    api.delete(`/stores/${storeId}/products/${id}`),
};

export default api;
