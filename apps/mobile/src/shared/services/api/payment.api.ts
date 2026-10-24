import { api } from './client';
import { ApiResponse, PaymentRequest } from '../../../types';
import { PaymentStatus } from '@trustpe/types';

export interface PaginatedHistory {
    items: PaymentRequest[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export const paymentApi = {
    async sendRequest(payload: {
        merchantName: string;
        upiId: string;
        amount: number;
        note: string;
        deviceId?: string;
    }): Promise<PaymentRequest> {
        const response = await api.post<ApiResponse<PaymentRequest>>('/payment/request', payload);
        return response.data.data;
    },

    async updateStatus(payload: {
        paymentRequestId: string;
        status: PaymentStatus;
        approvedBy?: string;
        deviceId?: string;
    }): Promise<PaymentRequest> {
        const response = await api.post<ApiResponse<PaymentRequest>>('/payment/status', payload);
        return response.data.data;
    },

    async getHistory(params: { page: number; limit: number; sort?: 'asc' | 'desc' }): Promise<PaginatedHistory> {
        const response = await api.get<ApiResponse<PaymentRequest[]>>('/payments/history', { params });
        const meta = response.data.meta!;
        return {
            items: response.data.data,
            page: meta.page,
            limit: meta.limit,
            total: meta.total,
            totalPages: meta.totalPages,
        };
    },

    async getById(id: string): Promise<PaymentRequest> {
        const response = await api.get<ApiResponse<PaymentRequest>>(`/payments/${id}`);
        return response.data.data;
    },
};
