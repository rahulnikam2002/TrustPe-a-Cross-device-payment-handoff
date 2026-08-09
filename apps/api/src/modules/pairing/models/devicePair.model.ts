import mongoose, { Schema } from "mongoose";
import { DevicePairRelationship, PairedStatus } from "../../../types";

export interface DevicePair {
    primaryDeviceId: string;
    trustedDeviceId: string;
    relationship: DevicePairRelationship;
    pairedStatus: PairedStatus
}

const DevicePairSchema = new Schema<DevicePair>({
    primaryDeviceId: {
        type: String,
        ref: "Device",
        required: true,
    },
    trustedDeviceId: {
        type: String,
        ref: "Device",
        required: true,
    },
    relationship: {
        type: String,
        enum: Object.values(DevicePairRelationship),
        required: true,
    },
    pairedStatus: {
        type: String,
        enum: Object.values(PairedStatus),
        default: PairedStatus.PENDING,
    },

}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
});

DevicePairSchema.virtual("primaryDevice", {
    ref: "Device",
    localField: "primaryDeviceId",
    foreignField: "deviceId",
    justOne: true,
});

DevicePairSchema.virtual("trustedDevice", {
    ref: "Device",
    localField: "trustedDeviceId",
    foreignField: "deviceId",
    justOne: true,
});

export const DevicePairModel = mongoose.model<DevicePair>("DevicePair", DevicePairSchema);