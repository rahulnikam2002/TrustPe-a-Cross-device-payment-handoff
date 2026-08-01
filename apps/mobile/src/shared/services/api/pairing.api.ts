import { api } from './client';
import { ApiResponse, DeviceType, Pairing } from '../../../types';

export const pairingApi = {
    async generate(deviceId: string): Promise<Pairing> {
        const response = await api.post<ApiResponse<Pairing>>('/pair/generate', { deviceId });
        return response.data.data;
    },

    async connect(payload: {
        pairingCode: string;
        deviceId: string;
        deviceType: DeviceType;
        expoPushToken: string;
        deviceName?: string;
        platform?: string;
    }): Promise<Pairing> {
        const response = await api.post<ApiResponse<Pairing>>('/pair/connect', payload);
        return response.data.data;
    },

    async status(pairingCode: string): Promise<Pairing> {
        const response = await api.get<ApiResponse<Pairing>>(`/pair/status/${pairingCode}`);
        return response.data.data;
    },
};
