import axios from 'axios';
import { handleError, handleNetworkError } from './errorHandler';

// API base URL from environment variable or default
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000, // 30 seconds timeout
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
        handleError(error);
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle network errors
        if (!error.response) {
            handleNetworkError();
            return Promise.reject(error);
        }

        // Handle specific status codes
        if (error.response?.status === 401) {
            // Token expired or invalid - handled by error handler
            handleError(error, false); // Don't show toast, will redirect
            localStorage.removeItem('token');
            setTimeout(() => {
                window.location.href = '/login';
            }, 1000);
        } else {
            // Handle other errors
            handleError(error);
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
