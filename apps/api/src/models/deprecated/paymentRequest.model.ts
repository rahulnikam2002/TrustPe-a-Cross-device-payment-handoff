import mongoose, { Schema, Document } from 'mongoose';
import { PaymentMode } from '../types';
import { PaymentStatus } from '@trustpe/types';

export interface IPaymentRequest extends Document {
    merchantName: string;
    upiId: string;
    amount: number;
    note: string;
    status: PaymentStatus;
    paymentMode: PaymentMode;
    approvedBy: string | null;
    deviceId: string | null;
    createdAt: Date;
    updatedAt: Date;
}

const PaymentRequestSchema = new Schema<IPaymentRequest>(
    {
        merchantName: { type: String, required: true },
        upiId: { type: String, required: true },
        amount: { type: Number, required: true },
        note: { type: String, default: '' },
        status: {
            type: String,
            enum: Object.values(PaymentStatus),
            default: PaymentStatus.PENDING,
        },
        paymentMode: {
            type: String,
            enum: Object.values(PaymentMode),
            default: PaymentMode.UPI,
        },
        approvedBy: { type: String, default: null },
        deviceId: { type: String, default: null },
    },
    { timestamps: true }
);

export const PaymentRequest = mongoose.model<IPaymentRequest>(
    'PaymentRequest',
    PaymentRequestSchema
);
