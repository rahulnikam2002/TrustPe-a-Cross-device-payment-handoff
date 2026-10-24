import mongoose, { Schema } from "mongoose";
import { IPaymentRequest } from "../types/payments.types";
import { PaymentStatus } from "@trustpe/types";

const PaymentRequestSchema = new Schema<IPaymentRequest>({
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
    userId: {
        type: String,
        ref: "User",
        required: true,
    },
    merchantName: {
        type: String,
    },
    merchantUpiId: {
        type: String,
    },
    amountPaise: {
        type: Number,
    },
    currency: {
        type: String,
    },
    note: {
        type: String,
    },
    status: {
        type: String,
        enum: Object.values(PaymentStatus)
    },
    category: {
        type: String,
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
})

export const PaymentRequest = mongoose.model<IPaymentRequest>("PaymentRequest", PaymentRequestSchema)