import mongoose, { Schema } from "mongoose";
import { PairedStatus } from "../../../types";
import { IPairingSession } from "../types/pairing.types";

const PairingSessionSchema = new Schema<IPairingSession>(
    {
        pairCode: {
            type: String,
            required: true,
            index: true,
            unique: true,
        },
        primaryDeviceId: {
            type: String,
            ref: "Device",
            required: true,
        },
        trustedDeviceId: {
            type: String,
            ref: "Device",
            default: null,
        },
        expiresAt: {
            type: Date,
            required: true,
        },
        pairedStatus: {
            type: String,
            enum: Object.values(PairedStatus),
            default: PairedStatus.PENDING,
        },
    },
    {
        timestamps: { createdAt: true, updatedAt: false },
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

PairingSessionSchema.virtual("primaryDevice", {
    ref: "Device",
    localField: "primaryDeviceId",
    foreignField: "deviceId",
    justOne: true,
});

PairingSessionSchema.virtual("trustedDevice", {
    ref: "Device",
    localField: "trustedDeviceId",
    foreignField: "deviceId",
    justOne: true,
});

// Ensure that only one active pairing session exists for a primary device at any given time.
PairingSessionSchema.index(
    { primaryDeviceId: 1 },
    {
        unique: true,
        partialFilterExpression: {
            pairedStatus: PairedStatus.PENDING,
        },
    },
);

export const PairingSession = mongoose.model<IPairingSession>("PairingSession", PairingSessionSchema);