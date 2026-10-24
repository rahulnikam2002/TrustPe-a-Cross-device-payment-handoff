import { Request, Response } from 'express';
import { paymentService } from '../services/payment.service';
import {
    CreatePaymentRequestBody,
    UpdatePaymentStatusBody,
    PaginationQuery,
    ApiResponse,
} from '../types';
// import { PaymentStatus } from '@trustpe/types';

export const paymentController = {
    async createRequest(
        req: Request<object, object, CreatePaymentRequestBody>,
        res: Response
    ): Promise<void> {
        const { merchantName, upiId, amount, note, deviceId } = req.body;

        if (!merchantName || !upiId || !amount) {
            const response: ApiResponse = {
                success: false,
                message: 'merchantName, upiId, and amount are required',
            };
            res.status(400).json(response);
            return;
        }

        if (typeof amount !== 'number' || amount <= 0) {
            const response: ApiResponse = { success: false, message: 'amount must be a positive number' };
            res.status(400).json(response);
            return;
        }

        const paymentRequest = await paymentService.createRequest({
            merchantName,
            upiId,
            amount,
            note: note ?? '',
            deviceId,
        });

        const response: ApiResponse = { success: true, data: paymentRequest };
        res.status(201).json(response);
    },

    async updateStatus(
        req: Request<object, object, UpdatePaymentStatusBody>,
        res: Response
    ): Promise<void> {
        const { paymentRequestId, status, approvedBy, deviceId } = req.body;

        if (!paymentRequestId || !status) {
            const response: ApiResponse = {
                success: false,
                message: 'paymentRequestId and status are required',
            };
            res.status(400).json(response);
            return;
        }

        if (!Object.values(PaymentStatus).includes(status)) {
            const response: ApiResponse = { success: false, message: 'Invalid status' };
            res.status(400).json(response);
            return;
        }

        const updated = await paymentService.updateStatus(paymentRequestId, status, {
            approvedBy,
            deviceId,
        });
        const response: ApiResponse = { success: true, data: updated };
        res.status(200).json(response);
    },

    async getHistory(req: Request<object, object, object, PaginationQuery>, res: Response): Promise<void> {
        const page = Math.max(1, parseInt(req.query.page ?? '1', 10) || 1);
        const limit = Math.min(50, Math.max(1, parseInt(req.query.limit ?? '20', 10) || 20));
        const sort = req.query.sort === 'asc' ? 'asc' : 'desc';

        const result = await paymentService.getHistory({ page, limit, sort });

        const response: ApiResponse = {
            success: true,
            data: result.items,
            meta: {
                page: result.page,
                limit: result.limit,
                total: result.total,
                totalPages: result.totalPages,
            },
        };
        res.status(200).json(response);
    },

    async getById(req: Request<{ id: string }>, res: Response): Promise<void> {
        const { id } = req.params;
        const paymentRequest = await paymentService.getById(id);
        const response: ApiResponse = { success: true, data: paymentRequest };
        res.status(200).json(response);
    },
};
