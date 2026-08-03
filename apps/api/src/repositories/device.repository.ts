import { Device, IDevice } from '../modules/device/models/device.model';
import { DeviceType } from '../types';

export const deviceRepository = {
    async upsertByDeviceId(data: {
        deviceId: string;
        deviceType: DeviceType;
        expoPushToken: string;
        name?: string;
        platform?: string;
    }): Promise<IDevice> {
        const update: Record<string, unknown> = {
            deviceType: data.deviceType,
            expoPushToken: data.expoPushToken,
            isOnline: true,
            lastActiveAt: new Date(),
        };

        if (data.name) update.name = data.name;
        if (data.platform) update.platform = data.platform;

        const device = await Device.findOneAndUpdate(
            { deviceId: data.deviceId },
            {
                $set: update,
                $setOnInsert: { deviceId: data.deviceId },
            },
            { upsert: true, new: true }
        );

        return device;
    },

    async findByType(deviceType: DeviceType): Promise<IDevice | null> {
        return Device.findOne({ deviceType }).sort({ updatedAt: -1 });
    },

    async findByDeviceId(deviceId: string): Promise<IDevice | null> {
        return Device.findOne({ deviceId });
    },

    async setPairedDeviceId(deviceId: string, pairedDeviceId: string | null): Promise<IDevice | null> {
        return Device.findOneAndUpdate(
            { deviceId },
            { pairedDeviceId },
            { new: true }
        );
    },

    async rename(deviceId: string, name: string): Promise<IDevice | null> {
        return Device.findOneAndUpdate({ deviceId }, { name }, { new: true });
    },

    async touchActivity(deviceId: string, batteryLevel?: number): Promise<void> {
        const update: Record<string, unknown> = {
            isOnline: true,
            lastActiveAt: new Date(),
        };
        if (typeof batteryLevel === 'number') {
            update.batteryLevel = batteryLevel;
        }
        await Device.updateOne({ deviceId }, update);
    },
};