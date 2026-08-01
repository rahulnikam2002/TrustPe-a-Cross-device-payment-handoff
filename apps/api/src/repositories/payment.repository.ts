import { PaymentRequest, IPaymentRequest } from '../models/paymentRequest.model';
import { PaymentStatus } from '../types';

export const paymentRepository = {
    async create(data: {
        merchantName: string;
        upiId: string;
        amount: number;
        note: string;
        deviceId?: string;
    }): Promise<IPaymentRequest> {
        const request = new PaymentRequest(data);
        return request.save();
    },

    async updateStatus(
        id: string,
        status: PaymentStatus,
        extra?: { approvedBy?: string; deviceId?: string }
    ): Promise<IPaymentRequest | null> {
        return PaymentRequest.findByIdAndUpdate(
            id,
            { status, ...extra },
            { new: true }
        );
    },

    async findById(id: string): Promise<IPaymentRequest | null> {
        return PaymentRequest.findById(id);
    },

    async findPaginated(params: {
        page: number;
        limit: number;
        sort: 'asc' | 'desc';
    }): Promise<{ items: IPaymentRequest[]; total: number }> {
        const { page, limit, sort } = params;
        const skip = (page - 1) * limit;

        const [items, total] = await Promise.all([
            PaymentRequest.find()
                .sort({ createdAt: sort === 'asc' ? 1 : -1 })
                .skip(skip)
                .limit(limit),
            PaymentRequest.countDocuments(),
        ]);

        return { items, total };
    },
};
