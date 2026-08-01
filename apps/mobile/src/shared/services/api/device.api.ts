import { api } from './client';
import { ApiResponse, Device, DeviceType } from '../../../types';

export const deviceApi = {
    async register(payload: {
        deviceId: string;
        deviceType: DeviceType;
        expoPushToken: string;
        deviceName?: string;
        platform?: string;
    }): Promise<Device> {
        const response = await api.post<ApiResponse<Device>>('/device/register', payload);
        return response.data.data;
    },

    async getMine(deviceId: string): Promise<{ currentDevice: Device; pairedDevice: Device | null }> {
        const response = await api.get<ApiResponse<{ currentDevice: Device; pairedDevice: Device | null }>>(
            '/device/mine',
            { params: { deviceId } }
        );
        return response.data.data;
    },

    async rename(deviceId: string, name: string): Promise<Device> {
        const response = await api.patch<ApiResponse<Device>>(`/device/${deviceId}/rename`, { name });
        return response.data.data;
    },

    async disconnect(deviceId: string): Promise<Device> {
        const response = await api.post<ApiResponse<Device>>(`/device/${deviceId}/disconnect`);
        return response.data.data;
    },

    async heartbeat(deviceId: string, batteryLevel?: number): Promise<void> {
        await api.post('/device/heartbeat', { deviceId, batteryLevel });
    },
};
