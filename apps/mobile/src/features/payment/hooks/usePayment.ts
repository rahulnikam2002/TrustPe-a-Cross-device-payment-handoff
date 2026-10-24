import { useMutation } from '@tanstack/react-query';
import { paymentApi } from '../../../shared/services/api/payment.api';
import { PaymentStatus } from '@trustpe/types';
// import { PaymentStatus } from '../../../types';

export function useSendPaymentRequest() {
    return useMutation({
        mutationFn: (payload: { merchantName: string; upiId: string; amount: number; note: string; deviceId?: string }) =>
            paymentApi.sendRequest(payload),
    });
}

export function useUpdatePaymentStatus() {
    return useMutation({
        mutationFn: (payload: {
            paymentRequestId: string;
            status: PaymentStatus;
            approvedBy?: string;
            deviceId?: string;
        }) => paymentApi.updateStatus(payload),
    });
}
