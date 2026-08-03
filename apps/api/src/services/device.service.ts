import { deviceRepository } from '../repositories/device.repository';
import { DeviceType } from '../types';
import { IDevice } from '../modules/device/models/device.model';

const httpError = (message: string, statusCode: number): Error & { statusCode: number } => {
    const err = new Error(message) as Error & { statusCode: number };
    err.statusCode = statusCode;
    return err;
};

export const deviceService = {
    async register(data: {
        deviceId: string;
        deviceType: DeviceType;
        expoPushToken: string;
        deviceName?: string;
        platform?: string;
    }): Promise<IDevice> {
        return deviceRepository.upsertByDeviceId({
            deviceId: data.deviceId,
            deviceType: data.deviceType,
            expoPushToken: data.expoPushToken,
            name: data.deviceName,
            platform: data.platform,
        });
    },

    async getMine(deviceId: string): Promise<{ currentDevice: IDevice; pairedDevice: IDevice | null }> {
        const currentDevice = await deviceRepository.findByDeviceId(deviceId);
        if (!currentDevice) {
            throw httpError('Device not found. Please register this device first.', 404);
        }

        const pairedDevice = currentDevice.pairedDeviceId
            ? await deviceRepository.findByDeviceId(currentDevice.pairedDeviceId)
            : null;

        return { currentDevice, pairedDevice };
    },

    async rename(deviceId: string, name: string): Promise<IDevice> {
        const trimmed = name.trim();
        if (!trimmed) {
            throw httpError('Device name cannot be empty', 400);
        }

        const updated = await deviceRepository.rename(deviceId, trimmed);
        if (!updated) {
            throw httpError('Device not found', 404);
        }

        return updated;
    },

    async disconnect(deviceId: string): Promise<IDevice> {
        const device = await deviceRepository.findByDeviceId(deviceId);
        if (!device) {
            throw httpError('Device not found', 404);
        }

        if (device.pairedDeviceId) {
            await deviceRepository.setPairedDeviceId(device.pairedDeviceId, null);
        }

        const updated = await deviceRepository.setPairedDeviceId(deviceId, null);
        return updated as IDevice;
    },

    async heartbeat(deviceId: string, batteryLevel?: number): Promise<void> {
        await deviceRepository.touchActivity(deviceId, batteryLevel);
    },
};