import mongoose, { Schema, Document } from 'mongoose';
import { DeviceType } from '../types';

export interface IDevice extends Document {
    deviceId: string;
    deviceType: DeviceType;
    name: string;
    platform: string;
    expoPushToken: string;
    isOnline: boolean;
    batteryLevel: number | null;
    lastActiveAt: Date;
    pairedDeviceId: string | null;
    createdAt: Date;
    updatedAt: Date;
}

const DeviceSchema = new Schema<IDevice>(
    {
        deviceId: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },
        deviceType: {
            type: String,
            enum: Object.values(DeviceType),
            required: true,
        },
        name: {
            type: String,
            default: 'Unnamed Device',
        },
        platform: {
            type: String,
            default: 'unknown',
        },
        expoPushToken: {
            type: String,
            required: true,
        },
        isOnline: {
            type: Boolean,
            default: true,
        },
        batteryLevel: {
            type: Number,
            default: null,
        },
        lastActiveAt: {
            type: Date,
            default: Date.now,
        },
        pairedDeviceId: {
            type: String,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

export const Device = mongoose.model<IDevice>('Device', DeviceSchema);