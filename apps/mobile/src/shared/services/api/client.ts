import axios from 'axios';
import { API_BASE_URL } from '../../../constants';
import { useAuthStore } from '../../store/authStore';

export const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export interface ApiErrorShape {
    response?: {
        data?: {
            message?: string;
        };
    };
    message?: string;
}

export const getErrorMessage = (error: unknown, fallback: string): string => {
    const err = error as ApiErrorShape;
    return err?.response?.data?.message ?? err?.message ?? fallback;
};
