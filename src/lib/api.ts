import axios from 'axios';

// API base URL from environment variable or default
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add JWT token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// API endpoints
export const dashboardApi = {
    getStats: () => api.get('/dashboard/stats'),
    getProcedures: (filters?: Record<string, unknown>) =>
        api.get('/dashboard/procedures', { params: filters }),
};

export const episodesApi = {
    getList: (filters?: Record<string, unknown>) =>
        api.get('/episodes', { params: filters }),
    getDetail: (id: number) =>
        api.get(`/episodes/${id}`),
    updateStatus: (id: number, statusId: number) =>
        api.post(`/episodes/${id}/status`, { statusId }),
};

export const consultationsApi = {
    getList: (filters?: Record<string, unknown>) =>
        api.get('/consultations', { params: filters }),
    getDetail: (id: number) =>
        api.get(`/consultations/${id}`),
    update: (id: number, data: unknown) =>
        api.put(`/consultations/${id}`, data),
};
