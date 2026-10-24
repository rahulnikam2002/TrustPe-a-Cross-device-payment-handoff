import { useMutation } from '@tanstack/react-query';
import { paymentApi } from '../../../shared/services/api/payment.api';
import { PaymentStatus } from '@trustpe/types';
import { paymentApis } from '../services/payments.api';
// import { PaymentStatus } from '../../../types';

export function useSendPaymentRequest() {
    return useMutation({
        mutationFn: paymentApis.sendPaymentRequest,
        onError: (error) => {
            console.log(error)
        },
        onSuccess: (data) => {
            console.log(data)
        }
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
