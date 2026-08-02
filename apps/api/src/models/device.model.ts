import mongoose, { Schema } from "mongoose";
import { DevicePlatform, DeviceStatus, DeviceType } from "../types";

export interface IDevice {
    userId: string;
    deviceId: string;
    deviceType: DeviceType;
    deviceName: string;
    platform: DevicePlatform;
    isOnline: boolean;
    lastActiveAt: Date;
    pairedDeviceId: string | null;
    status: DeviceStatus;
    createdAt: Date;
    updatedAt: Date;
}

const DeviceSchema = new Schema<IDevice>(
    {
        userId: {
            type: String,
            required: true,
            index: true,
        },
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
        deviceName: {
            type: String,
            default: 'Unnamed Device',
        },
        platform: {
            type: String,
            enum: Object.values(DevicePlatform),
            required: true,
        },
        isOnline: {
            type: Boolean,
            default: true,
        },
        lastActiveAt: {
            type: Date,
            default: Date.now,
        },
        pairedDeviceId: {
            type: String,
            default: null,
        },
        status: {
            type: String,
            enum: Object.values(DeviceStatus),
            default: DeviceStatus.ACTIVE,
        },
    },
    {
        timestamps: true,
    }
);

export const Device = mongoose.model<IDevice>('Device', DeviceSchema);