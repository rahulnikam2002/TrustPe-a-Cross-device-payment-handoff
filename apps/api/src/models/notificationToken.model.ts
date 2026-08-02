import mongoose, { Schema } from "mongoose";
import { NotificationTokenProvider } from "../types";

export interface INotificationToken {
    deviceId: string;
    token: string;
    tokenProvider: NotificationTokenProvider;
    createdAt: Date;
    updatedAt: Date;
}

const NotificationTokenSchema = new Schema<INotificationToken>(
    {
        deviceId: {
            type: String,
            required: true,
            index: true,
            ref: "Device",
        },
        token: {
            type: String,
            required: true,
        },
        tokenProvider: {
            type: String,
            enum: Object.values(NotificationTokenProvider),
            required: true,
        },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

NotificationTokenSchema.virtual("device", {
    ref: "Device",
    localField: "deviceId",
    foreignField: "deviceId",
    justOne: true,
});

export const NotificationToken = mongoose.model<INotificationToken>(
    "NotificationToken",
    NotificationTokenSchema
);