import { pairingRepository } from '../repositories/pairing.repository';
import { deviceRepository } from '../repositories/device.repository';
import { DeviceType } from '../types';
import { IPairing } from '../models/deprecated/pairing.model';

const httpError = (message: string, statusCode: number): Error & { statusCode: number } => {
    const err = new Error(message) as Error & { statusCode: number };
    err.statusCode = statusCode;
    return err;
};

export const pairingService = {
    async generate(deviceId: string): Promise<IPairing> {
        const device = await deviceRepository.findByDeviceId(deviceId);
        if (!device) {
            throw httpError('Register this device before generating a pairing code.', 404);
        }

        return pairingRepository.create(deviceId);
    },

    async connect(data: {
        pairingCode: string;
        deviceId: string;
        deviceType: DeviceType;
        expoPushToken: string;
        deviceName?: string;
        platform?: string;
    }): Promise<IPairing> {
        const pairing = await pairingRepository.findActiveByCode(data.pairingCode);
        if (!pairing) {
            throw httpError('Pairing code is invalid or has expired.', 400);
        }

        if (pairing.primaryDeviceId === data.deviceId) {
            throw httpError('You cannot pair a device with itself.', 400);
        }

        await deviceRepository.upsertByDeviceId({
            deviceId: data.deviceId,
            deviceType: data.deviceType,
            expoPushToken: data.expoPushToken,
            name: data.deviceName,
            platform: data.platform,
        });

        const updatedPairing = await pairingRepository.markPaired(
            String(pairing._id),
            data.deviceId
        );

        await deviceRepository.setPairedDeviceId(pairing.primaryDeviceId, data.deviceId);
        await deviceRepository.setPairedDeviceId(data.deviceId, pairing.primaryDeviceId);

        return updatedPairing as IPairing;
    },

    async getStatus(pairingCode: string): Promise<IPairing> {
        const pairing = await pairingRepository.findLatestByCode(pairingCode);
        if (!pairing) {
            throw httpError('Pairing code not found.', 404);
        }

        return pairing;
    },
};
