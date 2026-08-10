import mongoose, { Schema } from "mongoose";
import { DevicePairRelationship, PairedStatus } from "../../../types";
import { IDevicePair } from "../types/pairing.types";

const DevicePairSchema = new Schema<IDevicePair>({
    primaryDeviceId: {
        type: String,
        ref: "Device",
        required: true,
    },
    trustedDeviceId: {
        type: String,
        ref: "Device",
        required: true,
        unique: true,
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

export const DevicePairModel = mongoose.model<IDevicePair>("DevicePair", DevicePairSchema);