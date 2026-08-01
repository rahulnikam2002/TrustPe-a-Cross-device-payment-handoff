import { paymentRepository } from '../repositories/payment.repository';
import { deviceRepository } from '../repositories/device.repository';
import { sendPaymentNotification } from '../utils/fcm';
import { DeviceType, PaymentStatus } from '../types';
import { IPaymentRequest } from '../models/paymentRequest.model';

const httpError = (message: string, statusCode: number): Error & { statusCode: number } => {
    const err = new Error(message) as Error & { statusCode: number };
    err.statusCode = statusCode;
    return err;
};

export const paymentService = {
    async createRequest(data: {
        merchantName: string;
        upiId: string;
        amount: number;
        note: string;
        deviceId?: string;
    }): Promise<IPaymentRequest> {
        const paymentRequest = await paymentRepository.create(data);

        let targetToken: string | null = null;

        if (data.deviceId) {
            const senderDevice = await deviceRepository.findByDeviceId(data.deviceId);
            if (senderDevice?.pairedDeviceId) {
                const pairedDevice = await deviceRepository.findByDeviceId(senderDevice.pairedDeviceId);
                targetToken = pairedDevice?.expoPushToken ?? null;
            }
        }

        if (!targetToken) {
            const fallbackDevice = await deviceRepository.findByType(DeviceType.PAYMENT);
            targetToken = fallbackDevice?.expoPushToken ?? null;
        }

        if (!targetToken) {
            throw httpError(
                'No paired payment device found. Pair a device first.',
                400
            );
        }

        await sendPaymentNotification(targetToken, {
            paymentRequestId: String(paymentRequest._id),
            merchantName: paymentRequest.merchantName,
            upiId: paymentRequest.upiId,
            amount: paymentRequest.amount,
            note: paymentRequest.note,
            createdAt: paymentRequest.createdAt.toISOString(),
        });

        await paymentRepository.updateStatus(String(paymentRequest._id), PaymentStatus.DELIVERED);

        return paymentRequest;
    },

    async updateStatus(
        paymentRequestId: string,
        status: PaymentStatus,
        extra?: { approvedBy?: string; deviceId?: string }
    ): Promise<IPaymentRequest> {
        const updated = await paymentRepository.updateStatus(paymentRequestId, status, extra);
        if (!updated) {
            throw httpError('Payment request not found', 404);
        }
        return updated;
    },

    async getHistory(params: {
        page: number;
        limit: number;
        sort: 'asc' | 'desc';
    }): Promise<{ items: IPaymentRequest[]; total: number; page: number; limit: number; totalPages: number }> {
        const { items, total } = await paymentRepository.findPaginated(params);
        return {
            items,
            total,
            page: params.page,
            limit: params.limit,
            totalPages: Math.max(1, Math.ceil(total / params.limit)),
        };
    },

    async getById(id: string): Promise<IPaymentRequest> {
        const request = await paymentRepository.findById(id);
        if (!request) {
            throw httpError('Payment request not found', 404);
        }
        return request;
    },
};
