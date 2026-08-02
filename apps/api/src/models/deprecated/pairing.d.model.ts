import mongoose, { Schema, Document } from 'mongoose';

export interface IPairing extends Document {
    pairingCode: string;
    expiresAt: Date;
    primaryDeviceId: string;
    secondaryDeviceId: string | null;
    paired: boolean;
    createdAt: Date;
}

const PairingSchema = new Schema<IPairing>(
    {
        pairingCode: {
            type: String,
            required: true,
            index: true,
        },
        expiresAt: {
            type: Date,
            required: true,
        },
        primaryDeviceId: {
            type: String,
            required: true,
        },
        secondaryDeviceId: {
            type: String,
            default: null,
        },
        paired: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: { createdAt: true, updatedAt: false },
    }
);

export const Pairing = mongoose.model<IPairing>('Pairing', PairingSchema);
