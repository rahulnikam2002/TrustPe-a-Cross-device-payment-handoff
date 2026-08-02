import { Pairing, IPairing } from '../models/deprecated/pairing.model';

const PAIRING_TTL_MS = 5 * 60 * 1000;

const generateSixDigitCode = (): string => {
    return String(Math.floor(100000 + Math.random() * 900000));
};

export const pairingRepository = {
    async create(primaryDeviceId: string): Promise<IPairing> {
        const pairing = new Pairing({
            pairingCode: generateSixDigitCode(),
            expiresAt: new Date(Date.now() + PAIRING_TTL_MS),
            primaryDeviceId,
            secondaryDeviceId: null,
            paired: false,
        });

        return pairing.save();
    },

    async findActiveByCode(pairingCode: string): Promise<IPairing | null> {
        return Pairing.findOne({
            pairingCode,
            paired: false,
            expiresAt: { $gt: new Date() },
        }).sort({ createdAt: -1 });
    },

    async findLatestByCode(pairingCode: string): Promise<IPairing | null> {
        return Pairing.findOne({ pairingCode }).sort({ createdAt: -1 });
    },

    async findLatestByPrimaryDeviceId(primaryDeviceId: string): Promise<IPairing | null> {
        return Pairing.findOne({ primaryDeviceId }).sort({ createdAt: -1 });
    },

    async markPaired(id: string, secondaryDeviceId: string): Promise<IPairing | null> {
        return Pairing.findByIdAndUpdate(
            id,
            { paired: true, secondaryDeviceId },
            { new: true }
        );
    },
};
